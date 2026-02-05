
import React from 'react';
import { User, AppView } from '../types';
import { 
  Plus, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Repeat, 
  ScanLine, 
  TrendingUp,
  History,
  ShieldCheck
} from 'lucide-react';

interface DashboardProps {
  user: User | null;
  setView: (view: AppView) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, setView }) => {
  if (!user) return null;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div className="space-y-1">
          <h2 className="text-gray-400">Welcome back,</h2>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            {user.name} 
            {user.isVerified && <ShieldCheck className="text-purple-400" size={20} />}
          </h1>
        </div>
        <img src={user.avatar} className="w-12 h-12 rounded-2xl border-2 border-purple-500/50 p-0.5" alt="avatar" />
      </div>

      {/* Main Balance Card */}
      <div className="relative group overflow-hidden p-8 rounded-[2.5rem] bg-gradient-to-br from-purple-600 to-indigo-900 shadow-[0_20px_50px_rgba(168,85,247,0.3)]">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700" />
        <div className="relative z-10 space-y-6">
          <div className="space-y-1">
            <span className="text-white/60 text-sm font-medium tracking-wider uppercase">Total Balance</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-5xl font-black tracking-tighter">
                {user.balanceMdl.toLocaleString('ro-MD')}
              </span>
              <span className="text-xl font-bold text-white/70">MDL</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-4 pt-2">
            <div className="px-4 py-2 bg-white/10 rounded-xl border border-white/10 flex items-center space-x-2">
              <TrendingUp size={16} className="text-green-400" />
              <span className="text-sm font-medium">Crypto: {user.balanceBtc} BTC</span>
            </div>
            <div className="text-white/60 text-sm">
              ≈ {(user.balanceBtc * 900000).toLocaleString('ro-MD')} MDL
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { icon: ArrowUpRight, label: 'Send', view: 'CHAT' },
          { icon: Plus, label: 'Receive', view: 'DASHBOARD' },
          { icon: Repeat, label: 'Exchange', view: 'EXCHANGE' },
          { icon: ScanLine, label: 'QR Pay', view: 'QR_PAY' },
        ].map((action, i) => (
          <button
            key={i}
            onClick={() => setView(action.view as AppView)}
            className="flex flex-col items-center space-y-2 group"
          >
            <div className="w-14 h-14 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center group-hover:bg-purple-600 group-hover:border-purple-500 transition-all duration-300">
              <action.icon size={24} className="group-hover:text-white text-purple-400" />
            </div>
            <span className="text-xs font-semibold text-gray-400 group-hover:text-white">{action.label}</span>
          </button>
        ))}
      </div>

      {/* Cards & History Split */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold">Recent Activity</h3>
            <button onClick={() => setView('CARDS_TRANS')} className="text-purple-400 text-sm hover:underline">See All</button>
          </div>
          <div className="space-y-3">
            {[
              { title: 'Moldtelecom', date: 'Today, 10:24', amount: -450, icon: <Wallet className="text-orange-400" /> },
              { title: 'BTC Purchase', date: 'Yesterday', amount: -1500, icon: <Repeat className="text-purple-400" /> },
              { title: 'Salary Deposit', date: 'Oct 28', amount: 24000, icon: <ArrowDownLeft className="text-green-400" /> },
            ].map((tx, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-white/5 border border-white/5 rounded-2xl">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center">
                    {tx.icon}
                  </div>
                  <div>
                    <p className="font-bold text-sm">{tx.title}</p>
                    <p className="text-xs text-gray-500">{tx.date}</p>
                  </div>
                </div>
                <p className={`font-bold ${tx.amount > 0 ? 'text-green-400' : 'text-white'}`}>
                  {tx.amount > 0 ? '+' : ''}{tx.amount} MDL
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="font-bold">My Local Cards</h3>
          <div className="space-y-3">
            <div className="p-4 bg-gradient-to-r from-blue-900 to-blue-700 rounded-2xl border border-white/10 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xs text-white/60">MAIB Gold Debit</p>
                <p className="font-mono text-sm tracking-widest">•••• 4582</p>
              </div>
              <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-4 invert" alt="visa" />
            </div>
            <div className="p-4 bg-gradient-to-r from-red-900 to-red-700 rounded-2xl border border-white/10 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xs text-white/60">Victoriabank Standard</p>
                <p className="font-mono text-sm tracking-widest">•••• 1120</p>
              </div>
              <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-6" alt="mastercard" />
            </div>
            <button 
              onClick={() => setView('CARDS_TRANS')}
              className="w-full p-4 border border-dashed border-white/20 rounded-2xl flex items-center justify-center space-x-2 text-gray-400 hover:border-purple-500 hover:text-purple-400 transition-all"
            >
              <Plus size={18} />
              <span className="text-sm font-medium">Link new local card</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Generic icons needed for local scope
const Wallet = (props: any) => <svg {...props} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-wallet"><path d="M21 12V7a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5"/><path d="M16 12h5"/></svg>;

export default Dashboard;
