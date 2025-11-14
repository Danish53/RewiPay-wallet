import { useState } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { QrCode, Copy, Share2, Check, Wallet } from "lucide-react";

const ReceiveMoney = () => {
  const [amount, setAmount] = useState("");
  const [copied, setCopied] = useState(false);
  const walletAddress = "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb8";

  const handleCopy = () => {
    navigator.clipboard.writeText(walletAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
        <div>
          <h1 className="text-3xl font-bold mb-2">Receive Money</h1>
          <p className="text-muted-foreground">Share your wallet address or QR code</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* QR Code */}
          <Card className="p-8 glass-card">
            <div className="text-center space-y-6">
              <div className="flex justify-center">
                <div className="p-6 bg-white rounded-2xl">
                  <div className="h-48 w-48 bg-gradient-to-br from-primary/20 to-accent/20 rounded-xl flex items-center justify-center">
                    <QrCode className="h-32 w-32 text-primary" />
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">Scan QR Code</h2>
                <p className="text-sm text-muted-foreground">
                  Anyone can scan this code to send you money
                </p>
              </div>

              <Button className="w-full gradient-primary" onClick={() => window.print()}>
                <QrCode className="mr-2 h-4 w-4" />
                Download QR Code
              </Button>
            </div>
          </Card>

          {/* Wallet Address */}
          <Card className="p-8 glass-card">
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
                  <Wallet className="h-5 w-5" />
                  Your Wallet Address
                </h2>
                <p className="text-sm text-muted-foreground">
                  Share this address to receive payments
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <Label>Wallet Address</Label>
                  <div className="flex gap-2 mt-2">
                    <Input
                      value={walletAddress}
                      readOnly
                      className="font-mono text-sm"
                    />
                    <Button
                      size="icon"
                      variant="outline"
                      onClick={handleCopy}
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-green-500" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </div>

                <div>
                  <Label>Request Amount (Optional)</Label>
                  <div className="relative mt-2">
                    <span className="absolute left-3 top-3 text-muted-foreground">$</span>
                    <Input
                      type="number"
                      placeholder="0.00"
                      className="pl-8"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Specify an amount for payment requests
                  </p>
                </div>

                <Button className="w-full gradient-primary">
                  <Share2 className="mr-2 h-4 w-4" />
                  Share Payment Link
                </Button>
              </div>

              {/* Info Card */}
              <Card className="p-4 bg-accent/30 border-accent">
                <p className="text-sm font-medium mb-2">💡 Pro Tip</p>
                <p className="text-xs text-muted-foreground">
                  You can share your wallet address via email, SMS, or social media. 
                  All transactions are encrypted and secure.
                </p>
              </Card>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ReceiveMoney;
