import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { QrCode } from "lucide-react";

interface QRCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderId: number;
}

export function QRCodeModal({ isOpen, onClose, orderId }: QRCodeModalProps) {
  // Générer un QR code factice pour la démonstration
  const qrCodeData = `EASYSNACK-ORDER-${orderId}-${Date.now()}`;
  
  // URL d'un générateur de QR code en ligne pour la démonstration
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrCodeData)}`;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <QrCode className="h-5 w-5" />
            QR Code de la commande #{orderId}
          </DialogTitle>
          <DialogDescription>
            Présentez ce QR code au distributeur pour récupérer votre commande.
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex flex-col items-center space-y-4 py-4">
          <div className="bg-white p-4 rounded-lg border-2 border-dashed border-gray-300">
            <img 
              src={qrCodeUrl} 
              alt={`QR Code pour la commande ${orderId}`}
              className="w-48 h-48"
            />
          </div>
          
          <div className="text-center space-y-2">
            <p className="text-sm text-gray-600">
              Code de commande: <span className="font-mono font-semibold">{qrCodeData}</span>
            </p>
            <p className="text-xs text-gray-500">
              Valable pendant 24h
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}