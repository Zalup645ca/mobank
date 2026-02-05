
import React, { useState } from 'react';
import { AppView } from '../types';
import { Plus, CreditCard, ChevronRight, Filter, Download, Wallet, ArrowUpRight, ArrowDownLeft, RefreshCw } from 'lucide-react';

interface CardsTransactionsProps {
  setView: (view: AppView) => void;
}

const CardsTransactions: React.FC<CardsTransactionsProps> = ({ setView }) => {
  const [activeTab, setActiveTab] = useState<'cards' | 'history'>('cards');

  const history = [
    { type: 'SEND', title: 'Payment for Gas', date: 'Oct 30, 14:12', amount: -680, status: 'COMPLETED' },
    { type: 'RECEIVE', title: 'Salary Oct', date: 'Oct 28, 09:00', amount: 32000, status: 'COMPLETED' },
    { type: 'EXCHANGE', title: 'Swap MDL to BTC', date: 'Oct 25, 18:45', amount: -2500, status: 'COMPLETED' },
    { type: 'SEND', title: 'Linella Supermarket', date: 'Oct 24, 11:20', amount: -1240, status: 'COMPLETED' },
    { type: 'RECEIVE', title: 'Transfer from Ion', date: 'Oct 22, 16:30', amount: 450, status: 'COMPLETED' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="space-y-4">
        <h1 className="text-3xl font-black neon-text">Assets & History</h1>
        
        <div className="flex p-1 bg-white/5 rounded-2xl border border-white/5">
          <button 
            onClick={() => setActiveTab('cards')}
            className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${
              activeTab === 'cards' ? 'bg-purple-600 text-white shadow-lg' : 'text-gray-500 hover:text-white'
            }`}
          >
            Bank Cards
          </button>
          <button 
            onClick={() => setActiveTab('history')}
            className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all ${
              activeTab === 'history' ? 'bg-purple-600 text-white shadow-lg' : 'text-gray-500 hover:text-white'
            }`}
          >
            History
          </button>
        </div>
      </div>

      {activeTab === 'cards' ? (
        <div className="space-y-6">
          <div className="space-y-4">
            <div className="p-6 rounded-[2rem] bg-gradient-to-br from-purple-600 to-indigo-900 shadow-xl relative overflow-hidden">
              <div className="absolute top-4 right-6 text-white/30 font-black italic text-xl">MoBank</div>
              <div className="space-y-8 mt-4">
                <div className="flex justify-between items-center">
                  <Wallet size={32} className="text-white/80" />
                  <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-4 invert" alt="visa" />
                </div>
                <div className="space-y-2">
                  <p className="text-2xl font-mono tracking-[0.25em]">4582 1102 9931 4452</p>
                  <div className="flex space-x-8">
                    <div>
                      <p className="text-[10px] text-white/50 uppercase">Expiry</p>
                      <p className="text-sm font-bold">12/28</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-white/50 uppercase">CVV</p>
                      <p className="text-sm font-bold">***</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="p-4 bg-white/5 border border-white/10 rounded-2xl flex flex-col items-center space-y-2 hover:bg-white/10 transition-all">
                <Lock size={20} className="text-purple-400" />
                <span className="text-xs font-bold">Freeze Card</span>
              </button>
              <button className="p-4 bg-white/5 border border-white/10 rounded-2xl flex flex-col items-center space-y-2 hover:bg-white/10 transition-all">
                <Settings size={20} className="text-purple-400" />
                <span className="text-xs font-bold">Manage Limits</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-gray-400">Linked Local Cards</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 glass-card rounded-2xl">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center">
                    <CreditCard className="text-blue-400" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">MAIB Gold Debit</p>
                    <p className="text-xs text-gray-500">•••• 4582</p>
                  </div>
                </div>
                <ChevronRight className="text-gray-600" />
              </div>
              <button className="w-full p-4 border border-dashed border-white/20 rounded-2xl flex items-center justify-center space-x-2 text-gray-400 hover:border-purple-500 hover:text-purple-400 transition-all">
                <Plus size={18} />
                <span className="text-sm font-medium">Link new MAIB or Victoriabank card</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <button className="flex items-center space-x-2 px-4 py-2 bg-white/5 rounded-xl text-sm hover:bg-white/10">
              <Filter size={16} />
              <span>Filter</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-white/5 rounded-xl text-sm hover:bg-white/10">
              <Download size={16} />
              <span>Export</span>
            </button>
          </div>

          <div className="space-y-1">
            {history.map((tx, i) => (
              <div key={i} className="flex items-center justify-between p-4 hover:bg-white/5 rounded-2xl transition-all cursor-pointer">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    tx.amount > 0 ? 'bg-green-500/10 text-green-400' : 'bg-white/5 text-gray-300'
                  }`}>
                    {tx.type === 'SEND' ? <ArrowUpRight size={20} /> : tx.type === 'RECEIVE' ? <ArrowDownLeft size={20} /> : <RefreshCw size={20} />}
                  </div>
                  <div>
                    <p className="font-bold text-sm">{tx.title}</p>
                    <p className="text-xs text-gray-500">{tx.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-black ${tx.amount > 0 ? 'text-green-400' : 'text-white'}`}>
                    {tx.amount > 0 ? '+' : ''}{tx.amount.toLocaleString()} MDL
                  </p>
                  <p className="text-[10px] text-gray-600 font-bold uppercase tracking-wider">{tx.status}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

// Generic icons needed for local scope
const Lock = (props: any) => <svg {...props} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-lock"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>;
const Settings = (props: any) => <svg {...props} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-settings"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.1a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>;

export default CardsTransactions;
