
import React from 'react';
import { ARTISANS_DATA } from '../../constants';

const ArtisanList: React.FC = () => {
  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-yellow-500 p-2 rounded-xl text-white text-2xl">🧵</div>
        <div>
          <h2 className="text-xl font-black text-gray-800 uppercase">Consommons Burkinabè</h2>
          <p className="text-xs text-gray-500">Le meilleur du savoir-faire local.</p>
        </div>
      </div>

      <div className="grid gap-4">
        {ARTISANS_DATA.map((artisan) => (
          <div key={artisan.id} className="bg-white/60 backdrop-blur-md border border-white/40 p-4 rounded-3xl shadow-sm relative overflow-hidden group">
            {artisan.isVerified && (
              <div className="absolute top-0 right-0 bg-[#009E60] text-white text-[8px] font-bold px-3 py-1 rounded-bl-xl uppercase tracking-widest">
                Vérifié
              </div>
            )}
            
            <h3 className="font-black text-gray-800 text-lg">{artisan.name}</h3>
            <p className="text-sm font-bold text-[#EF3340] mb-2">{artisan.specialty}</p>
            <p className="text-xs text-gray-600 mb-4">{artisan.description}</p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {artisan.tags.map(tag => (
                <span key={tag} className="bg-gray-100 text-gray-500 text-[10px] px-2 py-0.5 rounded-full">#{tag}</span>
              ))}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <span className="text-xs text-gray-400">📍 {artisan.city}</span>
              <button className="bg-gray-900 text-white text-xs px-4 py-2 rounded-full font-bold hover:bg-gray-800 transition-colors">
                Contacter
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#009E60]/10 p-6 rounded-3xl text-center border border-[#009E60]/20">
        <p className="text-sm text-[#009E60] font-bold mb-2">Vous êtes artisan ?</p>
        <p className="text-[10px] text-[#009E60]/80 mb-4">Inscrivez votre atelier sur FasoAgent pour booster votre visibilité.</p>
        <button className="bg-[#009E60] text-white text-xs px-6 py-2 rounded-full font-bold">
          S'inscrire gratuitement
        </button>
      </div>
    </div>
  );
};

export default ArtisanList;
