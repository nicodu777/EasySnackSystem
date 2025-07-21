import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/useAuth";
import { useCart } from "@/hooks/useCart";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Cookie, ShoppingCart, User, LogOut, Settings } from "lucide-react";

export function Navbar() {
  const { user } = useAuth();
  const { cartItems, toggleCart } = useCart();
  const [location] = useLocation();

  const cartItemCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="flex items-center space-x-2">
            <Cookie className="h-8 w-8 text-primary" />
            <h1 className="text-xl font-bold text-neutral">EasySnack</h1>
          </Link>
          
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/#products" className="text-neutral hover:text-primary transition-colors">
              Produits
            </Link>
            <Link href="/#orders" className="text-neutral hover:text-primary transition-colors">
              Mes commandes
            </Link>
            {(user as any)?.isAdmin && (
              <Link href="/admin" className="text-neutral hover:text-primary transition-colors">
                Administration
              </Link>
            )}
          </div>

          <div className="flex items-center space-x-4">
            {/* Cart Icon with Badge */}
            <Button
              variant="ghost"
              size="sm"
              onClick={toggleCart}
              className="relative text-neutral hover:text-primary"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartItemCount > 0 && (
                <Badge className="absolute -top-2 -right-2 bg-primary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center p-0">
                  {cartItemCount}
                </Badge>
              )}
            </Button>
            
            {/* User Menu */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="flex items-center space-x-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={(user as any)?.profileImageUrl || ""} />
                    <AvatarFallback>
                      <User className="h-4 w-4" />
                    </AvatarFallback>
                  </Avatar>
                  <span className="hidden md:block">
                    {(user as any)?.firstName || (user as any)?.email}
                  </span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                {(user as any)?.isAdmin && (
                  <DropdownMenuItem asChild>
                    <Link href="/admin" className="flex items-center">
                      <Settings className="mr-2 h-4 w-4" />
                      Administration
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Déconnexion
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  );
}
