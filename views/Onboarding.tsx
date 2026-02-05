
import React, { useState } from 'react';
import { ArrowRight, ChevronRight, Zap, ShieldCheck, CreditCard } from 'lucide-react';

interface OnboardingProps {
  onComplete: () => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(0);

  const screens = [
    {
      title: "Welcome to MoBank",
      desc: "Modern crypto & banking in Moldova. Your gateway to the future of finance.",
      icon: <Zap className="text-purple-500 w-16 h-16 neon-glow" />,
      color: "from-purple-600/20 to-transparent"
    },
    {
      title: "Exchange MDL with Ease",
      desc: "Instantly swap Moldovan Leu for Bitcoin, Ethereum and more with fair market rates.",
      icon: <CreditCard className="text-purple-400 w-16 h-16 neon-glow" />,
      color: "from-purple-800/20 to-transparent"
    },
    {
      title: "All Services in One App",
      desc: "Pay bills, insurance and local services instantly. Secure, fast, and Moldovan.",
      icon: <ShieldCheck className="text-purple-300 w-16 h-16 neon-glow" />,
      color: "from-purple-900/20 to-transparent"
    }
  ];

  const next = () => {
    if (step < screens.length - 1) setStep(step + 1);
    else onComplete();
  };

  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center p-8 z-50">
      <div className={`absolute inset-0 bg-gradient-to-b ${screens[step].color} opacity-40`} />
      
      <div className="relative z-10 w-full max-w-md flex flex-col items-center text-center space-y-12">
        <div className="p-8 rounded-full bg-white/5 border border-white/10 glass-card">
          {screens[step].icon}
        </div>

        <div className="space-y-4">
          <h1 className="text-4xl font-extrabold tracking-tight neon-text">
            {screens[step].title}
          </h1>
          <p className="text-gray-400 text-lg">
            {screens[step].desc}
          </p>
        </div>

        <div className="flex space-x-2">
          {screens.map((_, i) => (
            <div 
              key={i} 
              className={`h-1 rounded-full transition-all duration-300 ${i === step ? 'w-8 bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)]' : 'w-2 bg-white/20'}`} 
            />
          ))}
        </div>

        <button
          onClick={next}
          className="w-full bg-white text-black font-bold py-5 px-8 rounded-2xl flex items-center justify-center space-x-2 hover:bg-purple-500 hover:text-white transition-all duration-300 group"
        >
          <span>{step === screens.length - 1 ? "Get Started" : "Continue"}</span>
          <ChevronRight className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};

export default Onboarding;
