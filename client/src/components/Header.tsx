import { ShoppingBag, Search, Menu, User } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import CartIcon from "@/components/CartIcon";
import ThemeToggle from "@/components/ThemeToggle";

interface HeaderProps {
  cartItemsCount?: number;
}

export default function Header({ cartItemsCount = 0 }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Search triggered:", searchQuery);
  };

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="hover-elevate">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-serif font-bold text-sm">B</span>
              </div>
              <span className="font-serif text-xl font-semibold text-foreground">Boutique Baya</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/" className="text-foreground hover:text-primary transition-colors" data-testid="link-home">
              Accueil
            </Link>
            <Link href="/products" className="text-foreground hover:text-primary transition-colors" data-testid="link-products">
              Produits
            </Link>
            <Link href="/collections" className="text-foreground hover:text-primary transition-colors" data-testid="link-collections">
              Collections
            </Link>
            <Link href="/about" className="text-foreground hover:text-primary transition-colors" data-testid="link-about">
              À propos
            </Link>
          </nav>

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearch} className="hidden lg:flex items-center space-x-2 flex-1 max-w-md mx-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                type="search"
                placeholder="Rechercher des produits..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search"
              />
            </div>
          </form>

          {/* Right Actions */}
          <div className="flex items-center space-x-2">
            <ThemeToggle />
            <Button size="icon" variant="ghost" className="hidden md:flex" data-testid="button-account">
              <User className="w-5 h-5" />
            </Button>
            <CartIcon count={cartItemsCount} />
            
            {/* Mobile Menu Button */}
            <Button
              size="icon"
              variant="ghost"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              data-testid="button-menu"
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t py-4 space-y-4">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="flex items-center space-x-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                <Input
                  type="search"
                  placeholder="Rechercher..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                  data-testid="input-search-mobile"
                />
              </div>
            </form>
            
            {/* Mobile Navigation */}
            <nav className="flex flex-col space-y-2">
              <Link href="/" className="text-foreground hover:text-primary py-2" data-testid="link-home-mobile">
                Accueil
              </Link>
              <Link href="/products" className="text-foreground hover:text-primary py-2" data-testid="link-products-mobile">
                Produits
              </Link>
              <Link href="/collections" className="text-foreground hover:text-primary py-2" data-testid="link-collections-mobile">
                Collections
              </Link>
              <Link href="/about" className="text-foreground hover:text-primary py-2" data-testid="link-about-mobile">
                À propos
              </Link>
              <Link href="/account" className="text-foreground hover:text-primary py-2" data-testid="link-account-mobile">
                Mon compte
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}