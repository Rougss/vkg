<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;

class ProductController extends Controller
{
    /**
     * Display a listing of products
     */
    public function index(Request $request): JsonResponse
    {
        $query = Product::active()->with(['orderItems' => function($query) {
            $query->select('product_id', \DB::raw('COUNT(*) as sales_count'))
                  ->groupBy('product_id');
        }]);

        // Apply filters
        if ($request->has('category') && $request->category !== 'all') {
            $query->byCategory($request->category);
        }

        if ($request->has('search') && $request->search) {
            $query->search($request->search);
        }

        if ($request->has('featured') && $request->featured) {
            $query->featured();
        }

        if ($request->has('in_stock') && $request->in_stock) {
            $query->inStock();
        }

        // Apply sorting
        $sortBy = $request->get('sort_by', 'name');
        $sortOrder = $request->get('sort_order', 'asc');

        switch ($sortBy) {
            case 'price':
                $query->orderBy('price', $sortOrder);
                break;
            case 'name':
                $query->orderBy('name', $sortOrder);
                break;
            case 'created_at':
                $query->orderBy('created_at', $sortOrder);
                break;
            case 'popularity':
                $query->withCount('orderItems')
                      ->orderBy('order_items_count', 'desc');
                break;
            default:
                $query->orderBy('name', 'asc');
        }

        // Pagination
        $perPage = min($request->get('per_page', 12), 50);
        $products = $query->paginate($perPage);

        return response()->json([
            'success' => true,
            'data' => $products->items(),
            'meta' => [
                'current_page' => $products->currentPage(),
                'last_page' => $products->lastPage(),
                'per_page' => $products->perPage(),
                'total' => $products->total(),
                'from' => $products->firstItem(),
                'to' => $products->lastItem()
            ]
        ]);
    }

    /**
     * Display the specified product
     */
    public function show(Product $product): JsonResponse
    {
        if (!$product->is_active) {
            return response()->json([
                'success' => false,
                'message' => 'Produit non disponible'
            ], 404);
        }

        // Load related products from the same category
        $relatedProducts = Product::active()
            ->byCategory($product->category)
            ->where('id', '!=', $product->id)
            ->limit(4)
            ->get();

        return response()->json([
            'success' => true,
            'data' => [
                'product' => $product,
                'related_products' => $relatedProducts
            ]
        ]);
    }

    /**
     * Get featured products
     */
    public function featured(): JsonResponse
    {
        $products = Product::active()
            ->featured()
            ->inStock()
            ->limit(8)
            ->orderBy('created_at', 'desc')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $products
        ]);
    }

    /**
     * Get product categories with counts
     */
    public function categories(): JsonResponse
    {
        $categories = Product::active()
            ->select('category', \DB::raw('COUNT(*) as count'))
            ->groupBy('category')
            ->orderBy('category')
            ->get();

        return response()->json([
            'success' => true,
            'data' => $categories
        ]);
    }

    /**
     * Search products
     */
    public function search(Request $request): JsonResponse
    {
        $request->validate([
            'q' => 'required|string|min:2|max:100'
        ]);

        $query = $request->get('q');
        $products = Product::active()
            ->search($query)
            ->inStock()
            ->limit(20)
            ->get();

        return response()->json([
            'success' => true,
            'data' => $products,
            'meta' => [
                'query' => $query,
                'count' => $products->count()
            ]
        ]);
    }

    /**
     * Get best sellers
     */
    public function bestSellers(): JsonResponse
    {
        $products = Product::active()
            ->withCount('orderItems')
            ->having('order_items_count', '>', 0)
            ->orderBy('order_items_count', 'desc')
            ->limit(6)
            ->get();

        return response()->json([
            'success' => true,
            'data' => $products
        ]);
    }

    /**
     * Get new arrivals
     */
    public function newArrivals(): JsonResponse
    {
        $products = Product::active()
            ->inStock()
            ->orderBy('created_at', 'desc')
            ->limit(6)
            ->get();

        return response()->json([
            'success' => true,
            'data' => $products
        ]);
    }

    /**
     * Get products on sale
     */
    public function onSale(): JsonResponse
    {
        $products = Product::active()
            ->whereNotNull('original_price')
            ->whereColumn('price', '<', 'original_price')
            ->inStock()
            ->orderByRaw('((original_price - price) / original_price) DESC')
            ->limit(8)
            ->get();

        return response()->json([
            'success' => true,
            'data' => $products
        ]);
    }

    /**
     * Check product availability
     */
    public function checkAvailability(Product $product, Request $request): JsonResponse
    {
        $request->validate([
            'quantity' => 'required|integer|min:1'
        ]);

        $requestedQuantity = $request->get('quantity');
        $available = $product->is_active && $product->stock_quantity >= $requestedQuantity;

        return response()->json([
            'success' => true,
            'data' => [
                'available' => $available,
                'stock_quantity' => $product->stock_quantity,
                'requested_quantity' => $requestedQuantity,
                'message' => $available 
                    ? 'Produit disponible' 
                    : 'Stock insuffisant'
            ]
        ]);
    }
}