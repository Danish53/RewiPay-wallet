import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const CryptoBuyConfirm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { crypto, amount, total } = location.state || {};

  if (!crypto) {
    navigate("/crypto-buy");
    return null;
  }

  const networkFee = "2.50";
  const finalTotal = (parseFloat(total) + parseFloat(networkFee)).toFixed(2);

  const handleConfirm = () => {
    navigate("/crypto-buy-success", { state: { crypto, amount, total: finalTotal } });
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8 animate-fade-in">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="rounded-full"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Confirm Purchase</h1>
            <p className="text-muted-foreground">Review your transaction details</p>
          </div>
        </div>

        {/* Transaction Details */}
        <Card className="glass-card mb-6 animate-slide-up">
          <CardHeader>
            <CardTitle>Transaction Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center gap-4 p-4 rounded-lg bg-secondary/30">
              <img src={crypto.logo} alt={crypto.symbol} className="h-12 w-12" />
              <div className="flex-1">
                <p className="font-semibold text-lg">{crypto.name}</p>
                <p className="text-sm text-muted-foreground">{crypto.symbol}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold">
                  {(parseFloat(amount) / parseFloat(crypto.price.replace(/[$,]/g, ""))).toFixed(6)}
                </p>
                <p className="text-sm text-muted-foreground">{crypto.symbol}</p>
              </div>
            </div>

            <Separator />

            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Purchase Amount</span>
                <span className="font-semibold">${amount}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Network Fee</span>
                <span className="font-semibold">${networkFee}</span>
              </div>
              <Separator />
              <div className="flex justify-between text-lg">
                <span className="font-semibold">Total</span>
                <span className="font-bold text-primary">${finalTotal}</span>
              </div>
            </div>

            <div className="flex items-start gap-2 p-3 rounded-lg bg-primary/10 border border-primary/20">
              <Info className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                Your purchase will be processed immediately. Funds will be available in your wallet within minutes.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex gap-4 animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <Button
            variant="outline"
            className="flex-1"
            onClick={() => navigate(-1)}
          >
            Cancel
          </Button>
          <Button
            className="flex-1 gradient-primary hover:opacity-90"
            onClick={handleConfirm}
          >
            Confirm Purchase
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CryptoBuyConfirm;
