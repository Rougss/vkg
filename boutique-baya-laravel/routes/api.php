<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\CartController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\NewsletterController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// Public routes
Route::prefix('v1')->group(function () {
    
    // Products
    Route::prefix('products')->group(function () {
        Route::get('/', [ProductController::class, 'index'])->name('products.index');
        Route::get('/search', [ProductController::class, 'search'])->name('products.search');
        Route::get('/featured', [ProductController::class, 'featured'])->name('products.featured');
        Route::get('/best-sellers', [ProductController::class, 'bestSellers'])->name('products.best-sellers');
        Route::get('/new-arrivals', [ProductController::class, 'newArrivals'])->name('products.new-arrivals');
        Route::get('/on-sale', [ProductController::class, 'onSale'])->name('products.on-sale');
        Route::get('/categories', [ProductController::class, 'categories'])->name('products.categories');
        Route::get('/{product}', [ProductController::class, 'show'])->name('products.show');
        Route::post('/{product}/check-availability', [ProductController::class, 'checkAvailability'])->name('products.check-availability');
    });

    // Cart (works for both guests and authenticated users)
    Route::prefix('cart')->group(function () {
        Route::get('/', [CartController::class, 'index'])->name('cart.index');
        Route::post('/', [CartController::class, 'store'])->name('cart.store');
        Route::put('/{item}', [CartController::class, 'update'])->name('cart.update');
        Route::delete('/{item}', [CartController::class, 'destroy'])->name('cart.destroy');
        Route::delete('/', [CartController::class, 'clear'])->name('cart.clear');
        Route::get('/count', [CartController::class, 'count'])->name('cart.count');
        Route::post('/validate', [CartController::class, 'validate'])->name('cart.validate');
    });

    // Orders (checkout process)
    Route::prefix('orders')->group(function () {
        Route::post('/payment-intent', [OrderController::class, 'createPaymentIntent'])->name('orders.payment-intent');
        Route::post('/confirm-payment', [OrderController::class, 'confirmPayment'])->name('orders.confirm-payment');
        Route::get('/{order}', [OrderController::class, 'show'])->name('orders.show');
    });

    // Newsletter
    Route::post('/newsletter/subscribe', [NewsletterController::class, 'subscribe'])->name('newsletter.subscribe');

    // Contact form
    Route::post('/contact', [ContactController::class, 'send'])->name('contact.send');

    // Authentication
    Route::prefix('auth')->group(function () {
        Route::post('/register', [AuthController::class, 'register'])->name('auth.register');
        Route::post('/login', [AuthController::class, 'login'])->name('auth.login');
        Route::post('/forgot-password', [AuthController::class, 'forgotPassword'])->name('auth.forgot-password');
        Route::post('/reset-password', [AuthController::class, 'resetPassword'])->name('auth.reset-password');
    });
});

// Protected routes (require authentication)
Route::prefix('v1')->middleware('auth:sanctum')->group(function () {
    
    // User profile
    Route::prefix('user')->group(function () {
        Route::get('/profile', [AuthController::class, 'profile'])->name('user.profile');
        Route::put('/profile', [AuthController::class, 'updateProfile'])->name('user.update-profile');
        Route::post('/logout', [AuthController::class, 'logout'])->name('auth.logout');
        Route::delete('/account', [AuthController::class, 'deleteAccount'])->name('user.delete-account');
    });

    // User orders
    Route::prefix('orders')->group(function () {
        Route::get('/', [OrderController::class, 'index'])->name('orders.index');
        Route::post('/{order}/cancel', [OrderController::class, 'cancel'])->name('orders.cancel');
    });

    // User addresses
    Route::prefix('addresses')->group(function () {
        Route::get('/', [UserAddressController::class, 'index'])->name('addresses.index');
        Route::post('/', [UserAddressController::class, 'store'])->name('addresses.store');
        Route::put('/{address}', [UserAddressController::class, 'update'])->name('addresses.update');
        Route::delete('/{address}', [UserAddressController::class, 'destroy'])->name('addresses.destroy');
        Route::post('/{address}/set-default', [UserAddressController::class, 'setDefault'])->name('addresses.set-default');
    });

    // Wishlist/Favorites
    Route::prefix('wishlist')->group(function () {
        Route::get('/', [WishlistController::class, 'index'])->name('wishlist.index');
        Route::post('/{product}', [WishlistController::class, 'add'])->name('wishlist.add');
        Route::delete('/{product}', [WishlistController::class, 'remove'])->name('wishlist.remove');
        Route::post('/toggle/{product}', [WishlistController::class, 'toggle'])->name('wishlist.toggle');
    });
});

