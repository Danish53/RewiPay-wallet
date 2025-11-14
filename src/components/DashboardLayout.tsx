import { Wallet, LayoutDashboard, CreditCard, Coins, Gift, TrendingUp, Receipt, Settings, Menu, X, LogOut, Plus, Trash2, Check, ArrowRight } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useAppKit } from '@reown/appkit/react';
import { useAccount, useDisconnect, useConnect, useConnectors } from 'wagmi';
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useMultiWallet } from "@/contexts/MultiWalletContext";
import { ScrollArea } from "@/components/ui/scroll-area";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { theme } = useTheme();
  const [user, setUser] = useState<any>(null);

  // Wallet hooks
  const { open } = useAppKit();
  const { address, isConnected, connector } = useAccount();
  const { disconnect } = useDisconnect();
  const { connectAsync } = useConnect();
  const connectors = useConnectors();

  // Multi-wallet context
  const { connectedWallets, addWallet, removeWallet, clearAllWallets } = useMultiWallet();

  // Sync wallet connection state (only add/update, never auto-remove)
  useEffect(() => {
    if (isConnected && address) {
      addWallet(address, connector?.name);
    }
  }, [isConnected, address, connector, addWallet]);

  // Load user from localStorage
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        localStorage.removeItem("user");
      }
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    window.location.href = "/";
  };

  const handleRemoveWallet = (walletAddress: string) => {
    removeWallet(walletAddress);
    if (address && address.toLowerCase() === walletAddress.toLowerCase()) {
      disconnect();
    }
  };

  const handleSwitchWallet = async (walletAddress: string) => {
    if (address && address.toLowerCase() === walletAddress.toLowerCase()) return;

    try {
      const targetWallet = connectedWallets.find(
        (w) => w.address.toLowerCase() === walletAddress.toLowerCase()
      );
      if (!targetWallet || !targetWallet.connector) {
        setTimeout(() => open(), 500);
        return;
      }

      const targetConnector = connectors.find(
        (c) => c.name?.toLowerCase() === targetWallet.connector?.toLowerCase()
      );

      if (targetConnector) {
        await connectAsync({ connector: targetConnector });
      } else {
        setTimeout(() => open(), 500);
      }
    } catch (error) {
      console.error("Error switching wallet:", error);
      setTimeout(() => open(), 500);
    }
  };

  const handleClearAllWallets = () => {
    clearAllWallets();
    if (isConnected) disconnect();
  };

  const navItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
    { icon: CreditCard, label: "Payments & Bills", path: "/dashboard/payments" },
    { icon: Coins, label: "Crypto", path: "/dashboard/crypto" },
    { icon: Gift, label: "Rewards", path: "/dashboard/rewards" },
    { icon: TrendingUp, label: "Investments", path: "/dashboard/investments" },
    { icon: Receipt, label: "Transactions", path: "/dashboard/transactions" },
    { icon: Settings, label: "Settings", path: "/dashboard/settings" },
  ];

  const isActive = (path: string) => location.pathname === path;
  const formatAddress = (addr: string) => `${addr.slice(0, 6)}...${addr.slice(-4)}`;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-lg">
        <div className="flex h-16 items-center justify-between px-6">
          {/* Left */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setSidebarOpen(!sidebarOpen)}>
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <Link to="/" className="flex items-center gap-2 group">
              <img
                src={theme === "dark" ? "/logo.png" : "/log2.png"}
                alt="Rewi Pay Logo"
                className="h-10 w-auto transition-transform group-hover:scale-110"
              />
            </Link>
          </div>

          {/* Right */}
          <div className="flex items-center gap-3">
            <ThemeToggle />

            {/* Wallet */}
            {connectedWallets.length > 0 ? (
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="default" size="sm" className="gradient-primary text-white hover:opacity-90 transition-all">
                    <Wallet className="h-4 w-4 mr-2" />
                    <span className="sm:hidden">{connectedWallets.length}</span>
                    <span className="hidden sm:inline">
                      {connectedWallets.length} {connectedWallets.length === 1 ? 'Wallet' : 'Wallets'}
                    </span>
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-80" align="end">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="text-sm font-medium">Connected Wallets</p>
                      {connectedWallets.length > 1 && (
                        <Button variant="ghost" size="sm" onClick={handleClearAllWallets} className="h-7 text-xs text-destructive hover:text-destructive">
                          Clear All
                        </Button>
                      )}
                    </div>

                    <ScrollArea className="max-h-[300px]">
                      <div className="space-y-2">
                        {connectedWallets.map((wallet) => {
                          const isActiveWallet = address && address.toLowerCase() === wallet.address.toLowerCase();
                          return (
                            <div key={wallet.address} className={cn(
                              "flex items-center justify-between p-3 rounded-md border transition-all",
                              isActiveWallet
                                ? "bg-primary/10 border-primary/50 ring-1 ring-primary/30"
                                : "bg-muted/50 border-border hover:bg-muted/70"
                            )}>
                              <div className="flex items-center gap-2 flex-1 min-w-0">
                                <div className="relative flex-shrink-0">
                                  <Wallet className="h-4 w-4 text-muted-foreground" />
                                  {isActiveWallet && (
                                    <div className="absolute -top-1 -right-1 bg-primary rounded-full p-0.5">
                                      <Check className="h-2.5 w-2.5 text-primary-foreground" />
                                    </div>
                                  )}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex items-center gap-2">
                                    <code className="text-xs block truncate">{formatAddress(wallet.address)}</code>
                                    {isActiveWallet && (
                                      <span className="text-[10px] font-semibold text-primary whitespace-nowrap">Active</span>
                                    )}
                                  </div>
                                  {wallet.connector && (
                                    <span className="text-[10px] text-muted-foreground">{wallet.connector}</span>
                                  )}
                                </div>
                              </div>
                              <div className="flex items-center gap-1 flex-shrink-0 ml-2">
                                {!isActiveWallet && (
                                  <Button variant="ghost" size="icon" onClick={() => handleSwitchWallet(wallet.address)} className="h-7 w-7 text-primary hover:bg-primary/20" title="Switch to this wallet">
                                    <ArrowRight className="h-3.5 w-3.5" />
                                  </Button>
                                )}
                                <Button variant="ghost" size="icon" onClick={() => handleRemoveWallet(wallet.address)} className="h-7 w-7">
                                  <Trash2 className="h-3.5 w-3.5 text-destructive" />
                                </Button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </ScrollArea>

                    <div className="flex flex-col gap-2 pt-2 border-t">
                      <Button variant="outline" size="sm" onClick={() => open()} className="w-full">
                        <Plus className="h-4 w-4 mr-2" />
                        Add Another Wallet
                      </Button>
                      {isConnected && (
                        <Button variant="destructive" size="sm" onClick={() => disconnect()} className="w-full">
                          <LogOut className="h-4 w-4 mr-2" />
                          Disconnect Current
                        </Button>
                      )}
                    </div>
                  </div>
                </PopoverContent>
              </Popover>
            ) : (
              <Button variant="default" size="sm" className="gradient-primary text-white hover:opacity-90 transition-all" onClick={() => open()}>
                <Wallet className="h-4 w-4 sm:mr-2" />
                <span className="hidden sm:inline">Connect Wallet</span>
              </Button>
            )}

            {/* User info - Desktop */}
            {user && (
              <div className="hidden sm:flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-accent/50">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback>{user.name?.[0] ?? "U"}</AvatarFallback>
                  </Avatar>
                  <span className="font-medium text-sm">{user.name}</span>
                </div>
                <Button variant="ghost" size="sm" onClick={handleLogout}>Logout</Button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <aside className={cn(
        "fixed left-0 top-16 bottom-0 z-40 w-64 border-r border-border/50 bg-card/50 backdrop-blur-lg transition-transform duration-300 lg:translate-x-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <nav className="flex flex-col gap-2 p-4">
          {navItems.map((item) => (
            <Link key={item.path} to={item.path} onClick={() => setSidebarOpen(false)} className={cn(
              "flex items-center gap-3 rounded-lg px-4 py-3 transition-all hover:bg-primary/10",
              isActive(item.path) ? "bg-primary/20 text-primary font-medium" : "text-muted-foreground hover:text-foreground"
            )}>
              <item.icon className="h-5 w-5" />
              <span>{item.label}</span>
            </Link>
          ))}

          {/* Mobile user */}
          {user && (
            <div className="mt-4 border-t border-border/50 pt-4 flex flex-col gap-2 sm:hidden">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-accent/50">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback>{user.name?.[0] ?? "U"}</AvatarFallback>
                </Avatar>
                <span className="font-medium text-sm">{user.name}</span>
              </div>
              <Button variant="ghost" size="sm" onClick={() => { handleLogout(); setSidebarOpen(false); }}>Logout</Button>
            </div>
          )}
        </nav>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-30 bg-background/80 backdrop-blur-sm lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Main content */}
      <main className="pt-16 lg:pl-64">
        <div className="p-6">{children}</div>
      </main>
    </div>
  );
};

export default DashboardLayout;
