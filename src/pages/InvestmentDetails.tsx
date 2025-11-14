import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { TrendingUp, TrendingDown, AlertCircle, ArrowRight, Clock, Shield, Award } from "lucide-react";

const InvestmentDetails = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const investment = location.state?.investment || {
    name: "Tech Growth Fund",
    type: "Mutual Fund",
    returns: "+24.5%",
    risk: "Moderate",
    minInvestment: 100,
  };

  const [amount, setAmount] = useState("");

  const handleInvest = () => {
    if (amount && parseFloat(amount) >= investment.minInvestment) {
      navigate("/investment/confirm", {
        state: { investment, amount }
      });
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
        <div>
          <Button
            variant="ghost"
            onClick={() => navigate("/dashboard/investments")}
            className="mb-4"
          >
            ← Back to Investments
          </Button>
          <h1 className="text-3xl font-bold mb-2">{investment.name}</h1>
          <p className="text-muted-foreground">{investment.type}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Investment Info */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6 glass-card">
              <h2 className="text-lg font-semibold mb-4">Performance</h2>
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 bg-accent/30 rounded-lg">
                  <TrendingUp className="h-6 w-6 mx-auto mb-2 text-green-500" />
                  <p className="text-2xl font-bold text-green-500">{investment.returns}</p>
                  <p className="text-sm text-muted-foreground">1 Year Returns</p>
                </div>
                <div className="text-center p-4 bg-accent/30 rounded-lg">
                  <Shield className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <p className="text-lg font-semibold">{investment.risk}</p>
                  <p className="text-sm text-muted-foreground">Risk Level</p>
                </div>
                <div className="text-center p-4 bg-accent/30 rounded-lg">
                  <Award className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <p className="text-lg font-semibold">4.5/5</p>
                  <p className="text-sm text-muted-foreground">Rating</p>
                </div>
              </div>

              <div className="h-48 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="h-24 w-24 text-muted-foreground/30" />
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">About this fund</h3>
                  <p className="text-sm text-muted-foreground">
                    This fund invests in high-growth technology companies with strong fundamentals. 
                    Ideal for long-term wealth creation with moderate risk appetite.
                  </p>
                </div>

                <div>
                  <h3 className="font-semibold mb-2">Key Features</h3>
                  <ul className="space-y-2">
                    <li className="flex items-start gap-2 text-sm">
                      <Clock className="h-4 w-4 text-primary mt-0.5" />
                      <span>Minimum lock-in period: 1 year</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                      <Shield className="h-4 w-4 text-primary mt-0.5" />
                      <span>Regular portfolio rebalancing</span>
                    </li>
                    <li className="flex items-start gap-2 text-sm">
                      <Award className="h-4 w-4 text-primary mt-0.5" />
                      <span>Professional fund management</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>

          {/* Investment Form */}
          <div className="space-y-6">
            <Card className="p-6 glass-card">
              <h2 className="text-lg font-semibold mb-4">Start Investing</h2>
              
              <div className="space-y-4">
                <div>
                  <Label>Investment Amount</Label>
                  <div className="relative mt-2">
                    <span className="absolute left-3 top-3 text-muted-foreground">$</span>
                    <Input
                      type="number"
                      placeholder="0.00"
                      className="pl-8 text-lg h-12"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Minimum: ${investment.minInvestment}
                  </p>
                </div>

                <div className="space-y-2 py-4 border-t border-border/50">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Investment Amount</span>
                    <span className="font-medium">${amount || "0.00"}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Processing Fee</span>
                    <span className="font-medium">$0.00</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Expected Returns (1Y)</span>
                    <span className="font-medium text-green-500">
                      ${amount ? (parseFloat(amount) * 0.245).toFixed(2) : "0.00"}
                    </span>
                  </div>
                </div>

                <Button
                  onClick={handleInvest}
                  disabled={!amount || parseFloat(amount) < investment.minInvestment}
                  className="w-full gradient-primary"
                >
                  Continue to Payment
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </Card>

            <Card className="p-4 bg-accent/30 border-accent">
              <div className="flex gap-3">
                <AlertCircle className="h-5 w-5 text-primary mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium mb-1">Investment Risk</p>
                  <p className="text-xs text-muted-foreground">
                    Mutual funds are subject to market risks. Past performance is not indicative of future results.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default InvestmentDetails;
