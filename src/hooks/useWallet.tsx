'use client';

import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { WalletService } from '@/lib/wallet';
import { userService } from '@/lib/supabase';
import type { WalletConnection, User } from '@/types';

interface WalletContextType {
  connection: WalletConnection | null;
  user: User | null;
  isConnecting: boolean;
  error: string | null;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  switchToBase: () => Promise<boolean>;
  refreshUser: () => Promise<void>;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: React.ReactNode }) {
  const [connection, setConnection] = useState<WalletConnection | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const walletService = WalletService.getInstance();

  const refreshUser = useCallback(async () => {
    if (!connection?.address) return;

    try {
      let userData = await userService.getUserByWallet(connection.address);
      
      if (!userData) {
        // Create new user if doesn't exist
        userData = await userService.createUser({
          walletAddress: connection.address,
          creditBalance: 0,
          stakedAmount: 0,
        });
      }

      setUser(userData);
    } catch (error) {
      console.error('Error refreshing user:', error);
    }
  }, [connection?.address]);

  const connectWallet = useCallback(async () => {
    setIsConnecting(true);
    setError(null);

    try {
      const walletConnection = await walletService.connectWallet();
      
      if (!walletConnection) {
        throw new Error('Failed to connect wallet');
      }

      // Check if we're on Base network
      if (walletConnection.chainId !== 8453) { // Base mainnet chain ID
        const switched = await walletService.switchToBase();
        if (!switched) {
          throw new Error('Please switch to Base network');
        }
        // Update chain ID after switching
        walletConnection.chainId = 8453;
      }

      setConnection(walletConnection);
      
      // Fetch or create user
      await refreshUser();
    } catch (error: any) {
      setError(error.message || 'Failed to connect wallet');
      console.error('Wallet connection error:', error);
    } finally {
      setIsConnecting(false);
    }
  }, [refreshUser]);

  const disconnectWallet = useCallback(() => {
    walletService.disconnect();
    setConnection(null);
    setUser(null);
    setError(null);
  }, []);

  const switchToBase = useCallback(async (): Promise<boolean> => {
    try {
      const success = await walletService.switchToBase();
      if (success && connection) {
        setConnection({ ...connection, chainId: 8453 });
      }
      return success;
    } catch (error) {
      console.error('Error switching to Base:', error);
      return false;
    }
  }, [connection]);

  // Set up wallet event listeners
  useEffect(() => {
    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        disconnectWallet();
      } else if (connection && accounts[0] !== connection.address) {
        // Account changed, reconnect
        connectWallet();
      }
    };

    const handleChainChanged = (chainId: string) => {
      const newChainId = parseInt(chainId, 16);
      if (connection) {
        setConnection({ ...connection, chainId: newChainId });
        
        // If not on Base, show warning
        if (newChainId !== 8453) {
          setError('Please switch to Base network for full functionality');
        } else {
          setError(null);
        }
      }
    };

    walletService.onAccountsChanged(handleAccountsChanged);
    walletService.onChainChanged(handleChainChanged);

    return () => {
      walletService.removeListeners();
    };
  }, [connection, connectWallet, disconnectWallet]);

  // Auto-connect if previously connected
  useEffect(() => {
    const autoConnect = async () => {
      if (typeof window !== 'undefined' && window.ethereum) {
        try {
          const accounts = await window.ethereum.request({ method: 'eth_accounts' });
          if (accounts && accounts.length > 0) {
            await connectWallet();
          }
        } catch (error) {
          console.error('Auto-connect failed:', error);
        }
      }
    };

    autoConnect();
  }, []);

  // Refresh user data when connection changes
  useEffect(() => {
    if (connection?.address) {
      refreshUser();
    }
  }, [connection?.address, refreshUser]);

  const value: WalletContextType = {
    connection,
    user,
    isConnecting,
    error,
    connectWallet,
    disconnectWallet,
    switchToBase,
    refreshUser,
  };

  return (
    <WalletContext.Provider value={value}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
}

// Additional hooks for specific wallet operations
export function useWalletBalance() {
  const { connection } = useWallet();
  const [balance, setBalance] = useState<string>('0');
  const [isLoading, setIsLoading] = useState(false);

  const walletService = WalletService.getInstance();

  const refreshBalance = useCallback(async () => {
    if (!connection?.address) return;

    setIsLoading(true);
    try {
      const newBalance = await walletService.getBalance(connection.address);
      setBalance(newBalance);
    } catch (error) {
      console.error('Error fetching balance:', error);
    } finally {
      setIsLoading(false);
    }
  }, [connection?.address]);

  useEffect(() => {
    refreshBalance();
  }, [refreshBalance]);

  return { balance, isLoading, refreshBalance };
}

export function useWalletTransaction() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const walletService = WalletService.getInstance();

  const sendTransaction = useCallback(async (transaction: any) => {
    setIsLoading(true);
    setError(null);

    try {
      const txHash = await walletService.sendTransaction(transaction);
      if (!txHash) {
        throw new Error('Transaction failed');
      }

      const success = await walletService.waitForTransaction(txHash);
      if (!success) {
        throw new Error('Transaction was not successful');
      }

      return txHash;
    } catch (error: any) {
      setError(error.message || 'Transaction failed');
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  return { sendTransaction, isLoading, error };
}
