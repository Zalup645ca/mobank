
import React from 'react';
import { User, AppView } from '../types';
import { 
  ShieldCheck, 
  Settings, 
  Bell, 
  Lock, 
  HelpCircle, 
  FileText,
  ChevronRight,
  LogOut,
  Moon
} from 'lucide-react';

interface ProfileProps {
  user: User | null;
  setView: (view: AppView) => void;
  onLogout: () => void;
}

const Profile: React.FC<ProfileProps> = ({ user, setView, onLogout }) => {
  if (!user) return null;

  const sections = [
    { title: 'Security', icon: Lock, color: 'text-blue-400' },
    { title: 'Notifications', icon: Bell, color: 'text-yellow-400' },
    { title: 'Settings', icon: Settings, color: 'text-gray-400' },
    { title: 'Help & Support', icon: HelpCircle, color: 'text-green-400' },
    { title: 'Legal', icon: FileText, color: 'text-red-400' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex items-center space-x-6 pb-4 border-b border-white/10">
        <div className="relative">
          <img src={user.avatar} className="w-24 h-24 rounded-[2rem] border-2 border-purple-500 p-1" alt="avatar" />
          <div className="absolute -bottom-2 -right-2 bg-purple-600 p-1.5 rounded-xl border-4 border-black">
            <Moon size={16} className="text-white" />
          </div>
        </div>
        <div className="space-y-1">
          <h1 className="text-2xl font-black">{user.name}</h1>
          <p className="text-gray-500 text-sm">{user.email}</p>
          <div className={`inline-flex items-center space-x-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${
            user.isVerified ? 'bg-green-500/10 text-green-400' : 'bg-orange-500/10 text-orange-400'
          }`}>
            <ShieldCheck size={12} />
            <span>{user.isVerified ? 'Verified Profile' : 'Pending Verification'}</span>
          </div>
        </div>
      </div>

      {!user.isVerified && (
        <div className="p-6 bg-gradient-to-br from-purple-600 to-indigo-900 rounded-3xl space-y-4">
          <div className="space-y-2">
            <h3 className="font-bold text-lg">Identity Verification</h3>
            <p className="text-white/70 text-sm leading-relaxed">
              To unlock full crypto exchange limits and local transfers, please complete your KYC verification with a Moldovan ID or Passport.
            </p>
          </div>
          <button className="w-full bg-white text-black font-bold py-3 rounded-2xl hover:bg-black hover:text-white transition-all">
            Start Verification
          </button>
        </div>
      )}

      <div className="space-y-2">
        {sections.map((section, i) => (
          <button key={i} className="w-full flex items-center justify-between p-4 hover:bg-white/5 rounded-2xl transition-all group">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-white/5 rounded-xl flex items-center justify-center">
                <section.icon size={20} className={section.color} />
              </div>
              <span className="font-semibold">{section.title}</span>
            </div>
            <ChevronRight className="text-gray-600 group-hover:text-purple-400" />
          </button>
        ))}
      </div>

      <button 
        onClick={onLogout}
        className="w-full flex items-center justify-center space-x-2 p-5 text-red-400 hover:bg-red-400/5 rounded-2xl border border-red-400/20 transition-all mt-8"
      >
        <LogOut size={20} />
        <span className="font-bold">Logout of MoBank</span>
      </button>

      <div className="text-center pt-8">
        <p className="text-[10px] text-gray-700 font-bold uppercase tracking-[0.2em]">MoBank Moldova v2.4.0-futurism</p>
      </div>
    </div>
  );
};

export default Profile;
