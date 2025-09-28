import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { Link } from "wouter";
import { type Product } from "@/components/ProductCard";
import prayerBeadsImage from "@assets/generated_images/Prayer_beads_product_photo_10277461.png";
import mistBottleImage from "@assets/generated_images/Aromatic_mist_bottle_f983e26e.png";

interface CartItem extends Product {
  quantity: number;
}

export default function CartPage() {
  // todo: remove mock functionality
  const [cartItems, setCartItems] = useState<CartItem[]>([
    {
      id: "1",
      name: "Perles de Rein Traditionnelles",
      price: 45.99,
      image: prayerBeadsImage,
      category: "Perles de Rein",
      quantity: 2
    },
    {
      id: "2",
      name: "Brume Apaisante Rose",
      price: 32.50,
      image: mistBottleImage,
      category: "Brumes",
      quantity: 1
    }
  ]);

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(id);
      return;
    }
    setCartItems(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
    console.log("Updated quantity:", id, newQuantity);
  };

  const removeItem = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
    console.log("Removed item:", id);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal >= 50 ? 0 : 5.99;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    console.log("Proceed to checkout with items:", cartItems);
  };

  const handleContinueShopping = () => {
    console.log("Continue shopping clicked");
  };

  if (cartItems.length === 0) {
    return (
      <main className="min-h-screen pt-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-16">
            <ShoppingBag className="w-24 h-24 text-muted-foreground mx-auto mb-6" />
            <h1 className="font-serif text-3xl font-bold text-foreground mb-4">
              Votre panier est vide
            </h1>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Découvrez notre collection de produits de bien-être et ajoutez vos favoris au panier
            </p>
            <Link href="/products">
              <Button size="lg" onClick={handleContinueShopping} data-testid="button-continue-shopping">
                Continuer mes achats
              </Button>
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2">
            Mon Panier
          </h1>
          <p className="text-muted-foreground">
            {cartItems.length} article{cartItems.length !== 1 ? 's' : ''} dans votre panier
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <Card key={item.id} className="overflow-hidden" data-testid={`card-cart-item-${item.id}`}>
                <CardContent className="p-6">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full sm:w-24 h-32 sm:h-24 object-cover rounded-md"
                      data-testid={`img-cart-item-${item.id}`}
                    />
                    
                    <div className="flex-1 space-y-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-medium text-foreground" data-testid={`text-cart-item-name-${item.id}`}>
                            {item.name}
                          </h3>
                          <Badge variant="secondary" className="mt-1">
                            {item.category}
                          </Badge>
                        </div>
                        <Button
                          size="icon"
                          variant="ghost"
                          onClick={() => removeItem(item.id)}
                          data-testid={`button-remove-${item.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>

                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <Button
                            size="icon"
                            variant="outline"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            data-testid={`button-decrease-${item.id}`}
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <span className="font-medium min-w-[2rem] text-center" data-testid={`text-quantity-${item.id}`}>
                            {item.quantity}
                          </span>
                          <Button
                            size="icon"
                            variant="outline"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            data-testid={`button-increase-${item.id}`}
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                        
                        <div className="text-right">
                          <p className="font-semibold text-lg" data-testid={`text-item-total-${item.id}`}>
                            {(item.price * item.quantity).toFixed(2)}€
                          </p>
                          <p className="text-sm text-muted-foreground">
                            {item.price.toFixed(2)}€ / unité
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <Card className="sticky top-8">
              <CardHeader>
                <CardTitle>Résumé de la commande</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between">
                  <span>Sous-total</span>
                  <span data-testid="text-subtotal">{subtotal.toFixed(2)}€</span>
                </div>
                
                <div className="flex justify-between">
                  <span>Livraison</span>
                  <span data-testid="text-shipping">
                    {shipping === 0 ? "Gratuite" : `${shipping.toFixed(2)}€`}
                  </span>
                </div>
                
                {subtotal < 50 && (
                  <div className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-md">
                    Ajoutez {(50 - subtotal).toFixed(2)}€ pour bénéficier de la livraison gratuite
                  </div>
                )}
                
                <div className="border-t pt-4">
                  <div className="flex justify-between font-semibold text-lg">
                    <span>Total</span>
                    <span data-testid="text-total">{total.toFixed(2)}€</span>
                  </div>
                </div>

                <Button className="w-full" size="lg" onClick={handleCheckout} data-testid="button-checkout">
                  Passer la commande
                </Button>
                
                <Link href="/products">
                  <Button variant="outline" className="w-full" onClick={handleContinueShopping} data-testid="button-continue-shopping-cart">
                    Continuer mes achats
                  </Button>
                </Link>

                {/* Trust Badges */}
                <div className="pt-4 space-y-2 text-sm text-center text-muted-foreground">
                  <div className="flex items-center justify-center gap-2">
                    <span>🔒</span>
                    <span>Paiement sécurisé</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <span>📦</span>
                    <span>Livraison sous 2-3 jours</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <span>↩️</span>
                    <span>Retour gratuit 30 jours</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}