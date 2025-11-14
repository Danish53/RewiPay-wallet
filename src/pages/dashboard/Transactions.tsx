import { Download, Filter, Search, ArrowUpRight, ArrowDownLeft, CreditCard, Coins } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import DashboardLayout from "@/components/DashboardLayout";

const Transactions = () => {
  const transactions = [
    {
      id: "TXN001",
      type: "payment",
      merchant: "Amazon",
      category: "Shopping",
      amount: "-$127.99",
      date: "Jan 30, 2025",
      time: "2:30 PM",
      status: "success",
      icon: CreditCard,
    },
    {
      id: "TXN002",
      type: "received",
      merchant: "Salary Deposit",
      category: "Income",
      amount: "+$3,200.00",
      date: "Jan 28, 2025",
      time: "9:00 AM",
      status: "success",
      icon: ArrowDownLeft,
    },
    {
      id: "TXN003",
      type: "crypto",
      merchant: "Bitcoin Purchase",
      category: "Crypto",
      amount: "-$500.00",
      date: "Jan 27, 2025",
      time: "4:15 PM",
      status: "success",
      icon: Coins,
    },
    {
      id: "TXN004",
      type: "payment",
      merchant: "Uber",
      category: "Transport",
      amount: "-$24.50",
      date: "Jan 26, 2025",
      time: "6:15 PM",
      status: "success",
      icon: CreditCard,
    },
    {
      id: "TXN005",
      type: "payment",
      merchant: "Netflix",
      category: "Subscription",
      amount: "-$15.99",
      date: "Jan 25, 2025",
      time: "11:20 AM",
      status: "success",
      icon: CreditCard,
    },
    {
      id: "TXN006",
      type: "sent",
      merchant: "John Doe",
      category: "Transfer",
      amount: "-$150.00",
      date: "Jan 24, 2025",
      time: "3:45 PM",
      status: "success",
      icon: ArrowUpRight,
    },
    {
      id: "TXN007",
      type: "payment",
      merchant: "Electricity Bill",
      category: "Bills",
      amount: "-$142.50",
      date: "Jan 23, 2025",
      time: "10:30 AM",
      status: "success",
      icon: CreditCard,
    },
    {
      id: "TXN008",
      type: "received",
      merchant: "Cashback Reward",
      category: "Rewards",
      amount: "+$43.20",
      date: "Jan 22, 2025",
      time: "2:15 PM",
      status: "success",
      icon: ArrowDownLeft,
    },
  ];

  const stats = [
    { label: "Total Transactions", value: "142", period: "This month" },
    { label: "Total Spent", value: "$2,847.31", period: "This month" },
    { label: "Total Received", value: "$3,243.20", period: "This month" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 animate-fade-in">
          <div>
            <h1 className="text-3xl font-bold mb-2">Transaction History</h1>
            <p className="text-muted-foreground">View and manage all your transactions</p>
          </div>
          <Button variant="outline" className="border-primary/30">
            <Download className="mr-2 h-4 w-4" />
            Export Statement
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <Card
              key={stat.label}
              className="glass-card animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardHeader>
                <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <p className="text-sm text-muted-foreground">{stat.period}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Filters & Search */}
        <Card className="glass-card animate-fade-in" style={{ animationDelay: "0.2s" }}>
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search transactions..."
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <select className="px-4 py-2 rounded-lg bg-secondary border border-border focus:outline-none focus:ring-2 focus:ring-primary">
                  <option>All Categories</option>
                  <option>Shopping</option>
                  <option>Bills</option>
                  <option>Crypto</option>
                  <option>Transfer</option>
                  <option>Income</option>
                </select>
                <Button variant="outline" className="border-primary/30">
                  <Filter className="mr-2 h-4 w-4" />
                  Filters
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Transactions List */}
        <Card className="glass-card animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <CardHeader>
            <CardTitle>All Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {transactions.map((transaction, index) => (
                <div
                  key={transaction.id}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 sm:gap-0 p-4 rounded-lg hover:bg-secondary/50 transition-colors group"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div
                      className={`rounded-full p-3 ${
                        transaction.type === "received"
                          ? "bg-accent/20"
                          : transaction.type === "crypto"
                          ? "bg-primary/20"
                          : "bg-secondary"
                      }`}
                    >
                      <transaction.icon
                        className={`h-5 w-5 ${
                          transaction.type === "received"
                            ? "text-accent"
                            : transaction.type === "crypto"
                            ? "text-primary"
                            : "text-muted-foreground"
                        }`}
                      />
                    </div>

                    <div className="flex-1">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-1 gap-1 sm:gap-0">
                        <p className="font-semibold text-base sm:text-sm">{transaction.merchant}</p>
                        <span
                          className={`text-lg font-semibold ${
                            transaction.amount.startsWith("+") ? "text-accent" : "text-foreground"
                          }`}
                        >
                          {transaction.amount}
                        </span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-sm text-muted-foreground">
                        <span>{transaction.category}</span>
                        <span>•</span>
                        <span>{transaction.date}</span>
                        <span>•</span>
                        <span>{transaction.time}</span>
                        <span>•</span>
                        <span className="text-accent">{transaction.id}</span>
                      </div>
                    </div>
                  </div>

                  <Button
                    size="sm"
                    variant="ghost"
                    className="w-full sm:w-auto mt-2 sm:mt-0 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity"
                  >
                    Details
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Transactions;
