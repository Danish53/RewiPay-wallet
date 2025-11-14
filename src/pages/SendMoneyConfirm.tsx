import { useLocation, useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { useState } from "react";

const SendMoneyConfirm = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { contact, amount, note } = location.state || {};
  const [isProcessing, setIsProcessing] = useState(false);

  const handleConfirm = () => {
    setIsProcessing(true);
    // Simulate processing
    setTimeout(() => {
      navigate("/send-money/success", {
        state: { contact, amount, note }
      });
    }, 2000);
  };

  if (!contact || !amount) {
    navigate("/send-money");
    return null;
  }

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
        <div>
          <h1 className="text-3xl font-bold mb-2">Confirm Transfer</h1>
          <p className="text-muted-foreground">Please review the details before sending</p>
        </div>

        <Card className="p-8 glass-card">
          <div className="space-y-6">
            {/* Amount Display */}
            <div className="text-center py-6">
              <p className="text-sm text-muted-foreground mb-2">You're sending</p>
              <p className="text-5xl font-bold text-primary">${amount}</p>
            </div>

            {/* Recipient */}
            <div className="flex items-center justify-center gap-4 py-4">
              <Avatar className="h-16 w-16">
                <AvatarImage src={contact.avatar} />
                <AvatarFallback>{contact.name[0]}</AvatarFallback>
              </Avatar>
              <div>
                <p className="font-semibold text-lg">{contact.name}</p>
                <p className="text-sm text-muted-foreground">{contact.email}</p>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-3 py-4 border-t border-b border-border/50">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Transfer Fee</span>
                <span className="font-medium">$0.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Processing Time</span>
                <span className="font-medium">Instant</span>
              </div>
              {note && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Note</span>
                  <span className="font-medium">{note}</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-semibold pt-2">
                <span>Total Amount</span>
                <span className="text-primary">${amount}</span>
              </div>
            </div>

            {/* Security Notice */}
            <Card className="p-4 bg-accent/30 border-accent">
              <div className="flex gap-3">
                <AlertCircle className="h-5 w-5 text-primary mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium mb-1">Security Notice</p>
                  <p className="text-muted-foreground">
                    Please verify the recipient details carefully. Transactions cannot be reversed once confirmed.
                  </p>
                </div>
              </div>
            </Card>

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => navigate("/send-money")}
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
                {isProcessing ? "Processing..." : "Confirm & Send"}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default SendMoneyConfirm;
