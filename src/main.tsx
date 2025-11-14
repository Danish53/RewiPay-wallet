import { StrictMode } from 'react';
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BrowserRouter } from 'react-router-dom';
import { WagmiProvider } from 'wagmi';
import { ThemeProvider } from '@/components/ThemeProvider';
import { MultiWalletProvider } from '@/contexts/MultiWalletContext';
import { config } from '@/lib/wallet-config';
import App from "./App.tsx";
import "./index.css";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <WagmiProvider config={config}>
        <MultiWalletProvider>
          <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </ThemeProvider>
        </MultiWalletProvider>
      </WagmiProvider>
    </QueryClientProvider>
  </StrictMode>
);
