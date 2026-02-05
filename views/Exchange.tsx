
import React, { useState } from 'react';
import { User, AppView } from '../types';
import { RefreshCw, ArrowRight, Wallet, Info } from 'lucide-react';

interface ExchangeProps {
  user: User | null;
  setView: (view: AppView) => void;
}

const Exchange: React.FC<ExchangeProps> = ({ user, setView }) => {
  const [fromAmount, setFromAmount] = useState<string>('1000');
  const [toCurrency, setToCurrency] = useState<'BTC' | 'ETH' | 'EUR'>('BTC');
  
  const FEE_PERCENT = 0.03;
  const rates = {
    BTC: 0.0000012, // MDL to BTC
    ETH: 0.000018,
    EUR: 0.051
  };

  const amount = parseFloat(fromAmount) || 0;
  const fee = amount * FEE_PERCENT;
  const netAmount = amount - fee;
  const received = (netAmount * rates[toCurrency]).toFixed(8);

  return (
    <div className="space-y-8 animate-in slide-in-from-right-4 duration-500">
      <div className="space-y-2">
        <h1 className="text-3xl font-black neon-text">Exchange</h1>
        <p className="text-gray-400">Swap MDL to crypto or fiat instantly.</p>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-6 space-y-6">
        {/* From Section */}
        <div className="space-y-3">
          <div className="flex justify-between text-sm text-gray-400 font-medium px-2">
            <span>From</span>
            <span>Balance: {user?.balanceMdl.toLocaleString()} MDL</span>
          </div>
          <div className="flex items-center bg-black/40 border border-white/10 rounded-2xl p-4">
            <input 
              type="number" 
              className="bg-transparent text-2xl font-bold flex-1 focus:outline-none"
              value={fromAmount}
              onChange={(e) => setFromAmount(e.target.value)}
            />
            <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-xl">
              <span className="font-bold">MDL</span>
            </div>
          </div>
        </div>

        {/* Swap Icon */}
        <div className="flex justify-center -my-4 relative z-10">
          <button className="bg-purple-600 p-3 rounded-xl shadow-[0_0_20px_rgba(168,85,247,0.5)] hover:scale-110 transition-transform">
            <RefreshCw size={24} className="text-white" />
          </button>
        </div>

        {/* To Section */}
        <div className="space-y-3">
          <div className="flex justify-between text-sm text-gray-400 font-medium px-2">
            <span>To (Estimated)</span>
            <select 
              className="bg-transparent border-none focus:ring-0 text-purple-400 font-bold"
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value as any)}
            >
              <option value="BTC" className="bg-black">Bitcoin (BTC)</option>
              <option value="ETH" className="bg-black">Ethereum (ETH)</option>
              <option value="EUR" className="bg-black">Euro (EUR)</option>
            </select>
          </div>
          <div className="flex items-center bg-black/40 border border-white/10 rounded-2xl p-4">
            <div className="text-2xl font-bold flex-1">{received}</div>
            <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-xl">
              <span className="font-bold">{toCurrency}</span>
            </div>
          </div>
        </div>

        {/* Calculation Details */}
        <div className="bg-white/5 rounded-2xl p-4 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Exchange Rate</span>
            <span className="font-medium text-gray-300">1 MDL = {rates[toCurrency]} {toCurrency}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-500">Fee (3%)</span>
            <span className="font-medium text-gray-300">{fee.toFixed(2)} MDL</span>
          </div>
          <div className="border-t border-white/5 mt-2 pt-2 flex justify-between">
            <span className="font-bold text-gray-300">Total to Deduct</span>
            <span className="font-bold text-white">{amount.toLocaleString()} MDL</span>
          </div>
        </div>

        <button 
          disabled={amount < 400} // Minimum roughly 20 USD (approx 360 MDL)
          className="w-full bg-white text-black font-black py-5 rounded-2xl hover:bg-purple-500 hover:text-white transition-all disabled:opacity-50 flex items-center justify-center space-x-2"
        >
          <span>Confirm Exchange</span>
          <ArrowRight size={20} />
        </button>
        
        {amount < 400 && (
          <div className="flex items-center justify-center space-x-2 text-xs text-orange-400">
            <Info size={14} />
            <span>Minimum exchange amount: 20 USD (≈400 MDL)</span>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="glass-card p-4 rounded-2xl space-y-2 border-l-4 border-l-purple-500">
          <p className="text-sm font-bold">Fast Settlements</p>
          <p className="text-xs text-gray-500">Crypto swaps are processed instantly onto your MoBank wallet.</p>
        </div>
        <div className="glass-card p-4 rounded-2xl space-y-2 border-l-4 border-l-purple-500">
          <p className="text-sm font-bold">Card Linkage</p>
          <p className="text-xs text-gray-500">You can also buy crypto directly with your MAIB or Victoriabank cards.</p>
        </div>
      </div>
    </div>
  );
};

export default Exchange;
