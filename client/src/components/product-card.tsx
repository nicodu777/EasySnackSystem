import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useCart } from "@/hooks/useCart";
import { useToast } from "@/hooks/use-toast";
import { Plus, Check } from "lucide-react";
import { useState } from "react";
import type { Product } from "@shared/schema";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toast } = useToast();
  const [isAdding, setIsAdding] = useState(false);

  const getStockStatus = () => {
    if (product.stock === 0) {
      return { color: "bg-error", text: "Rupture" };
    } else if (product.stock <= 2) {
      return { color: "bg-warning", text: `${product.stock} en stock` };
    } else {
      return { color: "bg-success", text: `${product.stock} en stock` };
    }
  };

  const stockStatus = getStockStatus();
  const isOutOfStock = product.stock === 0;

  const handleAddToCart = () => {
    if (isOutOfStock) return;
    
    setIsAdding(true);
    addToCart(product);
    
    toast({
      title: "Produit ajouté",
      description: `${product.name} a été ajouté à votre panier`,
    });

    setTimeout(() => {
      setIsAdding(false);
    }, 1000);
  };

  // Default image for products without imageUrl
  const defaultImage = "https://images.unsplash.com/photo-1566478989037-eec170784d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300";

  return (
    <div className={`bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden ${isOutOfStock ? 'opacity-75' : ''}`}>
      <img
        src={product.imageUrl || defaultImage}
        alt={product.name}
        className="w-full h-48 object-cover"
        onError={(e) => {
          e.currentTarget.src = defaultImage;
        }}
      />
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-neutral">{product.name}</h3>
          <div className="flex items-center space-x-1">
            <div className={`w-3 h-3 ${stockStatus.color} rounded-full`}></div>
            <Badge variant="outline" className={`text-xs ${stockStatus.color} text-white border-none`}>
              {stockStatus.text}
            </Badge>
          </div>
        </div>
        
        {product.description && (
          <p className="text-gray-600 text-sm mb-3 line-clamp-2">
            {product.description}
          </p>
        )}
        
        <div className="flex justify-between items-center">
          <span className={`text-2xl font-bold ${isOutOfStock ? 'text-gray-400' : 'text-primary'}`}>
            {parseFloat(product.price).toFixed(2)}€
          </span>
          
          <Button
            onClick={handleAddToCart}
            disabled={isOutOfStock || isAdding}
            className={`${
              isOutOfStock 
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed' 
                : isAdding 
                  ? 'bg-success hover:bg-success' 
                  : 'bg-primary hover:bg-primary/90'
            } transition-colors`}
          >
            {isOutOfStock ? (
              <>
                <Plus className="mr-1 h-4 w-4" />
                Indisponible
              </>
            ) : isAdding ? (
              <>
                <Check className="mr-1 h-4 w-4" />
                Ajouté !
              </>
            ) : (
              <>
                <Plus className="mr-1 h-4 w-4" />
                Ajouter
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}