import { Link } from "wouter";
import { Heart, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Newsletter signup:", email);
    setEmail("");
  };

  const handleSocialClick = (platform: string) => {
    console.log("Social link clicked:", platform);
  };

  return (
    <footer className="bg-card border-t mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-serif font-bold text-sm">B</span>
              </div>
              <span className="font-serif text-xl font-semibold text-foreground">Boutique Baya</span>
            </div>
            <p className="text-muted-foreground leading-relaxed">
              Votre destination privilégiée pour des produits de bien-être authentiques et de qualité supérieure.
            </p>
            <div className="flex space-x-2">
              <Button 
                size="icon" 
                variant="ghost" 
                onClick={() => handleSocialClick("instagram")}
                data-testid="button-social-instagram"
              >
                <span className="sr-only">Instagram</span>
                📱
              </Button>
              <Button 
                size="icon" 
                variant="ghost"
                onClick={() => handleSocialClick("facebook")}
                data-testid="button-social-facebook"
              >
                <span className="sr-only">Facebook</span>
                📘
              </Button>
              <Button 
                size="icon" 
                variant="ghost"
                onClick={() => handleSocialClick("youtube")}
                data-testid="button-social-youtube"
              >
                <span className="sr-only">YouTube</span>
                📺
              </Button>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Navigation</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/products" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-products">
                  Tous nos produits
                </Link>
              </li>
              <li>
                <Link href="/category/perles-de-rein" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-perles">
                  Perles de Rein
                </Link>
              </li>
              <li>
                <Link href="/category/brumes" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-brumes">
                  Brumes Aromatiques
                </Link>
              </li>
              <li>
                <Link href="/category/encens" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-encens">
                  Encens Premium
                </Link>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Support</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-contact">
                  Nous contacter
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-shipping">
                  Livraison & Retours
                </Link>
              </li>
              <li>
                <Link href="/faq" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-faq">
                  FAQ
                </Link>
              </li>
              <li>
                <Link href="/care-guide" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-care">
                  Guide d'entretien
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter & Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Restez connecté</h3>
            <p className="text-muted-foreground text-sm">
              Recevez nos dernières nouvelles et offres exclusives
            </p>
            
            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <Input
                type="email"
                placeholder="Votre adresse email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                data-testid="input-newsletter"
              />
              <Button type="submit" className="w-full" size="sm" data-testid="button-newsletter">
                S'abonner
              </Button>
            </form>

            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4" />
                <span>contact@boutiquebaya.fr</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="w-4 h-4" />
                <span>+33 1 23 45 67 89</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="w-4 h-4" />
                <span>Paris, France</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-4 text-sm text-muted-foreground">
              <span>© 2024 Boutique Baya. Tous droits réservés.</span>
            </div>
            
            <div className="flex items-center space-x-4">
              <Link href="/privacy" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-privacy">
                Confidentialité
              </Link>
              <Link href="/terms" className="text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-footer-terms">
                Conditions
              </Link>
              <div className="flex items-center space-x-1 text-sm text-muted-foreground">
                <span>Fait avec</span>
                <Heart className="w-4 h-4 text-red-500" />
                <span>en France</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}