import { Gift, Star, Zap, Trophy, ArrowRight, Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import DashboardLayout from "@/components/DashboardLayout";

const Rewards = () => {
  const achievements = [
    { icon: Star, title: "First Transaction", status: "completed", points: 100 },
    { icon: Zap, title: "5 Payments in a Row", status: "completed", points: 250 },
    { icon: Trophy, title: "Crypto Trader", status: "in-progress", points: 500, progress: 60 },
    { icon: Sparkles, title: "Bill Master", status: "locked", points: 300 },
  ];

  const redeemOptions = [
    { title: "Cashback to Wallet", points: 1000, value: "$10.00" },
    { title: "Shopping Voucher", points: 2000, value: "$25.00" },
    { title: "Premium Subscription", points: 5000, value: "3 months free" },
    { title: "Crypto Bonus", points: 3000, value: "$35 worth" },
  ];

  const recentEarnings = [
    { activity: "Mobile Recharge Payment", points: "+50", date: "Today" },
    { activity: "Crypto Purchase", points: "+100", date: "Yesterday" },
    { activity: "Bill Payment", points: "+30", date: "2 days ago" },
    { activity: "Referral Bonus", points: "+500", date: "3 days ago" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="animate-fade-in">
          <h1 className="text-3xl font-bold mb-2">Rewards & Tokens</h1>
          <p className="text-muted-foreground">Earn rewards on every transaction and unlock achievements</p>
        </div>

        {/* Points Overview */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="md:col-span-2 glass-card border-accent/20 animate-slide-up">
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Gift className="h-4 w-4 text-accent" />
                Your Reward Points
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-5xl font-bold bg-gradient-accent bg-clip-text text-transparent">4,280</span>
                <span className="text-sm text-accent">points</span>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Level Progress</span>
                  <span className="font-medium">Level 5 • Gold Member</span>
                </div>
                <Progress value={68} className="h-2" />
                <p className="text-sm text-muted-foreground">320 points to Level 6 (Platinum)</p>
              </div>
            </CardContent>
          </Card>

          <Card className="glass-card animate-slide-up" style={{ animationDelay: "0.1s" }}>
            <CardHeader>
              <CardTitle className="text-sm font-medium text-muted-foreground">This Month</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold mb-2 text-accent">+680</div>
              <p className="text-sm text-muted-foreground mb-4">Points earned</p>
              <Button size="sm" variant="outline" className="w-full border-accent/30">
                View History
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Achievements */}
        <Card className="glass-card animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-accent" />
              Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {achievements.map((achievement, index) => (
                <div
                  key={achievement.title}
                  className={`p-4 rounded-lg border transition-all ${
                    achievement.status === "completed"
                      ? "border-accent/50 bg-accent/10"
                      : achievement.status === "in-progress"
                      ? "border-primary/50 bg-primary/10"
                      : "border-border bg-secondary/30 opacity-60"
                  }`}
                >
                  <div className="flex flex-col items-center text-center gap-3">
                    <div
                      className={`rounded-full p-3 ${
                        achievement.status === "completed"
                          ? "bg-accent/20"
                          : achievement.status === "in-progress"
                          ? "bg-primary/20"
                          : "bg-muted"
                      }`}
                    >
                      <achievement.icon
                        className={`h-6 w-6 ${
                          achievement.status === "completed"
                            ? "text-accent"
                            : achievement.status === "in-progress"
                            ? "text-primary"
                            : "text-muted-foreground"
                        }`}
                      />
                    </div>
                    <div>
                      <p className="font-semibold text-sm mb-1">{achievement.title}</p>
                      <p className="text-xs text-accent font-medium">+{achievement.points} pts</p>
                    </div>
                    {achievement.status === "in-progress" && achievement.progress && (
                      <div className="w-full">
                        <Progress value={achievement.progress} className="h-1" />
                        <p className="text-xs text-muted-foreground mt-1">{achievement.progress}% complete</p>
                      </div>
                    )}
                    {achievement.status === "locked" && (
                      <p className="text-xs text-muted-foreground">Locked</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Redeem Options & Recent Earnings */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Redeem */}
          <Card className="lg:col-span-2 glass-card animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <CardHeader>
              <CardTitle>Redeem Rewards</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {redeemOptions.map((option, index) => (
                  <div
                    key={option.title}
                    className="p-4 rounded-lg border border-border hover:border-primary/50 transition-all group"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-semibold mb-1">{option.title}</p>
                        <p className="text-sm text-accent">{option.value}</p>
                      </div>
                      <div className="rounded-full bg-primary/10 p-2">
                        <Gift className="h-4 w-4 text-primary" />
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-muted-foreground">{option.points} points</span>
                      <Button
                        size="sm"
                        variant="outline"
                        className="border-primary/30 group-hover:bg-primary/10"
                      >
                        Redeem
                        <ArrowRight className="ml-1 h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Recent Earnings */}
          <Card className="glass-card animate-fade-in" style={{ animationDelay: "0.4s" }}>
            <CardHeader>
              <CardTitle className="text-lg">Recent Earnings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentEarnings.map((earning, index) => (
                <div
                  key={index}
                  className="flex items-start justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <div>
                    <p className="font-medium text-sm">{earning.activity}</p>
                    <p className="text-xs text-muted-foreground">{earning.date}</p>
                  </div>
                  <span className="text-sm font-semibold text-accent">{earning.points}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Rewards;
