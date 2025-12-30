import React, { useState } from 'react';
import { Layout, Users, Activity, Key, ShieldCheck, GraduationCap } from 'lucide-react';
import { TabDefinition, TabId } from './types';
import TabNavigation from './components/TabNavigation';
import ProblemTab from './components/ProblemTab';
import RolesTab from './components/RolesTab';
import FlowTab from './components/FlowTab';
import TokensTab from './components/TokensTab';
import ScopesTab from './components/ScopesTab';
import QuizTab from './components/QuizTab';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabId>('problem');

  const tabs: TabDefinition[] = [
    { id: 'problem', label: 'The Problem', icon: <Layout /> },
    { id: 'roles', label: 'The Roles', icon: <Users /> },
    { id: 'flow', label: 'The Flow', icon: <Activity /> },
    { id: 'tokens', label: 'Tokens', icon: <Key /> },
    { id: 'scopes', label: 'Scopes', icon: <ShieldCheck /> },
    { id: 'quiz', label: 'Summary & Quiz', icon: <GraduationCap /> },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'problem': return <ProblemTab />;
      case 'roles': return <RolesTab />;
      case 'flow': return <FlowTab />;
      case 'tokens': return <TokensTab />;
      case 'scopes': return <ScopesTab />;
      case 'quiz': return <QuizTab />;
      default: return <ProblemTab />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 pb-20">
      
      {/* Header */}
      <header className="bg-slate-900 border-b border-slate-800 pt-8 pb-4 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 mb-2">
            OAuth 2.0 <span className="text-slate-500 font-light text-2xl">Interactive Masterclass</span>
          </h1>
          <p className="text-slate-400 max-w-2xl">
            Learn how modern web authentication works by interacting with the concepts. 
            No more confusing diagrams—experience the flow yourself.
          </p>
        </div>
      </header>

      {/* Navigation */}
      <TabNavigation tabs={tabs} activeTab={activeTab} onTabChange={setActiveTab} />

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
        {renderContent()}
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t border-slate-800 py-8 text-center text-slate-500 text-sm">
        <p>Built with React & Tailwind CSS.</p>
      </footer>
    </div>
  );
};

export default App;