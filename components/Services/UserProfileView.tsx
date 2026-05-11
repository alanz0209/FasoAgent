
import React, { useState, useEffect } from 'react';
import { UserProfile } from '../../types';

const UserProfileView: React.FC = () => {
  const [profile, setProfile] = useState<UserProfile>(() => {
    const saved = localStorage.getItem('fasoagent_profile');
    return saved ? JSON.parse(saved) : {
      name: 'Utilisateur',
      city: 'Ouagadougou',
      preferredLanguage: 'fr',
      interests: ['Actualité', 'Culture']
    };
  });

  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    localStorage.setItem('fasoagent_profile', JSON.stringify(profile));
  }, [profile]);

  return (
    <div className="p-4 space-y-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-gray-800 p-2 rounded-xl text-white text-2xl">👤</div>
        <div>
          <h2 className="text-xl font-black text-gray-800 uppercase">Mon Profil</h2>
          <p className="text-xs text-gray-500">Personnalisez votre expérience.</p>
        </div>
      </div>

      <div className="bg-white/60 backdrop-blur-md border border-white/40 p-6 rounded-3xl shadow-sm space-y-4">
        <div>
          <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Nom ou Pseudo</label>
          {isEditing ? (
            <input 
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#009E60]"
              value={profile.name}
              onChange={e => setProfile({...profile, name: e.target.value})}
            />
          ) : (
            <p className="text-gray-800 font-bold">{profile.name}</p>
          )}
        </div>

        <div>
          <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Ville de résidence</label>
          {isEditing ? (
            <select 
              className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#009E60]"
              value={profile.city}
              onChange={e => setProfile({...profile, city: e.target.value})}
            >
              <option value="Ouagadougou">Ouagadougou</option>
              <option value="Bobo-Dioulasso">Bobo-Dioulasso</option>
              <option value="Koudougou">Koudougou</option>
              <option value="Banfora">Banfora</option>
              <option value="Ouahigouya">Ouahigouya</option>
              <option value="Autre">Autre</option>
            </select>
          ) : (
            <p className="text-gray-800 font-bold">{profile.city}</p>
          )}
        </div>

        <div>
          <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">Langue préférée</label>
          <div className="flex gap-2 mt-2">
            {[
              { id: 'fr', label: 'Français' },
              { id: 'mo', label: 'Mooré' },
              { id: 'di', label: 'Dioula' },
              { id: 'fu', label: 'Fulfuldé' }
            ].map(lang => (
              <button
                key={lang.id}
                disabled={!isEditing}
                onClick={() => setProfile({...profile, preferredLanguage: lang.id as any})}
                className={`px-3 py-1.5 rounded-full text-[10px] font-bold transition-all ${
                  profile.preferredLanguage === lang.id 
                    ? 'bg-[#009E60] text-white' 
                    : 'bg-gray-100 text-gray-400'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>

        <button 
          onClick={() => setIsEditing(!isEditing)}
          className={`w-full mt-4 py-3 rounded-2xl font-bold text-xs transition-all ${
            isEditing ? 'bg-[#EF3340] text-white shadow-lg' : 'bg-gray-100 text-gray-800'
          }`}
        >
          {isEditing ? 'Enregistrer les modifications' : 'Modifier mon profil'}
        </button>
      </div>

      <div className="bg-gray-900 text-white p-6 rounded-3xl relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 p-4 opacity-10 text-6xl">🇧🇫</div>
        <h3 className="font-black text-lg mb-2">Statut Citoyen</h3>
        <p className="text-xs text-gray-400 mb-4">Utilisez FasoAgent pour contribuer au développement numérique du pays.</p>
        <div className="flex gap-2">
           <div className="bg-white/10 px-3 py-1 rounded-full text-[10px]">Points: 120</div>
           <div className="bg-white/10 px-3 py-1 rounded-full text-[10px]">Grade: Patriote</div>
        </div>
      </div>
    </div>
  );
};

export default UserProfileView;
