
import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Bitcoin } from "lucide-react";
import { toast } from "sonner";

interface BitcoinPaymentModalProps {
  open: boolean;
  onClose: () => void;
  propertyTitle: string;
  propertyPrice: number;
}

const BitcoinPaymentModal = ({
  open,
  onClose,
  propertyTitle,
  propertyPrice,
}: BitcoinPaymentModalProps) => {
  const [bitcoinAddress] = useState("bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq");
  const [btcAmount] = useState(0.5); // This would be calculated based on current BTC/USD rate

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(bitcoinAddress);
    toast.success("Bitcoin address copied to clipboard");
  };

  return (
    <Dialog open={open} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-luxury-navy">
            <Bitcoin className="h-5 w-5 text-luxury-gold" />
            Bitcoin Payment Request
          </DialogTitle>
          <DialogDescription>
            For {propertyTitle}
          </DialogDescription>
        </DialogHeader>
        
        <div className="py-4">
          <div className="space-y-4">
            <div className="text-center p-4 bg-luxury-cream rounded-lg">
              <div className="text-sm text-gray-600 mb-1">Deposit Amount</div>
              <div className="font-semibold text-2xl text-luxury-navy">
                {btcAmount} BTC
              </div>
              <div className="text-sm text-gray-500 mt-1">
                ≈ ${new Intl.NumberFormat().format(propertyPrice * 0.1)}
              </div>
              <div className="text-xs text-gray-500 mt-2">
                (10% property deposit)
              </div>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium">Send Bitcoin to this address:</label>
              <div className="flex">
                <div className="bg-gray-100 p-3 flex-1 rounded-l-md text-sm font-mono overflow-x-auto whitespace-nowrap">
                  {bitcoinAddress}
                </div>
                <Button 
                  onClick={handleCopyAddress} 
                  className="rounded-l-none bg-luxury-navy hover:bg-luxury-gold hover:text-luxury-navy"
                >
                  Copy
                </Button>
              </div>
              <p className="text-xs text-gray-500">
                * Please send exactly {btcAmount} BTC to complete your deposit
              </p>
            </div>
            
            <div className="bg-amber-50 border border-amber-200 p-3 rounded-md">
              <h4 className="text-amber-800 font-medium text-sm">Important</h4>
              <p className="text-xs text-amber-700 mt-1">
                After sending your Bitcoin, please contact our office with your transaction ID to confirm your payment. 
                For your privacy and security, no personal information is stored with this transaction.
              </p>
            </div>
          </div>
        </div>
        
        <div className="flex justify-between gap-4 mt-2">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button 
            className="bg-luxury-gold text-luxury-navy hover:bg-luxury-navy hover:text-white"
            onClick={() => {
              toast.success("Thank you! Our team will contact you shortly to confirm your deposit");
              onClose();
            }}
          >
            I've sent the payment
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default BitcoinPaymentModal;
