/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { Message, AccessibilitySettings, Tutor, TUTORS } from '../types';
import { playChime, speakWithTTS } from '../utils/speech';
import { Volume2, VolumeX, Sparkles, User, GraduationCap } from 'lucide-react';
import appLogo from '../assets/images/app_logo_1779452554356.png';

interface ChatWindowProps {
  messages: Message[];
  settings: AccessibilitySettings;
  isThinking: boolean;
  activeSubjectName: string;
  activeTutor: Tutor;
}

export default function ChatWindow({
  messages,
  settings,
  isThinking,
  activeSubjectName,
  activeTutor
}: ChatWindowProps) {
  
  const bottomRef = useRef<HTMLDivElement>(null);
  const [activeSpeechId, setActiveSpeechId] = React.useState<string | null>(null);

  // Auto-scroll to bottom of conversation
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isThinking]);

  const handleSpeak = (msgId: string, text: string, msgTutorId?: string) => {
    if (activeSpeechId === msgId) {
      // Toggle off / cancel
      window.speechSynthesis.cancel();
      setActiveSpeechId(null);
      playChime('click');
    } else {
      playChime('click');
      setActiveSpeechId(msgId);
      const msgTutor = TUTORS.find(t => t.id === msgTutorId) || activeTutor;
      speakWithTTS(
        text,
        settings,
        () => {}, // onStart
        () => setActiveSpeechId(null), // onEnd
        msgTutor,
        true // force manual play
      );
    }
  };

  const handleFocusIcon = (desc: string) => {
    if (settings.soundFeedback) {
      speakWithTTS(desc, settings);
    }
  };

  // Safe manual markdown renderer to convert basic formatting (*bold*, lists, newline) into HTML
  // Prevents using heavy/unstable external dependency and fully compatible with React 19
  const renderMessageText = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      let trimmed = line.trim();
      if (!trimmed) {
        return <div key={idx} className="h-2" />;
      }

      // Check if list item
      if (trimmed.startsWith('-') || trimmed.startsWith('•') || trimmed.startsWith('* ')) {
        const content = trimmed.substring(2).trim();
        return (
          <li key={idx} className="ml-4 list-disc mb-1 leading-relaxed">
            {parseBoldText(content)}
          </li>
        );
      }

      // Check if numbered list item
      if (/^\d+\.\s+/.test(trimmed)) {
        const content = trimmed.replace(/^\d+\.\s+/, '').trim();
        return (
          <li key={idx} className="ml-4 list-decimal mb-1 leading-relaxed">
            {parseBoldText(content)}
          </li>
        );
      }

      return (
        <p key={idx} className="mb-2 leading-relaxed">
          {parseBoldText(trimmed)}
        </p>
      );
    });
  };

  const parseBoldText = (text: string) => {
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        const cleanBold = part.slice(2, -2);
        return (
          <strong 
            key={index} 
            className={settings.highContrast ? 'text-yellow-300 font-extrabold underline' : 'text-purple-950 font-bold'}
          >
            {cleanBold}
          </strong>
        );
      }
      return part;
    });
  };

  const getFontSizeClass = () => {
    if (settings.fontSize === 'sm') return 'font-size-sm';
    if (settings.fontSize === 'lg') return 'font-size-lg';
    if (settings.fontSize === 'xl') return 'font-size-xl';
    return 'font-size-md'; // md
  };

  return (
    <div 
      className={`flex flex-col flex-grow rounded-xl shadow-md border overflow-hidden h-[450px] ${
        settings.highContrast 
          ? 'bg-black border-yellow-400 text-yellow-400' 
          : 'bg-white border-purple-100 text-purple-950'
      }`}
      aria-label="Contêiner das mensagens de Ajuda"
      id="chat-window-container"
    >
      {/* Header of Chat */}
      <div 
        className={`px-4 py-3 flex items-center justify-between border-b ${
          settings.highContrast 
            ? 'bg-black border-yellow-400 text-yellow-400' 
            : 'bg-gradient-to-r from-purple-900 to-indigo-900 text-white'
        }`}
        id="chat-window-header"
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <span className={`w-9.5 h-9.5 rounded-full flex items-center justify-center border text-2xl shadow-inner ${
              settings.highContrast ? 'border-yellow-400 bg-black' : 'border-white bg-gradient-to-br from-amber-100 to-amber-200'
            }`} aria-hidden="true">
              {activeTutor.emoji}
            </span>
            <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-current animate-pulse--disabled" />
          </div>
          <div>
            <h3 className="font-bold tracking-tight text-sm sm:text-base leading-none flex items-center gap-1.5">
              {activeTutor.name} <Sparkles className="w-4 h-4 text-amber-400 fill-amber-400" />
            </h3>
            <span className="text-[11px] opacity-90 block mt-1 font-mono">
              {activeTutor.role} • <strong className={settings.highContrast ? 'text-yellow-400' : 'text-amber-350 font-semibold'}>{activeSubjectName}</strong>
            </span>
          </div>
        </div>
        <div className="text-xs font-mono px-2 py-1 rounded bg-black/25 text-amber-300 border border-amber-300/20">
          Metodologia Socrática 💡
        </div>
      </div>

      {/* Messages Thread */}
      <div 
        className={`p-4 overflow-y-auto flex-grow flex flex-col gap-4 ${
          settings.highContrast ? 'bg-black text-yellow-400' : 'bg-slate-50'
        }`}
        id="messages-thread-viewport"
      >
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-12 px-6 flex-grow">
            <div className={`p-4 rounded-full mb-3 ${settings.highContrast ? 'border-2 border-yellow-400 text-yellow-400' : 'bg-purple-100 text-purple-900'}`}>
              <GraduationCap className="w-12 h-12" />
            </div>
            <h4 className="font-bold text-lg">Olá! Sou seu Tutor Virtual.</h4>
            <p className="max-w-md text-sm mt-1 leading-relaxed opacity-85">
              Escolha uma disciplina acima ou digite sua dúvida no campo abaixo. Lembra: Eu não estou aqui para te dar respostas prontas, mas sim para te ensinar a pensar! 😉
            </p>
          </div>
        ) : (
          messages.map((msg) => {
            const isUser = msg.sender === 'user';
            
            return (
              <div 
                key={msg.id}
                className={`flex max-w-[85%] ${
                  isUser ? 'ml-auto flex-row-reverse' : 'mr-auto flex-row'
                } gap-2.5 items-start`}
              >
                {/* Avatar Icon */}
                <div 
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border text-sm ${
                    isUser 
                      ? settings.highContrast 
                        ? 'bg-black border-yellow-400 text-yellow-400' 
                        : 'bg-purple-900 border-purple-800 text-white'
                      : settings.highContrast
                        ? 'bg-black border-yellow-400 text-yellow-500'
                        : 'bg-amber-100 border-amber-250 text-amber-900'
                  }`}
                  aria-hidden="true"
                >
                  {isUser ? <User className="w-4 h-4" /> : <span className="text-lg">{activeTutor.emoji}</span>}
                </div>

                {/* Message Bubble Column */}
                <div className="flex flex-col gap-1 w-full">
                  {/* Bubble content */}
                  <div 
                    className={`p-3.5 rounded-2xl ${getFontSizeClass()} ${
                      isUser 
                        ? settings.highContrast
                          ? 'bg-black border-4 border-dashed border-yellow-400 text-yellow-400 rounded-tr-none'
                          : 'bg-purple-900 text-white rounded-tr-none shadow-sm'
                        : settings.highContrast
                          ? 'bg-black border-2 border-yellow-400 text-yellow-400 rounded-tl-none'
                          : 'bg-white text-purple-950 rounded-tl-none border border-purple-100 shadow-sm'
                    }`}
                  >
                    {/* Visual Subject Header for clarity */}
                    {!isUser && msg.subject && (
                      <span className="text-[10px] uppercase font-mono tracking-wider text-amber-500 block mb-1">
                        🔬 {msg.subject}
                      </span>
                    )}

                    {/* Safe manual paragraph rendering */}
                    <div className="break-words">
                      {renderMessageText(msg.text)}
                    </div>
                  </div>

                  {/* Accessible Action Bar */}
                  {!isUser && (
                    <div className="flex items-center gap-2 mt-0.5 px-1 justify-start">
                      <button
                        onClick={() => handleSpeak(msg.id, msg.text, msg.tutorId)}
                        onMouseEnter={() => handleFocusIcon('Clique para ouvir esta explicação por voz')}
                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer border transition-all ${
                          settings.highContrast
                            ? activeSpeechId === msg.id
                              ? 'bg-yellow-400 text-black border-yellow-400 font-extrabold'
                              : 'bg-black text-yellow-400 border-yellow-400 hover:bg-yellow-400 hover:text-black'
                            : activeSpeechId === msg.id
                              ? 'bg-amber-500 text-white border-amber-500 animate-pulse'
                              : 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                        }`}
                        aria-label={activeSpeechId === msg.id ? 'Parar leitura por voz' : 'Ouvir esta resposta por voz'}
                      >
                        {activeSpeechId === msg.id ? (
                          <>
                            <VolumeX className="w-3.5 h-3.5 text-current animate-bounce" />
                            <span>Parar Som</span>
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3.5 h-3.5 text-current" />
                            <span>Ouvir Tutor</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}

        {/* Loading/Thinking Indicator */}
        {isThinking && (
          <div className="flex max-w-[85%] mr-auto gap-2.5 items-start">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center border ${
              settings.highContrast ? 'bg-black border-yellow-400 text-yellow-400' : 'bg-amber-100 border-amber-200 text-amber-900'
            }`}>
              <GraduationCap className="w-4 h-4 animate-bounce" />
            </div>
            <div className={`p-4 rounded-2xl rounded-tl-none border flex items-center gap-3 ${
              settings.highContrast 
                ? 'bg-black border-2 border-yellow-400 text-yellow-400' 
                : 'bg-white text-purple-950 border-purple-150 shadow-sm'
            }`}>
              <span className="flex gap-1.5 items-center">
                <span className="w-2.5 h-2.5 bg-amber-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-2.5 h-2.5 bg-amber-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-2.5 h-2.5 bg-amber-500 rounded-full animate-bounce"></span>
              </span>
              <span className="text-xs font-medium opacity-80 uppercase tracking-wider font-mono">
                Tutor está formulando exemplos...
              </span>
            </div>
          </div>
        )}

        {/* Anchor point to scroll downwards */}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
