import { ArrowRight, Shield, Zap, TrendingUp, Gift, Wallet, CreditCard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Link } from "react-router-dom";
import { useTheme } from "next-themes";
import Navbar from "@/components/Navbar";
import heroImage from "@/assets/hero-wallet.jpg";
import dashboardPreview from "@/assets/dashboard-preview.jpg";

const Index = () => {
  const { theme } = useTheme();
  const features = [
    {
      icon: Zap,
      title: "Send Money Instantly",
      description: "Transfer funds to anyone, anywhere in seconds with zero hassle.",
    },
    {
      icon: CreditCard,
      title: "Pay Bills Effortlessly",
      description: "Manage all your bills in one place. Never miss a payment again.",
    },
    {
      icon: Gift,
      title: "Earn Rewards",
      description: "Get cashback and rewards on every transaction you make.",
    },
    {
      icon: TrendingUp,
      title: "Invest Smartly",
      description: "Grow your wealth with digital assets and mutual fund investments.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-32 pb-20">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent pointer-events-none" />

        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="animate-fade-in">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
                <Shield className="h-4 w-4 text-primary" />
                <span className="text-sm font-medium">Secure & Trusted</span>
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Your Digital Wallet for{" "}
                <span className="bg-gradient-primary bg-clip-text">
                  Everything Finance
                </span>
              </h1>

              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Send, receive, invest, and manage your money all in one sleek platform.
                Experience the future of digital payments with Rewi Pay.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/dashboard">
                  <Button size="lg" className="gradient-primary hover:opacity-90 group">
                    Get Started
                    <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <Button size="lg" variant="outline" className="border-primary/30 hover:bg-primary/10">
                  <Wallet className="mr-2 h-5 w-5" />
                  Learn More
                </Button>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative animate-slide-up">
              <div className="absolute inset-0 bg-gradient-primary opacity-20 blur-3xl rounded-full" />
              <img
                src={heroImage}
                alt="Digital Wallet Interface"
                className="relative rounded-2xl shadow-2xl glow-primary"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl font-bold mb-4">Everything You Need in One Place</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Powerful features designed to make managing your finances effortless and rewarding.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Card
                key={feature.title}
                className="glass-card group hover:border-primary/50 transition-all hover:scale-105 animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardContent className="p-6">
                  <div className="rounded-lg bg-primary/10 w-12 h-12 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl font-bold mb-4">Beautiful Dashboard Experience</h2>
            <p className="text-xl text-muted-foreground">
              Track your finances with style and precision
            </p>
          </div>

          <div className="relative max-w-5xl mx-auto animate-slide-up">
            <div className="absolute inset-0 bg-gradient-accent opacity-20 blur-3xl" />
            <img
              src={dashboardPreview}
              alt="Dashboard Preview"
              className="relative rounded-2xl shadow-2xl border border-border/50 glow-accent"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-subtle">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h2 className="text-4xl font-bold mb-6">Ready to Transform Your Finance?</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Join thousands of users who trust Rewi Pay for their digital wallet needs.
            </p>
            <Link to="/dashboard">
              <Button size="lg" className="gradient-primary hover:opacity-90 group">
                Create Your Wallet
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <Link to="/" className="flex items-center gap-2 group">
              <img
                src={theme === "dark" ? "/logo.png" : "/log2.png"}
                alt="Rewi Pay Logo"
                className="h-10 w-auto transition-transform group-hover:scale-110"
              />
            </Link>


            <div className="flex gap-8 text-sm text-muted-foreground">
              <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-foreground transition-colors">Contact</a>
            </div>
          </div>

          <div className="mt-8 text-center text-sm text-muted-foreground">
            © 2025 Rewi Pay. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
