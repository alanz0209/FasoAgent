
import React, { useState } from 'react';

const KnowledgeContribution: React.FC = () => {
  const [topic, setTopic] = useState('');
  const [content, setContent] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to a moderation queue
    setIsSubmitted(true);
    setTimeout(() => {
        setIsSubmitted(false);
        setTopic('');
        setContent('');
    }, 3000);
  };

  return (
    <div className="p-4 space-y-6 pb-24">
      <div className="bg-gradient-to-br from-[#009E60] to-[#007f4d] p-8 rounded-[2.5rem] text-white shadow-xl relative overflow-hidden">
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="relative z-10">
            <h2 className="text-2xl font-black mb-2 uppercase">Souveraineté Numérique</h2>
            <p className="text-white/80 text-xs">Contribuez à la base de connaissance officielle du Burkina Faso pour garantir une IA fidèle à nos réalités.</p>
        </div>
      </div>

      {isSubmitted ? (
        <div className="bg-green-50 border-2 border-green-200 p-8 rounded-[2rem] text-center animate-fade-in">
            <div className="text-4xl mb-4">🇧🇫</div>
            <h3 className="text-lg font-black text-green-800">Merci, Patriote !</h3>
            <p className="text-xs text-green-700 mt-2">Votre contribution a été envoyée au comité de validation.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-[2rem] shadow-sm space-y-4 border border-gray-100">
            <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Sujet / Tradition</label>
                <input 
                    type="text" 
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    placeholder="Ex: Origine du nom de mon village..."
                    className="w-full bg-gray-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-[#009E60] transition-all"
                    required
                />
            </div>
            <div>
                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Votre Savoir</label>
                <textarea 
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Partagez un fait historique, une coutume ou une information locale..."
                    className="w-full bg-gray-50 border-none rounded-xl p-4 text-sm focus:ring-2 focus:ring-[#009E60] transition-all h-32 resize-none"
                    required
                />
            </div>
            <button 
                type="submit"
                className="w-full bg-[#009E60] text-white font-black py-4 rounded-2xl shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2"
            >
                <span>TRANSMETTRE AU FASO</span>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
            </button>
        </form>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-2xl text-center shadow-sm">
            <div className="text-xl font-black text-gray-800">12.4k</div>
            <div className="text-[8px] text-gray-400 uppercase font-bold">Faits vérifiés</div>
        </div>
        <div className="bg-white p-4 rounded-2xl text-center shadow-sm">
            <div className="text-xl font-black text-[#009E60]">850</div>
            <div className="text-[8px] text-gray-400 uppercase font-bold">Contributeurs actifs</div>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeContribution;
