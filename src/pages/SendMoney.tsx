import { useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "@/components/DashboardLayout";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, User, Wallet, ArrowRight, History } from "lucide-react";

const recentContacts = [
  { id: 1, name: "Sarah Johnson", email: "sarah@example.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah" },
  { id: 2, name: "Mike Wilson", email: "mike@example.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mike" },
  { id: 3, name: "Emma Davis", email: "emma@example.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma" },
  { id: 4, name: "James Brown", email: "james@example.com", avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James" },
];

const SendMoney = () => {
  const navigate = useNavigate();
  const [selectedContact, setSelectedContact] = useState<any>(null);
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");

  const handleSend = () => {
    if (selectedContact && amount) {
      navigate("/send-money/confirm", {
        state: { contact: selectedContact, amount, note }
      });
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-3xl font-bold mb-2">Send Money</h1>
          <p className="text-muted-foreground">Transfer funds instantly to anyone</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recipient Selection */}
          <Card className="p-6 glass-card">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <User className="h-5 w-5" />
              Select Recipient
            </h2>

            <div className="space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by name, email or wallet ID"
                  className="pl-10"
                />
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium flex items-center gap-2 text-muted-foreground">
                  <History className="h-4 w-4" />
                  Recent Contacts
                </p>
                {recentContacts.map((contact) => (
                  <div
                    key={contact.id}
                    onClick={() => setSelectedContact(contact)}
                    className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all ${
                      selectedContact?.id === contact.id
                        ? "bg-primary/20 border-2 border-primary"
                        : "bg-accent/50 hover:bg-accent"
                    }`}
                  >
                    <Avatar>
                      <AvatarImage src={contact.avatar} />
                      <AvatarFallback>{contact.name[0]}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="font-medium">{contact.name}</p>
                      <p className="text-sm text-muted-foreground">{contact.email}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Amount & Details */}
          <Card className="p-6 glass-card">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Wallet className="h-5 w-5" />
              Transfer Details
            </h2>

            <div className="space-y-4">
              <div>
                <Label>Amount</Label>
                <div className="relative">
                  <span className="absolute left-3 top-3 text-muted-foreground">$</span>
                  <Input
                    type="number"
                    placeholder="0.00"
                    className="pl-8 text-2xl h-14"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <Label>Note (Optional)</Label>
                <Input
                  placeholder="Add a message"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </div>

              {selectedContact && (
                <Card className="p-4 bg-accent/30 border-accent">
                  <p className="text-sm font-medium mb-2">Sending to:</p>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src={selectedContact.avatar} />
                      <AvatarFallback>{selectedContact.name[0]}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="font-medium">{selectedContact.name}</p>
                      <p className="text-sm text-muted-foreground">{selectedContact.email}</p>
                    </div>
                  </div>
                </Card>
              )}

              <Button
                onClick={handleSend}
                disabled={!selectedContact || !amount}
                className="w-full gradient-primary"
              >
                Continue
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SendMoney;
