
import React from 'react';
import { AppView } from '../types';
import { 
  LayoutDashboard, 
  RefreshCw, 
  CreditCard, 
  Wallet, 
  Scan, 
  MessageSquare, 
  User, 
  LogOut 
} from 'lucide-react';

interface SidebarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView, onLogout }) => {
  const menuItems = [
    { view: 'DASHBOARD', icon: LayoutDashboard, label: 'Dashboard' },
    { view: 'EXCHANGE', icon: RefreshCw, label: 'Exchange' },
    { view: 'CARDS_TRANS', icon: CreditCard, label: 'Cards' },
    { view: 'PAYMENTS', icon: Wallet, label: 'Payments' },
    { view: 'QR_PAY', icon: Scan, label: 'QR Pay' },
    { view: 'CHAT', icon: MessageSquare, label: 'Chat' },
    { view: 'PROFILE', icon: User, label: 'Profile' },
  ];

  return (
    <div className="w-64 h-full bg-black border-r border-white/10 flex flex-col p-6 space-y-8">
      <div className="flex items-center space-x-2">
        <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center neon-glow">
          <span className="text-white font-bold text-lg">M</span>
        </div>
        <h1 className="text-2xl font-black tracking-tighter neon-text">MoBank</h1>
      </div>

      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.view}
            onClick={() => setView(item.view as AppView)}
            className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-300 ${
              currentView === item.view 
                ? 'bg-purple-600/20 text-purple-400 border border-purple-500/30 shadow-[0_0_10px_rgba(168,85,247,0.2)]' 
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            <item.icon size={20} />
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <button 
        onClick={onLogout}
        className="flex items-center space-x-3 px-4 py-3 rounded-xl text-red-400 hover:text-red-300 hover:bg-red-400/10 transition-colors"
      >
        <LogOut size={20} />
        <span className="font-medium">Logout</span>
      </button>
    </div>
  );
};

export default Sidebar;
