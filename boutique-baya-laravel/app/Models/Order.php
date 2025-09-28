<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Order extends Model
{
    use HasFactory;

    const STATUS_PENDING = 'pending';
    const STATUS_PROCESSING = 'processing';
    const STATUS_SHIPPED = 'shipped';
    const STATUS_DELIVERED = 'delivered';
    const STATUS_CANCELLED = 'cancelled';
    const STATUS_REFUNDED = 'refunded';

    const PAYMENT_STATUS_PENDING = 'pending';
    const PAYMENT_STATUS_PAID = 'paid';
    const PAYMENT_STATUS_FAILED = 'failed';
    const PAYMENT_STATUS_REFUNDED = 'refunded';

    protected $fillable = [
        'user_id',
        'order_number',
        'status',
        'payment_status',
        'payment_method',
        'stripe_payment_intent_id',
        'subtotal',
        'shipping_cost',
        'tax_amount',
        'total_amount',
        'currency',
        'customer_email',
        'customer_name',
        'customer_phone',
        'shipping_address',
        'billing_address',
        'notes',
        'shipped_at',
        'delivered_at'
    ];

    protected $casts = [
        'subtotal' => 'decimal:2',
        'shipping_cost' => 'decimal:2',
        'tax_amount' => 'decimal:2',
        'total_amount' => 'decimal:2',
        'shipping_address' => 'array',
        'billing_address' => 'array',
        'shipped_at' => 'datetime',
        'delivered_at' => 'datetime'
    ];

    protected $appends = [
        'formatted_total',
        'formatted_subtotal',
        'status_label',
        'payment_status_label'
    ];

    // Relationships
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function items()
    {
        return $this->hasMany(OrderItem::class);
    }

    // Accessors
    public function getFormattedTotalAttribute()
    {
        return number_format($this->total_amount, 2) . '€';
    }

    public function getFormattedSubtotalAttribute()
    {
        return number_format($this->subtotal, 2) . '€';
    }

    public function getStatusLabelAttribute()
    {
        return match($this->status) {
            self::STATUS_PENDING => 'En attente',
            self::STATUS_PROCESSING => 'En traitement',
            self::STATUS_SHIPPED => 'Expédiée',
            self::STATUS_DELIVERED => 'Livrée',
            self::STATUS_CANCELLED => 'Annulée',
            self::STATUS_REFUNDED => 'Remboursée',
            default => 'Statut inconnu'
        };
    }

    public function getPaymentStatusLabelAttribute()
    {
        return match($this->payment_status) {
            self::PAYMENT_STATUS_PENDING => 'En attente',
            self::PAYMENT_STATUS_PAID => 'Payée',
            self::PAYMENT_STATUS_FAILED => 'Échec',
            self::PAYMENT_STATUS_REFUNDED => 'Remboursée',
            default => 'Statut inconnu'
        };
    }

    // Scopes
    public function scopeByStatus($query, $status)
    {
        return $query->where('status', $status);
    }

    public function scopeByPaymentStatus($query, $paymentStatus)
    {
        return $query->where('payment_status', $paymentStatus);
    }

    public function scopeRecent($query, $days = 30)
    {
        return $query->where('created_at', '>=', now()->subDays($days));
    }

    public function scopeForUser($query, $userId)
    {
        return $query->where('user_id', $userId);
    }

    // Methods
    public function calculateTotals()
    {
        $this->subtotal = $this->items->sum(function ($item) {
            return $item->price * $item->quantity;
        });

        // Livraison gratuite à partir de 50€
        $this->shipping_cost = $this->subtotal >= 50 ? 0 : 5.99;
        
        // Pas de TVA pour simplifier
        $this->tax_amount = 0;
        
        $this->total_amount = $this->subtotal + $this->shipping_cost + $this->tax_amount;
        
        $this->save();
    }

    public function markAsPaid($paymentIntentId = null)
    {
        $this->payment_status = self::PAYMENT_STATUS_PAID;
        if ($paymentIntentId) {
            $this->stripe_payment_intent_id = $paymentIntentId;
        }
        $this->save();
    }

    public function markAsShipped()
    {
        $this->status = self::STATUS_SHIPPED;
        $this->shipped_at = now();
        $this->save();
    }

    public function markAsDelivered()
    {
        $this->status = self::STATUS_DELIVERED;
        $this->delivered_at = now();
        $this->save();
    }

    public function canBeCancelled()
    {
        return in_array($this->status, [self::STATUS_PENDING, self::STATUS_PROCESSING]);
    }

    public function cancel()
    {
        if (!$this->canBeCancelled()) {
            return false;
        }

        $this->status = self::STATUS_CANCELLED;
        $this->save();

        // Remettre les produits en stock
        foreach ($this->items as $item) {
            $product = $item->product;
            if ($product) {
                $product->stock_quantity += $item->quantity;
                $product->save();
            }
        }

        return true;
    }

    public static function generateOrderNumber()
    {
        do {
            $number = 'BB' . str_pad(rand(0, 999999), 6, '0', STR_PAD_LEFT);
        } while (self::where('order_number', $number)->exists());

        return $number;
    }
}