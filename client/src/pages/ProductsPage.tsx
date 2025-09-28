import { useState } from "react";
import ProductGrid from "@/components/ProductGrid";
import { type Product } from "@/components/ProductCard";
import prayerBeadsImage from "@assets/generated_images/Prayer_beads_product_photo_10277461.png";
import mistBottleImage from "@assets/generated_images/Aromatic_mist_bottle_f983e26e.png";
import incenseImage from "@assets/generated_images/Incense_sticks_bundle_f9fdc0b3.png";

export default function ProductsPage() {
  // todo: remove mock functionality
  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());

  const allProducts: Product[] = [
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
    },
    {
      id: "5",
      name: "Brume Énergisante Eucalyptus",
      price: 29.99,
      image: mistBottleImage,
      category: "Brumes",
      isNew: true,
      description: "Mélange d'huiles essentielles revigorantes pour dynamiser votre journée."
    },
    {
      id: "6",
      name: "Encens Fleur de Jasmin",
      price: 24.50,
      image: incenseImage,
      category: "Encens",
      description: "Parfum délicat de fleurs de jasmin pour une détente profonde."
    },
    {
      id: "7",
      name: "Perles Quartz Rose",
      price: 48.50,
      image: prayerBeadsImage,
      category: "Perles de Rein",
      description: "Perles en quartz rose pour l'amour de soi et la compassion."
    },
    {
      id: "8",
      name: "Brume Purifiante Sauge Blanche",
      price: 35.00,
      image: mistBottleImage,
      category: "Brumes",
      description: "Brume purifiante à la sauge blanche pour nettoyer les énergies."
    },
    {
      id: "9",
      name: "Encens Myrrhe Authentique",
      price: 31.99,
      originalPrice: 39.99,
      image: incenseImage,
      category: "Encens",
      description: "Encens de myrrhe pure pour les rituels spirituels."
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
    <main className="min-h-screen pt-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-4">
            Tous nos Produits
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Explorez notre collection complète de produits de bien-être artisanaux
          </p>
        </div>
      </div>
      
      <ProductGrid
        products={allProducts}
        title=""
        showFilters={true}
        onAddToCart={handleAddToCart}
        onToggleFavorite={handleToggleFavorite}
      />
    </main>
  );
}