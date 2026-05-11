
import React from 'react';
import { EMERGENCY_CONTACTS } from '../../constants';

const EmergencyCenter: React.FC = () => {
  const [location, setLocation] = React.useState<{ lat: number, lng: number } | null>(null);
  const [isLocating, setIsLocating] = React.useState(false);

  const handleCall = (number: string) => {
    window.location.href = `tel:${number}`;
  };

  const handleGeoSOS = () => {
    setIsLocating(true);
    if (!navigator.geolocation) {
      alert("La géolocalisation n'est pas supportée par votre navigateur.");
      setIsLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setLocation({ lat: latitude, lng: longitude });
        setIsLocating(false);
        
        const message = `URGENCE ! J'ai besoin d'aide. Ma position : https://www.google.com/maps?q=${latitude},${longitude}`;
        // Predefined emergency contact (could be a relative in production)
        window.location.href = `sms:?body=${encodeURIComponent(message)}`;
      },
      (error) => {
        console.error("Geo error", error);
        alert("Impossible de récupérer votre position. Assurez-vous d'avoir activé le GPS.");
        setIsLocating(false);
      }
    );
  };

  return (
    <div className="p-4 space-y-6 pb-20">
      {/* SOS Header */}
      <div className="bg-[#EF3340] p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
        <div className="relative z-10 text-center">
            <div className="inline-block bg-white/20 p-4 rounded-full mb-4 animate-pulse">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
            </div>
            <h2 className="text-3xl font-black mb-2 uppercase">Faso Alerte</h2>
            <p className="text-white/80 text-sm mb-6">Centre d'urgence et de sécurité nationale.</p>
            
            <button 
              onClick={handleGeoSOS}
              disabled={isLocating}
              className={`w-full py-4 px-6 rounded-2xl font-black text-lg shadow-xl transition-all flex items-center justify-center gap-3 active:scale-95 ${
                isLocating ? 'bg-white/20 cursor-wait' : 'bg-white text-[#EF3340] hover:bg-gray-100'
              }`}
            >
                {isLocating ? (
                  <span className="animate-spin text-2xl">⏳</span>
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                )}
                {isLocating ? 'LOCALISATION...' : 'ENVOYER MA POSITION'}
            </button>
            <p className="text-[10px] text-white/60 mt-3 uppercase tracking-widest font-bold">Lien SMS généré automatiquement</p>
        </div>
      </div>


      {/* Emergency Contacts */}
      <div className="grid gap-4">
        {EMERGENCY_CONTACTS.map((contact) => (
          <div key={contact.id} className="bg-white border border-red-100 p-5 rounded-3xl shadow-sm flex items-center justify-between group hover:border-red-500 transition-all">
            <div className="flex-1">
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-widest ${
                contact.category === 'Sécurité' ? 'bg-blue-100 text-blue-600' :
                contact.category === 'Santé' ? 'bg-green-100 text-green-600' :
                'bg-orange-100 text-orange-600'
              }`}>
                {contact.category}
              </span>
              <h3 className="font-black text-gray-800 text-lg mt-1">{contact.name}</h3>
              <p className="text-xs text-gray-500 line-clamp-1">{contact.description}</p>
            </div>
            <button 
              onClick={() => handleCall(contact.number)}
              className="bg-[#EF3340] text-white w-14 h-14 rounded-2xl flex flex-col items-center justify-center shadow-lg active:scale-95 transition-transform"
            >
              <span className="text-xl font-black">{contact.number}</span>
              <span className="text-[8px] font-bold uppercase">Appel</span>
            </button>
          </div>
        ))}
      </div>

      {/* AI First Aid Guide */}
      <div className="bg-gray-900 text-white p-6 rounded-[2rem] shadow-xl border border-white/10">
        <div className="flex items-center gap-3 mb-4">
            <div className="text-2xl">🤖</div>
            <h3 className="font-bold">Guide de Secours IA</h3>
        </div>
        <p className="text-xs text-gray-400 mb-4 leading-relaxed">
            Décrivez une situation d'urgence à l'Assistant pour recevoir des instructions immédiates sur les gestes qui sauvent.
        </p>
        <button className="w-full bg-white/10 hover:bg-white/20 border border-white/20 py-3 rounded-xl text-xs font-bold transition-all">
            Demander un conseil de secours
        </button>
      </div>

      <p className="text-[10px] text-gray-400 text-center px-4">
        En cas d'urgence vitale, appelez toujours immédiatement les secours officiels. FasoAgent est un outil de support complémentaire.
      </p>
    </div>
  );
};

export default EmergencyCenter;
