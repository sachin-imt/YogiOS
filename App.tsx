import React, { useState } from 'react';
import { AppMode } from './types';
import { MOCK_USER } from './constants';
import { StudioDashboard } from './components/studio/StudioDashboard';
import { SubscriberHome } from './components/subscriber/SubscriberHome';
import { VirtualHelpDesk } from './components/subscriber/VirtualHelpDesk';
import { CheckInPass } from './components/subscriber/CheckInPass';
import { LayoutDashboard, Smartphone, ArrowLeft, Scan, Camera, X } from 'lucide-react';

// Enhanced Kiosk Scanner View
const ScannerView = ({ onClose }: { onClose: () => void }) => {
  const [scanned, setScanned] = useState(false);

  React.useEffect(() => {
    // Simulate scan delay
    const timer = setTimeout(() => {
      setScanned(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 bg-stone-900 z-[100] flex flex-col items-center justify-center p-4">
      <button onClick={onClose} className="absolute top-6 right-6 p-2 bg-white/10 rounded-full text-white hover:bg-white/20 transition-colors">
         <X className="w-6 h-6" />
      </button>

      <div className="mb-8 text-center">
        <h2 className="text-3xl font-bold text-white mb-2">ZenFlow Kiosk</h2>
        <p className="text-stone-400">Please present your digital pass</p>
      </div>

      <div className="relative w-full max-w-sm aspect-square border-[3px] border-zen-400 rounded-3xl overflow-hidden mb-8 bg-black shadow-2xl shadow-zen-500/20">
        {!scanned ? (
           <>
             <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zen-500/20 to-transparent animate-[scan_2s_linear_infinite]"></div>
             
             {/* Simulated Camera Feed */}
             <div className="w-full h-full bg-stone-800 flex flex-col items-center justify-center">
                <Camera className="w-12 h-12 text-stone-600 mb-2" />
                <span className="text-stone-500 text-sm font-mono">CAMERA_FEED_ACTIVE</span>
             </div>
             
             {/* Corner Makers */}
             <div className="absolute top-4 left-4 w-8 h-8 border-t-4 border-l-4 border-white rounded-tl-lg"></div>
             <div className="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-white rounded-tr-lg"></div>
             <div className="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-white rounded-bl-lg"></div>
             <div className="absolute bottom-4 right-4 w-8 h-8 border-b-4 border-r-4 border-white rounded-br-lg"></div>
           </>
        ) : (
            <div className="absolute inset-0 bg-emerald-500 flex flex-col items-center justify-center text-white animate-in zoom-in duration-300">
                <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-4 shadow-lg">
                    <Scan className="w-10 h-10 text-emerald-600" />
                </div>
                <h3 className="text-2xl font-bold">Check-in Complete</h3>
                <p className="opacity-90 mt-1">Namaste, Sarah!</p>
                <div className="mt-4 px-4 py-1 bg-white/20 rounded-full text-sm font-medium">
                    Classes Remaining: Unlimited
                </div>
            </div>
        )}
      </div>

      <p className="text-white/60 text-sm animate-pulse mb-8 font-medium tracking-wide uppercase">
        {scanned ? "You are all set" : "Scanning..."}
      </p>

      {scanned && (
        <button 
            onClick={() => {
                setScanned(false);
                // In a real app, this might reset for the next person
            }}
            className="px-8 py-3 bg-white text-stone-900 rounded-xl font-bold hover:scale-105 transition-transform shadow-lg"
        >
            Scan Next Member
        </button>
      )}

      <style>{`
        @keyframes scan {
            0% { transform: translateY(-100%); }
            100% { transform: translateY(100%); }
        }
      `}</style>
    </div>
  )
}

export default function App() {
  const [appMode, setAppMode] = useState<AppMode>(AppMode.LANDING);
  const [showHelpDesk, setShowHelpDesk] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [showScanner, setShowScanner] = useState(false);

  const renderLanding = () => (
    <div className="min-h-screen bg-stone-900 flex flex-col items-center justify-center p-4 text-center">
      <div className="mb-12 animate-in slide-in-from-bottom-5 duration-700">
        <h1 className="text-6xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-zen-300 via-zen-500 to-zen-300 mb-4 tracking-tight">ZenOS</h1>
        <p className="text-stone-400 text-lg max-w-md mx-auto leading-relaxed">The AI Operating System for modern Yoga Studios. Elevate your practice.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-3xl animate-in slide-in-from-bottom-10 duration-1000 delay-200">
        <button 
          onClick={() => setAppMode(AppMode.STUDIO)}
          className="group relative overflow-hidden bg-stone-800 hover:bg-stone-800/80 p-8 rounded-3xl transition-all border border-stone-700 hover:border-zen-500/50 text-left hover:scale-[1.02] duration-300"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:rotate-12 duration-500">
            <LayoutDashboard className="w-40 h-40 text-zen-400" />
          </div>
          <div className="relative z-10">
            <div className="w-14 h-14 bg-stone-700 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-zen-600 transition-colors duration-300">
                <LayoutDashboard className="w-7 h-7 text-zen-400 group-hover:text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Studio Manager</h2>
            <p className="text-stone-400 text-sm leading-relaxed">For owners & staff. AI analytics, class scheduling, and check-in kiosk.</p>
          </div>
        </button>

        <button 
          onClick={() => setAppMode(AppMode.SUBSCRIBER)}
          className="group relative overflow-hidden bg-stone-800 hover:bg-stone-800/80 p-8 rounded-3xl transition-all border border-stone-700 hover:border-zen-500/50 text-left hover:scale-[1.02] duration-300"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:-rotate-12 duration-500">
            <Smartphone className="w-40 h-40 text-zen-400" />
          </div>
          <div className="relative z-10">
            <div className="w-14 h-14 bg-stone-700 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-zen-600 transition-colors duration-300">
                <Smartphone className="w-7 h-7 text-zen-400 group-hover:text-white" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">Subscriber App</h2>
            <p className="text-stone-400 text-sm leading-relaxed">For students. Smart booking, digital NFC pass, and AI help desk.</p>
          </div>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen font-sans text-stone-900 selection:bg-zen-200 bg-stone-50">
      
      {appMode !== AppMode.LANDING && (
        <div className="fixed top-4 left-4 z-40">
           <button 
             onClick={() => setAppMode(AppMode.LANDING)}
             className="p-2.5 bg-white/80 backdrop-blur rounded-full shadow-sm hover:bg-white transition-all text-stone-600 border border-stone-200 hover:scale-110"
             title="Back to Landing"
           >
             <ArrowLeft className="w-5 h-5" />
           </button>
        </div>
      )}

      {appMode === AppMode.LANDING && renderLanding()}

      {appMode === AppMode.STUDIO && (
        <div className="min-h-screen bg-stone-50 p-6 md:p-12">
           <div className="max-w-7xl mx-auto">
              <StudioDashboard onRequestScan={() => setShowScanner(true)} />
           </div>
           {showScanner && <ScannerView onClose={() => setShowScanner(false)} />}
        </div>
      )}

      {appMode === AppMode.SUBSCRIBER && (
        <div className="min-h-screen bg-stone-50 relative">
           <div className="bg-white/80 backdrop-blur-md sticky top-0 z-30 px-6 py-4 shadow-sm md:hidden flex justify-center border-b border-stone-100">
              <span className="font-bold text-stone-800">ZenFlow App</span>
           </div>
           <div className="p-6 md:p-12 pt-20 md:pt-12">
              <SubscriberHome user={MOCK_USER} onOpenPass={() => setShowPass(true)} />
           </div>

           {/* Floating Action Button for Help Desk */}
           {!showHelpDesk && (
             <button 
               onClick={() => setShowHelpDesk(true)}
               className="fixed bottom-6 right-6 p-4 bg-zen-600 text-white rounded-full shadow-xl shadow-zen-600/40 hover:scale-110 hover:bg-zen-500 transition-all z-30 group"
             >
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white animate-pulse"></div>
                <div className="group-hover:rotate-12 transition-transform duration-300">
                    {/* Chat Icon */}
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4c0-1.1.9-2 2-2h8a2 2 0 0 1 2 2v5Z"/><path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"/></svg>
                </div>
             </button>
           )}

           <VirtualHelpDesk isOpen={showHelpDesk} onClose={() => setShowHelpDesk(false)} />
           {showPass && <CheckInPass user={MOCK_USER} onClose={() => setShowPass(false)} />}
        </div>
      )}
    </div>
  );
}