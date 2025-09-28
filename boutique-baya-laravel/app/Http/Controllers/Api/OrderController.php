<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Product;
use App\Models\CartItem;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Stripe\Stripe;
use Stripe\PaymentIntent;

class OrderController extends Controller
{
    public function __construct()
    {
        // Set Stripe API key
        Stripe::setApiKey(config('services.stripe.secret'));
    }

    /**
     * Display user's orders
     */
    public function index(Request $request): JsonResponse
    {
        $user = Auth::user();
        
        $orders = $user->orders()
            ->with(['items.product'])
            ->orderBy('created_at', 'desc')
            ->paginate(10);

        return response()->json([
            'success' => true,
            'data' => $orders
        ]);
    }

    /**
     * Show specific order
     */
    public function show(Order $order): JsonResponse
    {
        // Check if user owns this order
        if (Auth::check() && $order->user_id !== Auth::id()) {
            return response()->json([
                'success' => false,
                'message' => 'Commande non trouvée'
            ], 404);
        }

        $order->load(['items.product']);

        return response()->json([
            'success' => true,
            'data' => $order
        ]);
    }

    /**
     * Create payment intent for checkout
     */
    public function createPaymentIntent(Request $request): JsonResponse
    {
        $request->validate([
            'customer_email' => 'required|email',
            'customer_name' => 'required|string|max:255',
            'customer_phone' => 'nullable|string|max:20',
            'shipping_address' => 'required|array',
            'shipping_address.line1' => 'required|string',
            'shipping_address.city' => 'required|string',
            'shipping_address.postal_code' => 'required|string',
            'shipping_address.country' => 'required|string',
            'billing_address' => 'required|array',
            'notes' => 'nullable|string|max:500'
        ]);

        // Get cart items
        $cartItems = $this->getCartItems($request);

        if ($cartItems->isEmpty()) {
            return response()->json([
                'success' => false,
                'message' => 'Votre panier est vide'
            ], 400);
        }

        // Validate cart items
        $validation = $this->validateCartItems($cartItems);
        if (!$validation['valid']) {
            return response()->json([
                'success' => false,
                'message' => 'Erreurs dans le panier',
                'data' => $validation['errors']
            ], 400);
        }

        try {
            DB::beginTransaction();

            // Create order
            $order = $this->createOrder($request, $cartItems);

            // Create Stripe Payment Intent
            $paymentIntent = PaymentIntent::create([
                'amount' => round($order->total_amount * 100), // Stripe uses cents
                'currency' => 'eur',
                'metadata' => [
                    'order_id' => $order->id,
                    'order_number' => $order->order_number
                ],
                'receipt_email' => $order->customer_email,
                'description' => "Commande #{$order->order_number} - Boutique Baya"
            ]);

            // Update order with payment intent ID
            $order->stripe_payment_intent_id = $paymentIntent->id;
            $order->save();

            DB::commit();

            return response()->json([
                'success' => true,
                'data' => [
                    'client_secret' => $paymentIntent->client_secret,
                    'order' => $order->load(['items.product'])
                ]
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la création de la commande',
                'error' => config('app.debug') ? $e->getMessage() : 'Erreur interne'
            ], 500);
        }
    }

