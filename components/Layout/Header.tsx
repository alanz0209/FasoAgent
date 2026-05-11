
import React, { useState, useEffect } from 'react';
import { ViewState } from '../../types';
import WeatherWidget from '../Weather/WeatherWidget';

interface HeaderProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
}

const GREETINGS = [
  { text: "Né y béoogo", lang: "Mooré" }, // Bonjour (Corrigé)
  { text: "Dansè", lang: "Dioula" },    // Bienvenue/Bonjour
  { text: "Fofo", lang: "Fulfulde" },   // Bienvenue
  { text: "Aw ni sogoma", lang: "Dioula" }, // Bonjour matin
  { text: "Ani kié", lang: "Bissa" }
];

const Header: React.FC<HeaderProps> = ({ currentView, onNavigate }) => {
  const [greeting, setGreeting] = useState(GREETINGS[0]);

  // Rotate greetings every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setGreeting(prev => {
        const idx = GREETINGS.indexOf(prev);
        return GREETINGS[(idx + 1) % GREETINGS.length];
      });
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="faso-gradient text-white shadow-lg sticky top-0 z-50 shrink-0">
      <div className="container mx-auto px-2 md:px-4 py-2 md:py-3 flex flex-col md:flex-row justify-between items-center gap-2 md:gap-3">
        {/* Logo Row */}
        <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-3 cursor-pointer group" onClick={() => onNavigate(ViewState.HUB)}>
                {/* Logo Container */}
                <div className="relative px-4 py-2 rounded-2xl shadow-lg border-2 border-[#FCD116] flex items-center gap-3 hover:scale-105 transition-all duration-500 transform overflow-hidden bg-white/10 backdrop-blur-md">
                    {/* The Flag Background - Subtle gradient instead of solid bands */}
                    <div className="absolute inset-0 bg-gradient-to-br from-[#EF3340]/40 to-[#009E60]/40 z-0"></div>
                    
                    {/* Icon Star */}
                    <div className="relative z-10 bg-white/20 p-1.5 rounded-full shadow-inner border border-white/40 backdrop-blur-sm animate-pulse">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-[#FCD116] drop-shadow-md" fill="currentColor" viewBox="0 0 24 24">
                           <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                    </div>
                    
                    <div className="relative z-10 flex flex-col items-start">
                        <h1 className="text-xl md:text-2xl font-black tracking-tight leading-none flex items-center gap-1 drop-shadow-xl">
                            <span className="text-white">FASO</span>
                            <span className="text-[#FCD116] text-xl">★</span>
                            <span className="text-white">AGENT</span>
                        </h1>
                        {/* Dynamic Greeting Ticker */}
                        <span className="text-[9px] font-black text-white/90 uppercase tracking-[0.2em] drop-shadow-md mt-1">
                            {greeting.text}
                        </span>
                    </div>
                </div>
            </div>

            {/* Weather Widget */}
            <div className="transform scale-90 md:scale-100 origin-right transition-all">
                <WeatherWidget />
            </div>
        </div>
      </div>
    </header>
  );
};


export default Header;
