
import React from 'react';
import { AppView, User } from '../types';
import { 
  Zap, 
  Smartphone, 
  Wifi, 
  Home, 
  HeartPulse, 
  Shield, 
  Search,
  ChevronRight 
} from 'lucide-react';

interface PaymentsProps {
  user: User | null;
  setView: (view: AppView) => void;
}

const Payments: React.FC<PaymentsProps> = ({ user, setView }) => {
  const categories = [
    { title: 'Utilities', icon: Home, color: 'text-blue-400' },
    { title: 'Electricity', icon: Zap, color: 'text-yellow-400' },
    { title: 'Mobile', icon: Smartphone, color: 'text-purple-400' },
    { title: 'Internet', icon: Wifi, color: 'text-green-400' },
    { title: 'Insurance', icon: Shield, color: 'text-red-400' },
    { title: 'Health', icon: HeartPulse, color: 'text-pink-400' },
  ];

  const vendors = [
    { name: 'Moldtelecom', category: 'Mobile & Internet', logo: 'https://picsum.photos/seed/mt/100' },
    { name: 'Premier Energy', category: 'Electricity', logo: 'https://picsum.photos/seed/pe/100' },
    { name: 'Moldovagaz', category: 'Gas', logo: 'https://picsum.photos/seed/mg/100' },
    { name: 'Orange Moldova', category: 'Mobile', logo: 'https://picsum.photos/seed/om/100' },
    { name: 'Asterra Grup', category: 'Insurance', logo: 'https://picsum.photos/seed/as/100' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="space-y-2">
        <h1 className="text-3xl font-black neon-text">Payments</h1>
        <p className="text-gray-400">Pay for all Moldovan services in one place.</p>
      </div>

      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
        <input 
          type="text" 
          placeholder="Search for a service or provider..."
          className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:border-purple-500"
        />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {categories.map((cat, i) => (
          <button key={i} className="flex flex-col items-center justify-center p-6 bg-white/5 border border-white/5 rounded-3xl hover:bg-white/10 transition-all group">
            <cat.icon size={32} className={`${cat.color} group-hover:scale-110 transition-transform`} />
            <span className="mt-3 font-semibold text-sm">{cat.title}</span>
          </button>
        ))}
      </div>

      <div className="space-y-4">
        <h3 className="font-bold text-lg">Popular Providers</h3>
        <div className="space-y-3">
          {vendors.map((vendor, i) => (
            <div key={i} className="flex items-center justify-between p-4 glass-card rounded-2xl cursor-pointer hover:bg-white/5 transition-all">
              <div className="flex items-center space-x-4">
                <img src={vendor.logo} className="w-12 h-12 rounded-xl object-cover" alt={vendor.name} />
                <div>
                  <p className="font-bold">{vendor.name}</p>
                  <p className="text-xs text-gray-500">{vendor.category}</p>
                </div>
              </div>
              <ChevronRight className="text-gray-600" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Payments;
