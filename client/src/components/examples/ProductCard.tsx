import ProductCard from '../ProductCard'
import prayerBeadsImage from '@assets/generated_images/Prayer_beads_product_photo_10277461.png'

export default function ProductCardExample() {
  const mockProduct = {
    id: "1",
    name: "Perles de Rein Traditionnelles en Pierres Naturelles",
    price: 45.99,
    originalPrice: 59.99,
    image: prayerBeadsImage,
    category: "Perles de Rein",
    isNew: true,
    description: "Perles artisanales en pierres naturelles, parfaites pour la méditation et le bien-être spirituel."
  };

  const handleAddToCart = (product: any) => {
    console.log("Added to cart:", product);
  };

  const handleToggleFavorite = (productId: string) => {
    console.log("Toggled favorite:", productId);
  };

  return (
    <div className="max-w-sm">
      <ProductCard 
        product={mockProduct} 
        onAddToCart={handleAddToCart}
        onToggleFavorite={handleToggleFavorite}
      />
    </div>
  );
}