import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "wouter";
import prayerBeadsImage from "@assets/generated_images/Prayer_beads_product_photo_10277461.png";
import mistBottleImage from "@assets/generated_images/Aromatic_mist_bottle_f983e26e.png";
import incenseImage from "@assets/generated_images/Incense_sticks_bundle_f9fdc0b3.png";

interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
  href: string;
  productsCount: number;
}

export default function CategoryShowcase() {
  // todo: remove mock functionality
  const categories: Category[] = [
    {
      id: "perles",
      name: "Perles de Rein",
      description: "Collection de perles traditionnelles en pierres naturelles pour la méditation et le bien-être spirituel",
      image: prayerBeadsImage,
      href: "/category/perles-de-rein",
      productsCount: 12
    },
    {
      id: "brumes",
      name: "Brumes Aromatiques", 
      description: "Brumes aux huiles essentielles pures pour purifier l'air et créer une ambiance apaisante",
      image: mistBottleImage,
      href: "/category/brumes",
      productsCount: 8
    },
    {
      id: "encens",
      name: "Encens Premium",
      description: "Encens artisanaux aux parfums authentiques pour vos moments de détente et de méditation",
      image: incenseImage,
      href: "/category/encens",
      productsCount: 15
    }
  ];

  const handleCategoryClick = (categoryName: string) => {
    console.log("Category clicked:", categoryName);
  };

  return (
    <section className="py-16 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Nos Collections
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Explorez nos trois univers de produits soigneusement sélectionnés pour votre bien-être quotidien
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category) => (
            <Link key={category.id} href={category.href}>
              <Card 
                className="group hover-elevate transition-all duration-300 overflow-hidden border-border/50 h-full"
                onClick={() => handleCategoryClick(category.name)}
                data-testid={`card-category-${category.id}`}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                    data-testid={`img-category-${category.id}`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  
                  {/* Category Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="bg-background/90 backdrop-blur text-foreground px-3 py-1 rounded-full text-sm font-medium">
                      {category.productsCount} produits
                    </span>
                  </div>

                  {/* Category Name Overlay */}
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-serif text-2xl font-bold text-white mb-2" data-testid={`text-category-name-${category.id}`}>
                      {category.name}
                    </h3>
                  </div>
                </div>

                <CardContent className="p-6">
                  <p className="text-muted-foreground leading-relaxed mb-4" data-testid={`text-category-description-${category.id}`}>
                    {category.description}
                  </p>
                  
                  <Button 
                    variant="outline" 
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                    data-testid={`button-explore-${category.id}`}
                  >
                    Explorer la collection
                  </Button>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <Link href="/products">
            <Button size="lg" className="px-8" data-testid="button-view-all">
              Voir tous nos produits
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}