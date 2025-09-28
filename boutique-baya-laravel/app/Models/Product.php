<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;

class Product extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'name',
        'description',
        'short_description',
        'price',
        'original_price',
        'category',
        'image_url',
        'images',
        'stock_quantity',
        'is_featured',
        'is_active',
        'meta_title',
        'meta_description',
        'tags'
    ];

    protected $casts = [
        'price' => 'decimal:2',
        'original_price' => 'decimal:2',
        'stock_quantity' => 'integer',
        'is_featured' => 'boolean',
        'is_active' => 'boolean',
        'images' => 'array',
        'tags' => 'array'
    ];

    protected $appends = [
        'formatted_price',
        'formatted_original_price',
        'discount_percentage',
        'is_on_sale',
        'is_in_stock'
    ];

    // Relationships
    public function orderItems()
    {
        return $this->hasMany(OrderItem::class);
    }

    public function cartItems()
    {
        return $this->hasMany(CartItem::class);
    }

    // Accessors
    public function getFormattedPriceAttribute()
    {
        return number_format($this->price, 2) . '€';
    }

    public function getFormattedOriginalPriceAttribute()
    {
        if (!$this->original_price) {
            return null;
        }
        return number_format($this->original_price, 2) . '€';
    }

    public function getDiscountPercentageAttribute()
    {
        if (!$this->original_price || $this->original_price <= $this->price) {
            return 0;
        }
        return round((1 - $this->price / $this->original_price) * 100);
    }

    public function getIsOnSaleAttribute()
    {
        return $this->original_price && $this->original_price > $this->price;
    }

    public function getIsInStockAttribute()
    {
        return $this->stock_quantity > 0;
    }

    // Scopes
    public function scopeActive($query)
    {
        return $query->where('is_active', true);
    }

    public function scopeFeatured($query)
    {
        return $query->where('is_featured', true);
    }

    public function scopeInStock($query)
    {
        return $query->where('stock_quantity', '>', 0);
    }

    public function scopeByCategory($query, $category)
    {
        return $query->where('category', $category);
    }

    public function scopeSearch($query, $term)
    {
        return $query->where(function ($q) use ($term) {
            $q->where('name', 'like', "%{$term}%")
              ->orWhere('description', 'like', "%{$term}%")
              ->orWhere('category', 'like', "%{$term}%");
        });
    }

    // Methods
    public function updateStock($quantity)
    {
        $this->stock_quantity = max(0, $this->stock_quantity - $quantity);
        $this->save();
    }

    public function getMainImage()
    {
        if ($this->images && is_array($this->images) && count($this->images) > 0) {
            return $this->images[0];
        }
        return $this->image_url;
    }

    public function getAllImages()
    {
        $images = [];
        
        if ($this->image_url) {
            $images[] = $this->image_url;
        }
        
        if ($this->images && is_array($this->images)) {
            $images = array_merge($images, $this->images);
        }
        
        return array_unique($images);
    }
}