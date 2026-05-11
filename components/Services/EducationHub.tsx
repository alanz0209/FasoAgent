
import React, { useState } from 'react';
import { EDUCATION_DATA, EXAM_SAMPLES_DATA } from '../../constants';

const EducationHub: React.FC = () => {
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);

  const startExam = (level: string) => {
    setSelectedLevel(level);
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowResult(false);
    setSelectedAnswer(null);
  };

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    
    const questions = EXAM_SAMPLES_DATA[selectedLevel as keyof typeof EXAM_SAMPLES_DATA];
    if (index === questions[currentQuestionIndex].correctAnswer) {
      setScore(score + 1);
    }

    setTimeout(() => {
      if (currentQuestionIndex + 1 < questions.length) {
        setCurrentQuestionIndex(currentQuestionIndex + 1);
        setSelectedAnswer(null);
      } else {
        setShowResult(true);
      }
    }, 1500);
  };

  if (selectedLevel) {
    const questions = EXAM_SAMPLES_DATA[selectedLevel as keyof typeof EXAM_SAMPLES_DATA];
    const q = questions[currentQuestionIndex];

    return (
      <div className="p-4 space-y-6 animate-fade-in pb-24">
        <div className="flex items-center justify-between mb-4">
            <button onClick={() => setSelectedLevel(null)} className="text-gray-500 font-bold text-xs flex items-center gap-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                RETOUR
            </button>
            <div className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                SIMULATEUR {selectedLevel}
            </div>
        </div>

        {showResult ? (
          <div className="bg-white p-8 rounded-[2.5rem] shadow-xl text-center border-2 border-orange-100">
            <div className="text-6xl mb-4">🏆</div>
            <h3 className="text-2xl font-black text-gray-800 mb-2">Examen Terminé !</h3>
            <p className="text-gray-500 mb-6">Votre score est de</p>
            <div className="text-5xl font-black text-orange-600 mb-8">{score} / {questions.length}</div>
            <button 
              onClick={() => setSelectedLevel(null)}
              className="w-full bg-gray-900 text-white font-black py-4 rounded-2xl shadow-lg active:scale-95 transition-all"
            >
              RETOURNER AU HUB
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-orange-50">
                <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-bold text-gray-400">Question {currentQuestionIndex + 1} / {questions.length}</span>
                    <div className="h-1 w-20 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full bg-orange-500 transition-all" style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}></div>
                    </div>
                </div>
                <h4 className="text-lg font-black text-gray-800 leading-tight">{q.question}</h4>
            </div>

            <div className="grid gap-3">
              {q.options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(i)}
                  disabled={selectedAnswer !== null}
                  className={`p-5 rounded-2xl text-left font-bold text-sm transition-all border-2 ${
                    selectedAnswer === null ? 'bg-white border-gray-100 hover:border-orange-500' :
                    i === q.correctAnswer ? 'bg-green-50 border-green-500 text-green-700' :
                    i === selectedAnswer ? 'bg-red-50 border-red-500 text-red-700' :
                    'bg-white border-gray-100 opacity-50'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span>{opt}</span>
                    {selectedAnswer !== null && i === q.correctAnswer && <span className="text-xl">✅</span>}
                  </div>
                </button>
              ))}
            </div>

            {selectedAnswer !== null && (
              <div className="bg-blue-50 border border-blue-100 p-4 rounded-2xl animate-fade-in">
                <p className="text-[10px] font-black text-blue-600 uppercase mb-1">Le saviez-vous ?</p>
                <p className="text-xs text-blue-800 leading-relaxed font-medium">{q.explanation}</p>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="p-4 space-y-6 pb-24">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-orange-500 p-2 rounded-xl text-white text-2xl">🎓</div>
        <div>
          <h2 className="text-xl font-black text-gray-800 uppercase">Savoir Faso</h2>
          <p className="text-xs text-gray-500">Réussissez vos examens avec l'IA.</p>
        </div>
      </div>

      <div className="grid gap-6">
        {EDUCATION_DATA.map((edu, i) => (
          <div key={i} className="bg-white/60 backdrop-blur-md border border-white/40 p-6 rounded-[2rem] shadow-sm group hover:shadow-lg transition-all">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-2xl font-black text-gray-800">{edu.level}</h3>
                <span className="bg-orange-100 text-orange-600 text-[10px] font-bold px-3 py-1 rounded-full uppercase">Prog. National</span>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-6">
              {edu.subjects.map((sub, j) => (
                <span key={j} className="bg-gray-100 text-gray-600 text-[10px] font-bold px-4 py-2 rounded-xl">
                  {sub}
                </span>
              ))}
            </div>

            <button 
                onClick={() => startExam(edu.level)}
                className="w-full bg-gray-900 text-white text-xs font-black py-4 rounded-2xl shadow-lg active:scale-95 transition-all group-hover:bg-orange-600"
            >
              SIMULER L'EXAMEN {edu.level}
            </button>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-indigo-900 to-purple-900 p-8 rounded-[2.5rem] text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 p-4 opacity-10 text-8xl">💡</div>
        <h3 className="text-xl font-black mb-2">Quiz Aléatoire</h3>
        <p className="text-white/70 text-xs mb-6">Testez vos connaissances sur l'histoire et la géographie du Burkina Faso en 5 minutes.</p>
        <button className="bg-white text-indigo-900 text-xs font-black px-8 py-3 rounded-full shadow-lg active:scale-95 transition-all">
          Lancer le défi
        </button>
      </div>
    </div>
  );
};

export default EducationHub;
