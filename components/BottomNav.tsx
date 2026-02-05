
import React from 'react';
import { AppView } from '../types';
import { 
  LayoutDashboard, 
  RefreshCw, 
  Scan, 
  MessageSquare, 
  User 
} from 'lucide-react';

interface BottomNavProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ currentView, setView }) => {
  const tabs = [
    { view: 'DASHBOARD', icon: LayoutDashboard },
    { view: 'EXCHANGE', icon: RefreshCw },
    { view: 'QR_PAY', icon: Scan, isCenter: true },
    { view: 'CHAT', icon: MessageSquare },
    { view: 'PROFILE', icon: User },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 h-20 bg-black/80 backdrop-blur-xl border-t border-white/10 flex items-center justify-around px-4 pb-4">
      {tabs.map((tab) => (
        <button
          key={tab.view}
          onClick={() => setView(tab.view as AppView)}
          className={`relative p-3 rounded-2xl transition-all duration-300 ${
            tab.isCenter 
              ? 'bg-purple-600 -translate-y-6 shadow-[0_0_20px_rgba(168,85,247,0.5)] border-4 border-black' 
              : currentView === tab.view 
                ? 'text-purple-400' 
                : 'text-gray-500'
          }`}
        >
          <tab.icon size={tab.isCenter ? 28 : 24} className={tab.isCenter ? 'text-white' : ''} />
          {currentView === tab.view && !tab.isCenter && (
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-purple-500 rounded-full shadow-[0_0_5px_rgba(168,85,247,0.8)]" />
          )}
        </button>
      ))}
    </div>
  );
};

export default BottomNav;
