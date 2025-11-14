import { ArrowUpRight, ArrowDownLeft, CreditCard, Send, Wallet, TrendingUp, Gift, Zap } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import DashboardLayout from "@/components/DashboardLayout";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const navigate = useNavigate();
  
  const quickActions = [
    { icon: Send, label: "Send Money", color: "text-primary" },
    { icon: ArrowDownLeft, label: "Receive", color: "text-accent" },
    { icon: CreditCard, label: "Pay Bills", color: "text-primary" },
    { icon: TrendingUp, label: "Invest", color: "text-accent" },
  ];

  const recentActivity = [
    { merchant: "Amazon", amount: "-$127.99", date: "Today, 2:30 PM", status: "success" },
    { merchant: "Uber", amount: "-$24.50", date: "Yesterday, 6:15 PM", status: "success" },
    { merchant: "Salary", amount: "+$3,200.00", date: "Jan 28, 2025", status: "success" },
    { merchant: "Netflix", amount: "-$15.99", date: "Jan 25, 2025", status: "success" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="animate-fade-in">
          <h1 className="text-3xl font-bold mb-2">Welcome back, Alex</h1>
          <p className="text-muted-foreground">Here's what's happening with your money today.</p>
        </div>

        {/* Balance Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Main Balance */}
          <Card className="md:col-span-2 glass-card border-primary/20 animate-slide-up">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">Total Balance</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-4xl font-bold">$12,847.52</span>
                <span className="text-sm text-accent flex items-center gap-1">
                  <ArrowUpRight className="h-4 w-4" />
                  +12.5%
                </span>
              </div>
              <div className="flex gap-3">
                <Button className="gradient-primary hover:opacity-90" onClick={() => navigate("/send-money")}>
                  <Send className="mr-2 h-4 w-4" />
                  Send Money
                </Button>
                <Button variant="outline" className="border-primary/30 hover:bg-primary/10" onClick={() => navigate("/receive-money")}>
                  <Wallet className="mr-2 h-4 w-4" />
                  Add Funds
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Rewards */}
          <Card className="glass-card border-accent/20 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Gift className="h-4 w-4 text-accent" />
                Rewards
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2">4,280</div>
              <p className="text-sm text-muted-foreground mb-4">Points earned</p>
              <Button variant="outline" size="sm" className="w-full border-accent/30 hover:bg-accent/10">
                Redeem Now
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mb-8 animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {quickActions.map((action, index) => {
              const handleClick = () => {
                switch(action.label) {
                  case "Send Money":
                    navigate("/send-money");
                    break;
                  case "Receive":
                    navigate("/receive-money");
                    break;
                  case "Pay Bills":
                    navigate("/dashboard/payments");
                    break;
                  case "Invest":
                    navigate("/dashboard/investments");
                    break;
                }
              };
              
              return (
                <Card
                  key={action.label}
                  className="glass-card cursor-pointer transition-all hover:scale-105 hover:border-primary/50 group"
                  onClick={handleClick}
                >
                  <CardContent className="flex flex-col items-center justify-center p-6 gap-3">
                    <div className="rounded-full bg-primary/10 p-4 group-hover:bg-primary/20 transition-colors">
                      <action.icon className={`h-6 w-6 ${action.color}`} />
                    </div>
                    <span className="text-sm font-medium">{action.label}</span>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Recent Activity & Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Activity */}
          <Card className="md:col-span-2 glass-card animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((transaction, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="rounded-full bg-secondary p-2">
                        <CreditCard className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-medium">{transaction.merchant}</p>
                        <p className="text-sm text-muted-foreground">{transaction.date}</p>
                      </div>
                    </div>
                    <span
                      className={`font-semibold ${
                        transaction.amount.startsWith("+") ? "text-accent" : "text-foreground"
                      }`}
                    >
                      {transaction.amount}
                    </span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* This Month Summary */}
          <Card className="glass-card animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">This Month</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Spending</p>
                <p className="text-2xl font-bold">$2,847.31</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Cashback</p>
                <p className="text-2xl font-bold text-accent">$43.20</p>
              </div>
              <div className="pt-4 border-t border-border">
                <Button variant="outline" size="sm" className="w-full">
                  <Zap className="mr-2 h-4 w-4" />
                  View Analytics
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
