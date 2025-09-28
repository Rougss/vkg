<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\CartItem;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;

class CartController extends Controller
{
    /**
     * Get cart contents
     */
    public function index(Request $request): JsonResponse
    {
        $cartItems = $this->getCartItems($request);
        $cartSummary = $this->calculateCartSummary($cartItems);

        return response()->json([
            'success' => true,
            'data' => [
                'items' => $cartItems,
                'summary' => $cartSummary
            ]
        ]);
    }

    /**
     * Add item to cart
     */
    public function store(Request $request): JsonResponse
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|integer|min:1|max:10'
        ]);

        $product = Product::findOrFail($request->product_id);

        if (!$product->is_active) {
            return response()->json([
                'success' => false,
                'message' => 'Ce produit n\'est plus disponible'
            ], 400);
        }

        if ($product->stock_quantity < $request->quantity) {
            return response()->json([
                'success' => false,
                'message' => 'Stock insuffisant',
                'available_quantity' => $product->stock_quantity
            ], 400);
        }

        $cartItem = $this->findOrCreateCartItem($product->id, $request);

        if ($cartItem->wasRecentlyCreated) {
            $cartItem->quantity = $request->quantity;
        } else {
            $newQuantity = $cartItem->quantity + $request->quantity;
            
            if ($newQuantity > $product->stock_quantity) {
                return response()->json([
                    'success' => false,
                    'message' => 'Quantité totale dépasserait le stock disponible',
                    'current_cart_quantity' => $cartItem->quantity,
                    'available_quantity' => $product->stock_quantity
                ], 400);
            }
            
            $cartItem->quantity = $newQuantity;
        }

        $cartItem->save();
        $cartItem->load('product');

        $cartItems = $this->getCartItems($request);
        $cartSummary = $this->calculateCartSummary($cartItems);

        return response()->json([
            'success' => true,
            'message' => 'Produit ajouté au panier',
            'data' => [
                'item' => $cartItem,
                'cart_summary' => $cartSummary
            ]
        ]);
    }

    /**
     * Update cart item quantity
     */
    public function update(Request $request, $itemId): JsonResponse
    {
        $request->validate([
            'quantity' => 'required|integer|min:0|max:10'
        ]);

        $cartItem = $this->findCartItem($itemId, $request);

        if (!$cartItem) {
            return response()->json([
                'success' => false,
                'message' => 'Article non trouvé dans le panier'
            ], 404);
        }

        if ($request->quantity == 0) {
            $cartItem->delete();
            $message = 'Article retiré du panier';
        } else {
            $product = $cartItem->product;
            
            if ($request->quantity > $product->stock_quantity) {
                return response()->json([
                    'success' => false,
                    'message' => 'Quantité demandée dépasse le stock disponible',
                    'available_quantity' => $product->stock_quantity
                ], 400);
            }

            $cartItem->quantity = $request->quantity;
            $cartItem->save();
            $message = 'Quantité mise à jour';
        }

        $cartItems = $this->getCartItems($request);
        $cartSummary = $this->calculateCartSummary($cartItems);

        return response()->json([
            'success' => true,
            'message' => $message,
            'data' => [
                'cart_summary' => $cartSummary
            ]
        ]);
    }

    /**
     * Remove item from cart
     */
    public function destroy(Request $request, $itemId): JsonResponse
    {
        $cartItem = $this->findCartItem($itemId, $request);

        if (!$cartItem) {
            return response()->json([
                'success' => false,
                'message' => 'Article non trouvé dans le panier'
            ], 404);
        }

        $cartItem->delete();

        $cartItems = $this->getCartItems($request);
        $cartSummary = $this->calculateCartSummary($cartItems);

        return response()->json([
            'success' => true,
            'message' => 'Article retiré du panier',
            'data' => [
                'cart_summary' => $cartSummary
            ]
        ]);
    }

    /**
     * Clear entire cart
     */
    public function clear(Request $request): JsonResponse
    {
        if (Auth::check()) {
            Auth::user()->cartItems()->delete();
        } else {
            $sessionId = $request->session()->getId();
            CartItem::where('session_id', $sessionId)->delete();
        }

        return response()->json([
            'success' => true,
            'message' => 'Panier vidé',
            'data' => [
                'cart_summary' => $this->getEmptyCartSummary()
            ]
        ]);
    }

    /**
     * Get cart item count
     */
    public function count(Request $request): JsonResponse
    {
        $cartItems = $this->getCartItems($request);
        $totalItems = $cartItems->sum('quantity');

        return response()->json([
            'success' => true,
            'data' => [
                'count' => $totalItems
            ]
        ]);
    }

    /**
     * Validate cart items before checkout
     */
    public function validate(Request $request): JsonResponse
    {
        $cartItems = $this->getCartItems($request);
        $errors = [];
        $updatedItems = [];

        foreach ($cartItems as $item) {
            $product = $item->product;

            if (!$product || !$product->is_active) {
                $errors[] = [
                    'item_id' => $item->id,
                    'message' => 'Produit non disponible',
                    'action' => 'remove'
                ];
                continue;
            }

            if ($item->quantity > $product->stock_quantity) {
                $errors[] = [
                    'item_id' => $item->id,
                    'message' => 'Stock insuffisant',
                    'available_quantity' => $product->stock_quantity,
                    'action' => 'update_quantity'
                ];

                if ($product->stock_quantity > 0) {
                    $item->quantity = $product->stock_quantity;
                    $item->save();
                    $updatedItems[] = $item;
                }
            }
        }

        $cartItems = $this->getCartItems($request); // Refresh after updates
        $cartSummary = $this->calculateCartSummary($cartItems);

        return response()->json([
            'success' => count($errors) === 0,
            'data' => [
                'errors' => $errors,
                'updated_items' => $updatedItems,
                'cart_summary' => $cartSummary
            ]
        ]);
    }

    /**
     * Helper methods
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

    private function findCartItem($itemId, Request $request)
    {
        if (Auth::check()) {
            return Auth::user()->cartItems()->find($itemId);
        } else {
            $sessionId = $request->session()->getId();
            return CartItem::where('id', $itemId)->where('session_id', $sessionId)->first();
        }
    }

    private function findOrCreateCartItem($productId, Request $request)
    {
        if (Auth::check()) {
            return CartItem::firstOrCreate(
                ['user_id' => Auth::id(), 'product_id' => $productId],
                ['quantity' => 0]
            );
        } else {
            $sessionId = $request->session()->getId();
            return CartItem::firstOrCreate(
                ['session_id' => $sessionId, 'product_id' => $productId],
                ['quantity' => 0]
            );
        }
    }

    private function calculateCartSummary($cartItems)
    {
        $subtotal = $cartItems->sum(function ($item) {
            return $item->product ? $item->product->price * $item->quantity : 0;
        });

        $shippingCost = $subtotal >= 50 ? 0 : 5.99;
        $total = $subtotal + $shippingCost;
        $itemsCount = $cartItems->sum('quantity');

        return [
            'subtotal' => round($subtotal, 2),
            'shipping_cost' => $shippingCost,
            'total' => round($total, 2),
            'items_count' => $itemsCount,
            'formatted_subtotal' => number_format($subtotal, 2) . '€',
            'formatted_shipping_cost' => $shippingCost === 0 ? 'Gratuite' : number_format($shippingCost, 2) . '€',
            'formatted_total' => number_format($total, 2) . '€',
            'free_shipping_threshold' => 50,
            'free_shipping_remaining' => $subtotal < 50 ? round(50 - $subtotal, 2) : 0
        ];
    }

    private function getEmptyCartSummary()
    {
        return [
            'subtotal' => 0,
            'shipping_cost' => 5.99,
            'total' => 5.99,
            'items_count' => 0,
            'formatted_subtotal' => '0,00€',
            'formatted_shipping_cost' => '5,99€',
            'formatted_total' => '5,99€',
            'free_shipping_threshold' => 50,
            'free_shipping_remaining' => 50
        ];
    }
}