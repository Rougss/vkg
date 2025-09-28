<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'email_verified_at',
        'password',
        'phone',
        'date_of_birth',
        'gender',
        'profile_picture',
        'is_admin',
        'newsletter_subscribed',
        'preferences'
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected $casts = [
        'email_verified_at' => 'datetime',
        'date_of_birth' => 'date',
        'is_admin' => 'boolean',
        'newsletter_subscribed' => 'boolean',
        'preferences' => 'array',
        'password' => 'hashed',
    ];

    // Relationships
    public function orders()
    {
        return $this->hasMany(Order::class);
    }

    public function cartItems()
    {
        return $this->hasMany(CartItem::class);
    }

    public function addresses()
    {
        return $this->hasMany(UserAddress::class);
    }

    // Scopes
    public function scopeAdmins($query)
    {
        return $query->where('is_admin', true);
    }

    public function scopeNewsletterSubscribers($query)
    {
        return $query->where('newsletter_subscribed', true);
    }

    // Methods
    public function isAdmin()
    {
        return $this->is_admin;
    }

    public function getFullNameAttribute()
    {
        return $this->name;
    }

    public function getTotalOrdersAttribute()
    {
        return $this->orders()->count();
    }

    public function getTotalSpentAttribute()
    {
        return $this->orders()
            ->where('payment_status', Order::PAYMENT_STATUS_PAID)
            ->sum('total_amount');
    }

    public function getFormattedTotalSpentAttribute()
    {
        return number_format($this->total_spent, 2) . '€';
    }

    public function hasVerifiedEmail()
    {
        return ! is_null($this->email_verified_at);
    }

    public function getCartItemsCount()
    {
        return $this->cartItems()->sum('quantity');
    }

    public function getCartTotal()
    {
        return $this->cartItems()->with('product')->get()->sum(function ($item) {
            return $item->product->price * $item->quantity;
        });
    }

    public function clearCart()
    {
        $this->cartItems()->delete();
    }

    public function addToCart(Product $product, $quantity = 1)
    {
        $existingItem = $this->cartItems()->where('product_id', $product->id)->first();

        if ($existingItem) {
            $existingItem->quantity += $quantity;
            $existingItem->save();
            return $existingItem;
        }

        return $this->cartItems()->create([
            'product_id' => $product->id,
            'quantity' => $quantity
        ]);
    }

    public function removeFromCart(Product $product)
    {
        return $this->cartItems()->where('product_id', $product->id)->delete();
    }

    public function updateCartItemQuantity(Product $product, $quantity)
    {
        if ($quantity <= 0) {
            return $this->removeFromCart($product);
        }

        $cartItem = $this->cartItems()->where('product_id', $product->id)->first();
        
        if ($cartItem) {
            $cartItem->quantity = $quantity;
            $cartItem->save();
            return $cartItem;
        }

        return $this->addToCart($product, $quantity);
    }
}