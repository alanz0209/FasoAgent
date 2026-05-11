
import React from 'react';
import { ViewState } from '../../types';
import NewsDigest from './NewsDigest';

interface HubProps {
  onNavigate: (view: ViewState) => void;
}

const Hub: React.FC<HubProps> = ({ onNavigate }) => {
  const categories = [
    { id: ViewState.CHAT, name: 'Assistant IA', icon: '🤖', description: 'Posez toutes vos questions sur le Faso.', color: 'bg-red-500' },
    { id: ViewState.EMERGENCY, name: 'Faso Alerte', icon: '🚨', description: 'Urgences et Sécurité.', color: 'bg-[#EF3340]' },
    { id: ViewState.MARKET, name: 'Prix Marché', icon: '📈', description: 'Comparez les prix des denrées.', color: 'bg-emerald-600' },
    { id: ViewState.EDUCATION, name: 'Savoir Faso', icon: '🎓', description: 'Révisions CEP, BEPC, BAC.', color: 'bg-orange-500' },
    { id: ViewState.KNOWLEDGE, name: 'Souveraineté', icon: '🇧🇫', description: 'Contribuez au savoir local.', color: 'bg-emerald-600' },
    { id: ViewState.PHARMACIES, name: 'Pharmacies', icon: '💊', description: 'Trouvez les pharmacies de garde.', color: 'bg-green-500' },
    { id: ViewState.ARTISANS, name: 'Artisans', icon: '🧵', description: 'Consommons Burkinabè.', color: 'bg-yellow-500' },
    { id: ViewState.HERITAGE, name: 'Patrimoine', icon: '🏺', description: 'Culture et Histoire.', color: 'bg-purple-500' },
    { id: ViewState.RADIOS, name: 'Radios & TV', icon: '📻', description: 'Médias nationaux.', color: 'bg-blue-500' },
  ];

  const greetings = [
    { lang: 'Mooré', text: 'Ne y windiga !' },
    { lang: 'Dioula', text: 'I ni sogoma !' },
    { lang: 'Fulfuldé', text: 'Jam waali !' },
    { lang: 'Français', text: 'Bienvenue sur FasoAgent !' }
  ];

  return (

    <div className="flex-1 overflow-y-auto p-4 space-y-6 pb-24">
      {/* Hero / Greeting */}
      <div className="bg-gradient-to-br from-[#EF3340] via-[#009E60] to-[#009E60] p-6 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10 text-8xl">★</div>
        <h1 className="text-3xl font-black mb-2">Bark-pousgo !</h1>
        <p className="text-white/90 text-sm mb-4 font-medium">Votre assistant souverain au service du Burkina Faso.</p>
        
        <div className="flex items-center gap-2 mb-6">
            <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-[8px] font-black uppercase tracking-widest">Accès Hors-Ligne Actif</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                <span className="text-[8px] font-black uppercase tracking-widest">Pack National v1.2</span>
            </div>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          {greetings.map((g, i) => (
            <div key={i} className="bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-full text-[10px] font-bold whitespace-nowrap border border-white/10">
              {g.lang}: {g.text}
            </div>
          ))}
        </div>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-2 gap-4">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onNavigate(cat.id)}
            className={`flex flex-col items-start p-5 bg-white/70 backdrop-blur-md border border-white/40 rounded-[2rem] shadow-sm hover:shadow-xl hover:border-[#009E60]/30 transition-all duration-300 active:scale-95 text-left group overflow-hidden relative ${
              cat.id === ViewState.EMERGENCY ? 'ring-2 ring-[#EF3340]/20 animate-pulse-subtle' : ''
            }`}
          >
            {/* Subtle background decoration */}
            <div className={`absolute -right-4 -top-4 w-16 h-16 rounded-full opacity-5 group-hover:scale-150 transition-transform duration-700 ${cat.color}`}></div>
            
            <div className={`${cat.color} w-12 h-12 rounded-2xl flex items-center justify-center text-2xl mb-4 shadow-lg group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
              {cat.icon}
            </div>
            <h3 className="font-black text-gray-800 text-sm tracking-tight group-hover:text-gray-900 transition-colors">{cat.name}</h3>
            <p className="text-[10px] text-gray-500 leading-tight mt-1.5 font-medium group-hover:text-gray-600 transition-colors">{cat.description}</p>
          </button>
        ))}
      </div>

      {/* News Digest Section */}
      <NewsDigest />

      {/* Mini-Apps / Partner Section */}
      <div>
        <div className="flex justify-between items-center mb-4 px-2">
            <h3 className="font-black text-gray-800 text-xs uppercase tracking-widest">Mini-Apps Partenaires</h3>
            <span className="text-[10px] text-[#009E60] font-bold">Voir tout</span>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-hide">
            {[
                { name: 'SONABEL', icon: '⚡', color: 'bg-yellow-100' },
                { name: 'ONEA', icon: '💧', color: 'bg-blue-100' },
                { name: 'La Poste', icon: '📬', color: 'bg-red-100' },
                { name: 'CNSS', icon: '🏥', color: 'bg-green-100' }
            ].map((app, i) => (
                <div key={i} className="flex flex-col items-center gap-2 shrink-0">
                    <div className={`${app.color} w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow-sm border border-white/50`}>
                        {app.icon}
                    </div>
                    <span className="text-[10px] font-bold text-gray-600">{app.name}</span>
                </div>
            ))}
        </div>
      </div>


      {/* Featured / Call to Action */}
      <div className="bg-yellow-100/50 border border-yellow-200 p-4 rounded-2xl flex items-center gap-4">
        <div className="text-3xl">💡</div>
        <div>
          <h4 className="font-bold text-yellow-800 text-sm">Le saviez-vous ?</h4>
          <p className="text-xs text-yellow-700">Le nom "Burkina Faso" signifie "Patrie des Hommes Intègres".</p>
        </div>
      </div>
    </div>
  );
};

export default Hub;
