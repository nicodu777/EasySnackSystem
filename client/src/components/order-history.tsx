import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { isUnauthorizedError } from "@/lib/authUtils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { QRCodeModal } from "@/components/qr-code-modal";
import { QrCode, Clock, CheckCircle, XCircle } from "lucide-react";
import type { OrderWithItems } from "@shared/schema";

export function OrderHistory() {
  const [selectedOrderId, setSelectedOrderId] = useState<number | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: orders, isLoading } = useQuery({
    queryKey: ["/api/orders"],
    retry: false,
  });

  if (isLoading) {
    return (
      <section id="orders" className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-neutral mb-8">Mes Commandes</h2>
          <div className="space-y-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-white rounded-2xl shadow-md p-6 animate-pulse">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <div className="h-4 bg-gray-300 rounded w-32 mb-2"></div>
                    <div className="h-3 bg-gray-300 rounded w-24"></div>
                  </div>
                  <div className="text-right">
                    <div className="h-6 bg-gray-300 rounded w-16 mb-2"></div>
                    <div className="h-4 bg-gray-300 rounded w-12"></div>
                  </div>
                </div>
                <div className="border-t pt-4">
                  <div className="h-3 bg-gray-300 rounded w-48 mb-2"></div>
                  <div className="h-3 bg-gray-300 rounded w-40"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Clock className="h-4 w-4" />;
      case "ready": return <QrCode className="h-4 w-4" />;
      case "completed": return <CheckCircle className="h-4 w-4" />;
      case "cancelled": return <XCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-warning";
      case "ready": return "bg-secondary";
      case "completed": return "bg-success";
      case "cancelled": return "bg-error";
      default: return "bg-gray-500";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "pending": return "En attente";
      case "ready": return "Prête";
      case "completed": return "Récupérée";
      case "cancelled": return "Annulée";
      default: return status;
    }
  };

  return (
    <section id="orders" className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-neutral mb-8">Mes Commandes</h2>
        
        {!orders || (orders as OrderWithItems[]).length === 0 ? (
          <Card>
            <CardContent className="text-center py-12">
              <p className="text-gray-500 mb-4">Vous n'avez pas encore passé de commande.</p>
              <Button 
                onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-primary hover:bg-primary/90"
              >
                Découvrir nos produits
              </Button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-6">
            {(orders as OrderWithItems[]).map((order: OrderWithItems) => (
              <Card key={order.id}>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-lg font-semibold text-neutral mb-1">
                        Commande #{order.id}
                      </h3>
                      <p className="text-gray-600">
                        {new Date(order.createdAt || new Date()).toLocaleString('fr-FR')}
                      </p>
                    </div>
                    <div className="text-right">
                      <Badge className={`${getStatusColor(order.status)} text-white mb-2`}>
                        <span className="flex items-center gap-1">
                          {getStatusIcon(order.status)}
                          {getStatusText(order.status)}
                        </span>
                      </Badge>
                      <p className="text-lg font-bold text-neutral mb-2">
                        {parseFloat(order.totalAmount).toFixed(2)}€
                      </p>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => setSelectedOrderId(order.id)}
                        className="flex items-center gap-2"
                      >
                        <QrCode className="h-4 w-4" />
                        QR Code
                      </Button>
                    </div>
                  </div>
                  
                  <div className="border-t pt-4">
                    {order.orderItems.map((item) => (
                      <div key={item.id} className="flex items-center justify-between py-2">
                        <div className="flex items-center space-x-3">
                          <img
                            src={item.product.imageUrl || "https://images.unsplash.com/photo-1566478989037-eec170784d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=40&h=40"}
                            alt={item.product.name}
                            className="w-10 h-10 rounded-lg object-cover"
                          />
                          <span className="text-neutral">
                            {item.quantity}x {item.product.name}
                          </span>
                        </div>
                        <span className="text-gray-600">
                          {(parseFloat(item.price) * item.quantity).toFixed(2)}€
                        </span>
                      </div>
                    ))}
                  </div>
                  
                  {order.status === "ready" && (
                    <div className="mt-4 p-3 bg-secondary/10 rounded-lg">
                      <p className="text-sm text-secondary font-medium flex items-center">
                        <QrCode className="mr-2 h-4 w-4" />
                        Votre commande est prête ! Scannez le QR code au distributeur A-3
                      </p>
                      {order.qrCode && (
                        <p className="text-xs text-gray-600 mt-1">
                          Code: {order.qrCode}
                        </p>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
        
        <QRCodeModal 
          isOpen={selectedOrderId !== null}
          onClose={() => setSelectedOrderId(null)}
          orderId={selectedOrderId || 0}
        />
      </div>
    </section>
  );
}
