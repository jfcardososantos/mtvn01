/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Tutor, TUTORS, AccessibilitySettings } from '../types';
import { playChime, speakWithTTS } from '../utils/speech';
import { Star, GraduationCap } from 'lucide-react';

interface TutorSelectorProps {
  selectedTutor: Tutor;
  onSelect: (tutor: Tutor) => void;
  settings: AccessibilitySettings;
}

export default function TutorSelector({
  selectedTutor,
  onSelect,
  settings
}: TutorSelectorProps) {

  const handleSelect = (tutor: Tutor) => {
    playChime('success');
    speakWithTTS(`${tutor.name} selecionado(a)! ${tutor.greeting}`, settings, undefined, undefined, tutor);
    onSelect(tutor);
  };

  const handleFocus = (tutor: Tutor) => {
    if (settings.soundFeedback) {
      speakWithTTS(`Tutor ${tutor.name}. ${tutor.role}. ${tutor.personality}`, settings, undefined, undefined, tutor);
    }
  };

  return (
    <div 
      className={`p-4 rounded-xl shadow-md border ${
        settings.highContrast 
          ? 'bg-black border-yellow-400 text-yellow-400' 
          : 'bg-white border-purple-100 text-purple-950'
      }`}
      aria-label="Seleção de Tutor Virtual"
      id="tutor-selector-panel"
    >
      <div className="mb-3">
        <h2 className="font-bold text-lg tracking-tight uppercase border-b pb-1 border-dashed border-current flex items-center gap-2">
          👩‍🏫 Escolha seu Tutor ou Tutora
        </h2>
        <p className="text-xs mt-1 leading-relaxed opacity-80">
          Cada tutor possui uma especialidade e jeito de explicar diferente! Clique abaixo para trocar o seu guia pedagógico.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {TUTORS.map((tutor) => {
          const isSelected = tutor.id === selectedTutor.id;
          
          return (
            <button
              key={tutor.id}
              onClick={() => handleSelect(tutor)}
              onFocus={() => handleFocus(tutor)}
              onMouseEnter={() => handleFocus(tutor)}
              className={`relative flex flex-col items-start p-3.5 rounded-xl transition-all duration-200 text-left cursor-pointer focus:ring-4 focus:ring-yellow-500 group border h-full ${
                settings.highContrast
                  ? isSelected
                    ? 'bg-yellow-400 text-black border-4 border-yellow-400 font-bold scale-102 shadow-lg'
                    : 'bg-black border-2 border-yellow-400 text-yellow-500 hover:bg-yellow-400 hover:text-black font-semibold'
                  : isSelected
                    ? 'bg-gradient-to-br from-violet-50 to-indigo-50 border-2 border-purple-600 shadow-md scale-102 transform'
                    : 'bg-slate-50 hover:bg-purple-100 text-purple-950 border-purple-100/50 hover:scale-101 hover:shadow-xs'
              }`}
              aria-label={`Tutor ${tutor.name}. ${tutor.role}. ${isSelected ? 'Ativo no momento.' : 'Clique para selecionar como seu tutor.'}`}
              id={`tutor-btn-${tutor.id}`}
            >
              {isSelected && (
                <span className={`absolute top-2 right-2 rounded-full p-1 ${
                  settings.highContrast ? 'bg-black text-yellow-400' : 'bg-purple-600 text-white shadow-sm'
                }`} aria-hidden="true">
                  <Star className="w-3 h-3 fill-current" />
                </span>
              )}
              
              <div className="flex items-center gap-2.5 mb-2">
                <span className={`text-3xl w-12 h-12 rounded-full flex items-center justify-center border shadow-inner transition-transform group-hover:scale-105 duration-100 ${
                  settings.highContrast 
                    ? 'bg-black border-yellow-400' 
                    : `bg-gradient-to-br ${tutor.color} text-white border-white`
                }`} aria-hidden="true">
                  {tutor.emoji}
                </span>
                <div>
                  <h4 className={`text-sm tracking-tight ${isSelected ? 'font-bold text-indigo-950 font-sans' : 'font-semibold text-purple-950'}`}>
                    {tutor.name}
                  </h4>
                  <p className="text-[10px] text-gray-500 leading-none mt-0.5">
                    {tutor.role}
                  </p>
                </div>
              </div>
              
              <p className="text-[11px] leading-relaxed opacity-90 mt-1">
                {tutor.personality}
              </p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
