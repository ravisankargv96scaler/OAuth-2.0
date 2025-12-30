import React from 'react';
import { User, Server, Shield, Smartphone } from 'lucide-react';

const RolesTab: React.FC = () => {
  return (
    <div className="flex flex-col gap-8 max-w-5xl mx-auto">
      <div className="text-center mb-4">
        <h2 className="text-2xl font-bold text-white mb-2">The Cast of Characters</h2>
        <p className="text-slate-400">Hover over each card to reveal their technical role in OAuth 2.0.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Resource Owner */}
        <div className="group relative h-80 perspective-1000 cursor-pointer">
          <div className="absolute inset-0 bg-slate-800 rounded-xl border-2 border-roleUser p-6 flex flex-col items-center justify-center transition-all duration-500 group-hover:bg-roleUser/20">
            <div className="bg-roleUser p-4 rounded-full mb-4 shadow-lg shadow-blue-500/20">
              <User className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">You</h3>
            <p className="text-slate-400 text-center text-sm group-hover:opacity-0 transition-opacity">
              Sitting at your computer.
            </p>
            
            <div className="absolute inset-x-0 bottom-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center bg-slate-900/90 rounded-b-xl">
              <span className="text-roleUser font-bold text-lg mb-1">Resource Owner</span>
              <p className="text-xs text-center text-slate-300">
                The entity capable of granting access to a protected resource. It's YOUR data.
              </p>
            </div>
          </div>
        </div>

        {/* Client */}
        <div className="group relative h-80 perspective-1000 cursor-pointer">
          <div className="absolute inset-0 bg-slate-800 rounded-xl border-2 border-roleApp p-6 flex flex-col items-center justify-center transition-all duration-500 group-hover:bg-roleApp/20">
            <div className="bg-roleApp p-4 rounded-full mb-4 shadow-lg shadow-emerald-500/20">
              <Smartphone className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">The App</h3>
            <p className="text-slate-400 text-center text-sm group-hover:opacity-0 transition-opacity">
              The website or mobile app you want to use.
            </p>

            <div className="absolute inset-x-0 bottom-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center bg-slate-900/90 rounded-b-xl">
              <span className="text-roleApp font-bold text-lg mb-1">Client</span>
              <p className="text-xs text-center text-slate-300">
                An application making protected resource requests on behalf of the resource owner.
              </p>
            </div>
          </div>
        </div>

        {/* Auth Server */}
        <div className="group relative h-80 perspective-1000 cursor-pointer">
          <div className="absolute inset-0 bg-slate-800 rounded-xl border-2 border-roleAuth p-6 flex flex-col items-center justify-center transition-all duration-500 group-hover:bg-roleAuth/20">
            <div className="bg-roleAuth p-4 rounded-full mb-4 shadow-lg shadow-rose-500/20">
              <Shield className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">The Guard</h3>
            <p className="text-slate-400 text-center text-sm group-hover:opacity-0 transition-opacity">
              Google, Facebook, Auth0, etc.
            </p>

            <div className="absolute inset-x-0 bottom-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center bg-slate-900/90 rounded-b-xl">
              <span className="text-roleAuth font-bold text-lg mb-1">Authorization Server</span>
              <p className="text-xs text-center text-slate-300">
                The server issuing access tokens to the client after successfully authenticating the resource owner.
              </p>
            </div>
          </div>
        </div>

        {/* Resource Server */}
        <div className="group relative h-80 perspective-1000 cursor-pointer">
          <div className="absolute inset-0 bg-slate-800 rounded-xl border-2 border-roleResource p-6 flex flex-col items-center justify-center transition-all duration-500 group-hover:bg-roleResource/20">
            <div className="bg-roleResource p-4 rounded-full mb-4 shadow-lg shadow-violet-500/20">
              <Server className="w-12 h-12 text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">The Vault</h3>
            <p className="text-slate-400 text-center text-sm group-hover:opacity-0 transition-opacity">
              Where your photos/emails live.
            </p>

            <div className="absolute inset-x-0 bottom-0 p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center bg-slate-900/90 rounded-b-xl">
              <span className="text-roleResource font-bold text-lg mb-1">Resource Server</span>
              <p className="text-xs text-center text-slate-300">
                The server hosting the protected resources, capable of accepting and responding to protected resource requests.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default RolesTab;