import { useLocation, useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { CheckCircle2, Download, Share2, Home } from "lucide-react";

const SendMoneySuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { contact, amount, note } = location.state || {};

  if (!contact || !amount) {
    navigate("/send-money");
    return null;
  }

  const transactionId = `TXN${Date.now().toString().slice(-8)}`;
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
              <h1 className="text-3xl font-bold mb-2">Transfer Successful!</h1>
              <p className="text-muted-foreground">
                Your money has been sent successfully
              </p>
            </div>

            {/* Amount */}
            <div className="py-6">
              <p className="text-sm text-muted-foreground mb-2">Amount Sent</p>
              <p className="text-5xl font-bold text-primary">${amount}</p>
            </div>

            {/* Recipient */}
            <div className="flex items-center justify-center gap-4 py-4 border-t border-b border-border/50">
              <Avatar className="h-16 w-16">
                <AvatarImage src={contact.avatar} />
                <AvatarFallback>{contact.name[0]}</AvatarFallback>
              </Avatar>
              <div className="text-left">
                <p className="font-semibold text-lg">{contact.name}</p>
                <p className="text-sm text-muted-foreground">{contact.email}</p>
              </div>
            </div>

            {/* Transaction Details */}
            <div className="space-y-3 text-left">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Transaction ID</span>
                <span className="font-medium font-mono">{transactionId}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Date & Time</span>
                <span className="font-medium">{timestamp}</span>
              </div>
              {note && (
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Note</span>
                  <span className="font-medium">{note}</span>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="grid grid-cols-2 gap-3 pt-4">
              <Button variant="outline" className="gap-2">
                <Download className="h-4 w-4" />
                Download Receipt
              </Button>
              <Button variant="outline" className="gap-2">
                <Share2 className="h-4 w-4" />
                Share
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

export default SendMoneySuccess;
