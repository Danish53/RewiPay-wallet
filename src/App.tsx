import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Payments from "./pages/dashboard/Payments";
import Crypto from "./pages/dashboard/Crypto";
import Rewards from "./pages/dashboard/Rewards";
import Investments from "./pages/dashboard/Investments";
import Transactions from "./pages/dashboard/Transactions";
import Settings from "./pages/dashboard/Settings";
import SendMoney from "./pages/SendMoney";
import SendMoneyConfirm from "./pages/SendMoneyConfirm";
import SendMoneySuccess from "./pages/SendMoneySuccess";
import ReceiveMoney from "./pages/ReceiveMoney";
import InvestmentDetails from "./pages/InvestmentDetails";
import InvestmentConfirm from "./pages/InvestmentConfirm";
import InvestmentSuccess from "./pages/InvestmentSuccess";
import CryptoBuy from "./pages/CryptoBuy";
import CryptoBuyConfirm from "./pages/CryptoBuyConfirm";
import CryptoBuySuccess from "./pages/CryptoBuySuccess";
import CryptoSell from "./pages/CryptoSell";
import CryptoSellConfirm from "./pages/CryptoSellConfirm";
import CryptoSellSuccess from "./pages/CryptoSellSuccess";
import CryptoSwap from "./pages/CryptoSwap";
import CryptoSwapConfirm from "./pages/CryptoSwapConfirm";
import CryptoSwapSuccess from "./pages/CryptoSwapSuccess";
import NotFound from "./pages/NotFound";
import ScrollToTop from "@/components/ScrollToTop";
import BackToTopButton from "@/components/BackToTopButton";

const App = () => (
  <TooltipProvider>
    <Toaster />
    <Sonner />
    <ScrollToTop />
    <BackToTopButton />
    <Routes>
      <Route path="/" element={<Index />} />
      <Route path="/auth" element={<Auth />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/dashboard/payments" element={<Payments />} />
      <Route path="/dashboard/crypto" element={<Crypto />} />
      <Route path="/dashboard/rewards" element={<Rewards />} />
      <Route path="/dashboard/investments" element={<Investments />} />
      <Route path="/dashboard/transactions" element={<Transactions />} />
      <Route path="/dashboard/settings" element={<Settings />} />
      <Route path="/send-money" element={<SendMoney />} />
      <Route path="/send-money/confirm" element={<SendMoneyConfirm />} />
      <Route path="/send-money/success" element={<SendMoneySuccess />} />
      <Route path="/receive-money" element={<ReceiveMoney />} />
      <Route path="/investment/details" element={<InvestmentDetails />} />
      <Route path="/investment/confirm" element={<InvestmentConfirm />} />
      <Route path="/investment/success" element={<InvestmentSuccess />} />
      <Route path="/crypto-buy" element={<CryptoBuy />} />
      <Route path="/crypto-buy-confirm" element={<CryptoBuyConfirm />} />
      <Route path="/crypto-buy-success" element={<CryptoBuySuccess />} />
      <Route path="/crypto-sell" element={<CryptoSell />} />
      <Route path="/crypto-sell-confirm" element={<CryptoSellConfirm />} />
      <Route path="/crypto-sell-success" element={<CryptoSellSuccess />} />
      <Route path="/crypto-swap" element={<CryptoSwap />} />
      <Route path="/crypto-swap-confirm" element={<CryptoSwapConfirm />} />
      <Route path="/crypto-swap-success" element={<CryptoSwapSuccess />} />
      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  </TooltipProvider>
);

export default App;
