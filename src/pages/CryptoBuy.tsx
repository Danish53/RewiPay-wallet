import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import btcLogo from "@/assets/crypto/btc.svg";
import ethLogo from "@/assets/crypto/eth.svg";
import usdtLogo from "@/assets/crypto/usdt.svg";
import bnbLogo from "@/assets/crypto/bnb.svg";
import solLogo from "@/assets/crypto/sol.svg";
import adaLogo from "@/assets/crypto/ada.svg";

const CryptoBuy = () => {
  const navigate = useNavigate();
  const [selectedCrypto, setSelectedCrypto] = useState("");
  const [amount, setAmount] = useState("");

  const cryptoOptions = [
    { symbol: "BTC", name: "Bitcoin", price: "$43,256.78", change: "+2.45%", logo: btcLogo, trend: "up" },
    { symbol: "ETH", name: "Ethereum", price: "$2,284.50", change: "+1.82%", logo: ethLogo, trend: "up" },
    { symbol: "USDT", name: "Tether", price: "$1.00", change: "0.00%", logo: usdtLogo, trend: "neutral" },
    { symbol: "BNB", name: "Binance Coin", price: "$308.42", change: "-0.87%", logo: bnbLogo, trend: "down" },
    { symbol: "SOL", name: "Solana", price: "$98.42", change: "+5.23%", logo: solLogo, trend: "up" },
    { symbol: "ADA", name: "Cardano", price: "$0.52", change: "+3.15%", logo: adaLogo, trend: "up" },
  ];

  const handleContinue = () => {
    const crypto = cryptoOptions.find(c => c.symbol === selectedCrypto);
    if (selectedCrypto && amount && crypto) {
      navigate("/crypto-buy-confirm", { 
        state: { 
          crypto: crypto,
          amount: amount,
          total: (parseFloat(amount) * parseFloat(crypto.price.replace(/[$,]/g, ""))).toFixed(2)
        } 
      });
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="container max-w-2xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8 animate-fade-in">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/dashboard/crypto")}
            className="rounded-full"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">Buy Crypto</h1>
            <p className="text-muted-foreground">Select cryptocurrency to purchase</p>
          </div>
        </div>

        {/* Select Crypto */}
        <Card className="glass-card mb-6 animate-slide-up">
          <CardHeader>
            <CardTitle>Select Cryptocurrency</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {cryptoOptions.map((crypto) => (
              <div
                key={crypto.symbol}
                onClick={() => setSelectedCrypto(crypto.symbol)}
                className={`flex items-center justify-between p-4 rounded-lg cursor-pointer transition-all ${
                  selectedCrypto === crypto.symbol
                    ? "bg-primary/20 border-2 border-primary"
                    : "bg-secondary/30 hover:bg-secondary/50 border-2 border-transparent"
                }`}
              >
                <div className="flex items-center gap-4">
                  <img src={crypto.logo} alt={crypto.symbol} className="h-10 w-10" />
                  <div>
                    <p className="font-semibold">{crypto.name}</p>
                    <p className="text-sm text-muted-foreground">{crypto.symbol}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{crypto.price}</p>
                  <div className="flex items-center justify-end gap-1">
                    {crypto.trend === "up" && <TrendingUp className="h-3 w-3 text-accent" />}
                    {crypto.trend === "down" && <TrendingDown className="h-3 w-3 text-destructive" />}
                    <span className={`text-sm ${crypto.trend === "up" ? "text-accent" : crypto.trend === "down" ? "text-destructive" : "text-muted-foreground"}`}>
                      {crypto.change}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Amount Input */}
        <Card className="glass-card mb-6 animate-slide-up" style={{ animationDelay: "0.1s" }}>
          <CardHeader>
            <CardTitle>Enter Amount</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="amount">Amount in USD</Label>
              <Input
                id="amount"
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="text-lg"
              />
            </div>
            {selectedCrypto && amount && (
              <div className="p-4 rounded-lg bg-secondary/50">
                <p className="text-sm text-muted-foreground mb-1">You will receive</p>
                <p className="text-2xl font-bold">
                  {(parseFloat(amount) / parseFloat(cryptoOptions.find(c => c.symbol === selectedCrypto)?.price.replace(/[$,]/g, "") || "1")).toFixed(6)} {selectedCrypto}
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Continue Button */}
        <Button
          className="w-full gradient-primary hover:opacity-90 animate-slide-up"
          style={{ animationDelay: "0.2s" }}
          disabled={!selectedCrypto || !amount}
          onClick={handleContinue}
        >
          Continue
        </Button>
      </div>
    </div>
  );
};

export default CryptoBuy;
