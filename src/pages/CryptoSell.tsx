import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import btcLogo from "@/assets/crypto/btc.svg";
import ethLogo from "@/assets/crypto/eth.svg";
import usdtLogo from "@/assets/crypto/usdt.svg";
import bnbLogo from "@/assets/crypto/bnb.svg";

const CryptoSell = () => {
  const navigate = useNavigate();
  const [selectedCrypto, setSelectedCrypto] = useState("");
  const [amount, setAmount] = useState("");

  const cryptoHoldings = [
    { symbol: "BTC", name: "Bitcoin", price: "$43,256.78", balance: "0.042", value: "$1,816.78", logo: btcLogo },
    { symbol: "ETH", name: "Ethereum", price: "$2,284.50", balance: "1.250", value: "$2,855.63", logo: ethLogo },
    { symbol: "USDT", name: "Tether", price: "$1.00", balance: "5,420.00", value: "$5,420.00", logo: usdtLogo },
    { symbol: "BNB", name: "Binance Coin", price: "$308.42", balance: "3.180", value: "$980.78", logo: bnbLogo },
  ];

  const handleContinue = () => {
    const crypto = cryptoHoldings.find(c => c.symbol === selectedCrypto);
    if (selectedCrypto && amount && crypto) {
      navigate("/crypto-sell-confirm", { 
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
            <h1 className="text-3xl font-bold">Sell Crypto</h1>
            <p className="text-muted-foreground">Select cryptocurrency to sell</p>
          </div>
        </div>

        {/* Select Crypto */}
        <Card className="glass-card mb-6 animate-slide-up">
          <CardHeader>
            <CardTitle>Your Assets</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {cryptoHoldings.map((crypto) => (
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
                    <p className="text-sm text-muted-foreground">{crypto.balance} {crypto.symbol}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold">{crypto.value}</p>
                  <p className="text-sm text-muted-foreground">{crypto.price}</p>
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
              <Label htmlFor="amount">Amount in {selectedCrypto || "Crypto"}</Label>
              <div className="flex gap-2">
                <Input
                  id="amount"
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="text-lg flex-1"
                />
                {selectedCrypto && (
                  <Button
                    variant="outline"
                    onClick={() => setAmount(cryptoHoldings.find(c => c.symbol === selectedCrypto)?.balance || "")}
                  >
                    Max
                  </Button>
                )}
              </div>
              {selectedCrypto && (
                <p className="text-sm text-muted-foreground">
                  Available: {cryptoHoldings.find(c => c.symbol === selectedCrypto)?.balance} {selectedCrypto}
                </p>
              )}
            </div>
            {selectedCrypto && amount && (
              <div className="p-4 rounded-lg bg-secondary/50">
                <p className="text-sm text-muted-foreground mb-1">You will receive</p>
                <p className="text-2xl font-bold">
                  ${(parseFloat(amount) * parseFloat(cryptoHoldings.find(c => c.symbol === selectedCrypto)?.price.replace(/[$,]/g, "") || "0")).toFixed(2)}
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

export default CryptoSell;
