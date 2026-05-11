
import React, { useState } from 'react';
import { GOV_SERVICES_DATA } from '../../constants';

const GovServiceList: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-blue-600 p-2 rounded-xl text-white text-2xl">🏛️</div>
        <div>
          <h2 className="text-xl font-black text-gray-800 uppercase">Administration</h2>
          <p className="text-xs text-gray-500">Vos démarches simplifiées.</p>
        </div>
      </div>

      <div className="space-y-4">
        {GOV_SERVICES_DATA.map((service) => (
          <div key={service.id} className="bg-white/60 backdrop-blur-md border border-white/40 rounded-3xl overflow-hidden shadow-sm">
            <button 
              onClick={() => setSelectedId(selectedId === service.id ? null : service.id)}
              className="w-full p-5 text-left flex justify-between items-center"
            >
              <div>
                <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest">{service.category}</span>
                <h3 className="font-black text-gray-800 text-lg">{service.title}</h3>
              </div>
              <span className={`transform transition-transform ${selectedId === service.id ? 'rotate-180' : ''}`}>▼</span>
            </button>

            {selectedId === service.id && (
              <div className="px-5 pb-5 animate-in slide-in-from-top duration-300">
                <p className="text-sm text-gray-600 mb-4">{service.description}</p>
                
                <h4 className="font-bold text-gray-800 text-xs uppercase mb-2">Étapes à suivre :</h4>
                <ol className="space-y-2 mb-6">
                  {service.steps.map((step, i) => (
                    <li key={i} className="flex gap-3 text-xs text-gray-700">
                      <span className="bg-blue-100 text-blue-600 w-5 h-5 rounded-full flex items-center justify-center shrink-0 font-bold">{i + 1}</span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>

                <div className="flex gap-2">
                  {service.links.map((link, i) => (
                    <a 
                      key={i} 
                      href={link.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="bg-blue-600 text-white text-[10px] font-bold px-4 py-2 rounded-full hover:bg-blue-700 transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="bg-blue-50 p-6 rounded-3xl border border-blue-100">
        <div className="flex items-start gap-4">
          <div className="text-2xl">💡</div>
          <div>
            <p className="text-xs text-blue-800 font-bold mb-1">Besoin d'un autre document ?</p>
            <p className="text-[10px] text-blue-700">Demandez à l'Assistant IA pour des informations sur d'autres procédures administratives.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GovServiceList;
