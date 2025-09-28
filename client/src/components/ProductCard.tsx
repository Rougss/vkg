import { useState } from "react";
import { Heart, Plus } from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "wouter";

export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  isNew?: boolean;
  isFavorite?: boolean;
  description?: string;
}

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
  onToggleFavorite?: (productId: string) => void;
}

export default function ProductCard({ product, onAddToCart, onToggleFavorite }: ProductCardProps) {
  const [isFavorite, setIsFavorite] = useState(product.isFavorite || false);
  const [isHovered, setIsHovered] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    onAddToCart?.(product);
    console.log("Added to cart:", product.name);
  };

  const handleToggleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    const newFavoriteState = !isFavorite;
    setIsFavorite(newFavoriteState);
    onToggleFavorite?.(product.id);
    console.log("Toggled favorite:", product.name, newFavoriteState);
  };

  const discountPercent = product.originalPrice 
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <Link href={`/product/${product.id}`}>
      <Card 
        className="group hover-elevate transition-all duration-300 overflow-hidden border-border/50"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        data-testid={`card-product-${product.id}`}
      >
        <div className="relative overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105"
            data-testid={`img-product-${product.id}`}
          />
          
          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-2">
            {product.isNew && (
              <Badge variant="secondary" className="bg-accent text-accent-foreground">
                Nouveau
              </Badge>
            )}
            {discountPercent > 0 && (
              <Badge variant="destructive">
                -{discountPercent}%
              </Badge>
            )}
          </div>

          {/* Favorite Button */}
          <Button
            size="icon"
            variant="ghost"
            className={`absolute top-3 right-3 transition-all duration-200 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            } bg-background/80 backdrop-blur hover:bg-background`}
            onClick={handleToggleFavorite}
            data-testid={`button-favorite-${product.id}`}
          >
            <Heart 
              className={`w-4 h-4 transition-colors ${
                isFavorite ? 'fill-red-500 text-red-500' : 'text-muted-foreground'
              }`} 
            />
          </Button>

          {/* Add to Cart Button - Appears on Hover */}
          <div className={`absolute bottom-3 left-3 right-3 transition-all duration-200 ${
            isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}>
            <Button 
              className="w-full bg-primary/90 hover:bg-primary text-primary-foreground backdrop-blur"
              onClick={handleAddToCart}
              data-testid={`button-add-cart-${product.id}`}
            >
              <Plus className="w-4 h-4 mr-2" />
              Ajouter au panier
            </Button>
          </div>
        </div>

        <CardContent className="p-4">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground" data-testid={`text-category-${product.id}`}>
              {product.category}
            </p>
            <h3 className="font-medium text-foreground line-clamp-2" data-testid={`text-name-${product.id}`}>
              {product.name}
            </h3>
            {product.description && (
              <p className="text-sm text-muted-foreground line-clamp-2">
                {product.description}
              </p>
            )}
          </div>
        </CardContent>

        <CardFooter className="p-4 pt-0">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-lg text-foreground" data-testid={`text-price-${product.id}`}>
                {product.price.toFixed(2)}€
              </span>
              {product.originalPrice && (
                <span className="text-sm text-muted-foreground line-through">
                  {product.originalPrice.toFixed(2)}€
                </span>
              )}
            </div>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}