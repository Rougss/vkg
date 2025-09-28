import HeroSection from "@/components/HeroSection";
import CategoryShowcase from "@/components/CategoryShowcase";
import ProductGrid from "@/components/ProductGrid";
import { useState } from "react";
import { type Product } from "@/components/ProductCard";
import prayerBeadsImage from "@assets/generated_images/Prayer_beads_product_photo_10277461.png";
import mistBottleImage from "@assets/generated_images/Aromatic_mist_bottle_f983e26e.png";
import incenseImage from "@assets/generated_images/Incense_sticks_bundle_f9fdc0b3.png";

export default function HomePage() {
  // todo: remove mock functionality
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const featuredProducts: Product[] = [
    {
      id: "1",
      name: "Perles de Rein Traditionnelles en Pierres Naturelles",
      price: 45.99,
      originalPrice: 59.99,
      image: prayerBeadsImage,
      category: "Perles de Rein",
      isNew: true,
      description: "Perles artisanales en pierres naturelles, parfaites pour la méditation et le bien-être spirituel."
    },
    {
      id: "2",
      name: "Brume Apaisante Rose & Lavande",
      price: 32.50,
      image: mistBottleImage,
      category: "Brumes",
      description: "Brume aromatique aux essences florales pour une ambiance relaxante."
    },
    {
      id: "3",
      name: "Encens Premium Bois de Santal",
      price: 28.99,
      originalPrice: 35.99,
      image: incenseImage,
      category: "Encens",
      description: "Encens artisanal au bois de santal pour vos moments de méditation."
    },
    {
      id: "4",
      name: "Perles Améthyste Véritable",
      price: 52.00,
      image: prayerBeadsImage,
      category: "Perles de Rein",
      description: "Perles en améthyste authentique pour un bien-être optimal."
    }
  ];

  const handleAddToCart = (product: Product) => {
    setCartItems(prev => [...prev, product]);
    console.log("Added to cart:", product.name);
  };

  const handleToggleFavorite = (productId: string) => {
    setFavorites(prev => {
      const newFavorites = new Set(prev);
      if (newFavorites.has(productId)) {
        newFavorites.delete(productId);
      } else {
        newFavorites.add(productId);
      }
      return newFavorites;
    });
    console.log("Toggled favorite:", productId);
  };

  return (
    <main className="min-h-screen">
      <HeroSection />
      
      <CategoryShowcase />
      
      <ProductGrid
        products={featuredProducts}
        title="Produits Vedettes"
        showFilters={false}
        onAddToCart={handleAddToCart}
        onToggleFavorite={handleToggleFavorite}
      />

      {/* Trust Section */}
      <section className="py-16 bg-muted/20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">🚚</span>
              </div>
              <h3 className="font-semibold text-lg">Livraison Gratuite</h3>
              <p className="text-muted-foreground">
                Livraison gratuite dès 50€ d'achat partout en France
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">✨</span>
              </div>
              <h3 className="font-semibold text-lg">Qualité Premium</h3>
              <p className="text-muted-foreground">
                Produits artisanaux sélectionnés avec soin pour leur authenticité
              </p>
            </div>
            <div className="space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <span className="text-2xl">💫</span>
              </div>
              <h3 className="font-semibold text-lg">Satisfaction Garantie</h3>
              <p className="text-muted-foreground">
                Retour gratuit sous 30 jours si vous n'êtes pas satisfait
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}