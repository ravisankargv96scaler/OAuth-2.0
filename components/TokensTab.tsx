import React, { useState, useEffect } from 'react';
import { Key, RotateCw, Database, Lock, Unlock } from 'lucide-react';

const TokensTab: React.FC = () => {
  const [accessTime, setAccessTime] = useState(0); // 0 means expired
  const [gateOpen, setGateOpen] = useState(false);
  const [message, setMessage] = useState("Click 'Use Access Token' to open the gate.");

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (accessTime > 0) {
      interval = setInterval(() => {
        setAccessTime((prev) => prev - 1);
      }, 1000);
    } else {
      if (gateOpen) {
        setGateOpen(false);
        setMessage("Access Token Expired! Gate closed.");
      }
    }
    return () => clearInterval(interval);
  }, [accessTime, gateOpen]);

  const useAccessToken = () => {
    if (accessTime > 0) {
      setGateOpen(true);
      setMessage("Success! Data accessed.");
      setTimeout(() => setGateOpen(false), 1500); // Auto close for visual effect
    } else {
      setMessage("Error: Access Token is expired!");
    }
  };

  const useRefreshToken = () => {
    setMessage("Exchanging Refresh Token for new Access Token...");
    setTimeout(() => {
      setAccessTime(5);
      setMessage("New Access Token received! (Valid for 5s)");
    }, 800);
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-8 items-start">
      
      {/* Inventory Panel */}
      <div className="flex-1 w-full bg-slate-800 p-6 rounded-xl border border-slate-700">
        <h3 className="text-xl font-bold text-white mb-6">Your Key Ring</h3>
        
        <div className="space-y-6">
          {/* Access Token Item */}
          <div className={`p-4 rounded-lg border-2 transition-all ${accessTime > 0 ? 'border-emerald-500 bg-emerald-500/10' : 'border-slate-600 bg-slate-700/30 opacity-70'}`}>
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-2">
                <Key className={`w-5 h-5 ${accessTime > 0 ? 'text-emerald-400' : 'text-slate-400'}`} />
                <span className={`font-bold ${accessTime > 0 ? 'text-emerald-400' : 'text-slate-400'}`}>Access Token</span>
              </div>
              <span className="text-xs font-mono bg-slate-900 px-2 py-1 rounded">
                TTL: {accessTime}s
              </span>
            </div>
            <p className="text-xs text-slate-400 mb-3">Short-lived key to open the gate.</p>
            <button
              onClick={useAccessToken}
              className={`w-full py-2 rounded font-semibold text-sm transition-colors ${
                accessTime > 0 
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white' 
                  : 'bg-slate-600 text-slate-300 cursor-not-allowed'
              }`}
            >
              Use Access Token
            </button>
          </div>

          {/* Refresh Token Item */}
          <div className="p-4 rounded-lg border-2 border-amber-500 bg-amber-500/10">
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-2">
                <RotateCw className="w-5 h-5 text-amber-400" />
                <span className="font-bold text-amber-400">Refresh Token</span>
              </div>
              <span className="text-xs font-mono bg-slate-900 px-2 py-1 rounded text-amber-500">
                Permanent
              </span>
            </div>
            <p className="text-xs text-slate-400 mb-3">Long-lived ticket to get a new Access Token.</p>
            <button
              onClick={useRefreshToken}
              className="w-full bg-amber-600 hover:bg-amber-500 text-white py-2 rounded font-semibold text-sm transition-colors"
            >
              Use Refresh Token
            </button>
          </div>
        </div>
      </div>

      {/* Action Panel (Gate) */}
      <div className="flex-1 w-full flex flex-col items-center">
        <div className="bg-slate-900 p-8 rounded-t-full border-x-4 border-t-4 border-slate-700 w-full max-w-xs flex justify-center items-end h-64 relative overflow-hidden">
          {/* Gate Visual */}
          <div className={`absolute inset-0 bg-indigo-900/30 transition-transform duration-500 origin-bottom ${gateOpen ? 'scale-y-0' : 'scale-y-100'}`}>
            <div className="absolute inset-0 grid grid-cols-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="border-r border-slate-950/50 h-full"></div>
              ))}
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
               <Lock className="w-16 h-16 text-slate-400" />
            </div>
          </div>
          
          {!gateOpen && <div className="z-10 text-slate-400 font-bold mb-4">API PROTECTED</div>}
          
          {gateOpen && (
            <div className="absolute inset-0 flex flex-col items-center justify-center animate-in fade-in zoom-in">
              <Unlock className="w-16 h-16 text-emerald-400 mb-2" />
              <Database className="w-12 h-12 text-indigo-400 animate-bounce" />
              <span className="text-indigo-300 font-bold mt-2">Data Accessed!</span>
            </div>
          )}
        </div>

        {/* Status Message */}
        <div className="w-full max-w-xs bg-slate-800 p-4 border-x border-b border-slate-700 rounded-b-xl text-center">
           <p className={`text-sm font-medium ${message.includes('Error') || message.includes('Expired') ? 'text-red-400' : 'text-slate-200'}`}>
             {message}
           </p>
        </div>
      </div>

    </div>
  );
};

export default TokensTab;