/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SubjectConfig, AccessibilitySettings } from '../types';
import { playChime, speakWithTTS } from '../utils/speech';
import { HelpCircle } from 'lucide-react';

interface ExamplePromptsProps {
  subject: SubjectConfig;
  onSelectPrompt: (prompt: string) => void;
  settings: AccessibilitySettings;
}

export default function ExamplePrompts({
  subject,
  onSelectPrompt,
  settings
}: ExamplePromptsProps) {

  const handleSelect = (question: string) => {
    playChime('click');
    speakWithTTS(`Enviando pergunta: ${question}`, settings);
    onSelectPrompt(question);
  };

  const explainQuestion = (question: string) => {
    if (settings.soundFeedback) {
      speakWithTTS(`Dificuldade comum: ${question}. Clique para pedir ajuda sobre isso.`, settings);
    }
  };

  return (
    <div 
      className={`p-4 rounded-xl shadow-md border ${
        settings.highContrast 
          ? 'bg-black border-yellow-400 text-yellow-400' 
          : 'bg-white border-purple-100 text-purple-950'
      }`}
      aria-label={`Dúvidas comuns em ${subject.name}`}
      id="example-prompts-panel"
    >
      <div className="flex items-center gap-2 mb-3 border-b pb-1.5 border-dashed border-current">
        <HelpCircle className="w-5 h-5 text-amber-500" />
        <h3 className="font-bold text-sm sm:text-base uppercase">
          💡 Dúvidas comuns de alunos em <strong>{subject.name}</strong>
        </h3>
      </div>
      
      <p className="text-xs mb-3 leading-relaxed opacity-80">
        Tocar em uma dúvida comum enviará a questão para o Tutor abrir uma rodada de perguntas guias:
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {subject.questions.map((question, index) => (
          <button
            key={index}
            onClick={() => handleSelect(question)}
            onFocus={() => explainQuestion(question)}
            onMouseEnter={() => explainQuestion(question)}
            className={`flex items-center gap-2 p-3 text-left rounded-lg text-xs sm:text-sm transition-all duration-155 font-medium cursor-pointer focus:ring-4 focus:ring-yellow-500 min-h-[56px] ${
              settings.highContrast
                ? 'bg-black border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black hover:font-bold'
                : 'bg-amber-50/50 hover:bg-amber-50 text-purple-950 border border-purple-100 hover:scale-101 hover:border-amber-300'
            }`}
            aria-label={`Dúvida comum: ${question}. Pressione para perguntar ao tutor.`}
            id={`prompt-btn-${index}`}
          >
            <span className="text-lg flex-shrink-0" aria-hidden="true">💡</span>
            <span className="leading-tight tracking-tight">{question}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
