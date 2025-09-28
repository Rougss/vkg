<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class OrderItem extends Model
{
    use HasFactory;

    protected $fillable = [
        'order_id',
        'product_id',
        'product_name',
        'product_description',
        'product_image',
        'price',
        'quantity'
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'quantity' => 'integer'
    ];

    protected $appends = [
        'formatted_price',
        'total',
        'formatted_total'
    ];

    // Relationships
    public function order()
    {
        return $this->belongsTo(Order::class);
    }

    public function product()
    {
        return $this->belongsTo(Product::class);
    }

    // Accessors
    public function getFormattedPriceAttribute()
    {
        return number_format($this->price, 2) . '€';
    }

    public function getTotalAttribute()
    {
        return $this->price * $this->quantity;
    }

    public function getFormattedTotalAttribute()
    {
        return number_format($this->total, 2) . '€';
    }

    // Methods
    public static function createFromProduct(Product $product, $quantity)
    {
        return [
            'product_id' => $product->id,
            'product_name' => $product->name,
            'product_description' => $product->short_description ?? $product->description,
            'product_image' => $product->getMainImage(),
            'price' => $product->price,
            'quantity' => $quantity
        ];
    }
}