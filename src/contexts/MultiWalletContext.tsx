import React, { createContext, useContext, useState, useEffect } from 'react';

interface WalletInfo {
  address: string;
  connector?: string;
  timestamp: number;
}

interface MultiWalletContextType {
  connectedWallets: WalletInfo[];
  addWallet: (address: string, connector?: string) => void;
  removeWallet: (address: string) => void;
  clearAllWallets: () => void;
}

const MultiWalletContext = createContext<MultiWalletContextType | undefined>(undefined);

export function MultiWalletProvider({ children }: { children: React.ReactNode }) {
  const [connectedWallets, setConnectedWallets] = useState<WalletInfo[]>(() => {
    const stored = localStorage.getItem('connected_wallets');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('connected_wallets', JSON.stringify(connectedWallets));
  }, [connectedWallets]);

  const addWallet = (address: string, connector?: string) => {
    setConnectedWallets(prev => {
      // Check if wallet already exists
      if (prev.some(w => w.address.toLowerCase() === address.toLowerCase())) {
        return prev;
      }
      return [...prev, { address, connector, timestamp: Date.now() }];
    });
  };

  const removeWallet = (address: string) => {
    setConnectedWallets(prev => prev.filter(w => w.address.toLowerCase() !== address.toLowerCase()));
  };

  const clearAllWallets = () => {
    setConnectedWallets([]);
  };

  return (
    <MultiWalletContext.Provider value={{ connectedWallets, addWallet, removeWallet, clearAllWallets }}>
      {children}
    </MultiWalletContext.Provider>
  );
}

export function useMultiWallet() {
  const context = useContext(MultiWalletContext);
  if (!context) {
    throw new Error('useMultiWallet must be used within MultiWalletProvider');
  }
  return context;
}