// Admin routes (require admin authentication)
Route::prefix('v1/admin')->middleware(['auth:sanctum', 'admin'])->group(function () {
    
    // Dashboard
    Route::get('/dashboard', [AdminDashboardController::class, 'index'])->name('admin.dashboard');

    // Product management
    Route::prefix('products')->group(function () {
        Route::get('/', [AdminProductController::class, 'index'])->name('admin.products.index');
        Route::post('/', [AdminProductController::class, 'store'])->name('admin.products.store');
        Route::get('/{product}', [AdminProductController::class, 'show'])->name('admin.products.show');
        Route::put('/{product}', [AdminProductController::class, 'update'])->name('admin.products.update');
        Route::delete('/{product}', [AdminProductController::class, 'destroy'])->name('admin.products.destroy');
        Route::post('/{product}/images', [AdminProductController::class, 'uploadImages'])->name('admin.products.upload-images');
        Route::delete('/{product}/images/{image}', [AdminProductController::class, 'deleteImage'])->name('admin.products.delete-image');
    });

    // Order management
    Route::prefix('orders')->group(function () {
        Route::get('/', [AdminOrderController::class, 'index'])->name('admin.orders.index');
        Route::get('/{order}', [AdminOrderController::class, 'show'])->name('admin.orders.show');
        Route::put('/{order}/status', [AdminOrderController::class, 'updateStatus'])->name('admin.orders.update-status');
        Route::post('/{order}/refund', [AdminOrderController::class, 'refund'])->name('admin.orders.refund');
    });

    // User management
    Route::prefix('users')->group(function () {
        Route::get('/', [AdminUserController::class, 'index'])->name('admin.users.index');
        Route::get('/{user}', [AdminUserController::class, 'show'])->name('admin.users.show');
        Route::put('/{user}', [AdminUserController::class, 'update'])->name('admin.users.update');
        Route::delete('/{user}', [AdminUserController::class, 'destroy'])->name('admin.users.destroy');
    });

    // Analytics
    Route::prefix('analytics')->group(function () {
        Route::get('/sales', [AnalyticsController::class, 'sales'])->name('admin.analytics.sales');
        Route::get('/products', [AnalyticsController::class, 'products'])->name('admin.analytics.products');
        Route::get('/customers', [AnalyticsController::class, 'customers'])->name('admin.analytics.customers');
    });

    // Settings
    Route::prefix('settings')->group(function () {
        Route::get('/', [SettingsController::class, 'index'])->name('admin.settings.index');
        Route::put('/', [SettingsController::class, 'update'])->name('admin.settings.update');
    });
});

// Webhook routes (no authentication required)
Route::prefix('webhooks')->group(function () {
    Route::post('/stripe', [WebhookController::class, 'stripe'])->name('webhooks.stripe');
});

// Health check
Route::get('/health', function () {
    return response()->json([
        'status' => 'ok',
        'timestamp' => now()->toISOString(),
        'version' => config('app.version', '1.0.0')
    ]);
})->name('health');

// API version info
Route::get('/v1', function () {
    return response()->json([
        'name' => 'Boutique Baya API',
        'version' => '1.0.0',
        'documentation' => '/api/documentation',
        'endpoints' => [
            'products' => '/api/v1/products',
            'cart' => '/api/v1/cart',
            'orders' => '/api/v1/orders',
            'auth' => '/api/v1/auth'
        ]
    ]);
})->name('api.info');