
import React, { useState, useEffect } from 'react';
import { AppView, User } from './types';
import Onboarding from './views/Onboarding';
import Auth from './views/Auth';
import Dashboard from './views/Dashboard';
import Exchange from './views/Exchange';
import Payments from './views/Payments';
import QRPay from './views/QRPay';
import Profile from './views/Profile';
import Chat from './views/Chat';
import CardsTransactions from './views/CardsTransactions';
import Sidebar from './components/Sidebar';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('ONBOARDING');
  const [user, setUser] = useState<User | null>(null);

  // Mock auto-login if user exists in session
  useEffect(() => {
    const saved = localStorage.getItem('mobank_user');
    if (saved) {
      // For demo, we still show onboarding once
      // setView('DASHBOARD');
      // setUser(JSON.parse(saved));
    }
  }, []);

  const handleAuthSuccess = (userData: User) => {
    setUser(userData);
    localStorage.setItem('mobank_user', JSON.stringify(userData));
    setView('DASHBOARD');
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('mobank_user');
    setView('AUTH_LOGIN');
  };

  const renderView = () => {
    switch (view) {
      case 'ONBOARDING':
        return <Onboarding onComplete={() => setView('AUTH_REGISTER')} />;
      case 'AUTH_LOGIN':
      case 'AUTH_REGISTER':
        return (
          <Auth 
            mode={view === 'AUTH_LOGIN' ? 'login' : 'register'} 
            onSuccess={handleAuthSuccess} 
            onToggle={() => setView(view === 'AUTH_LOGIN' ? 'AUTH_REGISTER' : 'AUTH_LOGIN')}
          />
        );
      case 'DASHBOARD':
        return <Dashboard user={user} setView={setView} />;
      case 'EXCHANGE':
        return <Exchange user={user} setView={setView} />;
      case 'PAYMENTS':
        return <Payments user={user} setView={setView} />;
      case 'QR_PAY':
        return <QRPay setView={setView} />;
      case 'PROFILE':
        return <Profile user={user} setView={setView} onLogout={handleLogout} />;
      case 'CHAT':
        return <Chat setView={setView} />;
      case 'CARDS_TRANS':
        return <CardsTransactions setView={setView} />;
      default:
        return <Dashboard user={user} setView={setView} />;
    }
  };

  const showNavigation = !['ONBOARDING', 'AUTH_LOGIN', 'AUTH_REGISTER'].includes(view);

  return (
    <div className="min-h-screen bg-black text-white flex flex-col md:flex-row overflow-hidden">
      {showNavigation && (
        <div className="hidden md:block">
          <Sidebar currentView={view} setView={setView} onLogout={handleLogout} />
        </div>
      )}
      
      <main className="flex-1 overflow-y-auto no-scrollbar pb-20 md:pb-0 h-screen">
        <div className="max-w-4xl mx-auto p-4 md:p-8">
          {renderView()}
        </div>
      </main>

      {showNavigation && (
        <div className="md:hidden">
          <BottomNav currentView={view} setView={setView} />
        </div>
      )}
    </div>
  );
};

export default App;
