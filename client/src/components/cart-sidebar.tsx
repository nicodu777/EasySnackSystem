import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useCart } from "@/hooks/useCart";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Minus, Plus, X, Lock } from "lucide-react";

export function CartSidebar() {
  const { cartItems, isCartOpen, toggleCart, updateQuantity, removeFromCart, clearCart } = useCart();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const createOrderMutation = useMutation({
    mutationFn: async (items: Array<{ productId: number; quantity: number }>) => {
      const response = await apiRequest("POST", "/api/orders", { items });
      return response.json();
    },
    onSuccess: (order) => {
      clearCart();
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
      toast({
        title: "Commande créée !",
        description: `Votre commande #${order.id} a été créée avec succès.`,
      });
      toggleCart();
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Erreur",
        description: "Impossible de créer la commande. Veuillez réessayer.",
        variant: "destructive",
      });
    },
  });

  const totalAmount = cartItems.reduce(
    (total, item) => total + parseFloat(item.product.price) * item.quantity,
    0
  );

  const handleCheckout = () => {
    if (cartItems.length === 0) return;

    const orderItems = cartItems.map(item => ({
      productId: item.productId,
      quantity: item.quantity,
    }));

    createOrderMutation.mutate(orderItems);
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={toggleCart}>
      <SheetContent className="w-full max-w-md">
        <SheetHeader>
          <SheetTitle className="flex items-center justify-between">
            Mon Panier
            <Badge variant="outline" className="ml-2">
              {cartItems.reduce((total, item) => total + item.quantity, 0)} articles
            </Badge>
          </SheetTitle>
        </SheetHeader>
        
        <div className="flex flex-col h-full">
          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto py-6">
            {cartItems.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500">Votre panier est vide</p>
                <Button 
                  onClick={toggleCart}
                  className="mt-4 bg-primary hover:bg-primary/90"
                >
                  Continuer les achats
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.productId}
                    className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg"
                  >
                    <img
                      src={item.product.imageUrl || "https://images.unsplash.com/photo-1566478989037-eec170784d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=80&h=80"}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-semibold text-neutral">{item.product.name}</h3>
                      <p className="text-gray-600">{parseFloat(item.product.price).toFixed(2)}€</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                        className="w-8 h-8 p-0"
                      >
                        <Minus className="h-3 w-3" />
                      </Button>
                      <span className="w-8 text-center font-semibold">{item.quantity}</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                        className="w-8 h-8 p-0"
                        disabled={item.quantity >= item.product.stock}
                      >
                        <Plus className="h-3 w-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFromCart(item.productId)}
                        className="w-8 h-8 p-0 text-gray-500 hover:text-red-500"
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          
          {/* Cart Footer */}
          {cartItems.length > 0 && (
            <div className="border-t pt-6 mt-auto">
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg font-semibold text-neutral">Total</span>
                <span className="text-2xl font-bold text-primary">
                  {totalAmount.toFixed(2)}€
                </span>
              </div>
              <Button
                onClick={handleCheckout}
                disabled={createOrderMutation.isPending}
                className="w-full bg-primary hover:bg-primary/90 py-4 text-lg font-semibold"
              >
                <Lock className="mr-2 h-5 w-5" />
                {createOrderMutation.isPending ? "Traitement..." : "Passer la commande"}
              </Button>
              <p className="text-xs text-gray-500 text-center mt-2">
                Paiement sécurisé • Récupération immédiate
              </p>
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
