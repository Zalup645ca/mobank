
import React, { useState, useEffect } from 'react';
import { AppView } from '../types';
import { X, Camera, Scan, Info } from 'lucide-react';

interface QRPayProps {
  setView: (view: AppView) => void;
}

const QRPay: React.FC<QRPayProps> = ({ setView }) => {
  const [permission, setPermission] = useState<'pending' | 'granted' | 'denied'>('pending');

  useEffect(() => {
    // Simulate checking permissions
    setTimeout(() => setPermission('granted'), 1000);
  }, []);

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col p-6 animate-in slide-in-from-bottom-full duration-500">
      <div className="flex justify-between items-center mb-12">
        <button onClick={() => setView('DASHBOARD')} className="p-2 bg-white/10 rounded-full">
          <X />
        </button>
        <h2 className="text-xl font-bold">Scan to Pay</h2>
        <div className="w-10" />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center space-y-12">
        <div className="relative w-72 h-72">
          {/* Scanning frame */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-purple-500 rounded-tl-xl" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-purple-500 rounded-tr-xl" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-purple-500 rounded-bl-xl" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-purple-500 rounded-br-xl" />
          
          <div className="w-full h-full bg-white/5 flex items-center justify-center relative overflow-hidden rounded-xl">
             {permission === 'pending' ? (
               <div className="animate-pulse flex flex-col items-center space-y-4">
                 <Camera className="text-gray-500" size={48} />
                 <span className="text-gray-500 text-sm">Initializing camera...</span>
               </div>
             ) : (
               <div className="w-full h-full bg-gray-900 flex items-center justify-center">
                 <div className="absolute w-full h-1 bg-purple-500/50 blur-sm animate-[scan_2s_ease-in-out_infinite]" />
                 <p className="text-gray-400 text-xs px-12 text-center">Place the QR code inside the frame to scan automatically.</p>
               </div>
             )}
          </div>
        </div>

        <div className="text-center space-y-2">
          <p className="font-bold text-lg">Scan any merchant QR</p>
          <p className="text-gray-400 text-sm">MoBank supports M-Pay and most local POS QR systems.</p>
        </div>
      </div>

      <div className="mt-auto space-y-4 pb-8">
        <button className="w-full py-4 bg-white/10 rounded-2xl flex items-center justify-center space-x-2">
          <Scan size={20} />
          <span>Upload from Gallery</span>
        </button>
        <div className="flex items-center justify-center space-x-2 text-xs text-gray-500">
          <Info size={14} />
          <span>Your camera is used only for scanning.</span>
        </div>
      </div>

      <style>{`
        @keyframes scan {
          0% { top: 0%; }
          50% { top: 100%; }
          100% { top: 0%; }
        }
      `}</style>
    </div>
  );
};

export default QRPay;
