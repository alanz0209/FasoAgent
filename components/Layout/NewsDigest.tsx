
import React from 'react';

const NewsDigest: React.FC = () => {
  const news = [
    { source: 'AIB', title: "SIAO 2026 : Ouverture des inscriptions pour les artisans.", time: 'Il y a 2h' },
    { source: 'Sidwaya', title: "Agriculture : Prévisions d'une récolte record dans le Mouhoun.", time: 'Il y a 5h' },
    { source: 'LeFaso.net', title: "Inauguration d'un nouveau centre de santé à Dori.", time: 'Il y a 8h' }
  ];

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center px-2">
        <h3 className="font-black text-gray-800 text-xs uppercase tracking-widest">Le Digest Faso</h3>
        <span className="text-[10px] text-[#009E60] font-bold">Mis à jour par IA</span>
      </div>
      
      <div className="space-y-3">
        {news.map((item, i) => (
          <div key={i} className="bg-white/60 backdrop-blur-md p-4 rounded-3xl border border-white/40 shadow-sm flex items-start gap-4 group hover:bg-white transition-all cursor-pointer">
            <div className="bg-red-50 text-[#EF3340] text-[8px] font-black px-2 py-1 rounded-lg uppercase shrink-0 mt-0.5">
              {item.source}
            </div>
            <div className="flex-1">
              <h4 className="text-xs font-bold text-gray-800 leading-snug group-hover:text-[#009E60] transition-colors">{item.title}</h4>
              <p className="text-[9px] text-gray-400 mt-1 uppercase font-medium">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default NewsDigest;
