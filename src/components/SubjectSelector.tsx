/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SUBJECTS, SubjectConfig, AccessibilitySettings } from '../types';
import { playChime, speakWithTTS } from '../utils/speech';
import { Check } from 'lucide-react';

interface SubjectSelectorProps {
  selectedId: string;
  onSelect: (subject: SubjectConfig) => void;
  settings: AccessibilitySettings;
}

export default function SubjectSelector({
  selectedId,
  onSelect,
  settings
}: SubjectSelectorProps) {

  const handleSelect = (subject: SubjectConfig) => {
    playChime('click');
    speakWithTTS(`Entrou na disciplina de ${subject.name}. ${subject.description}`, settings);
    onSelect(subject);
  };

  const handleFocus = (subject: SubjectConfig) => {
    if (settings.soundFeedback) {
      speakWithTTS(`Matéria ${subject.name}. Clique para pedir ajuda nessa matéria.`, settings);
    }
  };

  return (
    <div 
      className={`p-4 rounded-xl shadow-md border ${
        settings.highContrast 
          ? 'bg-black border-yellow-400 text-yellow-400' 
          : 'bg-white border-purple-100 text-purple-950'
      }`}
      aria-label="Seleção de Matéria de Estudo"
      id="subject-selector-panel"
    >
      <div className="mb-3">
        <h2 className="font-bold text-lg tracking-tight uppercase border-b pb-1 border-dashed border-current">
          📚 Escolha uma Disciplina
        </h2>
        <p className="text-xs mt-1 leading-relaxed opacity-80">
          O Tutor adaptará as perguntas-guia e exemplos práticos baseados na matéria que escolher.
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {SUBJECTS.map((subject) => {
          const isSelected = subject.id === selectedId;
          
          return (
            <button
              key={subject.id}
              onClick={() => handleSelect(subject)}
              onFocus={() => handleFocus(subject)}
              onMouseEnter={() => handleFocus(subject)}
              className={`relative flex flex-col items-center justify-center p-3 rounded-xl transition-all duration-200 text-center cursor-pointer focus:ring-4 focus:ring-yellow-500 group min-h-[96px] ${
                settings.highContrast
                  ? isSelected
                    ? 'bg-yellow-400 text-black border-4 border-yellow-400 font-bold scale-102'
                    : 'bg-black border-2 border-yellow-400 text-yellow-500 hover:bg-yellow-400 hover:text-black font-semibold'
                  : isSelected
                    ? `bg-gradient-to-br ${subject.color} text-white shadow-md scale-102 transform border-2 border-amber-400 font-semibold ring-2 ring-purple-250`
                    : 'bg-purple-50 hover:bg-purple-100 text-purple-950 border border-purple-100 hover:scale-101 hover:shadow-sm'
              }`}
              aria-label={`Disciplina ${subject.name}. ${isSelected ? 'Ativa no momento.' : 'Clique para selecionar.'}`}
              id={`subject-btn-${subject.id}`}
            >
              {isSelected && (
                <span className={`absolute top-1.5 right-1.5 rounded-full p-0.5 ${
                  settings.highContrast ? 'bg-black text-yellow-400' : 'bg-yellow-450 text-purple-950'
                }`} aria-hidden="true">
                  <Check className="w-3.5 h-3.5" strokeWidth={3} />
                </span>
              )}
              
              <span className="text-3xl mb-1 group-hover:scale-110 transition-transform duration-100" aria-hidden="true">
                {subject.emoji}
              </span>
              
              <span className={`text-sm block leading-tight tracking-tight uppercase ${
                isSelected ? 'font-bold' : 'font-medium'
              }`}>
                {subject.name}
              </span>

              {subject.id === 'redacao' && (
                <span className={`mt-1 text-[9px] font-black uppercase px-1.5 py-0.2 rounded-full ${
                  settings.highContrast
                    ? 'bg-yellow-400 text-black'
                    : 'bg-rose-500 text-white'
                }`}>
                  NOTA 1000
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
