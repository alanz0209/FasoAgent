
import React from 'react';
import { ViewState } from '../../types';

interface FloatingNavProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
}

const FloatingNav: React.FC<FloatingNavProps> = ({ currentView, onNavigate }) => {
  const items = [
    { id: ViewState.HUB, label: 'Accueil', icon: (active: boolean) => (
      <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${active ? 'text-[#009E60]' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
      </svg>
    )},
    { id: ViewState.CHAT, label: 'Assistant', icon: (active: boolean) => (
      <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${active ? 'text-[#EF3340]' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    )},
    { id: ViewState.EMERGENCY, label: 'SOS', icon: (active: boolean) => (
      <div className={`p-2 rounded-full -mt-8 shadow-xl border-4 border-white transition-all ${active ? 'bg-[#EF3340] scale-110' : 'bg-gray-800 scale-100'}`}>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
      </div>
    )},
    { id: ViewState.HERITAGE, label: 'Culture', icon: (active: boolean) => (
      <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${active ? 'text-purple-600' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
      </svg>
    )},
    { id: ViewState.PROFILE, label: 'Profil', icon: (active: boolean) => (
      <svg xmlns="http://www.w3.org/2000/svg" className={`h-6 w-6 ${active ? 'text-gray-900' : 'text-gray-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    )},
  ];

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] w-[90%] max-w-lg">
      <div className="bg-white/90 backdrop-blur-2xl border border-white/50 shadow-[0_20px_50px_rgba(0,0,0,0.15)] rounded-full px-6 py-3 flex items-center justify-between">
        {items.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="flex flex-col items-center gap-1 group relative outline-none"
            >
              {item.icon(isActive)}
              <span className={`text-[9px] font-black uppercase tracking-tighter transition-all ${isActive ? 'text-gray-900 opacity-100' : 'text-gray-400 opacity-0 group-hover:opacity-100'}`}>
                {item.label}
              </span>
              {isActive && item.id !== ViewState.EMERGENCY && (
                <div className="absolute -bottom-1 w-1 h-1 bg-gray-900 rounded-full animate-pulse"></div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default FloatingNav;
