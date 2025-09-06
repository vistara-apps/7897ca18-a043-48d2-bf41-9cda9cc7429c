'use client';

import { useState } from 'react';
import { useX402Payment } from '@/lib/hooks/useX402Payment';
import { TestTube, CheckCircle, AlertCircle, Loader2, DollarSign } from 'lucide-react';

export function X402TestPanel() {
  const {
    processAgentLaunchPayment,
    processStakingPayment,
    checkPaymentStatus,
    getUSDCBalance,
    isProcessing,
    usdcBalance,
    formatAmount,
    isReady,
    error,
    lastPaymentResult,
  } = useX402Payment();

  const [testResults, setTestResults] = useState<{
    balanceCheck: boolean | null;
    agentPayment: boolean | null;
    stakingPayment: boolean | null;
    statusCheck: boolean | null;
  }>({
    balanceCheck: null,
    agentPayment: null,
    stakingPayment: null,
    statusCheck: null,
  });

  const [testTransactionHash, setTestTransactionHash] = useState<string>('');

  const runBalanceTest = async () => {
    try {
      const balance = await getUSDCBalance();
      setTestResults(prev => ({ ...prev, balanceCheck: balance >= 0 }));
    } catch (err) {
      setTestResults(prev => ({ ...prev, balanceCheck: false }));
    }
  };

  const runAgentPaymentTest = async () => {
    try {
      const result = await processAgentLaunchPayment(
        '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6', // Test recipient
        'test-agent-123'
      );
      setTestResults(prev => ({ ...prev, agentPayment: result.success }));
      if (result.transactionHash) {
        setTestTransactionHash(result.transactionHash);
      }
    } catch (err) {
      setTestResults(prev => ({ ...prev, agentPayment: false }));
    }
  };

  const runStakingPaymentTest = async () => {
    try {
      const result = await processStakingPayment(
        '0x742d35Cc6634C0532925a3b8D4C9db96C4b4d8b6', // Test recipient
        'test-user-123'
      );
      setTestResults(prev => ({ ...prev, stakingPayment: result.success }));
      if (result.transactionHash) {
        setTestTransactionHash(result.transactionHash);
      }
    } catch (err) {
      setTestResults(prev => ({ ...prev, stakingPayment: false }));
    }
  };

  const runStatusTest = async () => {
    if (!testTransactionHash) {
      setTestResults(prev => ({ ...prev, statusCheck: false }));
      return;
    }

    try {
      const status = await checkPaymentStatus(testTransactionHash);
      setTestResults(prev => ({ ...prev, statusCheck: status.status !== 'failed' }));
    } catch (err) {
      setTestResults(prev => ({ ...prev, statusCheck: false }));
    }
  };

  const runAllTests = async () => {
    await runBalanceTest();
    // Note: Payment tests require actual USDC balance and should be run carefully
    // await runAgentPaymentTest();
    // await runStakingPaymentTest();
    if (testTransactionHash) {
      await runStatusTest();
    }
  };

  const getTestIcon = (result: boolean | null) => {
    if (result === null) return <div className="w-4 h-4 bg-gray-500 rounded-full" />;
    if (result === true) return <CheckCircle className="w-4 h-4 text-green-500" />;
    return <AlertCircle className="w-4 h-4 text-red-500" />;
  };

  return (
    <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl border border-white border-opacity-10 p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
          <TestTube className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-white">X402 Payment Tests</h3>
          <p className="text-sm text-white text-opacity-70">Verify x402 integration</p>
        </div>
      </div>

      {/* Connection Status */}
      <div className="mb-6 p-4 bg-black bg-opacity-20 rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-white text-opacity-70">Connection Status</span>
          <div className="flex items-center gap-2">
            {isReady ? (
              <>
                <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                <span className="text-green-400 text-sm">Connected</span>
              </>
            ) : (
              <>
                <div className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></div>
                <span className="text-yellow-400 text-sm">Connecting...</span>
              </>
            )}
          </div>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-white text-opacity-70">USDC Balance</span>
          <span className="text-white font-mono">
            {isReady ? `$${formatAmount(usdcBalance)}` : '---'}
          </span>
        </div>
      </div>

      {/* Test Results */}
      <div className="space-y-3 mb-6">
        <div className="flex items-center justify-between p-3 bg-black bg-opacity-20 rounded-lg">
          <span className="text-white">Balance Check</span>
          <div className="flex items-center gap-2">
            {getTestIcon(testResults.balanceCheck)}
            <button
              onClick={runBalanceTest}
              disabled={isProcessing || !isReady}
              className="text-xs px-2 py-1 bg-blue-500 hover:bg-blue-600 text-white rounded disabled:opacity-50"
            >
              Test
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 bg-black bg-opacity-20 rounded-lg">
          <span className="text-white">Agent Payment ($5)</span>
          <div className="flex items-center gap-2">
            {getTestIcon(testResults.agentPayment)}
            <button
              onClick={runAgentPaymentTest}
              disabled={isProcessing || !isReady || usdcBalance < 5_000000}
              className="text-xs px-2 py-1 bg-purple-500 hover:bg-purple-600 text-white rounded disabled:opacity-50"
            >
              Test
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 bg-black bg-opacity-20 rounded-lg">
          <span className="text-white">Staking Payment ($20)</span>
          <div className="flex items-center gap-2">
            {getTestIcon(testResults.stakingPayment)}
            <button
              onClick={runStakingPaymentTest}
              disabled={isProcessing || !isReady || usdcBalance < 20_000000}
              className="text-xs px-2 py-1 bg-pink-500 hover:bg-pink-600 text-white rounded disabled:opacity-50"
            >
              Test
            </button>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 bg-black bg-opacity-20 rounded-lg">
          <span className="text-white">Status Check</span>
          <div className="flex items-center gap-2">
            {getTestIcon(testResults.statusCheck)}
            <button
              onClick={runStatusTest}
              disabled={isProcessing || !testTransactionHash}
              className="text-xs px-2 py-1 bg-green-500 hover:bg-green-600 text-white rounded disabled:opacity-50"
            >
              Test
            </button>
          </div>
        </div>
      </div>

      {/* Test Transaction Hash */}
      {testTransactionHash && (
        <div className="mb-4 p-3 bg-black bg-opacity-20 rounded-lg">
          <div className="text-xs text-white text-opacity-70 mb-1">Test Transaction</div>
          <div className="text-xs text-white font-mono break-all">
            {testTransactionHash}
          </div>
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div className="mb-4 p-3 bg-red-500 bg-opacity-10 border border-red-500 border-opacity-20 rounded-lg">
          <div className="flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-500" />
            <span className="text-red-500 text-sm">{error}</span>
          </div>
        </div>
      )}

      {/* Last Payment Result */}
      {lastPaymentResult && (
        <div className="mb-4 p-3 bg-black bg-opacity-20 rounded-lg">
          <div className="text-xs text-white text-opacity-70 mb-2">Last Payment Result</div>
          <div className="text-xs text-white">
            <div>Success: {lastPaymentResult.success ? 'Yes' : 'No'}</div>
            {lastPaymentResult.transactionHash && (
              <div>TX: {lastPaymentResult.transactionHash.slice(0, 10)}...</div>
            )}
            {lastPaymentResult.error && (
              <div className="text-red-400">Error: {lastPaymentResult.error}</div>
            )}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={runAllTests}
          disabled={isProcessing || !isReady}
          className="flex-1 px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white rounded-lg transition-all disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {isProcessing ? (
            <Loader2 className="w-4 h-4 animate-spin" />
          ) : (
            <TestTube className="w-4 h-4" />
          )}
          Run Safe Tests
        </button>
      </div>

      {/* Warning */}
      <div className="mt-4 p-3 bg-yellow-500 bg-opacity-10 border border-yellow-500 border-opacity-20 rounded-lg">
        <div className="flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-yellow-500" />
          <div className="text-yellow-500 text-sm">
            <div className="font-medium">Testing Warning</div>
            <div className="text-yellow-400 text-opacity-80">
              Payment tests require real USDC and will execute actual transactions. Use with caution.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
