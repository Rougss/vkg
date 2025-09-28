import { useState } from "react";
import ProductCard, { type Product } from "./ProductCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface ProductGridProps {
  products: Product[];
  onAddToCart?: (product: Product) => void;
  onToggleFavorite?: (productId: string) => void;
  title?: string;
  showFilters?: boolean;
}

export default function ProductGrid({ 
  products, 
  onAddToCart, 
  onToggleFavorite, 
  title = "Nos Produits",
  showFilters = true 
}: ProductGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<string>("name");

  // Get unique categories
  const categories = ["all", ...Array.from(new Set(products.map(p => p.category)))];

  // Filter and sort products
  const filteredProducts = products
    .filter(product => selectedCategory === "all" || product.category === selectedCategory)
    .sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return a.price - b.price;
        case "price-high":
          return b.price - a.price;
        case "name":
        default:
          return a.name.localeCompare(b.name);
      }
    });

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    console.log("Category selected:", category);
  };

  const handleSortChange = (sort: string) => {
    setSortBy(sort);
    console.log("Sort changed:", sort);
  };

  return (
    <section className="py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            {title}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Découvrez notre collection soigneusement sélectionnée de produits de bien-être authentiques
          </p>
        </div>

        {/* Filters */}
        {showFilters && (
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center mb-8">
            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => handleCategoryChange(category)}
                  data-testid={`button-category-${category}`}
                >
                  {category === "all" ? "Tous" : category}
                </Button>
              ))}
            </div>

            {/* Sort */}
            <div className="flex gap-2">
              <Button
                variant={sortBy === "name" ? "default" : "outline"}
                size="sm"
                onClick={() => handleSortChange("name")}
                data-testid="button-sort-name"
              >
                Nom
              </Button>
              <Button
                variant={sortBy === "price-low" ? "default" : "outline"}
                size="sm"
                onClick={() => handleSortChange("price-low")}
                data-testid="button-sort-price-low"
              >
                Prix ↑
              </Button>
              <Button
                variant={sortBy === "price-high" ? "default" : "outline"}
                size="sm"
                onClick={() => handleSortChange("price-high")}
                data-testid="button-sort-price-high"
              >
                Prix ↓
              </Button>
            </div>
          </div>
        )}

        {/* Results Count */}
        <div className="mb-6">
          <Badge variant="secondary" data-testid="badge-results-count">
            {filteredProducts.length} produit{filteredProducts.length !== 1 ? 's' : ''}
          </Badge>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={onAddToCart}
                onToggleFavorite={onToggleFavorite}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground text-lg">
              Aucun produit trouvé dans cette catégorie.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}