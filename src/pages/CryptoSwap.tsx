import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowUpDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import btcLogo from "@/assets/crypto/btc.svg";
import ethLogo from "@/assets/crypto/eth.svg";
import usdtLogo from "@/assets/crypto/usdt.svg";
import bnbLogo from "@/assets/crypto/bnb.svg";

const CryptoSwap = () => {
  const navigate = useNavigate();
  const [fromCrypto, setFromCrypto] = useState("BTC");
  const [toCrypto, setToCrypto] = useState("ETH");
  const [fromAmount, setFromAmount] = useState("");

  const cryptoOptions = [
    { symbol: "BTC", name: "Bitcoin", price: 43256.78, logo: btcLogo, balance: "0.042" },
    { symbol: "ETH", name: "Ethereum", price: 2284.50, logo: ethLogo, balance: "1.250" },
    { symbol: "USDT", name: "Tether", price: 1.00, logo: usdtLogo, balance: "5420.00" },
    { symbol: "BNB", name: "Binance Coin", price: 308.42, logo: bnbLogo, balance: "3.180" },
  ];

  const fromCryptoData = cryptoOptions.find(c => c.symbol === fromCrypto);
  const toCryptoData = cryptoOptions.find(c => c.symbol === toCrypto);

  const calculateToAmount = () => {
    if (!fromAmount || !fromCryptoData || !toCryptoData) return "0.00";
    const fromValue = parseFloat(fromAmount) * fromCryptoData.price;
    const toAmount = fromValue / toCryptoData.price;
    return toAmount.toFixed(6);
  };

  const handleSwap = () => {
    const temp = fromCrypto;
    setFromCrypto(toCrypto);
    setToCrypto(temp);
  };

  const handleContinue = () => {
    if (fromCrypto && toCrypto && fromAmount && fromCryptoData && toCryptoData) {
      navigate("/crypto-swap-confirm", { 
        state: { 
          fromCrypto: fromCryptoData,
          toCrypto: toCryptoData,
          fromAmount: fromAmount,
          toAmount: calculateToAmount()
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
            <h1 className="text-3xl font-bold">Swap Crypto</h1>
            <p className="text-muted-foreground">Exchange one cryptocurrency for another</p>
          </div>
        </div>

        {/* Swap Card */}
        <Card className="glass-card mb-6 animate-slide-up">
          <CardHeader>
            <CardTitle>Swap Details</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* From */}
            <div className="space-y-2">
              <label className="text-sm font-medium">From</label>
              <div className="flex gap-2">
                <select
                  value={fromCrypto}
                  onChange={(e) => setFromCrypto(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-lg bg-secondary border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {cryptoOptions.map(crypto => (
                    <option key={crypto.symbol} value={crypto.symbol}>
                      {crypto.symbol} - {crypto.name}
                    </option>
                  ))}
                </select>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={fromAmount}
                  onChange={(e) => setFromAmount(e.target.value)}
                  className="flex-1 text-lg"
                />
              </div>
              {fromCryptoData && (
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Available: {fromCryptoData.balance} {fromCrypto}</span>
                  <button
                    onClick={() => setFromAmount(fromCryptoData.balance)}
                    className="text-primary hover:underline"
                  >
                    Max
                  </button>
                </div>
              )}
            </div>

            {/* Swap Button */}
            <div className="flex justify-center">
              <Button
                variant="outline"
                size="icon"
                className="rounded-full"
                onClick={handleSwap}
              >
                <ArrowUpDown className="h-4 w-4" />
              </Button>
            </div>

            {/* To */}
            <div className="space-y-2">
              <label className="text-sm font-medium">To</label>
              <div className="flex gap-2">
                <select
                  value={toCrypto}
                  onChange={(e) => setToCrypto(e.target.value)}
                  className="flex-1 px-4 py-3 rounded-lg bg-secondary border border-border focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {cryptoOptions.map(crypto => (
                    <option key={crypto.symbol} value={crypto.symbol}>
                      {crypto.symbol} - {crypto.name}
                    </option>
                  ))}
                </select>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={calculateToAmount()}
                  readOnly
                  className="flex-1 text-lg bg-secondary/50"
                />
              </div>
            </div>

            {/* Rate Info */}
            {fromAmount && fromCryptoData && toCryptoData && (
              <div className="p-4 rounded-lg bg-secondary/50">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Exchange Rate</span>
                  <span className="font-semibold">
                    1 {fromCrypto} = {(fromCryptoData.price / toCryptoData.price).toFixed(4)} {toCrypto}
                  </span>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Continue Button */}
        <Button
          className="w-full gradient-primary hover:opacity-90 animate-slide-up"
          style={{ animationDelay: "0.1s" }}
          disabled={!fromCrypto || !toCrypto || !fromAmount}
          onClick={handleContinue}
        >
          Continue
        </Button>
      </div>
    </div>
  );
};

export default CryptoSwap;
