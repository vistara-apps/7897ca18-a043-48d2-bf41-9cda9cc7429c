import { createPublicClient, createWalletClient, http, parseEther, formatEther } from 'viem';
import { base } from 'viem/chains';
import type { WalletConnection, TransactionRequest } from '@/types';

// Base network configuration
const BASE_RPC_URL = process.env.NEXT_PUBLIC_BASE_RPC_URL || 'https://developer-rpc.base.org';

// Create public client for reading blockchain data
export const publicClient = createPublicClient({
  chain: base,
  transport: http(BASE_RPC_URL),
});

// Wallet connection utilities
export class WalletService {
  private static instance: WalletService;
  private connection: WalletConnection | null = null;

  static getInstance(): WalletService {
    if (!WalletService.instance) {
      WalletService.instance = new WalletService();
    }
    return WalletService.instance;
  }

  async connectWallet(): Promise<WalletConnection | null> {
    try {
      // Check if wallet is available
      if (typeof window === 'undefined' || !window.ethereum) {
        throw new Error('No wallet found. Please install a Web3 wallet.');
      }

      // Request account access
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts',
      });

      if (!accounts || accounts.length === 0) {
        throw new Error('No accounts found');
      }

      // Get chain ID
      const chainId = await window.ethereum.request({
        method: 'eth_chainId',
      });

      const connection: WalletConnection = {
        address: accounts[0],
        isConnected: true,
        chainId: parseInt(chainId, 16),
      };

      this.connection = connection;
      return connection;
    } catch (error) {
      console.error('Error connecting wallet:', error);
      return null;
    }
  }

  async switchToBase(): Promise<boolean> {
    try {
      if (!window.ethereum) return false;

      await window.ethereum.request({
        method: 'wallet_switchEthereumChain',
        params: [{ chainId: '0x2105' }], // Base mainnet chain ID
      });

      return true;
    } catch (error: any) {
      // If the chain hasn't been added to the wallet
      if (error.code === 4902) {
        try {
          await window.ethereum.request({
            method: 'wallet_addEthereumChain',
            params: [
              {
                chainId: '0x2105',
                chainName: 'Base',
                nativeCurrency: {
                  name: 'Ethereum',
                  symbol: 'ETH',
                  decimals: 18,
                },
                rpcUrls: [BASE_RPC_URL],
                blockExplorerUrls: ['https://basescan.org'],
              },
            ],
          });
          return true;
        } catch (addError) {
          console.error('Error adding Base network:', addError);
          return false;
        }
      }
      console.error('Error switching to Base:', error);
      return false;
    }
  }

  async getBalance(address: string): Promise<string> {
    try {
      const balance = await publicClient.getBalance({
        address: address as `0x${string}`,
      });
      return formatEther(balance);
    } catch (error) {
      console.error('Error getting balance:', error);
      return '0';
    }
  }

  async sendTransaction(transaction: TransactionRequest): Promise<string | null> {
    try {
      if (!window.ethereum || !this.connection) {
        throw new Error('Wallet not connected');
      }

      const txHash = await window.ethereum.request({
        method: 'eth_sendTransaction',
        params: [
          {
            from: this.connection.address,
            to: transaction.to,
            value: transaction.value,
            data: transaction.data,
            gas: transaction.gasLimit,
          },
        ],
      });

      return txHash;
    } catch (error) {
      console.error('Error sending transaction:', error);
      return null;
    }
  }

  async waitForTransaction(txHash: string): Promise<boolean> {
    try {
      const receipt = await publicClient.waitForTransactionReceipt({
        hash: txHash as `0x${string}`,
      });
      return receipt.status === 'success';
    } catch (error) {
      console.error('Error waiting for transaction:', error);
      return false;
    }
  }

  getConnection(): WalletConnection | null {
    return this.connection;
  }

  disconnect(): void {
    this.connection = null;
  }

  // Listen for account changes
  onAccountsChanged(callback: (accounts: string[]) => void): void {
    if (window.ethereum) {
      window.ethereum.on('accountsChanged', callback);
    }
  }

  // Listen for chain changes
  onChainChanged(callback: (chainId: string) => void): void {
    if (window.ethereum) {
      window.ethereum.on('chainChanged', callback);
    }
  }

  // Remove event listeners
  removeListeners(): void {
    if (window.ethereum) {
      window.ethereum.removeAllListeners('accountsChanged');
      window.ethereum.removeAllListeners('chainChanged');
    }
  }
}

// Utility functions for common operations
export const walletUtils = {
  formatAddress(address: string): string {
    if (!address) return '';
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  },

  isValidAddress(address: string): boolean {
    return /^0x[a-fA-F0-9]{40}$/.test(address);
  },

  parseEthAmount(amount: string): bigint {
    try {
      return parseEther(amount);
    } catch {
      return BigInt(0);
    }
  },

  formatEthAmount(amount: bigint): string {
    return formatEther(amount);
  },

  async estimateGas(transaction: TransactionRequest): Promise<string> {
    try {
      const gas = await publicClient.estimateGas({
        to: transaction.to as `0x${string}`,
        value: BigInt(transaction.value),
        data: transaction.data as `0x${string}`,
      });
      return gas.toString();
    } catch (error) {
      console.error('Error estimating gas:', error);
      return '21000'; // Default gas limit
    }
  },
};

// Smart contract interaction utilities
export const contractUtils = {
  // Encode function call data
  encodeFunctionCall(functionSignature: string, params: any[]): string {
    // This is a simplified implementation
    // In a real app, you'd use a proper ABI encoder
    return '0x';
  },

  // Decode transaction receipt logs
  decodeTransactionLogs(receipt: any): any[] {
    // This is a simplified implementation
    // In a real app, you'd use a proper ABI decoder
    return [];
  },
};

// Type declarations for window.ethereum
declare global {
  interface Window {
    ethereum?: {
      request: (args: { method: string; params?: any[] }) => Promise<any>;
      on: (event: string, callback: (...args: any[]) => void) => void;
      removeAllListeners: (event: string) => void;
      isMetaMask?: boolean;
      isCoinbaseWallet?: boolean;
    };
  }
}
