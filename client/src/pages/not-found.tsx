import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  const handleHomeClick = () => {
    console.log("Returning to home from 404");
  };

  const handleSearchClick = () => {
    console.log("Search clicked from 404");
  };

  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-md mx-auto">
          {/* 404 Icon */}
          <div className="mb-8">
            <div className="w-32 h-32 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <span className="text-6xl font-serif text-primary">404</span>
            </div>
          </div>

          {/* Error Message */}
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Page introuvable
          </h1>
          <p className="text-muted-foreground mb-8 leading-relaxed">
            Désolé, la page que vous recherchez n'existe pas ou a été déplacée. 
            Explorez notre collection de produits de bien-être ou retournez à l'accueil.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/">
              <Button onClick={handleHomeClick} data-testid="button-home">
                <Home className="w-4 h-4 mr-2" />
                Retour à l'accueil
              </Button>
            </Link>
            <Link href="/products">
              <Button variant="outline" onClick={handleSearchClick} data-testid="button-products">
                <Search className="w-4 h-4 mr-2" />
                Voir nos produits
              </Button>
            </Link>
          </div>

          {/* Suggestions */}
          <div className="mt-12 pt-8 border-t">
            <h2 className="font-semibold text-foreground mb-4">Pages populaires</h2>
            <div className="flex flex-col space-y-2 text-sm">
              <Link href="/category/perles-de-rein" className="text-muted-foreground hover:text-primary transition-colors">
                Perles de Rein
              </Link>
              <Link href="/category/brumes" className="text-muted-foreground hover:text-primary transition-colors">
                Brumes Aromatiques
              </Link>
              <Link href="/category/encens" className="text-muted-foreground hover:text-primary transition-colors">
                Encens Premium
              </Link>
              <Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">
                À propos de nous
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}