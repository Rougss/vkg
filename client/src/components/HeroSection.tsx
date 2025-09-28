import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import heroImage from "@assets/generated_images/Hero_lifestyle_wellness_products_53904c02.png";

export default function HeroSection() {
  const handleShopNow = () => {
    console.log("Shop now clicked");
  };

  const handleLearnMore = () => {
    console.log("Learn more clicked");
  };

  return (
    <section className="relative h-[70vh] min-h-[500px] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Collection de produits de bien-être élégants"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
          Boutique Baya
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed">
          Découvrez notre collection exclusive de perles de rein, brumes aromatiques et encens de qualité supérieure pour votre bien-être quotidien
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/products">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg"
              onClick={handleShopNow}
              data-testid="button-shop-now"
            >
              Découvrir la Collection
            </Button>
          </Link>
          <Link href="/about">
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white/30 bg-white/10 backdrop-blur text-white hover:bg-white/20 px-8 py-6 text-lg"
              onClick={handleLearnMore}
              data-testid="button-learn-more"
            >
              En savoir plus
            </Button>
          </Link>
        </div>

        {/* Trust Signals */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 text-white/80 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-white/60 rounded-full"></div>
            <span>Livraison gratuite dès 50€</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-white/60 rounded-full"></div>
            <span>Produits artisanaux de qualité</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-white/60 rounded-full"></div>
            <span>Satisfaction garantie</span>
          </div>
        </div>
      </div>
    </section>
  );
}