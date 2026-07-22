/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { EnemSubjectTrend, ENEM_TRENDS, AccessibilitySettings, Tutor } from '../types';
import { playChime, speakWithTTS } from '../utils/speech';
import { Sparkles, ArrowRight, Star, HelpCircle, BookOpen, MessageSquare, AlertCircle } from 'lucide-react';

interface EnemStudiesProps {
  settings: AccessibilitySettings;
  activeTutor: Tutor;
  onSelectTopic: (topicName: string, subjectName: string) => void;
}

export default function EnemStudies({
  settings,
  activeTutor,
  onSelectTopic
}: EnemStudiesProps) {

  const handleFocusText = (text: string) => {
    if (settings.soundFeedback) {
      speakWithTTS(text, settings, undefined, undefined, activeTutor);
    }
  };

  const handleSelectTopicAction = (topicName: string, subjectName: string) => {
    playChime('success');
    speakWithTTS(`Entendido! Vamos discutir o assunto "${topicName}" com ${activeTutor.name}. Voltando para o chat.`, settings, undefined, undefined, activeTutor);
    onSelectTopic(topicName, subjectName);
  };

  return (
    <div 
      className={`p-4 sm:p-6 rounded-2xl shadow-md border ${
        settings.highContrast 
          ? 'bg-black border-yellow-400 text-yellow-400 font-bold' 
          : 'bg-white border-purple-100 text-purple-950 font-light'
      }`}
      aria-label="Plano de Estudos e Retrospectiva do ENEM"
      id="enem-studies-tab-root"
    >
      {/* Banner / Header */}
      <div 
        className={`p-5 rounded-xl mb-6 border flex flex-col md:flex-row items-center gap-4 justify-between ${
          settings.highContrast 
            ? 'bg-black border-yellow-400 text-yellow-400' 
            : 'bg-gradient-to-r from-purple-900 via-indigo-900 to-indigo-950 text-white border-purple-800'
        }`}
        id="enem-banner-intro"
      >
        <div className="text-center md:text-left space-y-1.5 max-w-2xl">
          <span className={`inline-flex items-center gap-1 text-xs uppercase font-extrabold px-2.5 py-1 rounded-full ${
            settings.highContrast ? 'bg-yellow-400 text-black' : 'bg-amber-400 text-purple-950'
          }`}>
            <Sparkles className="w-3.5 h-3.5 fill-current" /> Guia Especializado ENEM 🎯
          </span>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight leading-tight">
            Estudos de Alto Desempenho para o ENEM
          </h2>
          <p className="text-xs opacity-90 leading-relaxed md:max-w-xl">
            Abaixo estão organizados os assuntos de maior recorrência estatística na prova e as dicas estratégicas preparadas pelos nossos tutores para você evoluir mais rápido!
          </p>
        </div>
        
        <div className={`p-4 rounded-xl flex items-center gap-3 border ${
          settings.highContrast ? 'border-yellow-400 bg-black' : 'bg-white/5 border-white/10'
        }`}>
          <span className="text-3xl" aria-hidden="true">💡</span>
          <div className="text-left text-xs">
            <span className="font-extrabold block text-amber-300">Tutor Convidado Ativo:</span>
            <span className="font-semibold block text-sm">{activeTutor.name}</span>
            <span className="opacity-75 block text-[10px]">{activeTutor.role}</span>
          </div>
        </div>
      </div>

      {/* General ENEM tips */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className={`p-4 rounded-lg border flex gap-3 ${
          settings.highContrast ? 'border-yellow-400 bg-black' : 'bg-amber-50/50 border-amber-200'
        }`}>
          <div className="text-2xl" aria-hidden="true">🎯</div>
          <div>
            <h4 className="font-bold text-sm text-yellow-600 dark:text-yellow-400 uppercase">Teoria de Resposta ao Item (TRI)</h4>
            <p className="text-[11px] leading-relaxed opacity-85 mt-1">
              O ENEM pune chutes inconsistentes! Consolidar conceitos simples e fáceis (como matemática básica) ajuda você a alcançar notas astronômicas, mesmo errando perguntas super complexas.
            </p>
          </div>
        </div>

        <div className={`p-4 rounded-lg border flex gap-3 ${
          settings.highContrast ? 'border-yellow-400 bg-black' : 'bg-purple-50/50 border-purple-200'
        }`}>
          <div className="text-2xl" aria-hidden="true">⏰</div>
          <div>
            <h4 className="font-bold text-sm text-purple-800 dark:text-purple-300 uppercase">Gestão de Tempo Eficiente</h4>
            <p className="text-[11px] leading-relaxed opacity-85 mt-1">
              Você tem em média apenas 3 minutos por questão! Se travar em um cálculo ou leitura, marque-a para revisar depois e siga respondendo o resto para ganhar confiança.
            </p>
          </div>
        </div>

        <div className={`p-4 rounded-lg border flex gap-3 ${
          settings.highContrast ? 'border-yellow-400 bg-black' : 'bg-teal-50/50 border-teal-200'
        }`}>
          <div className="text-2xl" aria-hidden="true">📝</div>
          <div>
            <h4 className="font-bold text-sm text-teal-800 dark:text-teal-300 uppercase">A Redação Nota 1000</h4>
            <p className="text-[11px] leading-relaxed opacity-85 mt-1">
              Pratique pelo menos duas redações por semana! Ler redações dos anos anteriores é um excelente exercício para absorver conectivos e repertórios socioculturais consolidados.
            </p>
          </div>
        </div>
      </div>

      {/* Subjects & key topics list */}
      <div className="space-y-6">
        <div className="border-b border-dashed pb-2">
          <h3 className="font-bold text-base uppercase tracking-tight flex items-center gap-2 text-indigo-650 dark:text-yellow-400">
            <BookOpen className="w-5 h-5" /> Distribuição de Questões e Assuntos Recorrentes
          </h3>
          <p className="text-[11px] text-gray-500 mt-0.5">
            Descubra o que mais cai nas 4 grandes áreas e clique nos cards para conversar e praticar estes temas no chat de dúvidas.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {ENEM_TRENDS.map((area, areaIdx) => (
            <div 
              key={areaIdx}
              className={`p-5 rounded-xl border flex flex-col justify-between ${
                settings.highContrast 
                  ? 'bg-black border-yellow-400 text-yellow-400' 
                  : 'bg-slate-50 border-purple-100 hover:border-purple-200 hover:shadow-sm transition-all duration-200'
              }`}
              onFocus={() => handleFocusText(`Área: ${area.subject}. Grau de importância: ${area.importance}`)}
              id={`enem-area-${areaIdx}`}
            >
              <div>
                {/* Area Header */}
                <div className="flex items-center justify-between mb-3 border-b pb-2 border-slate-200/50">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl" aria-hidden="true">{area.emoji}</span>
                    <h4 className="font-extrabold text-sm sm:text-base tracking-tight font-sans">
                      {area.subject}
                    </h4>
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    settings.highContrast 
                      ? 'bg-yellow-400 text-black' 
                      : 'bg-indigo-100 text-indigo-900 border border-indigo-200'
                  }`}>
                    Recorrência: {area.importance}
                  </span>
                </div>

                {/* Topics occurrence list with interaction */}
                <p className="text-[11px] font-bold text-amber-600 dark:text-yellow-400 uppercase tracking-wider mb-2">
                  📌 Assuntos mais cobrados (Foco Total):
                </p>
                <div className="grid grid-cols-1 gap-2 mb-4">
                  {area.topics.map((topic, topicIdx) => (
                    <div 
                      key={topicIdx}
                      onClick={() => handleSelectTopicAction(topic.name, area.subject)}
                      className={`group p-2.5 rounded-lg border flex items-center justify-between transition-all cursor-pointer text-left ${
                        settings.highContrast
                          ? 'bg-black border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black'
                          : 'bg-white border-purple-100/50 text-purple-950 hover:bg-purple-100/30'
                      }`}
                      title="Clique para discutir este assunto com o seu tutor no chat virtual!"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="text-xs text-indigo-650 dark:text-yellow-400 font-bold font-mono">
                          #{topicIdx + 1}
                        </span>
                        <div>
                          <span className="text-xs font-bold block group-hover:underline">
                            {topic.name}
                          </span>
                          <span className="text-[10px] opacity-75 sm:inline font-medium">
                            Frequência na prova: {topic.occurrence}
                          </span>
                        </div>
                      </div>
                      
                      <div className={`p-1.5 rounded-md transition-colors ${
                        settings.highContrast 
                          ? 'bg-black border border-yellow-400 text-yellow-400 group-hover:bg-black group-hover:text-yellow-400' 
                          : 'bg-amber-50 text-amber-800 group-hover:bg-amber-100'
                      }`} aria-hidden="true">
                        <MessageSquare className="w-3.5 h-3.5 animate-pulse" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Strategic Tip banner */}
              <div className={`p-3 rounded-lg border text-xs leading-relaxed ${
                settings.highContrast 
                  ? 'bg-black border-yellow-400 text-yellow-400 font-bold' 
                  : 'bg-indigo-50/50 border-indigo-200 text-indigo-950'
              }`}>
                <div className="flex items-center gap-1.5 font-extrabold text-indigo-900 dark:text-yellow-400 mb-1">
                  <AlertCircle className="w-4 h-4 flex-shrink-0 text-amber-500" />
                  <span>DICA ESTRATÉGICA DE ESTUDO:</span>
                </div>
                <p className="opacity-95 leading-relaxed font-sans italic text-[11px]">
                  "{area.strategicTip}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
