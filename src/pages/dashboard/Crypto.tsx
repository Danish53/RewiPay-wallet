import { TrendingUp, TrendingDown, ArrowUpDown, Wallet } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import btcLogo from "@/assets/crypto/btc.svg";
import ethLogo from "@/assets/crypto/eth.svg";
import usdtLogo from "@/assets/crypto/usdt.svg";
import bnbLogo from "@/assets/crypto/bnb.svg";
import solLogo from "@/assets/crypto/sol.svg";
import adaLogo from "@/assets/crypto/ada.svg";
import dogeLogo from "@/assets/crypto/doge.svg";

const Crypto = () => {
  const navigate = useNavigate();
  
  const cryptoAssets = [
    { symbol: "BTC", name: "Bitcoin", price: "$43,256.78", change: "+2.45%", balance: "0.042", value: "$1,816.78", trend: "up", logo: btcLogo },
    { symbol: "ETH", name: "Ethereum", price: "$2,284.50", change: "+1.82%", balance: "1.250", value: "$2,855.63", trend: "up", logo: ethLogo },
    { symbol: "USDT", name: "Tether", price: "$1.00", change: "0.00%", balance: "5,420.00", value: "$5,420.00", trend: "neutral", logo: usdtLogo },
    { symbol: "BNB", name: "Binance Coin", price: "$308.42", change: "-0.87%", balance: "3.180", value: "$980.78", trend: "down", logo: bnbLogo },
  ];

  const topCoins = [
    { symbol: "SOL", name: "Solana", price: "$98.42", change: "+5.23%", logo: solLogo },
    { symbol: "ADA", name: "Cardano", price: "$0.52", change: "+3.15%", logo: adaLogo },
    { symbol: "DOGE", name: "Dogecoin", price: "$0.08", change: "-1.24%", logo: dogeLogo },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 animate-fade-in">
          <div>
            <h1 className="text-3xl font-bold mb-2">Crypto Wallet</h1>
            <p className="text-muted-foreground">Buy, sell, and manage your cryptocurrency</p>
          </div>
          <div className="flex gap-3">
            <Button className="gradient-primary hover:opacity-90" onClick={() => navigate("/crypto-buy")}>
              Buy Crypto
            </Button>
            <Button variant="outline" className="border-primary/30" onClick={() => navigate("/crypto-sell")}>
              Sell Crypto
            </Button>
          </div>
        </div>

        {/* Portfolio Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="glass-card border-primary/20 animate-slide-up">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Wallet className="h-4 w-4" />
                Total Portfolio Value
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2">$11,073.19</div>
              <div className="flex items-center gap-2 text-accent">
                <TrendingUp className="h-4 w-4" />
                <span className="text-sm">+8.42% this month</span>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card animate-slide-up" style={{ animationDelay: "0.1s" }}>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">24h Change</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2 text-accent">+$287.45</div>
              <p className="text-sm text-muted-foreground">+2.67% increase</p>
            </CardContent>
          </Card>

          <Card className="glass-card animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">Holdings</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2">4 Assets</div>
              <p className="text-sm text-muted-foreground">Across 3 networks</p>
            </CardContent>
          </Card>
        </div>

        {/* Your Assets */}
        <Card className="glass-card animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <CardHeader>
            <CardTitle>Your Assets</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {cryptoAssets.map((asset, index) => (
                <div
                  key={asset.symbol}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0 p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <img src={asset.logo} alt={asset.symbol} className="h-12 w-12" />
                    <div>
                      <p className="font-semibold text-base sm:text-sm">{asset.name}</p>
                      <p className="text-sm text-muted-foreground">{asset.balance} {asset.symbol}</p>
                    </div>
                  </div>

                  <div className="text-left sm:text-right flex-1">
                    <p className="font-semibold text-base sm:text-sm">{asset.value}</p>
                    <div className="flex items-center justify-start sm:justify-end gap-1">
                      {asset.trend === "up" && <TrendingUp className="h-3 w-3 text-accent" />}
                      {asset.trend === "down" && <TrendingDown className="h-3 w-3 text-destructive" />}
                      <span className={`text-sm ${asset.trend === "up" ? "text-accent" : asset.trend === "down" ? "text-destructive" : "text-muted-foreground"}`}>
                        {asset.change}
                      </span>
                    </div>
                  </div>

                  <div className="flex gap-2 flex-1 sm:justify-end">
                    <Button size="sm" variant="outline" className="border-primary/30 w-full sm:w-auto" onClick={() => navigate("/crypto-buy")}>
                      Buy
                    </Button>
                    <Button size="sm" variant="outline" className="border-primary/30 w-full sm:w-auto" onClick={() => navigate("/crypto-sell")}>
                      Sell
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Trade & Top Coins */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Quick Swap */}
          <Card className="glass-card animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ArrowUpDown className="h-5 w-5" />
                Quick Swap
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">From</label>
                <div className="flex gap-2">
                  <select className="flex-1 px-4 py-2 rounded-lg bg-secondary border border-border focus:outline-none focus:ring-2 focus:ring-primary">
                    <option>BTC</option>
                    <option>ETH</option>
                    <option>USDT</option>
                  </select>
                  <Input type="number" placeholder="0.00" className="flex-1" />
                </div>
              </div>

              <div className="flex justify-center">
                <div className="rounded-full bg-primary/10 p-2">
                  <ArrowUpDown className="h-4 w-4 text-primary" />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">To</label>
                <div className="flex gap-2">
                  <select className="flex-1 px-4 py-2 rounded-lg bg-secondary border border-border focus:outline-none focus:ring-2 focus:ring-primary">
                    <option>ETH</option>
                    <option>BTC</option>
                    <option>USDT</option>
                  </select>
                  <Input type="number" placeholder="0.00" className="flex-1" />
                </div>
              </div>

              <Button className="w-full gradient-primary hover:opacity-90" onClick={() => navigate("/crypto-swap")}>
                Swap Now
              </Button>
            </CardContent>
          </Card>

          {/* Top Coins */}
          <Card className="glass-card animate-fade-in" style={{ animationDelay: "0.5s" }}>
            <CardHeader>
              <CardTitle>Trending Coins</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {topCoins.map((coin, index) => (
                <div
                  key={coin.symbol}
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-secondary/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <img src={coin.logo} alt={coin.symbol} className="h-10 w-10" />
                    <div>
                      <p className="font-medium">{coin.name}</p>
                      <p className="text-sm text-muted-foreground">{coin.price}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`text-sm font-semibold ${coin.change.startsWith("+") ? "text-accent" : "text-destructive"}`}>
                      {coin.change}
                    </span>
                    <Button size="sm" variant="ghost" className="ml-2">
                      Buy
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Crypto;
