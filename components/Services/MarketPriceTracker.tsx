
import React from 'react';
import { MARKET_PRICES_DATA } from '../../constants';

const MarketPriceTracker: React.FC = () => {
  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-emerald-600 p-2 rounded-xl text-white text-2xl">📈</div>
        <div>
          <h2 className="text-xl font-black text-gray-800 uppercase">Prix du Marché</h2>
          <p className="text-xs text-gray-500">Suivi des denrées de base en temps réel.</p>
        </div>
      </div>

      <div className="grid gap-4">
        {MARKET_PRICES_DATA.map((price, i) => (
          <div key={i} className="bg-white/60 backdrop-blur-md border border-white/40 p-4 rounded-3xl shadow-sm flex items-center justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-gray-800 text-sm">{price.item}</h3>
                <span className={`text-[10px] font-black ${
                  price.trend === 'up' ? 'text-red-500' : 
                  price.trend === 'down' ? 'text-green-500' : 
                  'text-gray-400'
                }`}>
                  {price.trend === 'up' ? '↑' : price.trend === 'down' ? '↓' : '→'}
                </span>
              </div>
              <p className="text-[10px] text-gray-500">Unité: {price.unit} | 📍 {price.city}</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-black text-gray-900">{price.price.toLocaleString()} <span className="text-[10px] font-normal">FCFA</span></p>
              <p className="text-[8px] text-gray-400 uppercase">Mis à jour: {price.lastUpdate}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-emerald-50 border border-emerald-100 p-6 rounded-3xl">
        <h4 className="font-bold text-emerald-800 text-xs uppercase mb-2">Contribuez aux données</h4>
        <p className="text-[10px] text-emerald-700 mb-4 leading-relaxed">
          Vous avez remarqué un changement de prix au marché ? Partagez l'info avec la communauté pour aider vos concitoyens.
        </p>
        <button className="bg-emerald-600 text-white text-[10px] font-bold px-6 py-2 rounded-full shadow-lg active:scale-95 transition-all">
          Signaler un prix
        </button>
      </div>

      <div className="flex justify-center gap-4 py-4">
        <div className="text-center">
            <div className="text-xs font-bold text-gray-800">Indice Conso</div>
            <div className="text-2xl font-black text-emerald-600">92.4</div>
            <div className="text-[8px] text-gray-400 uppercase">Stabilité relative</div>
        </div>
        <div className="w-px bg-gray-200"></div>
        <div className="text-center">
            <div className="text-xs font-bold text-gray-800">Tendance</div>
            <div className="text-2xl font-black text-red-500">+1.2%</div>
            <div className="text-[8px] text-gray-400 uppercase">Saison sèche</div>
        </div>
      </div>
    </div>
  );
};

export default MarketPriceTracker;
