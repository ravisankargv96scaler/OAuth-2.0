import React, { useState } from 'react';
import { User, Smartphone, Shield, ArrowRight, ArrowLeft, CheckCircle, Ticket, Key } from 'lucide-react';

const FlowTab: React.FC = () => {
  const [step, setStep] = useState(0);

  const steps = [
    {
      title: "Start",
      description: "User initiates the login process.",
      action: "Click Login",
    },
    {
      title: "Authorization Request",
      description: "Client redirects User to Authorization Server.",
      action: "Redirect",
    },
    {
      title: "Consent",
      description: "User logs in and approves permissions.",
      action: "Approve",
    },
    {
      title: "Authorization Grant",
      description: "Auth Server redirects User back to Client with an Auth Code.",
      action: "Get Code",
    },
    {
      title: "Token Exchange",
      description: "Client exchanges Auth Code for Access Token (Back Channel).",
      action: "Exchange",
    },
    {
      title: "Complete",
      description: "Client has the Token and can access data!",
      action: "Reset",
    }
  ];

  const handleNext = () => {
    if (step === steps.length - 1) {
      setStep(0);
    } else {
      setStep(step + 1);
    }
  };

  return (
    <div className="max-w-6xl mx-auto flex flex-col h-full">
      {/* Controls */}
      <div className="flex justify-between items-center bg-slate-800 p-4 rounded-xl border border-slate-700 mb-8">
        <div>
          <h3 className="text-xl font-bold text-white mb-1">Step {step + 1}: {steps[step].title}</h3>
          <p className="text-slate-400 text-sm">{steps[step].description}</p>
        </div>
        <button
          onClick={handleNext}
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-lg font-semibold transition-colors flex items-center gap-2"
        >
          {step === steps.length - 1 ? 'Restart' : 'Next Step'} <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* Swimlanes */}
      <div className="grid grid-cols-3 gap-4 flex-grow relative min-h-[400px]">
        
        {/* Lane: User */}
        <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-4 flex flex-col items-center relative">
          <div className="bg-roleUser/20 p-3 rounded-full mb-4 border border-roleUser">
            <User className="w-8 h-8 text-roleUser" />
          </div>
          <h4 className="font-bold text-roleUser mb-8">User</h4>
          
          {/* Visual Elements for User Lane */}
          {step === 0 && (
            <button onClick={handleNext} className="mt-8 bg-roleUser text-white px-4 py-2 rounded shadow-lg animate-bounce">
              Click "Login with Google"
            </button>
          )}
          {step === 2 && (
            <div className="mt-8 bg-white text-slate-900 p-4 rounded shadow-xl border-2 border-roleAuth animate-in zoom-in duration-300">
              <p className="font-bold text-xs mb-2">Allow App to access Profile?</p>
              <div className="flex gap-2">
                <div className="bg-slate-200 px-2 py-1 text-xs rounded">Deny</div>
                <div className="bg-roleUser text-white px-2 py-1 text-xs rounded font-bold">Allow</div>
              </div>
            </div>
          )}
        </div>

        {/* Lane: Client */}
        <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-4 flex flex-col items-center relative">
          <div className="bg-roleApp/20 p-3 rounded-full mb-4 border border-roleApp">
            <Smartphone className="w-8 h-8 text-roleApp" />
          </div>
          <h4 className="font-bold text-roleApp mb-8">Client (App)</h4>

          {step === 3 && (
             <div className="mt-32 bg-amber-500/20 border border-amber-500 text-amber-500 px-3 py-1 rounded-full text-sm font-mono flex items-center gap-2 animate-in slide-in-from-left duration-500">
               <Ticket className="w-4 h-4" /> Auth Code
             </div>
          )}

           {step === 5 && (
             <div className="mt-32 bg-emerald-500/20 border border-emerald-500 text-emerald-500 px-3 py-1 rounded-full text-sm font-mono flex items-center gap-2 animate-in zoom-in duration-500">
               <Key className="w-4 h-4" /> Access Token
             </div>
          )}
        </div>

        {/* Lane: Auth Server */}
        <div className="bg-slate-800/50 rounded-xl border border-slate-700 p-4 flex flex-col items-center relative">
          <div className="bg-roleAuth/20 p-3 rounded-full mb-4 border border-roleAuth">
            <Shield className="w-8 h-8 text-roleAuth" />
          </div>
          <h4 className="font-bold text-roleAuth mb-8">Auth Server</h4>

          {step === 4 && (
             <div className="mt-32 flex flex-col items-center gap-2">
                <div className="text-xs text-slate-400">Validating Code...</div>
                <CheckCircle className="w-6 h-6 text-green-500 animate-pulse" />
             </div>
          )}
        </div>

        {/* Arrows / Transitions Overlay */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Step 1: User -> Client (Implicit interaction) */}
          
          {/* Step 2: Client -> Auth (Redirection) */}
          {step === 1 && (
            <div className="absolute top-32 left-[16%] right-[16%] h-0.5 bg-roleAuth">
              <div className="absolute -top-3 left-1/2 bg-slate-900 px-2 text-xs text-roleAuth whitespace-nowrap -translate-x-1/2">
                Redirect to /authorize
              </div>
              <ArrowRight className="absolute -right-1 -top-2.5 w-5 h-5 text-roleAuth" />
            </div>
          )}

          {/* Step 4: Auth -> Client (Redirect with Code) */}
          {step === 3 && (
            <div className="absolute top-40 left-[50%] right-[16%] h-0.5 bg-amber-500 origin-right">
               <div className="absolute -top-6 left-1/2 bg-slate-900 px-2 text-xs text-amber-500 whitespace-nowrap -translate-x-1/2 flex items-center gap-1">
                 <ArrowLeft className="w-3 h-3" /> Redirect with Code
              </div>
            </div>
          )}

          {/* Step 5: Client <-> Auth (Exchange) */}
          {step === 4 && (
            <div className="absolute top-48 left-[50%] right-[16%] border-b-2 border-dashed border-indigo-500 opacity-70">
              <div className="absolute -top-3 left-1/2 bg-slate-900 px-2 text-xs text-indigo-400 whitespace-nowrap -translate-x-1/2">
                POST /token (Back Channel)
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};

export default FlowTab;