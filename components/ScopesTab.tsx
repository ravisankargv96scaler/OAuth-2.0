import React, { useState } from 'react';
import { Check, Shield, Globe } from 'lucide-react';

const ScopesTab: React.FC = () => {
  const [scopes, setScopes] = useState<string[]>(['openid']);

  const availableScopes = [
    { id: 'profile', label: 'View your basic profile info' },
    { id: 'email', label: 'View your email address' },
    { id: 'contacts.read', label: 'See your contact list' },
    { id: 'calendar.readonly', label: 'View your calendar events' },
    { id: 'drive.file', label: 'View and manage Google Drive files' },
  ];

  const toggleScope = (id: string) => {
    if (scopes.includes(id)) {
      setScopes(scopes.filter(s => s !== id));
    } else {
      setScopes([...scopes, id]);
    }
  };

  const urlEncodedScopes = ['openid', ...scopes.filter(s => s !== 'openid')].join(' ');

  return (
    <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-8">
      
      {/* Builder Column */}
      <div className="flex-1 bg-slate-800 p-6 rounded-xl border border-slate-700">
        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-indigo-400" />
          Scope Builder
        </h3>
        <p className="text-slate-400 text-sm mb-6">
          Select the permissions (scopes) the application is requesting. Notice how the Consent Screen changes.
        </p>
        
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 bg-slate-900/50 rounded border border-slate-600 opacity-50 cursor-not-allowed">
            <div className="w-5 h-5 bg-indigo-500 rounded flex items-center justify-center">
              <Check className="w-3 h-3 text-white" />
            </div>
            <span className="text-slate-300 font-mono text-sm">openid</span>
            <span className="text-xs text-slate-500 ml-auto">(Required)</span>
          </div>

          {availableScopes.map(scope => (
            <button
              key={scope.id}
              onClick={() => toggleScope(scope.id)}
              className={`w-full flex items-center gap-3 p-3 rounded border transition-all ${
                scopes.includes(scope.id) 
                  ? 'bg-indigo-900/30 border-indigo-500' 
                  : 'bg-slate-700/30 border-slate-600 hover:border-slate-500'
              }`}
            >
              <div className={`w-5 h-5 rounded flex items-center justify-center border ${
                scopes.includes(scope.id) ? 'bg-indigo-500 border-indigo-500' : 'border-slate-400'
              }`}>
                {scopes.includes(scope.id) && <Check className="w-3 h-3 text-white" />}
              </div>
              <div className="text-left">
                <div className="text-slate-200 font-mono text-sm">{scope.id}</div>
                <div className="text-slate-400 text-xs">{scope.label}</div>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-8">
            <h4 className="text-sm font-bold text-slate-300 mb-2">Generated URL Parameter</h4>
            <div className="bg-black/50 p-3 rounded font-mono text-xs text-green-400 break-all border border-slate-700">
               scope={encodeURIComponent(urlEncodedScopes)}
            </div>
        </div>
      </div>

      {/* Preview Column */}
      <div className="flex-1 flex justify-center items-center bg-slate-900/50 p-6 rounded-xl border border-dashed border-slate-700">
        
        {/* Mock Consent Screen */}
        <div className="w-full max-w-sm bg-white text-slate-900 rounded-lg shadow-2xl overflow-hidden">
            <div className="p-6 pb-2">
               <div className="flex justify-center mb-4">
                 <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">G</div>
               </div>
               <h3 className="text-center text-xl font-medium mb-1">Sign in with Google</h3>
               <p className="text-center text-sm text-gray-500 mb-6">
                 to continue to <span className="font-bold text-emerald-600">AwesomeApp</span>
               </p>

               <div className="border-t border-b py-4 my-4">
                  <p className="text-sm font-medium mb-3">To continue, Google will share your name, email address, and profile picture.</p>
                  
                  {scopes.filter(s => s !== 'openid').length > 0 && (
                     <>
                        <p className="text-sm mb-2">AwesomeApp also wants to:</p>
                        <ul className="space-y-3">
                           {scopes.filter(s => s !== 'openid').map(s => {
                              const detail = availableScopes.find(as => as.id === s);
                              return (
                                 <li key={s} className="flex items-start gap-3 text-sm text-gray-700">
                                    <Shield className="w-5 h-5 text-blue-600 flex-shrink-0" />
                                    <span>{detail?.label}</span>
                                 </li>
                              )
                           })}
                        </ul>
                     </>
                  )}
               </div>
            </div>
            <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3">
               <button className="px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded">Cancel</button>
               <button className="px-6 py-2 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded shadow-sm">Continue</button>
            </div>
        </div>

      </div>

    </div>
  );
};

export default ScopesTab;