import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Info, ArrowRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

const CryptoSwapConfirm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { fromCrypto, toCrypto, fromAmount, toAmount } = location.state || {};

  if (!fromCrypto || !toCrypto) {
    navigate("/crypto-swap");
    return null;
  }

  const networkFee = "0.50";

  const handleConfirm = () => {
    navigate("/crypto-swap-success", { state: { fromCrypto, toCrypto, fromAmount, toAmount } });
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
            <h1 className="text-3xl font-bold">Confirm Swap</h1>
            <p className="text-muted-foreground">Review your swap details</p>
          </div>
        </div>

        {/* Swap Details */}
        <Card className="glass-card mb-6 animate-slide-up">
          <CardHeader>
            <CardTitle>Swap Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {/* From/To Display */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1 p-4 rounded-lg bg-secondary/30">
                <div className="flex items-center gap-3 mb-2">
                  <img src={fromCrypto.logo} alt={fromCrypto.symbol} className="h-10 w-10" />
                  <div>
                    <p className="font-semibold">{fromCrypto.name}</p>
                    <p className="text-sm text-muted-foreground">{fromCrypto.symbol}</p>
                  </div>
                </div>
                <p className="text-2xl font-bold">{fromAmount}</p>
              </div>

              <div className="rounded-full bg-primary/10 p-2">
                <ArrowRight className="h-5 w-5 text-primary" />
              </div>

              <div className="flex-1 p-4 rounded-lg bg-secondary/30">
                <div className="flex items-center gap-3 mb-2">
                  <img src={toCrypto.logo} alt={toCrypto.symbol} className="h-10 w-10" />
                  <div>
                    <p className="font-semibold">{toCrypto.name}</p>
                    <p className="text-sm text-muted-foreground">{toCrypto.symbol}</p>
                  </div>
                </div>
                <p className="text-2xl font-bold">{toAmount}</p>
              </div>
            </div>

            <Separator />

            {/* Rate and Fees */}
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Exchange Rate</span>
                <span className="font-semibold">
                  1 {fromCrypto.symbol} = {(fromCrypto.price / toCrypto.price).toFixed(4)} {toCrypto.symbol}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Network Fee</span>
                <span className="font-semibold">${networkFee}</span>
              </div>
            </div>

            <div className="flex items-start gap-2 p-3 rounded-lg bg-primary/10 border border-primary/20">
              <Info className="h-5 w-5 text-primary mt-0.5 flex-shrink-0" />
              <p className="text-sm text-muted-foreground">
                Your swap will be processed immediately. The exchanged crypto will be available in your wallet instantly.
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
            Confirm Swap
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CryptoSwapConfirm;
