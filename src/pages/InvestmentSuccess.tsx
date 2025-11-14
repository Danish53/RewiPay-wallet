import { useLocation, useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CheckCircle2, Download, TrendingUp, Home } from "lucide-react";

const InvestmentSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { investment, amount, expectedReturns } = location.state || {};

  if (!investment || !amount) {
    navigate("/dashboard/investments");
    return null;
  }

  const transactionId = `INV${Date.now().toString().slice(-8)}`;
  const timestamp = new Date().toLocaleString();

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
        <Card className="p-8 glass-card text-center">
          <div className="space-y-6">
            {/* Success Icon */}
            <div className="flex justify-center">
              <div className="h-20 w-20 rounded-full bg-green-500/20 flex items-center justify-center">
                <CheckCircle2 className="h-12 w-12 text-green-500" />
              </div>
            </div>

            <div>
              <h1 className="text-3xl font-bold mb-2">Investment Successful!</h1>
              <p className="text-muted-foreground">
                Your investment has been confirmed
              </p>
            </div>

            {/* Amount */}
            <div className="py-6">
              <p className="text-sm text-muted-foreground mb-2">Investment Amount</p>
              <p className="text-5xl font-bold text-primary">${amount}</p>
            </div>

            {/* Investment Details */}
            <div className="flex items-center justify-center gap-4 py-4 border-t border-b border-border/50">
              <div className="h-16 w-16 rounded-full bg-primary/20 flex items-center justify-center">
                <TrendingUp className="h-8 w-8 text-primary" />
              </div>
              <div className="text-left">
                <p className="font-semibold text-lg">{investment.name}</p>
                <p className="text-sm text-muted-foreground">{investment.type}</p>
              </div>
            </div>

            {/* Returns Info */}
            <Card className="p-4 bg-green-500/10 border-green-500/30">
              <p className="text-sm font-medium mb-2 text-green-500">Expected Growth</p>
              <p className="text-2xl font-bold text-green-500 mb-1">
                ${expectedReturns}
              </p>
              <p className="text-xs text-muted-foreground">
                Projected returns after 1 year ({investment.returns})
              </p>
            </Card>

            {/* Transaction Details */}
            <div className="space-y-3 text-left">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Investment ID</span>
                <span className="font-medium font-mono">{transactionId}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Date & Time</span>
                <span className="font-medium">{timestamp}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Status</span>
                <span className="font-medium text-green-500">Active</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Maturity Date</span>
                <span className="font-medium">
                  {new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toLocaleDateString()}
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3 pt-4">
              <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                Download Receipt
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate("/dashboard/investments")}
                className="gap-2"
              >
                View Portfolio
              </Button>
            </div>

            <Button
              onClick={() => navigate("/dashboard")}
              className="w-full gradient-primary"
            >
              <Home className="mr-2 h-4 w-4" />
              Back to Dashboard
            </Button>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default InvestmentSuccess;
