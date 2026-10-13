/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { Message, SUBJECTS, SubjectConfig, AccessibilitySettings, TUTORS, Tutor } from './types';
import AccessibilityControl from './components/AccessibilityControl';
import SubjectSelector from './components/SubjectSelector';
import ChatWindow from './components/ChatWindow';
import ExamplePrompts from './components/ExamplePrompts';
import TutorSelector from './components/TutorSelector';
import EnemStudies from './components/EnemStudies';
import RedacaoEnem from './components/RedacaoEnem';
import { playChime, speakWithTTS } from './utils/speech';
import { Mic, Send, Sparkles, GraduationCap, Volume2, MicOff, BookOpen, MessageSquare, Flame, PenTool } from 'lucide-react';
import appLogo from './assets/images/app_logo_1779452554356.png';

export default function App() {
  // App states
  const [activeSubject, setActiveSubject] = useState<SubjectConfig>(SUBJECTS[0]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputText, setInputText] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  // Helper to map subject to tutor
  const getTutorForSubject = (subjectId: string): Tutor => {
    if (['matematica', 'fisica'].includes(subjectId)) {
      return TUTORS.find(t => t.id === 'amanda') || TUTORS[1];
    }
    if (['quimica', 'biologia'].includes(subjectId)) {
      return TUTORS.find(t => t.id === 'lucas') || TUTORS[2];
    }
    // All other subjects: 'portugues', 'redacao', 'historia', 'geografia', 'filosofia', 'sociologia', 'artes', 'ingles', 'espanhol'
    return TUTORS.find(t => t.id === 'helena') || TUTORS[0];
  };

  const [activeTutor, setActiveTutor] = useState<Tutor>(() => getTutorForSubject(SUBJECTS[0].id));
  const [activeTab, setActiveTab] = useState<'chat' | 'redacao' | 'enem'>('chat');

  // Voice Speech Recognition States
  const [isListening, setIsListening] = useState(false);
  const [recognition, setRecognition] = useState<any>(null);

  // Active visualized subtitling / caption state
  const [activeSpeechInfo, setActiveSpeechInfo] = useState<{
    text: string;
    isSpeaking: boolean;
    tutorId?: string;
    tutorName?: string;
  } | null>(null);

  // Synchronize TTS visual captions event
  useEffect(() => {
    const handleTTSChange = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      setActiveSpeechInfo(detail);
    };
    window.addEventListener('applet-tts-change', handleTTSChange);
    return () => window.removeEventListener('applet-tts-change', handleTTSChange);
  }, []);

  // Accessibility Settings initialized from localStorage or defaults
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    try {
      const saved = localStorage.getItem('chat_estudo_access_settings');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.warn('Could not read settings from localStorage', e);
    }
    return {
      highContrast: false,
      fontSize: 'md',
      autoReadAloud: false,
      soundFeedback: true
    };
  });

  // Save settings on change
  useEffect(() => {
    try {
      localStorage.setItem('chat_estudo_access_settings', JSON.stringify(settings));
    } catch (e) {
      console.warn('Could not save settings to localStorage', e);
    }
  }, [settings]);

  // Synchronize dynamic global accessibility font size on document element
  useEffect(() => {
    if (typeof document !== 'undefined') {
      const root = document.documentElement;
      root.classList.remove('global-fs-sm', 'global-fs-md', 'global-fs-lg', 'global-fs-xl');
      root.classList.add(`global-fs-${settings.fontSize}`);
    }
  }, [settings.fontSize]);

  // Load welcome voice instructions on mount
  useEffect(() => {
    // Brief timeout to let voices load in browser
    const timer = setTimeout(() => {
      playChime('success');
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Web Speech API Voice Recognition setup
  useEffect(() => {
    const SpeechRecognitionClass = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognitionClass) {
      const rec = new SpeechRecognitionClass();
      rec.continuous = false;
      rec.interimResults = false;
      rec.lang = 'pt-BR';

      rec.onstart = () => {
        setIsListening(true);
        playChime('mic-start');
      };

      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setInputText(transcript);
          playChime('success');
          speakWithTTS(`Entendi sua pergunta: "${transcript}". Se quiser enviar ao tutor, clique no botão Enviar de cor dourada.`, settings, undefined, undefined, activeTutor);
        }
      };

      rec.onerror = (event: any) => {
        console.error('Speech recognition error:', event);
        setIsListening(false);
        playChime('error');
        if (event.error === 'not-allowed') {
          speakWithTTS('Permissão do microfone negada. Por favor, libere seu microfone celular ou computador para falar.', settings, undefined, undefined, activeTutor);
        } else {
          speakWithTTS('Tive dificuldades para ouvir você. Vamos tentar falar de novo?', settings, undefined, undefined, activeTutor);
        }
      };

      rec.onend = () => {
        setIsListening(false);
        playChime('mic-stop');
      };

      setRecognition(rec);
    }
  }, [settings]);

  // Handle Recording question
  const toggleListening = () => {
    if (!recognition) {
      speakWithTTS('A ferramenta de escrita por voz não é compatível com esse navegador ou dispositivo.', settings, undefined, undefined, activeTutor);
      return;
    }
    if (isListening) {
      recognition.stop();
    } else {
      window.speechSynthesis.cancel(); // Mute tutor read while listening
      recognition.start();
    }
  };

  // Submit message to Proxy Server
  const handleSendMessage = async (textToSend: string) => {
    const cleanText = textToSend.trim();
    if (!cleanText) return;

    playChime('click');
    setServerError(null);

    // 1. Log user message local status
    const studentMessage: Message = {
      id: `student-${Date.now()}`,
      sender: 'user',
      text: cleanText,
      timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      subject: activeSubject.name
    };

    setMessages((prev) => [...prev, studentMessage]);
    setInputText('');
    setIsThinking(true);

    try {
      // 2. Query stateless Express API proxy
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          message: cleanText,
          history: messages,
          currentSubject: activeSubject.name,
          tutorName: activeTutor.name,
          tutorPersonality: activeTutor.personality,
          tutorRole: activeTutor.role
        })
      });

      if (!response.ok) {
        throw new Error('Falha na resposta do servidor. API indisponível temporariamente.');
      }

      const data = await response.json();
      
      const tutorMessage: Message = {
        id: `tutor-${Date.now()}`,
        sender: 'assistant',
        text: data.message,
        timestamp: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
        subject: activeSubject.name,
        tutorId: activeTutor.id
      };

      setMessages((prev) => [...prev, tutorMessage]);

    } catch (err: any) {
      playChime('error');
      console.error('Error contacting Express server:', err);
      setServerError('Desculpe! Ocorreu um problema de conexão com o servidor do tutor. Por favor, tente enviar novamente em alguns segundos.');
      speakWithTTS('Ocorreu um erro ao enviar sua pergunta para o tutor. Tente novamente.', settings, undefined, undefined, activeTutor);
    } finally {
      setIsThinking(false);
    }
  };

  const handleClearHistory = () => {
    setMessages([]);
    setServerError(null);
  };

  const handleFocusHeader = (text: string) => {
    if (settings.soundFeedback) {
      speakWithTTS(text, settings, undefined, undefined, activeTutor);
    }
  };

  return (
    <main 
      className={`min-h-screen font-sans ${
        settings.highContrast 
          ? 'bg-black text-yellow-500' 
          : 'bg-slate-100 text-purple-950 font-light'
      }`}
      aria-label="Aplicativo Chat Estudo"
      id="main-applet-root"
    >
      {/* Visual Navigation Bar */}
      <header 
        className={`border-b shadow-sm ${
          settings.highContrast 
            ? 'bg-black border-yellow-400 text-yellow-400' 
            : 'bg-white border-purple-100'
        }`}
        id="applet-navigation-bar"
      >
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
          {/* Logo & Headline */}
          <div 
            className="flex items-center gap-3 cursor-pointer group"
            onClick={() => {
              playChime('click');
              speakWithTTS('Chat Estudo, Tutor virtual para Ensino Médio regular.', settings, undefined, undefined, activeTutor);
            }}
            onFocus={() => handleFocusHeader('Nome do aplicativo: Chat ponto Estudo')}
            onMouseEnter={() => handleFocusHeader('Chat ponto Estudo')}
            tabIndex={0}
            aria-label="Logo Chat ponto Estudo. Retornar informações de boas vindas."
            id="applet-logo-container"
          >
            <img 
              src={appLogo} 
              alt="Logotipo oficial: Um livro aberto contendo um cérebro dourado e uma lâmpada desenhados."
              className={`w-14 h-14 rounded-full border shadow-sm object-cover transition-transform group-hover:scale-105 ${
                settings.highContrast ? 'border-yellow-400 bg-black' : 'border-purple-200 bg-purple-50'
              }`}
              referrerPolicy="no-referrer"
            />
            <div className="text-left">
              <h1 className="text-2xl font-black tracking-tight flex items-center gap-1">
                Chat.Estudo
                <span className={`text-xs uppercase font-bold px-1.5 py-0.5 rounded ${
                  settings.highContrast ? 'bg-yellow-400 text-black' : 'bg-amber-400 text-purple-950'
                }`}>
                  TUTOR 💡
                </span>
              </h1>
              <p className="text-xs font-medium opacity-85">Raciocínio lógico e metodologias ativas</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs sm:text-sm font-semibold max-sm:w-full max-sm:justify-center">
            <span className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border ${
              settings.highContrast 
                ? 'border-yellow-400 text-yellow-400 bg-black' 
                : 'bg-purple-50 text-purple-900 border-purple-100'
            }`}>
              <BookOpen className="w-4 h-4 text-purple-600 dark:text-yellow-400" />
              Ensino Médio Regular
            </span>
          </div>
        </div>
      </header>

      {/* Primary Grid Layout */}
      <div className="max-w-6xl mx-auto px-4 py-4 space-y-4">
        
        {/* Module 1: Accessibility Panel (Placed prominently at head) */}
        <section aria-label="Ajustes de Legibilidade">
          <AccessibilityControl 
            settings={settings}
            setSettings={setSettings}
            onClearChat={handleClearHistory}
            hasMessages={messages.length > 0}
          />
        </section>

        {/* Navigation Tabs Switcher */}
        <div className="flex border-b border-purple-200/50 justify-center gap-2 sm:gap-4 py-1" id="tab-switcher-nav">
          <button
            onClick={() => {
              playChime('click');
              speakWithTTS('Aba Dúvidas e Tutoria ativa.', settings, undefined, undefined, activeTutor);
              setActiveTab('chat');
            }}
            className={`flex items-center gap-2 px-3 sm:px-5 py-3 rounded-t-xl text-xs sm:text-sm font-extrabold uppercase tracking-wider border-b-4 transition-all cursor-pointer ${
              activeTab === 'chat'
                ? settings.highContrast
                  ? 'border-yellow-400 bg-yellow-450/20 text-yellow-400 font-black'
                  : 'border-purple-600 bg-purple-50 text-purple-900 shadow-xs'
                : settings.highContrast
                  ? 'border-transparent text-yellow-600 hover:text-yellow-400'
                  : 'border-transparent text-purple-950/60 hover:text-purple-950 hover:bg-purple-100/40'
            }`}
            aria-label="Aba Dúvidas e Chat com Tutoria ativa"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Dúvidas &amp; Tutores</span>
          </button>

          <button
            onClick={() => {
              playChime('click');
              speakWithTTS('Aba Redação ENEM Nota 1000 ativa. Veja estrutura dissertativa-argumentativa, repertórios e dicas.', settings, undefined, undefined, activeTutor);
              setActiveTab('redacao');
              // Auto-assign Helena as the writing tutor if not already
              if (activeTutor.id !== 'helena') {
                const helena = TUTORS.find(t => t.id === 'helena');
                if (helena) setActiveTutor(helena);
              }
            }}
            className={`flex items-center gap-2 px-3 sm:px-5 py-3 rounded-t-xl text-xs sm:text-sm font-extrabold uppercase tracking-wider border-b-4 transition-all cursor-pointer ${
              activeTab === 'redacao'
                ? settings.highContrast
                  ? 'border-yellow-400 bg-yellow-450/20 text-yellow-400 font-black'
                  : 'border-rose-600 bg-rose-50 text-rose-950 shadow-xs'
                : settings.highContrast
                  ? 'border-transparent text-yellow-600 hover:text-yellow-400'
                  : 'border-transparent text-purple-950/60 hover:text-purple-950 hover:bg-purple-100/40'
            }`}
            aria-label="Aba Redação do ENEM com dicas e repertórios nota 1000"
          >
            <PenTool className="w-4 h-4 text-rose-500" />
            <span className="flex items-center gap-1.5">
              Redação ENEM
              <span className="bg-rose-500 text-white font-black text-[9px] px-1.5 py-0.2 rounded-full">NOTA 1000</span>
            </span>
          </button>
          
          <button
            onClick={() => {
              playChime('click');
              speakWithTTS('Aba Guia de Estudos do Enem ativa. Veja os temas mais cobrados e dicas estratégicas.', settings, undefined, undefined, activeTutor);
              setActiveTab('enem');
            }}
            className={`flex items-center gap-2 px-3 sm:px-5 py-3 rounded-t-xl text-xs sm:text-sm font-extrabold uppercase tracking-wider border-b-4 transition-all cursor-pointer ${
              activeTab === 'enem'
                ? settings.highContrast
                  ? 'border-yellow-400 bg-yellow-450/20 text-yellow-400 font-black'
                  : 'border-purple-600 bg-purple-50 text-purple-900 shadow-xs'
                : settings.highContrast
                  ? 'border-transparent text-yellow-600 hover:text-yellow-400'
                  : 'border-transparent text-purple-950/60 hover:text-purple-950 hover:bg-purple-100/40'
            }`}
            aria-label="Aba Estudos do ENEM com dicas estratégicas"
          >
            <Flame className="w-4 h-4 text-orange-500 animate-pulse fill-orange-500" />
            <span className="flex items-center gap-1.5">
              Estudos do ENEM
              <span className="bg-amber-500 text-purple-950 font-black text-[9px] px-1.5 py-0.2 rounded-full scale-90">DICAS</span>
            </span>
          </button>
        </div>

        {activeTab === 'chat' ? (
          <>
            {/* Module 2: Tutor Selector */}
            <section aria-label="Seleção de Tutor Virtual">
              <TutorSelector 
                selectedTutor={activeTutor}
                onSelect={(tutor) => {
                  setActiveTutor(tutor);
                  setServerError(null);
                }}
                settings={settings}
              />
            </section>

            {/* Module 3: School subject category grid */}
            <section aria-label="Seleção de disciplina">
              <SubjectSelector 
                selectedId={activeSubject.id}
                onSelect={(subj) => {
                  setActiveSubject(subj);
                  setServerError(null);
                  // Automatically update active tutor based on subject area
                  const matchingTutor = getTutorForSubject(subj.id);
                  setActiveTutor(matchingTutor);
                }}
                settings={settings}
              />
            </section>

            {/* Quick helper banner when Redação is selected in chat */}
            {activeSubject.id === 'redacao' && (
              <div 
                className={`p-3.5 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-3 ${
                  settings.highContrast
                    ? 'bg-black border-yellow-400 text-yellow-400 font-bold'
                    : 'bg-rose-50 border-rose-200 text-rose-950'
                }`}
              >
                <div className="flex items-center gap-2.5 text-xs text-left">
                  <span className="text-xl" aria-hidden="true">✍️</span>
                  <div>
                    <span className="font-extrabold block text-rose-700 dark:text-yellow-400">
                      Você está estudando Redação do ENEM!
                    </span>
                    <span className="opacity-90">
                      Explore a estrutura dos 4 parágrafos, conectivos e o banco completo de repertórios socioculturais.
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    playChime('click');
                    speakWithTTS('Abrindo Guia e Oficina de Redação Nota 1000.', settings, undefined, undefined, activeTutor);
                    setActiveTab('redacao');
                  }}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider whitespace-nowrap cursor-pointer transition-all ${
                    settings.highContrast
                      ? 'bg-yellow-400 text-black hover:bg-yellow-350'
                      : 'bg-rose-600 hover:bg-rose-700 text-white shadow-sm'
                  }`}
                >
                  Abrir Guia Nota 1000 ✍️
                </button>
              </div>
            )}

            {/* Module 4: Active prompts & Chat dialogue flow */}
            <section aria-label="Conversa com o Tutor" className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
              
              {/* Side pane: Doubts & pedagogic hints */}
              <div className="md:col-span-1 space-y-4">
                <ExamplePrompts 
                  subject={activeSubject}
                  onSelectPrompt={(prompt) => handleSendMessage(prompt)}
                  settings={settings}
                />

                {/* Explanatory helper box of pedagogical methodology */}
                <div 
                  className={`p-4 rounded-xl border ${
                    settings.highContrast 
                      ? 'bg-black border-yellow-400 text-yellow-400' 
                      : 'bg-gradient-to-br from-purple-950 to-indigo-950 text-white border-purple-900'
                  }`}
                  onFocus={() => handleFocusHeader('Aviso do método de ensino. O tutor e tutoras virtuais nunca darão a resposta pronta. Eles farão perguntas guia para ajudar você a deduzir a resposta sozinho!')}
                  tabIndex={0}
                  id="pedagogic-notice-box"
                >
                  <h4 className="font-bold text-sm tracking-tight inline-flex items-center gap-1.5 uppercase text-amber-400 mb-2">
                    🎓 Método de Orientação
                  </h4>
                  <p className="text-xs leading-relaxed opacity-90">
                    Se você pedir a resposta direta de uma fórmula ou exercício, {activeTutor.name} vai recusar educadamente. Em vez disso, ele/ela vai te incentivar a **pensar** por meio de:
                  </p>
                  <ul className="text-[11px] list-disc ml-4 mt-2 space-y-1 text-amber-200">
                    <li>Perguntas passo a passo divididas</li>
                    <li>Exemplos simples do cotidiano do aluno</li>
                    <li>Encorajamento ativo em cada tentativa</li>
                  </ul>
                  <p className="text-[10px] opacity-75 mt-3 pt-2.5 border-t border-purple-800 tracking-wide font-medium">
                    Tutor ativo agora: <strong className="text-white underline">{activeTutor.name}</strong>
                  </p>
                </div>
              </div>

              {/* Core Chat Console threads & Input Bar */}
              <div className="md:col-span-2 flex flex-col gap-3">
                
                {/* Visual Screen reader error notifications */}
                {serverError && (
                  <div 
                    className="p-3 bg-red-50 text-red-800 text-xs sm:text-sm rounded-lg border border-red-200 font-medium flex items-center justify-between"
                    role="alert"
                    id="error-notification"
                  >
                    <span>{serverError}</span>
                    <button 
                      onClick={() => setServerError(null)}
                      className="font-bold cursor-pointer text-red-950 px-2 underline"
                    >
                      Fechar
                    </button>
                  </div>
                )}

                <ChatWindow 
                  messages={messages}
                  settings={settings}
                  isThinking={isThinking}
                  activeSubjectName={activeSubject.name}
                  activeTutor={activeTutor}
                />

                {/* Input submission box */}
                <form 
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage(inputText);
                  }}
                  className={`flex items-center gap-2 p-2 rounded-2xl border ${
                    settings.highContrast
                      ? 'bg-black border-yellow-400 text-yellow-400'
                      : 'bg-white border-purple-100 shadow-md'
                  }`}
                >
                  {/* Voice record trigger */}
                  <button
                    type="button"
                    onClick={toggleListening}
                    onFocus={() => speakWithTTS(isListening ? 'Parar gravação de voz' : 'Falar pergunta com o microfone', settings)}
                    className={`p-3.5 rounded-xl cursor-pointer focus:ring-4 transition-all flex-shrink-0 touch-target ${
                      isListening
                        ? 'bg-red-650 hover:bg-red-750 text-white animate-pulse ring-4 ring-red-300'
                        : settings.highContrast
                          ? 'bg-black border-2 border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black'
                          : 'bg-purple-50 text-purple-950 hover:bg-purple-105'
                    }`}
                    aria-label={isListening ? 'Gravando voz ativa. Clique para parar.' : 'Clique para ditar sua dúvida usando o microfone.'}
                    title="Digitar por voz"
                  >
                    {isListening ? (
                      <MicOff className="w-5 h-5" />
                    ) : (
                      <Mic className="w-5 h-5 text-current animate-pulse" />
                    )}
                  </button>

                  {/* Text Area Input */}
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    onFocus={() => {
                      if (inputText === '') {
                        speakWithTTS(`Digite sua dúvida escolar aqui para falar com ${activeTutor.name}, ou dote por voz`, settings);
                      }
                    }}
                    placeholder={`Deixe sua dúvida escolar com ${activeTutor.name}...`}
                    className={`flex-grow px-3 py-3 rounded-lg text-sm bg-transparent border-0 outline-none focus:ring-0 ${
                      settings.highContrast 
                        ? 'placeholder-yellow-600 text-yellow-400' 
                        : 'placeholder-purple-450 text-purple-950'
                    }`}
                    aria-label={`Escreva sua pergunta para ${activeTutor.name}`}
                    id="student-question-input"
                  />

                  {/* Submit Trigger */}
                  <button
                    type="submit"
                    disabled={!inputText.trim() || isThinking}
                    className={`p-3.5 rounded-xl flex-shrink-0 transition-opacity font-bold uppercase tracking-wider text-xs flex items-center gap-1.5 focus:ring-4 cursor-pointer focus:ring-yellow-500 ${
                      (!inputText.trim() || isThinking)
                        ? 'opacity-45 bg-gray-300 text-gray-500 cursor-not-allowed'
                        : settings.highContrast
                          ? 'bg-yellow-400 text-black border-2 border-yellow-400 hover:bg-yellow-350'
                          : 'bg-gradient-to-r from-amber-500 to-amber-600 text-white shadow-sm hover:from-amber-650 hover:to-amber-700'
                    }`}
                    aria-label="Enviar pergunta ao tutor"
                  >
                    <Send className="w-4 h-4" />
                    <span className="hidden sm:inline">Enviar</span>
                  </button>
                </form>

                {/* Help subtext for voice instructions */}
                <p className="text-[10px] text-center opacity-75 leading-relaxed tracking-wide px-3">
                  Dica: Você pode digitar e ditar livremente ou escolher um dos atalhos à esquerda. {activeTutor.name} está altamente motivado(a) para te apoiar! 🎓
                </p>

              </div>
            </section>
          </>
        ) : activeTab === 'redacao' ? (
          <section aria-label="Oficina e Guia de Redação do ENEM">
            <RedacaoEnem 
              settings={settings}
              activeTutor={activeTutor}
              onConsultTutor={(prompt) => {
                const redacaoSubj = SUBJECTS.find(s => s.id === 'redacao') || SUBJECTS[0];
                setActiveSubject(redacaoSubj);
                const helena = TUTORS.find(t => t.id === 'helena') || TUTORS[0];
                setActiveTutor(helena);
                setInputText(prompt);
                setActiveTab('chat');
                
                // Automatically send prompt to tutor
                setTimeout(() => {
                  handleSendMessage(prompt);
                }, 300);
              }}
            />
          </section>
        ) : (
          <section aria-label="Central de Estudos ENEM">
            <EnemStudies 
              settings={settings}
              activeTutor={activeTutor}
              onSelectTopic={(topicName, subjectValue) => {
                // Find subject with matched name prefix or similar tags
                const matchedSubj = SUBJECTS.find(s => 
                  topicName.toLowerCase().includes(s.name.toLowerCase()) ||
                  subjectValue.toLowerCase().includes(s.name.toLowerCase())
                ) || SUBJECTS[0];
                setActiveSubject(matchedSubj);
                
                // Automatically change tutor here too!
                const targetTutor = getTutorForSubject(matchedSubj.id);
                setActiveTutor(targetTutor);
                
                const preparedQuery = `Oi, ${targetTutor.name}! Vi no plano de estudos do ENEM que "${topicName}" cai bastante na prova. Você poderia me propor um exemplo prático ou um dilema cotidiano sobre esse tema para me ajudar a compreender?`;
                setInputText(preparedQuery);
                setActiveTab('chat');
                
                // Trigger auto send
                setTimeout(() => {
                  handleSendMessage(preparedQuery);
                }, 300);
              }}
            />
          </section>
        )}
      </div>

      {/* Styled Footer */}
      <footer 
        className={`mt-12 py-6 text-center text-xs border-t ${
          settings.highContrast 
            ? 'bg-black border-yellow-400 text-yellow-400' 
            : 'bg-white border-purple-100 text-purple-500'
        }`}
        id="applet-footer"
      >
        <p className="font-semibold text-amber-500 uppercase font-mono mb-1">
          Chat.Estudo — Aprendendo a Pensar 💡
        </p>
        <p className="opacity-80">
          Desenvolvido com carinho para apoiar a acessibilidade estudantil e a inclusão pedagógica no Ensino Médio Regular brasileiro.
        </p>
      </footer>

      {/* Accessible Floating Subtitles/Closed Captions panel */}
      {activeSpeechInfo && activeSpeechInfo.isSpeaking && (
        <div 
          className={`fixed bottom-4 left-4 right-4 md:left-1/2 md:right-auto md:-translate-x-1/2 md:w-[90%] max-w-xl p-4 rounded-xl shadow-2xl z-50 flex items-center justify-between gap-4 border transition-all ${
            settings.highContrast
              ? 'bg-black border-4 border-yellow-400 text-yellow-400 font-bold'
              : 'bg-indigo-950 text-white border-purple-800'
          }`}
          role="status"
          aria-live="polite"
          id="floating-speech-subtitles"
        >
          <div className="flex gap-2.5 items-start text-left">
            <span className="text-xl animate-pulse shrink-0">🔊</span>
            <div>
              <p className="text-[10px] uppercase tracking-wider opacity-80 font-bold text-amber-400">
                {activeSpeechInfo.tutorName || "Narrador"} está explicando:
              </p>
              <p className={`mt-0.5 leading-relaxed font-sans font-medium line-clamp-3 ${
                settings.fontSize === 'sm' ? 'text-xs' :
                settings.fontSize === 'md' ? 'text-sm font-semibold' :
                settings.fontSize === 'lg' ? 'text-base font-bold' : 'text-lg font-black'
              }`}>
                {activeSpeechInfo.text}
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              window.speechSynthesis.cancel();
              setActiveSpeechInfo(null);
              playChime('click');
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-black cursor-pointer uppercase tracking-wider shrink-0 transition-colors ${
              settings.highContrast
                ? 'bg-yellow-400 text-black hover:bg-yellow-350'
                : 'bg-rose-600 hover:bg-rose-700 text-white'
            }`}
            aria-label="Parar de ouvir e fechar legenda"
          >
            Silenciar
          </button>
        </div>
      )}
    </main>
  );
}
