import { Smartphone, Zap, Droplet, CreditCard, Wifi, Tv, Check, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import DashboardLayout from "@/components/DashboardLayout";
import { useState, useEffect } from "react";
import { getProviders, processPayment, generateClientId, type Provider, validateProvider, billVerify } from "@/lib/billing-api";
import { toast } from "@/hooks/use-toast";

const Payments = () => {
  const [providers, setProviders] = useState<Provider[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<{ serviceId: number; label: string } | null>(null);
  const [selectedProvider, setSelectedProvider] = useState<Provider | null>(null);
  const [isProviderModalOpen, setIsProviderModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isProcessing, setIsProcessing] = useState(false);
  const [number, setNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [selectedPaymentMode, setSelectedPaymentMode] = useState();
  const [providerValidation, setProviderValidation] = useState<{
    is_validation: number;
    params: { name: string; placeholder: string }[];
    payment_modes: { mode: string }[];
  } | null>(null);
  const [formValues, setFormValues] = useState<Record<string, any>>({});
  const [billData, setBillData] = useState<any>(null);



  const filteredProviders = selectedCategory
    ? providers.filter(p => p.service_id === selectedCategory.serviceId)
    : [];

  const billCategories = [
    { icon: Smartphone, label: "Mobile Recharge", cashback: "5% cashback", color: "text-primary", serviceId: 1 },
    { icon: Tv, label: "DTH/Cable", cashback: "3% cashback", color: "text-accent", serviceId: 2 },
    { icon: Zap, label: "Electricity", cashback: "3% cashback", color: "text-accent", serviceId: 5 },
    { icon: Droplet, label: "Water", cashback: "2% cashback", color: "text-primary", serviceId: 6 },
    { icon: Wifi, label: "Internet", cashback: "4% cashback", color: "text-accent", serviceId: 10 },
    { icon: CreditCard, label: "Credit Card", cashback: "1% cashback", color: "text-primary", serviceId: 37 },
  ];

  useEffect(() => {
    fetchProviders();
  }, []);

  const fetchProviders = async () => {
    setIsLoading(true);
    try {
      const response = await getProviders();
      if (response.status === "success") {
        setProviders(response.providers);
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load providers. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCategoryClick = (category: typeof billCategories[0]) => {
    if (category.serviceId === null) {
      toast({
        title: "Coming Soon",
        description: `${category.label} integration is coming soon!`,
      });
      return;
    }

    setSelectedCategory({ serviceId: category.serviceId, label: category.label });
    setIsProviderModalOpen(true);
    setSelectedProvider(null);
    setNumber("");
    setAmount("");
  };

  const handleProviderSelect = async (provider: Provider) => {
    setSelectedProvider(provider);

    if (provider.service_id !== 1 && provider.service_id !== 2) {
      setIsProcessing(true);
      try {
        const data = await validateProvider(provider.provider_id);
        if (data.status === "success") setProviderValidation(data);
        else toast({ title: "Validation Failed", description: "Unable to validate provider", variant: "destructive" });
      } catch (error) {
        console.error(error);
        toast({ title: "Error", description: "Failed to validate provider", variant: "destructive" });
      } finally {
        setIsProcessing(false);
      }
    }

  };

  const handleBillVerifyClick = async () => {
    if (!selectedProvider) return;

    setIsProcessing(true);
    try {
      const response = await billVerify(selectedProvider.provider_id, formValues);

      if (response.status === "success") {
        setBillData(response); // store API response
        toast({
          title: "Bill Verified",
          description: "You can now proceed to payment.",
        });
      } else {
        toast({
          title: "Failed",
          description: response.message || "Bill verify failed",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePayment = async () => {
    if (!selectedProvider || !number || !amount) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);
    try {
      const clientId = generateClientId();
      const response = await processPayment(number, parseFloat(amount), selectedProvider.provider_id, clientId);

      if (response.status === "success") {
        toast({
          title: "Payment Successful",
          description: `${response.message}. Reference: ${response.operator_ref}`,
        });
        setIsProviderModalOpen(false);
        setNumber("");
        setAmount("");
        setSelectedProvider(null);
      } else if (response.status === "pending") {
        toast({
          title: "Payment Pending",
          description: response.message,
        });
      } else {
        toast({
          title: "Payment Failed",
          description: response.message,
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Payment processing failed. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePaymentBill = async () => {
    if (!selectedProvider || !billData?.verified_ref_id) {
      toast({ title: "Error", description: "Bill must be verified first", variant: "destructive" });
      return;
    }

    setIsProcessing(true);
    try {
      const clientId = generateClientId(); // unique reference
      const response = await processPayment(
        formValues["optional1"],          // consumer ID / optional1
        parseFloat(billData.amount),      // verified bill amount
        selectedProvider.provider_id,
        clientId,
        billData.verified_ref_id           // optional4
      );

      if (response.status === "success") {
        toast({ title: "Payment Successful", description: `Ref: ${response.operator_ref}` });
        setIsProviderModalOpen(false);
        setSelectedProvider(null);
        setNumber("");
        setAmount("");
        setBillData(null);
      } else {
        toast({ title: "Payment Failed", description: response.message, variant: "destructive" });
      }
    } catch (error) {
      toast({ title: "Error", description: "Payment failed", variant: "destructive" });
    } finally {
      setIsProcessing(false);
    }
  };


  const recentPayments = [
    { service: "Vodafone Mobile", amount: "$25.00", date: "Jan 30, 2025", status: "success" },
    { service: "Electricity Bill", amount: "$142.50", date: "Jan 28, 2025", status: "success" },
    { service: "Airtel DTH", amount: "$35.00", date: "Jan 25, 2025", status: "success" },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="animate-fade-in">
          <h1 className="text-3xl font-bold mb-2">Payments & Bills</h1>
          <p className="text-muted-foreground">Pay your bills and earn cashback on every transaction</p>
        </div>

        {/* Quick Payment Categories */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 animate-slide-up">
          {billCategories.map((category, index) => (
            <Card
              key={category.label}
              className="glass-card cursor-pointer transition-all hover:scale-105 hover:border-primary/50 group"
              style={{ animationDelay: `${index * 0.05}s` }}
              onClick={() => handleCategoryClick(category)}
            >
              <CardContent className="flex flex-col items-center justify-center p-6 gap-2">
                <div className="rounded-full bg-primary/10 p-4 group-hover:bg-primary/20 transition-colors">
                  <category.icon className={`h-6 w-6 ${category.color}`} />
                </div>
                <span className="text-sm font-medium text-center">{category.label}</span>
                <span className="text-xs text-accent">{category.cashback}</span>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Provider Selection Modal */}
        <Dialog open={isProviderModalOpen} onOpenChange={setIsProviderModalOpen}>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>
                {selectedProvider ? `Pay ${selectedCategory?.label}` : `Select ${selectedCategory?.label} Provider`}
              </DialogTitle>
            </DialogHeader>

            {!selectedProvider ? (
              <ScrollArea className="h-[400px] pr-4">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 p-2">
                  {isLoading ? (
                    <div className="col-span-full flex items-center justify-center py-8">
                      <Loader2 className="h-8 w-8 animate-spin text-primary" />
                    </div>
                  ) : filteredProviders.length > 0 ? (
                    filteredProviders.map((provider) => (
                      <Card
                        key={provider.provider_id}
                        className="cursor-pointer transition-all hover:scale-105 hover:border-primary/50 group"
                        onClick={() => handleProviderSelect(provider)}
                      >
                        <CardContent className="flex flex-col items-center justify-center p-4 gap-3">
                          <img
                            src={provider.provider_icon}
                            alt={provider.provider_name}
                            className="h-12 w-12 object-contain"
                          />
                          <span className="text-sm font-medium text-center">{provider.provider_name}</span>
                        </CardContent>
                      </Card>
                    ))
                  ) : (
                    <div className="col-span-full text-center py-8 text-muted-foreground">
                      No providers available
                    </div>
                  )}
                </div>
              </ScrollArea>
            ) : (
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50">
                  <img
                    src={selectedProvider.provider_icon}
                    alt={selectedProvider.provider_name}
                    className="h-10 w-10 object-contain"
                  />
                  <div>
                    <p className="font-medium">{selectedProvider.provider_name}</p>
                    <p className="text-sm text-muted-foreground">{selectedProvider.service_name}</p>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="ml-auto"
                    onClick={() => setSelectedProvider(null)}
                  >
                    Change
                  </Button>
                </div>

                <div className="space-y-4">
                  {(selectedCategory?.serviceId === 1 || selectedCategory?.serviceId === 2) && (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="modal-number">
                          {selectedCategory?.serviceId === 1 ? "Mobile Number" : "Account Number"}
                        </Label>
                        <Input
                          id="modal-number"
                          placeholder={selectedCategory?.serviceId === 1 ? "Enter mobile number" : "Enter account number"}
                          value={number}
                          onChange={(e) => setNumber(e.target.value)}
                        />
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="modal-amount">Amount</Label>
                        <Input
                          id="modal-amount"
                          type="number"
                          placeholder="Enter amount"
                          value={amount}
                          onChange={(e) => setAmount(e.target.value)}
                        />
                      </div>
                      <Button
                        className="w-full gradient-primary hover:opacity-90"
                        onClick={handlePayment}
                        disabled={isProcessing}
                      >
                        {isProcessing ? (
                          <>
                            <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                            Processing...
                          </>
                        ) : (
                          "Pay Now"
                        )}
                      </Button>
                    </>
                  )}

                  {/* Provider validation inputs & Bill Verify / Pay Now buttons */}
                  {selectedCategory?.serviceId !== 1 && selectedCategory?.serviceId !== 2 && providerValidation?.is_validation === 1 && (
                    <div className="space-y-4">
                      {providerValidation.params.map((param) => (
                        <div className="space-y-2" key={param.name}>
                          <Label htmlFor={param.name}>{param.placeholder}</Label>
                          <Input
                            id={param.name}
                            placeholder={param.placeholder}
                            value={formValues[param.name] || ""}
                            onChange={(e) =>
                              setFormValues({ ...formValues, [param.name]: e.target.value })
                            }
                          />
                        </div>
                      ))}

                      {!billData && (
                        <Button
                          className="w-full gradient-primary hover:opacity-90"
                          onClick={handleBillVerifyClick}
                          disabled={isProcessing}
                        >
                          {isProcessing ? (
                            <>
                              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                              Processing...
                            </>
                          ) : (
                            "Bill Verify"
                          )}
                        </Button>
                      )}

                      {billData && (
                        <Button
                          className="w-full gradient-primary hover:opacity-90"
                          onClick={handlePaymentBill}
                          disabled={isProcessing}
                        >
                          {isProcessing ? (
                            <>
                              <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                              Processing...
                            </>
                          ) : (
                            "Pay Now"
                          )}
                        </Button>
                      )}
                    </div>
                  )}
                </div>

              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Quick Info Card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card className="lg:col-span-2 glass-card animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <CardHeader>
              <CardTitle>How to Pay Bills</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="rounded-full bg-primary/10 p-2 mt-1">
                  <span className="text-sm font-bold text-primary">1</span>
                </div>
                <div>
                  <p className="font-medium">Select Bill Category</p>
                  <p className="text-sm text-muted-foreground">Click on any category above to start</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="rounded-full bg-primary/10 p-2 mt-1">
                  <span className="text-sm font-bold text-primary">2</span>
                </div>
                <div>
                  <p className="font-medium">Choose Your Provider</p>
                  <p className="text-sm text-muted-foreground">Select from available service providers</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="rounded-full bg-primary/10 p-2 mt-1">
                  <span className="text-sm font-bold text-primary">3</span>
                </div>
                <div>
                  <p className="font-medium">Enter Details & Pay</p>
                  <p className="text-sm text-muted-foreground">Fill in your account details and complete payment</p>
                </div>
              </div>
              <div className="mt-6 p-4 rounded-lg bg-accent/10 border border-accent/20">
                <p className="text-sm text-accent font-medium">💰 Earn cashback on every bill payment!</p>
              </div>
            </CardContent>
          </Card>

          {/* Recent Payments */}
          <Card className="glass-card animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <CardHeader>
              <CardTitle className="text-lg">Recent Payments</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentPayments.map((payment, index) => (
                <div
                  key={index}
                  className="flex items-start justify-between p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                >
                  <div className="flex items-start gap-2">
                    <div className="rounded-full bg-accent/20 p-1.5 mt-0.5">
                      <Check className="h-3 w-3 text-accent" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{payment.service}</p>
                      <p className="text-xs text-muted-foreground">{payment.date}</p>
                    </div>
                  </div>
                  <span className="text-sm font-semibold">{payment.amount}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Saved Billers */}
        <Card className="glass-card animate-fade-in" style={{ animationDelay: "0.4s" }}>
          <CardHeader>
            <CardTitle>Saved Billers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {["Vodafone - 9876543210", "State Electricity - ACC123456", "Airtel DTH - 234567890"].map((biller, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 rounded-lg border border-border hover:border-primary/50 transition-colors"
                >
                  <span className="text-sm font-medium">{biller}</span>
                  <Button size="sm" variant="outline" className="border-primary/30">
                    Pay
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout >
  );
};

export default Payments;
