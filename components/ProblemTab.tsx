import React, { useState } from 'react';
import { Key, Lock, AlertTriangle, ShieldCheck, Car, KeyRound } from 'lucide-react';

const ProblemTab: React.FC = () => {
  const [scenario, setScenario] = useState<'idle' | 'password' | 'token'>('idle');

  return (
    <div className="flex flex-col gap-8 max-w-4xl mx-auto">
      <div className="bg-slate-800 p-6 rounded-xl border-l-4 border-amber-500 shadow-lg">
        <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
          <Car className="w-6 h-6 text-amber-500" />
          The Valet Key Analogy
        </h2>
        <p className="text-slate-300 mb-4">
          Imagine checking into a fancy hotel. You need to give the valet access to your car.
          Do you give them the key that can drive the car <b>AND</b> open the trunk (where your valuables are)?
          Or do you give them a special key that only starts the engine?
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Input Zone */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col items-center">
          <h3 className="text-lg font-semibold text-slate-200 mb-6">Choose an Authentication Method</h3>
          
          <div className="flex gap-4">
            <button
              onClick={() => setScenario('password')}
              className={`flex flex-col items-center p-4 rounded-lg border-2 transition-all ${
                scenario === 'password' 
                  ? 'border-red-500 bg-red-500/10' 
                  : 'border-slate-600 hover:border-slate-400 bg-slate-700/50'
              }`}
            >
              <div className="bg-slate-900 p-3 rounded-full mb-3">
                <Key className="w-8 h-8 text-red-400" />
              </div>
              <span className="font-bold text-slate-200">Master Key</span>
              <span className="text-xs text-slate-400 mt-1">(Password)</span>
            </button>

            <button
              onClick={() => setScenario('token')}
              className={`flex flex-col items-center p-4 rounded-lg border-2 transition-all ${
                scenario === 'token' 
                  ? 'border-emerald-500 bg-emerald-500/10' 
                  : 'border-slate-600 hover:border-slate-400 bg-slate-700/50'
              }`}
            >
              <div className="bg-slate-900 p-3 rounded-full mb-3">
                <KeyRound className="w-8 h-8 text-emerald-400" />
              </div>
              <span className="font-bold text-slate-200">Valet Key</span>
              <span className="text-xs text-slate-400 mt-1">(OAuth Token)</span>
            </button>
          </div>
          
          <div className="mt-8 text-center text-sm text-slate-400">
            Click a key to simulate giving it to an App.
          </div>
        </div>

        {/* Result Zone */}
        <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 flex flex-col justify-center min-h-[300px]">
          {scenario === 'idle' && (
            <div className="flex flex-col items-center text-slate-500">
              <Lock className="w-16 h-16 mb-4 opacity-50" />
              <p>Waiting for input...</p>
            </div>
          )}

          {scenario === 'password' && (
            <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300">
              <div className="bg-red-500/20 p-6 rounded-full mb-4 animate-pulse">
                <AlertTriangle className="w-16 h-16 text-red-500" />
              </div>
              <h3 className="text-2xl font-bold text-red-400 mb-2">DANGEROUS!</h3>
              <p className="text-center text-slate-300 mb-4">
                The App now has your <b>Password</b>.
              </p>
              <ul className="text-sm text-red-300 space-y-2 bg-red-950/30 p-4 rounded-lg w-full">
                <li className="flex items-center gap-2">❌ Can access your photos</li>
                <li className="flex items-center gap-2">❌ Can read your emails</li>
                <li className="flex items-center gap-2">❌ Can change your password</li>
                <li className="flex items-center gap-2">❌ Can delete your account</li>
              </ul>
            </div>
          )}

          {scenario === 'token' && (
            <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300">
              <div className="bg-emerald-500/20 p-6 rounded-full mb-4">
                <ShieldCheck className="w-16 h-16 text-emerald-500" />
              </div>
              <h3 className="text-2xl font-bold text-emerald-400 mb-2">SECURE!</h3>
              <p className="text-center text-slate-300 mb-4">
                The App has an <b>Access Token</b>.
              </p>
              <ul className="text-sm text-emerald-300 space-y-2 bg-emerald-950/30 p-4 rounded-lg w-full">
                <li className="flex items-center gap-2">✅ Can ONLY access Profile Pic</li>
                <li className="flex items-center gap-2">🔒 Cannot change password</li>
                <li className="flex items-center gap-2">🔒 Cannot delete data</li>
                <li className="flex items-center gap-2">🔒 Access expires automatically</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProblemTab;