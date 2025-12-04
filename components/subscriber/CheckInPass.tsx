import React from 'react';
import { User } from '../../types';
import { QrCode, Wifi, X } from 'lucide-react';

interface CheckInPassProps {
  user: User;
  onClose: () => void;
}

export const CheckInPass: React.FC<CheckInPassProps> = ({ user, onClose }) => {
  return (
    <div className="fixed inset-0 bg-stone-900/90 backdrop-blur-md z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div 
        className="bg-white rounded-3xl w-full max-w-sm overflow-hidden shadow-2xl transform transition-all scale-100 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-8 h-8 bg-black/20 text-white rounded-full flex items-center justify-center hover:bg-black/30 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Card Header */}
        <div className="bg-gradient-to-br from-zen-600 to-zen-800 p-8 text-white text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent"></div>
          <div className="relative z-10">
             <div className="flex justify-center mb-2">
                <Wifi className="w-8 h-8 opacity-80 animate-pulse" />
             </div>
             <h2 className="text-2xl font-bold mb-1 tracking-tight">ZenFlow Access</h2>
             <p className="opacity-80 text-xs uppercase tracking-[0.2em] font-medium">{user.membershipTier} Member</p>
          </div>
        </div>

        {/* QR Code Section */}
        <div className="p-8 flex flex-col items-center">
          <div className="relative group">
            <div className="w-64 h-64 bg-white border-4 border-stone-100 rounded-2xl p-3 shadow-inner flex items-center justify-center mb-6">
               <div className="w-full h-full bg-stone-900 rounded-lg flex items-center justify-center relative overflow-hidden">
                  <QrCode className="text-white w-40 h-40" />
                  {/* Scan Line Animation */}
                  <div className="absolute top-0 left-0 w-full h-1 bg-zen-400 shadow-[0_0_15px_rgba(45,212,191,0.8)] animate-[scan_2s_ease-in-out_infinite] opacity-50"></div>
               </div>
            </div>
            
            {/* NFC Ripple Effect */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full border-4 border-zen-500 rounded-2xl opacity-0 scale-100 animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite]"></div>
          </div>
          
          <div className="text-center space-y-1">
            <h3 className="text-xl font-bold text-stone-800">{user.name}</h3>
            <p className="text-stone-400 text-xs font-mono">ID: {user.id.toUpperCase()}-8829</p>
          </div>

          <div className="mt-8 flex flex-col items-center gap-2">
             <p className="text-xs text-stone-500 text-center max-w-[200px]">
                Hold near NFC reader or present QR code to kiosk camera.
             </p>
          </div>
        </div>
        
        {/* Footer Stripe */}
        <div className="h-2 w-full bg-gradient-to-r from-zen-400 via-zen-500 to-zen-400"></div>
      </div>
      <style>{`
        @keyframes scan {
            0% { top: 0; opacity: 0; }
            10% { opacity: 1; }
            90% { opacity: 1; }
            100% { top: 100%; opacity: 0; }
        }
      `}</style>
    </div>
  );
};