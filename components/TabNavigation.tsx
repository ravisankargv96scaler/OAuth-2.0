import React from 'react';
import { TabDefinition, TabId } from '../types';

interface TabNavigationProps {
  tabs: TabDefinition[];
  activeTab: TabId;
  onTabChange: (id: TabId) => void;
}

const TabNavigation: React.FC<TabNavigationProps> = ({ tabs, activeTab, onTabChange }) => {
  return (
    <div className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-700 mb-8 overflow-x-auto">
      <div className="max-w-7xl mx-auto px-4">
        <nav className="flex space-x-1 min-w-max p-2">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`
                  flex items-center gap-2 px-4 py-3 text-sm font-medium rounded-lg transition-all
                  ${isActive 
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20' 
                    : 'text-slate-400 hover:text-white hover:bg-slate-800'
                  }
                `}
              >
                {React.cloneElement(tab.icon as React.ReactElement, { 
                  className: `w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}` 
                })}
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>
    </div>
  );
};

export default TabNavigation;