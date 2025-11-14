import { TrendingUp, PieChart, DollarSign, AlertCircle, ArrowUpRight } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import DashboardLayout from "@/components/DashboardLayout";

const Investments = () => {
  const portfolioStats = [
    { label: "Total Invested", value: "$8,500.00", change: null },
    { label: "Current Value", value: "$9,847.20", change: "+15.8%" },
    { label: "Total Returns", value: "+$1,347.20", change: "+15.8%" },
  ];

  const activeInvestments = [
    {
      name: "Growth Mutual Fund",
      type: "Mutual Fund",
      invested: "$3,000",
      current: "$3,420",
      returns: "+14.0%",
      risk: "Medium",
      riskColor: "text-accent",
    },
    {
      name: "Tech Index Fund",
      type: "Index Fund",
      invested: "$2,500",
      current: "$2,897",
      returns: "+15.9%",
      risk: "Medium-High",
      riskColor: "text-primary",
    },
    {
      name: "Stable Income Bond",
      type: "Bond Fund",
      invested: "$2,000",
      current: "$2,130",
      returns: "+6.5%",
      risk: "Low",
      riskColor: "text-accent",
    },
    {
      name: "Crypto Basket",
      type: "Digital Asset",
      invested: "$1,000",
      current: "$1,400",
      returns: "+40.0%",
      risk: "High",
      riskColor: "text-destructive",
    },
  ];

  const recommendedPlans = [
    { name: "Balanced Growth", minInvest: "$500", expectedReturn: "12-15%", risk: "Medium" },
    { name: "Aggressive Tech", minInvest: "$1,000", expectedReturn: "18-22%", risk: "High" },
    { name: "Safe Income", minInvest: "$250", expectedReturn: "6-8%", risk: "Low" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 animate-fade-in">
          <div>
            <h1 className="text-3xl font-bold mb-2">Investments</h1>
            <p className="text-muted-foreground">Grow your wealth with smart investment options</p>
          </div>
          <Button className="gradient-primary hover:opacity-90">
            <DollarSign className="mr-2 h-4 w-4" />
            Start Investing
          </Button>
        </div>

        {/* Portfolio Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {portfolioStats.map((stat, index) => (
            <Card
              key={stat.label}
              className={`glass-card animate-slide-up ${index === 1 ? "border-accent/20" : ""}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-2">{stat.value}</div>
                {stat.change && (
                  <div className="flex items-center gap-1 text-accent">
                    <TrendingUp className="h-4 w-4" />
                    <span className="text-sm">{stat.change}</span>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Active Investments */}
        <Card className="glass-card animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              Your Investments
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeInvestments.map((investment, index) => (
                <div
                  key={investment.name}
                  className="p-4 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <p className="font-semibold">{investment.name}</p>
                          <p className="text-sm text-muted-foreground">{investment.type}</p>
                        </div>
                        <span className={`text-xs px-2 py-1 rounded-full bg-secondary ${investment.riskColor}`}>
                          {investment.risk} Risk
                        </span>
                      </div>
                      <div className="grid grid-cols-3 gap-4 mt-3">
                        <div>
                          <p className="text-xs text-muted-foreground">Invested</p>
                          <p className="text-sm font-medium">{investment.invested}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Current Value</p>
                          <p className="text-sm font-medium">{investment.current}</p>
                        </div>
                        <div>
                          <p className="text-xs text-muted-foreground">Returns</p>
                          <p className="text-sm font-medium text-accent">{investment.returns}</p>
                        </div>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="border-primary/30">
                        Add Funds
                      </Button>
                      <Button size="sm" variant="outline" className="border-primary/30">
                        Withdraw
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recommended Plans */}
        <Card className="glass-card animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <CardHeader>
            <CardTitle>Recommended Investment Plans</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recommendedPlans.map((plan, index) => (
                <div
                  key={plan.name}
                  className="p-6 rounded-lg border border-border hover:border-primary/50 transition-all group"
                >
                  <div className="mb-4">
                    <h3 className="font-semibold text-lg mb-2">{plan.name}</h3>
                    <div className="flex items-center gap-2 mb-3">
                      <AlertCircle className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{plan.risk} Risk</span>
                    </div>
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Min. Investment</span>
                      <span className="text-sm font-medium">{plan.minInvest}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-muted-foreground">Expected Return</span>
                      <span className="text-sm font-medium text-accent">{plan.expectedReturn}</span>
                    </div>
                  </div>

                  <Button className="w-full gradient-primary hover:opacity-90 group-hover:scale-105 transition-transform">
                    Invest Now
                    <ArrowUpRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Investment Tips */}
        <Card className="glass-card border-accent/20 animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <CardHeader>
            <CardTitle className="text-lg">Investment Tips</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3 p-3 rounded-lg bg-accent/10">
              <AlertCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium mb-1">Diversify Your Portfolio</p>
                <p className="text-sm text-muted-foreground">
                  Spread your investments across different asset types to minimize risk.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 rounded-lg bg-primary/10">
              <TrendingUp className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-medium mb-1">Long-term Strategy</p>
                <p className="text-sm text-muted-foreground">
                  Consider holding investments for 3-5 years for better compounding returns.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Investments;