    /**
     * Confirm payment and finalize order
     */
    public function confirmPayment(Request $request): JsonResponse
    {
        $request->validate([
            'payment_intent_id' => 'required|string'
        ]);

        try {
            // Retrieve payment intent from Stripe
            $paymentIntent = PaymentIntent::retrieve($request->payment_intent_id);

            if ($paymentIntent->status !== 'succeeded') {
                return response()->json([
                    'success' => false,
                    'message' => 'Le paiement n\'a pas été confirmé'
                ], 400);
            }

            // Find order by payment intent ID
            $order = Order::where('stripe_payment_intent_id', $request->payment_intent_id)->first();

            if (!$order) {
                return response()->json([
                    'success' => false,
                    'message' => 'Commande non trouvée'
                ], 404);
            }

            DB::beginTransaction();

            // Mark order as paid
            $order->markAsPaid($request->payment_intent_id);
            $order->status = Order::STATUS_PROCESSING;
            $order->save();

            // Update product stock
            foreach ($order->items as $item) {
                if ($item->product) {
                    $item->product->updateStock($item->quantity);
                }
            }

            // Clear cart
            $this->clearCart($request);

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Paiement confirmé avec succès',
                'data' => $order->load(['items.product'])
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de la confirmation du paiement',
                'error' => config('app.debug') ? $e->getMessage() : 'Erreur interne'
            ], 500);
        }
    }

    /**
     * Cancel order (if possible)
     */
    public function cancel(Order $order): JsonResponse
    {
        // Check if user owns this order
        if (Auth::check() && $order->user_id !== Auth::id()) {
            return response()->json([
                'success' => false,
                'message' => 'Commande non trouvée'
            ], 404);
        }

        if (!$order->canBeCancelled()) {
            return response()->json([
                'success' => false,
                'message' => 'Cette commande ne peut plus être annulée'
            ], 400);
        }

        try {
            DB::beginTransaction();

            $order->cancel();

            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Commande annulée avec succès',
                'data' => $order->fresh()
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            
            return response()->json([
                'success' => false,
                'message' => 'Erreur lors de l\'annulation',
                'error' => config('app.debug') ? $e->getMessage() : 'Erreur interne'
            ], 500);
        }
    }

    /**
     * Private helper methods
     */
    private function getCartItems(Request $request)
    {
        if (Auth::check()) {
            return Auth::user()->cartItems()->with('product')->get();
        } else {
            $sessionId = $request->session()->getId();
            return CartItem::where('session_id', $sessionId)->with('product')->get();
        }
    }

    private function validateCartItems($cartItems)
    {
        $errors = [];

        foreach ($cartItems as $item) {
            $product = $item->product;

            if (!$product || !$product->is_active) {
                $errors[] = "Le produit '{$item->product_name}' n'est plus disponible";
                continue;
            }

            if ($item->quantity > $product->stock_quantity) {
                $errors[] = "Stock insuffisant pour '{$product->name}' (disponible: {$product->stock_quantity})";
            }
        }

        return [
            'valid' => empty($errors),
            'errors' => $errors
        ];
    }

    private function createOrder(Request $request, $cartItems)
    {
        // Calculate totals
        $subtotal = $cartItems->sum(function ($item) {
            return $item->product->price * $item->quantity;
        });

        $shippingCost = $subtotal >= 50 ? 0 : 5.99;
        $total = $subtotal + $shippingCost;

        // Create order
        $order = Order::create([
            'user_id' => Auth::id(),
            'order_number' => Order::generateOrderNumber(),
            'status' => Order::STATUS_PENDING,
            'payment_status' => Order::PAYMENT_STATUS_PENDING,
            'payment_method' => 'stripe',
            'subtotal' => $subtotal,
            'shipping_cost' => $shippingCost,
            'tax_amount' => 0,
            'total_amount' => $total,
            'currency' => 'EUR',
            'customer_email' => $request->customer_email,
            'customer_name' => $request->customer_name,
            'customer_phone' => $request->customer_phone,
            'shipping_address' => $request->shipping_address,
            'billing_address' => $request->billing_address,
            'notes' => $request->notes
        ]);

        // Create order items
        foreach ($cartItems as $cartItem) {
            $order->items()->create(
                OrderItem::createFromProduct($cartItem->product, $cartItem->quantity)
            );
        }

        return $order;
    }

    private function clearCart(Request $request)
    {
        if (Auth::check()) {
            Auth::user()->cartItems()->delete();
        } else {
            $sessionId = $request->session()->getId();
            CartItem::where('session_id', $sessionId)->delete();
        }
    }
}