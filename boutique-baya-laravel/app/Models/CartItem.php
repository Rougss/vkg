<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CartItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'product_id',
        'quantity',
        'session_id' // For guest users
    ];

    protected $casts = [
        'quantity' => 'integer'
    ];

    protected $appends = [
        'total',
        'formatted_total'
    ];

    // Relationships
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function product()
    {
        return $this->belongsTo(Product::class);
    }

    // Accessors
    public function getTotalAttribute()
    {
        return $this->product ? $this->product->price * $this->quantity : 0;
    }

    public function getFormattedTotalAttribute()
    {
        return number_format($this->total, 2) . '€';
    }

    // Scopes
    public function scopeForUser($query, $userId)
    {
        return $query->where('user_id', $userId);
    }

    public function scopeForSession($query, $sessionId)
    {
        return $query->where('session_id', $sessionId);
    }

    public function scopeWithProduct($query)
    {
        return $query->with('product');
    }

    // Methods
    public function updateQuantity($quantity)
    {
        if ($quantity <= 0) {
            $this->delete();
            return null;
        }

        $this->quantity = $quantity;
        $this->save();
        return $this;
    }

    public function increaseQuantity($amount = 1)
    {
        $this->quantity += $amount;
        $this->save();
        return $this;
    }

    public function decreaseQuantity($amount = 1)
    {
        $newQuantity = $this->quantity - $amount;
        return $this->updateQuantity($newQuantity);
    }
}