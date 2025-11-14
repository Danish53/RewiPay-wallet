import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, AlertCircle, ArrowRight } from "lucide-react";

const InvestmentConfirm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { investment, amount } = location.state || {};
  const [isProcessing, setIsProcessing] = useState(false);

  if (!investment || !amount) {
    navigate("/dashboard/investments");
    return null;
  }

  const expectedReturns = (parseFloat(amount) * 0.245).toFixed(2);

  const handleConfirm = () => {
    setIsProcessing(true);
    setTimeout(() => {
      navigate("/investment/success", {
        state: { investment, amount, expectedReturns }
      });
    }, 2000);
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
        <div>
          <h1 className="text-3xl font-bold mb-2">Confirm Investment</h1>
          <p className="text-muted-foreground">Review your investment details</p>
        </div>

        <Card className="p-8 glass-card">
          <div className="space-y-6">
            {/* Investment Details */}
            <div className="text-center py-4">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary/20 mb-4">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-1">{investment.name}</h2>
              <p className="text-muted-foreground">{investment.type}</p>
            </div>

            {/* Amount */}
            <div className="text-center py-6 border-t border-b border-border/50">
              <p className="text-sm text-muted-foreground mb-2">Investment Amount</p>
              <p className="text-5xl font-bold text-primary">${amount}</p>
            </div>

            {/* Summary */}
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Risk Level</span>
                <span className="font-medium">{investment.risk}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Expected Returns (1Y)</span>
                <span className="font-medium text-green-500">+{investment.returns}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Estimated Value (1Y)</span>
                <span className="font-medium text-green-500">
                  ${(parseFloat(amount) + parseFloat(expectedReturns)).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Lock-in Period</span>
                <span className="font-medium">1 Year</span>
              </div>
              <div className="flex justify-between text-lg font-semibold pt-2 border-t border-border/50">
                <span>Total Investment</span>
                <span className="text-primary">${amount}</span>
              </div>
            </div>

            {/* Warnings */}
            <Card className="p-4 bg-accent/30 border-accent">
              <div className="flex gap-3">
                <AlertCircle className="h-5 w-5 text-primary mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium mb-1">Important Notice</p>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    <li>• Investments are subject to market risks</li>
                    <li>• Past performance is not indicative of future results</li>
                    <li>• Lock-in period of 1 year applies</li>
                    <li>• Early withdrawal may incur penalties</li>
                  </ul>
                </div>
              </div>
            </Card>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => navigate("/dashboard/investments")}
                disabled={isProcessing}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleConfirm}
                disabled={isProcessing}
                className="flex-1 gradient-primary"
              >
                {isProcessing ? "Processing..." : "Confirm Investment"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default InvestmentConfirm;
