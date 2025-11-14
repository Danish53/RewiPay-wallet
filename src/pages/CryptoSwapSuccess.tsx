import { useNavigate, useLocation } from "react-router-dom";
import { CheckCircle2, Download, Share2, ArrowRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const CryptoSwapSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { fromCrypto, toCrypto, fromAmount, toAmount } = location.state || {};

  if (!fromCrypto || !toCrypto) {
    navigate("/dashboard/crypto");
    return null;
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="container max-w-md mx-auto">
        <Card className="glass-card text-center animate-scale-in">
          <CardContent className="pt-12 pb-8">
            <div className="mb-6 flex justify-center animate-scale-in" style={{ animationDelay: "0.1s" }}>
              <div className="rounded-full bg-accent/20 p-4">
                <CheckCircle2 className="h-16 w-16 text-accent" />
              </div>
            </div>

            <h1 className="text-3xl font-bold mb-3 animate-fade-in" style={{ animationDelay: "0.2s" }}>
              Swap Successful!
            </h1>
            <p className="text-muted-foreground mb-8 animate-fade-in" style={{ animationDelay: "0.3s" }}>
              Your crypto has been exchanged
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-center justify-center gap-4 animate-fade-in" style={{ animationDelay: "0.4s" }}>
                <div className="text-center">
                  <img src={fromCrypto.logo} alt={fromCrypto.symbol} className="h-12 w-12 mx-auto mb-2" />
                  <p className="text-lg font-bold">{fromAmount}</p>
                  <p className="text-sm text-muted-foreground">{fromCrypto.symbol}</p>
                </div>

                <div className="rounded-full bg-primary/10 p-2">
                  <ArrowRight className="h-5 w-5 text-primary" />
                </div>

                <div className="text-center">
                  <img src={toCrypto.logo} alt={toCrypto.symbol} className="h-12 w-12 mx-auto mb-2" />
                  <p className="text-lg font-bold">{toAmount}</p>
                  <p className="text-sm text-muted-foreground">{toCrypto.symbol}</p>
                </div>
              </div>

              <div className="p-4 rounded-lg bg-secondary/30 space-y-2 animate-fade-in" style={{ animationDelay: "0.5s" }}>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Exchange Rate</span>
                  <span className="font-semibold">
                    1 {fromCrypto.symbol} = {(fromCrypto.price / toCrypto.price).toFixed(4)} {toCrypto.symbol}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Transaction ID</span>
                  <span className="font-mono text-xs">TX{Math.random().toString(36).substr(2, 9).toUpperCase()}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Date</span>
                  <span>{new Date().toLocaleDateString()}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3 mb-6 animate-fade-in" style={{ animationDelay: "0.6s" }}>
              <Button variant="outline" className="flex-1">
                <Download className="h-4 w-4 mr-2" />
                Receipt
              </Button>
              <Button variant="outline" className="flex-1">
                <Share2 className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>

            <Button
              className="w-full gradient-primary hover:opacity-90 animate-fade-in"
              style={{ animationDelay: "0.7s" }}
              onClick={() => navigate("/dashboard/crypto")}
            >
              Back to Wallet
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default CryptoSwapSuccess;
