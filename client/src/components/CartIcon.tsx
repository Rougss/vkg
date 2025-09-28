import { ShoppingBag } from "lucide-react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface CartIconProps {
  count: number;
}

export default function CartIcon({ count }: CartIconProps) {
  const handleCartClick = () => {
    console.log("Cart clicked, items:", count);
  };

  return (
    <Link href="/cart">
      <Button size="icon" variant="ghost" className="relative" onClick={handleCartClick} data-testid="button-cart">
        <ShoppingBag className="w-5 h-5" />
        {count > 0 && (
          <Badge
            variant="destructive"
            className="absolute -top-1 -right-1 h-5 w-5 rounded-full p-0 text-xs flex items-center justify-center"
            data-testid="badge-cart-count"
          >
            {count > 99 ? "99+" : count}
          </Badge>
        )}
      </Button>
    </Link>
  );
}