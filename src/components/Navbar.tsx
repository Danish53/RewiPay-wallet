import { Wallet, Menu, User, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";

const Navbar = () => {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const [user, setUser] = useState<any>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme } = useTheme();

  useEffect(() => {
    // Check for logged-in user
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    window.location.href = "/";
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-lg">
      <div className="container mx-auto px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <img
              src={theme === "dark" ? "/logo.png" : "/log2.png"}
              alt="Rewi Pay Logo"
              className="h-10 w-auto transition-transform group-hover:scale-110"
            />
          </Link>

          {/* Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                isHome ? "text-foreground" : "text-muted-foreground"
              )}
            >
              Home
            </Link>
            <Link
              to="/dashboard"
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                !isHome ? "text-foreground" : "text-muted-foreground"
              )}
            >
              Dashboard
            </Link>
          </div>

          {/* CTA Buttons / User Profile */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            {user ? (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-accent/50">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback>{user.name[0]}</AvatarFallback>
                  </Avatar>
                  <span className="font-medium text-sm">{user.name}</span>
                </div>
                <Button variant="ghost" size="sm" onClick={handleLogout}>
                  Logout
                </Button>
              </div>
            ) : (
              <>
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/auth">Log In</Link>
                </Button>
                <Button size="sm" className="gradient-primary hover:opacity-90" asChild>
                  <Link to="/auth">Get Started</Link>
                </Button>
              </>
            )}
          </div>


          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Sidebar */}
      <aside
        className={cn(
          "fixed left-0 top-16 bottom-0 z-40 w-64 border-r border-border/50 bg-card transition-transform duration-300 h-[calc(100vh-4rem)] md:hidden",
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        )}
        aria-hidden={!sidebarOpen}
      >
        <nav className="flex flex-col gap-2 p-4">
          <Link
            to="/"
            onClick={() => setSidebarOpen(false)}
            className={cn(
              "flex items-center gap-3 rounded-lg px-4 py-3 transition-all hover:bg-primary/10",
              isHome ? "bg-primary/20 text-primary font-medium" : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Wallet className="h-5 w-5" />
            <span>Home</span>
          </Link>

          <Link
            to="/dashboard"
            onClick={() => setSidebarOpen(false)}
            className={cn(
              "flex items-center gap-3 rounded-lg px-4 py-3 transition-all hover:bg-primary/10",
              location.pathname.startsWith("/dashboard")
                ? "bg-primary/20 text-primary font-medium"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <svg className="h-5 w-5" aria-hidden />
            <span>Dashboard</span>
          </Link>

          <div className="mt-4 border-t border-border/50 pt-4">
            {user ? (
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-accent/50">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback>{user.name[0]}</AvatarFallback>
                  </Avatar>
                  <span className="font-medium text-sm">{user.name}</span>
                </div>
                <Button variant="ghost" size="sm" onClick={() => { handleLogout(); setSidebarOpen(false); }}>
                  Logout
                </Button>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <Button variant="ghost" size="sm" asChild>
                  <Link to="/auth" onClick={() => setSidebarOpen(false)}>Log In</Link>
                </Button>
                <Button size="sm" className="gradient-primary hover:opacity-90" asChild>
                  <Link to="/auth" onClick={() => setSidebarOpen(false)}>Get Started</Link>
                </Button>
              </div>
            )}
          </div>
        </nav>
      </aside>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed left-0 right-0 top-16 bottom-0 z-30 bg-background/80 backdrop-blur-sm md:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden
        />
      )}
    </nav>
  );
};

export default Navbar;
