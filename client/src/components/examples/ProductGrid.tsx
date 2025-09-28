import ProductGrid from '../ProductGrid'
import prayerBeadsImage from '@assets/generated_images/Prayer_beads_product_photo_10277461.png'
import mistBottleImage from '@assets/generated_images/Aromatic_mist_bottle_f983e26e.png'
import incenseImage from '@assets/generated_images/Incense_sticks_bundle_f9fdc0b3.png'

export default function ProductGridExample() {
  // todo: remove mock functionality
  const mockProducts = [
    {
      id: "1",
      name: "Perles de Rein Traditionnelles",
      price: 45.99,
      originalPrice: 59.99,
      image: prayerBeadsImage,
      category: "Perles de Rein",
      isNew: true,
      description: "Perles artisanales en pierres naturelles"
    },
    {
      id: "2",
      name: "Brume Apaisante Rose",
      price: 32.50,
      image: mistBottleImage,
      category: "Brumes",
      description: "Brume aromatique aux essences florales"
    },
    {
      id: "3",
      name: "Encens Premium Santal",
      price: 28.99,
      originalPrice: 35.99,
      image: incenseImage,
      category: "Encens",
      description: "Encens artisanal au bois de santal"
    },
    {
      id: "4",
      name: "Perles Améthyste",
      price: 52.00,
      image: prayerBeadsImage,
      category: "Perles de Rein",
      description: "Perles en améthyste véritable"
    },
    {
      id: "5",
      name: "Brume Energisante",
      price: 29.99,
      image: mistBottleImage,
      category: "Brumes",
      isNew: true,
      description: "Mélange d'huiles essentielles revigorantes"
    },
    {
      id: "6",
      name: "Encens Jasmin",
      price: 24.50,
      image: incenseImage,
      category: "Encens",
      description: "Parfum délicat de fleurs de jasmin"
    }
  ];

  const handleAddToCart = (product: any) => {
    console.log("Added to cart:", product);
  };

  const handleToggleFavorite = (productId: string) => {
    console.log("Toggled favorite:", productId);
  };

  return (
    <ProductGrid 
      products={mockProducts}
      onAddToCart={handleAddToCart}
      onToggleFavorite={handleToggleFavorite}
      title="Notre Collection"
    />
  );
}