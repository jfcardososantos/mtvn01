/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { 
  AccessibilitySettings, 
  Tutor, 
  REDACAO_REPERTOIRES, 
  REDACAO_COMPETENCIAS, 
  REDACAO_INTERVENTION_ELEMENTS, 
  REDACAO_CONNECTIVES, 
  REDACAO_THEMES,
  RedacaoRepertoire,
  RedacaoThemeGuide
} from '../types';
import { playChime, speakWithTTS } from '../utils/speech';
import { 
  BookOpen, 
  Sparkles, 
  Copy, 
  Check, 
  Volume2, 
  MessageSquare, 
  PenTool, 
  Award, 
  Link as LinkIcon, 
  HelpCircle, 
  CheckCircle2, 
  ChevronRight,
  ShieldCheck,
  Flame,
  Send,
  Search,
  Filter,
  Star,
  AlertTriangle
} from 'lucide-react';

interface RedacaoEnemProps {
  settings: AccessibilitySettings;
  activeTutor: Tutor;
  onConsultTutor: (prompt: string, subjectName: string) => void;
}

export default function RedacaoEnem({
  settings,
  activeTutor,
  onConsultTutor
}: RedacaoEnemProps) {
  const [subTab, setSubTab] = useState<'estrutura' | 'repertorios' | 'competencias' | 'conectivos' | 'temas'>('estrutura');
  const [selectedAxis, setSelectedAxis] = useState<string>('Todos');
  const [selectedCategory, setSelectedCategory] = useState<string>('Todas');
  const [repertoireSearch, setRepertoireSearch] = useState<string>('');
  const [connectiveSearch, setConnectiveSearch] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Intervention Interactive Checklist Simulator
  const [interventionState, setInterventionState] = useState({
    agente: '',
    acao: '',
    meio: '',
    efeito: '',
    detalhamento: ''
  });

  // Custom text or question prompt box
  const [customText, setCustomText] = useState('');

  const axes = [
    'Todos', 
    'Cidadania & Desigualdade', 
    'Cidadania & Direitos Sociais', 
    'Educação & Juventude', 
    'Tecnologia & Sociedade Digital', 
    'Meio Ambiente & Sustentabilidade', 
    'Cultura & Identidade', 
    'Direitos Humanos & Segurança', 
    'Saúde & Ciência'
  ];

  const categories = [
    'Todas', 
    'Filosofia', 
    'Sociologia', 
    'Literatura', 
    'História', 
    'Geografia & Urbanismo', 
    'Ciência & Saúde', 
    'Legislação'
  ];

  const filteredRepertoires = REDACAO_REPERTOIRES.filter((r) => {
    const matchesAxis = selectedAxis === 'Todos' || r.axis === selectedAxis;
    const matchesCategory = selectedCategory === 'Todas' || r.category === selectedCategory;
    const q = repertoireSearch.trim().toLowerCase();
    const matchesSearch = !q || 
      r.title.toLowerCase().includes(q) ||
      r.authorOrSource.toLowerCase().includes(q) ||
      r.concept.toLowerCase().includes(q) ||
      r.howToApply.toLowerCase().includes(q) ||
      (r.distinctiveBadge && r.distinctiveBadge.toLowerCase().includes(q));
    return matchesAxis && matchesCategory && matchesSearch;
  });

  const filteredConnectives = REDACAO_CONNECTIVES.filter((group) => {
    const q = connectiveSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      group.category.toLowerCase().includes(q) ||
      group.description.toLowerCase().includes(q) ||
      group.whyAvoidCoringa.toLowerCase().includes(q) ||
      group.connectives.some(c => c.toLowerCase().includes(q))
    );
  });

  const handleCopy = (id: string, textToCopy: string) => {
    navigator.clipboard.writeText(textToCopy);
    setCopiedId(id);
    playChime('click');
    speakWithTTS('Texto copiado para a área de transferência!', settings, undefined, undefined, activeTutor);
    setTimeout(() => setCopiedId(null), 2500);
  };

  const handleSpeak = (text: string) => {
    playChime('click');
    speakWithTTS(text, settings, undefined, undefined, activeTutor);
  };

  const handleConsultAction = (preparedPrompt: string) => {
    playChime('success');
    speakWithTTS(`Entendido! Levando você ao chat para analisar sua redação com ${activeTutor.name}.`, settings, undefined, undefined, activeTutor);
    onConsultTutor(preparedPrompt, 'Redação');
  };

  // Count filled intervention items
  const filledInterventionCount = Object.values(interventionState).filter((val: string) => val.trim().length > 0).length;

  return (
    <div 
      className={`p-4 sm:p-6 rounded-2xl shadow-md border ${
        settings.highContrast 
          ? 'bg-black border-yellow-400 text-yellow-400 font-bold' 
          : 'bg-white border-purple-100 text-purple-950 font-light'
      }`}
      aria-label="Aba de Redação do ENEM Modelo Dissertativo-Argumentativo"
      id="redacao-enem-root"
    >
      {/* Top Banner Header */}
      <div 
        className={`p-5 rounded-xl mb-6 border flex flex-col md:flex-row items-center gap-4 justify-between ${
          settings.highContrast 
            ? 'bg-black border-yellow-400 text-yellow-400' 
            : 'bg-gradient-to-r from-rose-900 via-pink-900 to-purple-950 text-white border-rose-800'
        }`}
        id="redacao-banner-intro"
      >
        <div className="text-center md:text-left space-y-1.5 max-w-2xl">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2">
            <span className={`inline-flex items-center gap-1 text-xs uppercase font-extrabold px-3 py-1 rounded-full ${
              settings.highContrast ? 'bg-yellow-400 text-black' : 'bg-rose-400 text-rose-950'
            }`}>
              <PenTool className="w-3.5 h-3.5 fill-current" /> Oficina de Redação Nota 1000 ✍️
            </span>
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
              settings.highContrast ? 'bg-black text-yellow-400 border border-yellow-400' : 'bg-white/20 text-white'
            }`}>
              Modelo Dissertativo-Argumentativo
            </span>
          </div>

          <h2 className="text-2xl md:text-3xl font-black tracking-tight leading-tight">
            Guia Completo de Redação para o ENEM
          </h2>
          <p className="text-xs opacity-90 leading-relaxed md:max-w-xl">
            Domine a estrutura dos 4 parágrafos, garanta os 5 elementos da proposta de intervenção e utilize repertórios socioculturais legítimos para alcançar a nota máxima!
          </p>
        </div>
        
        <div className={`p-4 rounded-xl flex items-center gap-3 border ${
          settings.highContrast ? 'border-yellow-400 bg-black' : 'bg-white/10 border-white/20'
        }`}>
          <span className="text-3xl" aria-hidden="true">👩‍🏫</span>
          <div className="text-left text-xs">
            <span className="font-extrabold block text-rose-300">Mentoria de Redação:</span>
            <span className="font-semibold block text-sm">{activeTutor.name}</span>
            <span className="opacity-80 block text-[10px]">Especialista em Repertórios &amp; C5</span>
          </div>
        </div>
      </div>

      {/* Sub-navigation tabs */}
      <div className="flex flex-wrap gap-2 border-b pb-3 mb-6 border-slate-200/60" role="tablist">
        <button
          onClick={() => {
            setSubTab('estrutura');
            handleSpeak('Sub-aba Estrutura Dissertativa e Modelo de 4 Parágrafos ativa.');
          }}
          className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold tracking-wide transition-all cursor-pointer ${
            subTab === 'estrutura'
              ? settings.highContrast
                ? 'bg-yellow-400 text-black border-2 border-yellow-400'
                : 'bg-rose-600 text-white shadow-sm'
              : settings.highContrast
                ? 'border border-yellow-400/50 text-yellow-400 hover:bg-yellow-400/20'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
          role="tab"
          aria-selected={subTab === 'estrutura'}
        >
          <BookOpen className="w-4 h-4" />
          <span>Estrutura dos 4 Parágrafos</span>
        </button>

        <button
          onClick={() => {
            setSubTab('repertorios');
            handleSpeak('Sub-aba Banco de Repertórios Socioculturais ativa.');
          }}
          className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold tracking-wide transition-all cursor-pointer ${
            subTab === 'repertorios'
              ? settings.highContrast
                ? 'bg-yellow-400 text-black border-2 border-yellow-400'
                : 'bg-rose-600 text-white shadow-sm'
              : settings.highContrast
                ? 'border border-yellow-400/50 text-yellow-400 hover:bg-yellow-400/20'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
          role="tab"
          aria-selected={subTab === 'repertorios'}
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Repertórios Socioculturais</span>
          <span className="bg-amber-400 text-rose-950 text-[9px] font-black px-1.5 py-0.2 rounded-full">TOP</span>
        </button>

        <button
          onClick={() => {
            setSubTab('competencias');
            handleSpeak('Sub-aba As 5 Competências do ENEM ativa.');
          }}
          className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold tracking-wide transition-all cursor-pointer ${
            subTab === 'competencias'
              ? settings.highContrast
                ? 'bg-yellow-400 text-black border-2 border-yellow-400'
                : 'bg-rose-600 text-white shadow-sm'
              : settings.highContrast
                ? 'border border-yellow-400/50 text-yellow-400 hover:bg-yellow-400/20'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
          role="tab"
          aria-selected={subTab === 'competencias'}
        >
          <Award className="w-4 h-4" />
          <span>As 5 Competências</span>
        </button>

        <button
          onClick={() => {
            setSubTab('conectivos');
            handleSpeak('Sub-aba Conectivos Diversificados e Operadores Argumentativos ativa.');
          }}
          className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold tracking-wide transition-all cursor-pointer ${
            subTab === 'conectivos'
              ? settings.highContrast
                ? 'bg-yellow-400 text-black border-2 border-yellow-400'
                : 'bg-rose-600 text-white shadow-sm'
              : settings.highContrast
                ? 'border border-yellow-400/50 text-yellow-400 hover:bg-yellow-400/20'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
          role="tab"
          aria-selected={subTab === 'conectivos'}
        >
          <LinkIcon className="w-4 h-4" />
          <span>Conectivos Diversificados (C4)</span>
        </button>

        <button
          onClick={() => {
            setSubTab('temas');
            handleSpeak('Sub-aba Temas Recorrentes & Laboratório Prático ativa.');
          }}
          className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold tracking-wide transition-all cursor-pointer ${
            subTab === 'temas'
              ? settings.highContrast
                ? 'bg-yellow-400 text-black border-2 border-yellow-400'
                : 'bg-rose-600 text-white shadow-sm'
              : settings.highContrast
                ? 'border border-yellow-400/50 text-yellow-400 hover:bg-yellow-400/20'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
          }`}
          role="tab"
          aria-selected={subTab === 'temas'}
        >
          <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
          <span>Temas &amp; Treino Guiado</span>
        </button>
      </div>

      {/* TAB 1: ESTRUTURA DOS 4 PARÁGRAFOS & CHECKLIST DA PROPOSTA DE INTERVENÇÃO */}
      {subTab === 'estrutura' && (
        <div className="space-y-6">
          {/* Overview of 4 paragraphs */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Parágrafo 1: Introdução */}
            <div className={`p-4 rounded-xl border flex flex-col justify-between ${
              settings.highContrast ? 'border-yellow-400 bg-black' : 'bg-rose-50/50 border-rose-200'
            }`}>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-black uppercase text-rose-600 dark:text-yellow-400">
                    Parágrafo 1
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-200/80 text-rose-950 font-bold">
                    6 a 8 linhas
                  </span>
                </div>
                <h4 className="font-extrabold text-base mb-2">Introdução &amp; Tese</h4>
                <ul className="text-xs space-y-1.5 list-disc ml-4 opacity-90">
                  <li><strong>Contextualização:</strong> Inicie com repertório legitimado (filósofo, livro, lei ou história).</li>
                  <li><strong>Apresentação do Tema:</strong> Use as palavras exatas da frase temática do ENEM.</li>
                  <li><strong>Tese com 2 Núcleos:</strong> Antecipe dois direcionamentos claros (Argumento 1 e Argumento 2).</li>
                </ul>
              </div>
              <div className="mt-4 pt-3 border-t border-rose-200/60 text-[11px] italic opacity-80">
                💡 Dica: Sem tese explícita na introdução, você não pontua nível 5 na Competência 3!
              </div>
            </div>

            {/* Parágrafo 2: D1 */}
            <div className={`p-4 rounded-xl border flex flex-col justify-between ${
              settings.highContrast ? 'border-yellow-400 bg-black' : 'bg-amber-50/50 border-amber-200'
            }`}>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-black uppercase text-amber-700 dark:text-yellow-400">
                    Parágrafo 2
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-200/80 text-amber-950 font-bold">
                    7 a 9 linhas
                  </span>
                </div>
                <h4 className="font-extrabold text-base mb-2">Desenvolvimento 1 (D1)</h4>
                <ul className="text-xs space-y-1.5 list-disc ml-4 opacity-90">
                  <li><strong>Tópico Frasal:</strong> Afirme o Argumento 1 anunciado na introdução (Causa raiz).</li>
                  <li><strong>Fundamentação:</strong> Repertório ou explicação teórica sólida.</li>
                  <li><strong>Argumentação Crítica:</strong> Mostre por que isso afeta negativamente o cidadão brasileiro.</li>
                </ul>
              </div>
              <div className="mt-4 pt-3 border-t border-amber-200/60 text-[11px] italic opacity-80">
                💡 Conectivo de início: "Em primeira análise,", "A princípio,", "Sob essa ótica inicial,".
              </div>
            </div>

            {/* Parágrafo 3: D2 */}
            <div className={`p-4 rounded-xl border flex flex-col justify-between ${
              settings.highContrast ? 'border-yellow-400 bg-black' : 'bg-purple-50/50 border-purple-200'
            }`}>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-black uppercase text-purple-700 dark:text-yellow-400">
                    Parágrafo 3
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-200/80 text-purple-950 font-bold">
                    7 a 9 linhas
                  </span>
                </div>
                <h4 className="font-extrabold text-base mb-2">Desenvolvimento 2 (D2)</h4>
                <ul className="text-xs space-y-1.5 list-disc ml-4 opacity-90">
                  <li><strong>Conectivo Interparágrafo:</strong> Obrigatório usar "Ademais," ou "Outrossim,".</li>
                  <li><strong>Tópico Frasal:</strong> Afirme o Argumento 2 (Consequência social ou omissão estatal).</li>
                  <li><strong>Aprofundamento:</strong> Mostre a perpetuação do entrave na prática social.</li>
                </ul>
              </div>
              <div className="mt-4 pt-3 border-t border-purple-200/60 text-[11px] italic opacity-80">
                💡 Dica de ouro: Nunca comece o D2 sem um conectivo interparágrafo!
              </div>
            </div>

            {/* Parágrafo 4: Conclusão */}
            <div className={`p-4 rounded-xl border flex flex-col justify-between ${
              settings.highContrast ? 'border-yellow-400 bg-black' : 'bg-teal-50/50 border-teal-200'
            }`}>
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs font-black uppercase text-teal-700 dark:text-yellow-400">
                    Parágrafo 4
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal-200/80 text-teal-950 font-bold">
                    7 a 9 linhas
                  </span>
                </div>
                <h4 className="font-extrabold text-base mb-2">Conclusão &amp; Proposta</h4>
                <ul className="text-xs space-y-1.5 list-disc ml-4 opacity-90">
                  <li><strong>Conectivo de Fechamento:</strong> "Portanto,", "Dessarte,", "Infere-se, assim,".</li>
                  <li><strong>Retomada da Tese:</strong> Síntese breve do problema.</li>
                  <li><strong>Os 5 Elementos da Intervenção:</strong> Agente + Ação + Meio + Efeito + Detalhamento.</li>
                </ul>
              </div>
              <div className="mt-4 pt-3 border-t border-teal-200/60 text-[11px] italic opacity-80">
                💡 Vale 200 pontos sozinho (Competência 5)!
              </div>
            </div>
          </div>

          {/* Detailed Formula for Competência 5: The 5 Elements */}
          <div className={`p-5 rounded-xl border ${
            settings.highContrast ? 'border-yellow-400 bg-black' : 'bg-slate-50 border-slate-200'
          }`}>
            <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
              <div>
                <h3 className="font-extrabold text-lg flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-emerald-600" />
                  A Fórmula dos 5 Elementos da Proposta de Intervenção (Nota 200 na C5)
                </h3>
                <p className="text-xs text-slate-500 dark:text-yellow-300/80 mt-0.5">
                  A banca do ENEM exige obrigatoriamente 5 componentes para conceder nota máxima na conclusão:
                </p>
              </div>

              <div className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                settings.highContrast ? 'border-yellow-400' : 'bg-emerald-100 text-emerald-900 border-emerald-300'
              }`}>
                {filledInterventionCount} de 5 elementos preenchidos no teste
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
              {REDACAO_INTERVENTION_ELEMENTS.map((elem) => (
                <div 
                  key={elem.id}
                  className={`p-3.5 rounded-lg border flex flex-col justify-between ${
                    settings.highContrast ? 'border-yellow-400 bg-black' : 'bg-white border-slate-200'
                  }`}
                >
                  <div>
                    <h5 className="font-bold text-xs uppercase text-rose-600 dark:text-yellow-400 flex items-center gap-1.5 mb-1">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      {elem.title}
                    </h5>
                    <p className="text-xs font-semibold mb-2">{elem.question}</p>
                    <p className="text-[11px] opacity-80 leading-relaxed mb-2 italic">
                      {elem.tips}
                    </p>
                  </div>

                  <input 
                    type="text"
                    value={interventionState[elem.id]}
                    onChange={(e) => setInterventionState({ ...interventionState, [elem.id]: e.target.value })}
                    placeholder={`Exemplo: ${elem.examples[0]}`}
                    className={`w-full p-2 text-xs rounded border outline-none ${
                      settings.highContrast 
                        ? 'bg-black border-yellow-400 text-yellow-400 placeholder-yellow-600' 
                        : 'bg-slate-50 border-slate-300 text-slate-900 focus:bg-white focus:border-rose-500'
                    }`}
                  />
                </div>
              ))}

              {/* Action Box to test with Tutor */}
              <div className={`p-4 rounded-lg border flex flex-col justify-between ${
                settings.highContrast ? 'border-yellow-400 bg-black' : 'bg-gradient-to-br from-rose-900 to-indigo-950 text-white'
              }`}>
                <div>
                  <h5 className="font-black text-sm uppercase text-amber-300 mb-1">
                    Simulador de Proposta
                  </h5>
                  <p className="text-xs opacity-90 leading-relaxed">
                    Preencha os campos acima e clique no botão abaixo para {activeTutor.name} avaliar se sua proposta atinge os 200 pontos da Competência 5!
                  </p>
                </div>

                <button
                  onClick={() => {
                    const prompt = `Oi, ${activeTutor.name}! Esbocei uma Proposta de Intervenção para o ENEM com estes 5 elementos:\n- Agente: ${interventionState.agente || '(não preenchido)'}\n- Ação: ${interventionState.acao || '(não preenchido)'}\n- Meio/Modo: ${interventionState.meio || '(não preenchido)'}\n- Efeito: ${interventionState.efeito || '(não preenchido)'}\n- Detalhamento: ${interventionState.detalhamento || '(não preenchido)'}\n\nVocê pode avaliar se ela cumpre todos os requisitos para tirar nota 200 na Competência 5 e sugerir melhorias de escrita?`;
                    handleConsultAction(prompt);
                  }}
                  className={`mt-4 py-2.5 px-3 rounded-lg font-bold text-xs uppercase tracking-wide flex items-center justify-center gap-2 cursor-pointer transition-all ${
                    settings.highContrast
                      ? 'bg-yellow-400 text-black hover:bg-yellow-350'
                      : 'bg-amber-400 text-rose-950 hover:bg-amber-300 shadow-md'
                  }`}
                >
                  <Send className="w-4 h-4" />
                  <span>Avaliar Proposta no Chat</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BANCO DE REPERTÓRIOS SOCIOCULTURAIS */}
      {subTab === 'repertorios' && (
        <div className="space-y-6">
          {/* Strategy callout: Diga adeus aos repertórios coringa */}
          <div className={`p-4 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
            settings.highContrast
              ? 'border-yellow-400 bg-black text-yellow-400'
              : 'bg-amber-50/90 border-amber-200 text-amber-950'
          }`}>
            <div className="flex items-start gap-3">
              <span className="text-2xl mt-0.5" aria-hidden="true">💡</span>
              <div className="space-y-0.5">
                <h4 className="font-extrabold text-xs sm:text-sm flex items-center gap-1.5 text-amber-900 dark:text-yellow-300">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                  Estratégia Nota 1000: Diga adeus aos repertórios "coringa" batidos!
                </h4>
                <p className="text-xs opacity-90 leading-relaxed max-w-3xl">
                  A banca do ENEM exige <strong>repertório sociocultural legítimo, pertinente e produtivo</strong>. Em vez de recorrer a citações rasas ou clichês generalistas que os corretores leem em centenas de redações, utilize intelectuais brasileiros consagrados (como Milton Santos, Carolina Maria de Jesus e Lélia Gonzalez) ou marcos históricos e científicos específicos para alcançar a pontuação máxima nas Competências 2 e 3!
                </p>
              </div>
            </div>
            <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full whitespace-nowrap self-start sm:self-center ${
              settings.highContrast ? 'bg-yellow-400 text-black' : 'bg-amber-200 text-amber-950 font-mono'
            }`}>
              18 Repertórios Autênticos
            </span>
          </div>

          {/* Search bar & Category filters */}
          <div className="space-y-3">
            <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border ${
              settings.highContrast ? 'bg-black border-yellow-400 text-yellow-400' : 'bg-slate-50 border-slate-200 text-slate-800'
            }`}>
              <Search className="w-4 h-4 opacity-60" />
              <input 
                type="text"
                value={repertoireSearch}
                onChange={(e) => setRepertoireSearch(e.target.value)}
                placeholder="Buscar por autor, tema, conceito (ex: Milton Santos, fome, algoritmo, racismo, encostas)..."
                className="bg-transparent border-none outline-none text-xs w-full placeholder:opacity-60"
              />
              {repertoireSearch && (
                <button 
                  onClick={() => setRepertoireSearch('')} 
                  className="text-xs font-bold opacity-60 hover:opacity-100 cursor-pointer px-1"
                  title="Limpar busca"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Category chips */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider mr-1 opacity-75 flex items-center gap-1">
                <Filter className="w-3 h-3" /> Categoria:
              </span>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    playChime('click');
                  }}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? settings.highContrast
                        ? 'bg-yellow-400 text-black font-black'
                        : 'bg-purple-800 text-white shadow-xs'
                      : settings.highContrast
                        ? 'border border-yellow-400 text-yellow-400'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Axis filter chips */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider mr-1 opacity-75">
                Eixo Temático:
              </span>
              {axes.map((axis) => (
                <button
                  key={axis}
                  onClick={() => {
                    setSelectedAxis(axis);
                    playChime('click');
                  }}
                  className={`px-2.5 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    selectedAxis === axis
                      ? settings.highContrast
                        ? 'bg-yellow-400 text-black border-2 border-yellow-400 font-black'
                        : 'bg-rose-600 text-white shadow-xs'
                      : settings.highContrast
                        ? 'border border-yellow-400 text-yellow-400 hover:bg-yellow-400/20'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {axis}
                </button>
              ))}
            </div>
          </div>

          {/* Results count indicator */}
          <div className="flex items-center justify-between text-xs opacity-75 pt-1">
            <span>Exibindo {filteredRepertoires.length} repertório(s) diversificado(s)</span>
            {(selectedAxis !== 'Todos' || selectedCategory !== 'Todas' || repertoireSearch) && (
              <button
                onClick={() => {
                  setSelectedAxis('Todos');
                  setSelectedCategory('Todas');
                  setRepertoireSearch('');
                  playChime('click');
                }}
                className="underline hover:opacity-100 font-semibold cursor-pointer"
              >
                Limpar todos os filtros
              </button>
            )}
          </div>

          {/* Repertoire Cards */}
          {filteredRepertoires.length === 0 ? (
            <div className="p-8 text-center rounded-xl border border-dashed opacity-80 text-xs">
              Nenhum repertório encontrado com esses filtros. Tente buscar outro termo ou limpar a seleção!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredRepertoires.map((rep) => (
                <div 
                  key={rep.id}
                  className={`p-4 sm:p-5 rounded-xl border flex flex-col justify-between transition-all ${
                    settings.highContrast 
                      ? 'border-yellow-400 bg-black text-yellow-400' 
                      : 'bg-slate-50 border-slate-200 hover:border-rose-200 hover:shadow-xs'
                  }`}
                >
                  <div>
                    {/* Category and badges */}
                    <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          settings.highContrast 
                            ? 'bg-yellow-400 text-black' 
                            : 'bg-rose-100 text-rose-900 border border-rose-200'
                        }`}>
                          {rep.category}
                        </span>
                        {rep.distinctiveBadge && (
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            settings.highContrast
                              ? 'border border-yellow-400 text-yellow-300'
                              : 'bg-emerald-100 text-emerald-900 border border-emerald-200'
                          }`}>
                            ⭐ {rep.distinctiveBadge}
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] opacity-75 font-medium">
                        {rep.axis}
                      </span>
                    </div>

                    <h4 className="font-extrabold text-base mb-1 tracking-tight">
                      {rep.title}
                    </h4>
                    <p className="text-xs font-semibold text-rose-700 dark:text-yellow-300 mb-3">
                      Fonte / Autoria: {rep.authorOrSource}
                    </p>

                    {/* Why avoid cliché highlight */}
                    {rep.whyAvoidCoringa && (
                      <div className={`p-2.5 rounded-lg border text-xs mb-3 flex items-start gap-2 ${
                        settings.highContrast
                          ? 'bg-black border-yellow-400 text-yellow-300'
                          : 'bg-amber-50/90 border-amber-200 text-amber-950'
                      }`}>
                        <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                        <p className="leading-snug text-[11px]">
                          <strong>Por que supera o coringa:</strong> {rep.whyAvoidCoringa}
                        </p>
                      </div>
                    )}

                    <div className="space-y-2 text-xs leading-relaxed mb-4">
                      <p>
                        <strong>Conceito Central:</strong> {rep.concept}
                      </p>
                      <p className="text-slate-700 dark:text-yellow-300/90">
                        <strong>Como Aplicar Produtivamente:</strong> {rep.howToApply}
                      </p>
                    </div>

                    {/* Sample Sentence quote box */}
                    <div className={`p-3 rounded-lg border text-xs italic font-serif leading-relaxed mb-4 ${
                      settings.highContrast 
                        ? 'bg-black border-yellow-400 text-yellow-400' 
                        : 'bg-white border-rose-100 text-slate-800'
                    }`}>
                      "{rep.sampleSentence}"
                    </div>
                  </div>

                  {/* Actions: Speak, Copy, Ask Tutor */}
                  <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-200/60">
                    <button
                      onClick={() => handleSpeak(`${rep.title}, de ${rep.authorOrSource}. Conceito: ${rep.concept}. Como aplicar: ${rep.howToApply}`)}
                      className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all ${
                        settings.highContrast
                          ? 'border border-yellow-400 hover:bg-yellow-400 hover:text-black'
                          : 'bg-slate-200 hover:bg-slate-300 text-slate-800'
                      }`}
                      title="Ouvir explicação em voz alta"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Ouvir</span>
                    </button>

                    <button
                      onClick={() => handleCopy(rep.id, rep.sampleSentence)}
                      className={`p-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all ${
                        copiedId === rep.id
                          ? 'bg-emerald-600 text-white'
                          : settings.highContrast
                            ? 'border border-yellow-400 hover:bg-yellow-400 hover:text-black'
                            : 'bg-slate-200 hover:bg-slate-300 text-slate-800'
                      }`}
                      title="Copiar citação modelo"
                    >
                      {copiedId === rep.id ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Copiado!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copiar Citação</span>
                        </>
                      )}
                    </button>

                    <button
                      onClick={() => {
                        const prompt = `Oi, ${activeTutor.name}! Gostei muito do repertório sociocultural "${rep.title}" (${rep.authorOrSource}). Como posso conectar esse repertório na prática em uma redação sobre o modelo dissertativo-argumentativo do ENEM para torná-lo produtivo e evitar que pareça um coringa genérico? Poderia me dar um exemplo de parágrafo ou uma pergunta guia?`;
                        handleConsultAction(prompt);
                      }}
                      className={`ml-auto p-2 px-3 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
                        settings.highContrast
                          ? 'bg-yellow-400 text-black hover:bg-yellow-350'
                          : 'bg-rose-600 hover:bg-rose-700 text-white shadow-xs'
                      }`}
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Praticar com {activeTutor.name}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: AS 5 COMPETÊNCIAS DO ENEM */}
      {subTab === 'competencias' && (
        <div className="space-y-4">
          <div className="border-b pb-2">
            <h3 className="font-extrabold text-base flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500" />
              Matriz de Referência das 5 Competências do ENEM (200 pontos cada = 1000 pontos)
            </h3>
            <p className="text-xs text-slate-500 dark:text-yellow-300/80 mt-0.5">
              Conheça exatamente o que cada avaliador procura no seu texto e os erros mais comuns que derrubam a pontuação:
            </p>
          </div>

          <div className="space-y-4">
            {REDACAO_COMPETENCIAS.map((comp) => (
              <div 
                key={comp.number}
                className={`p-4 sm:p-5 rounded-xl border ${
                  settings.highContrast ? 'border-yellow-400 bg-black' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2.5">
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-sm ${
                      settings.highContrast ? 'bg-yellow-400 text-black' : 'bg-rose-600 text-white'
                    }`}>
                      C{comp.number}
                    </span>
                    <h4 className="font-extrabold text-sm sm:text-base">
                      {comp.name}
                    </h4>
                  </div>
                  <span className={`text-xs font-black px-2.5 py-1 rounded-full ${
                    settings.highContrast ? 'border border-yellow-400 text-yellow-400' : 'bg-rose-100 text-rose-950 font-mono'
                  }`}>
                    Vale 200 pontos
                  </span>
                </div>

                <p className="text-xs leading-relaxed opacity-90 mb-3">
                  {comp.summary}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  {/* How to get 200 points */}
                  <div className={`p-3 rounded-lg border ${
                    settings.highContrast ? 'border-yellow-400 bg-black' : 'bg-emerald-50/60 border-emerald-200 text-emerald-950'
                  }`}>
                    <h5 className="font-bold uppercase text-[11px] text-emerald-800 dark:text-yellow-400 flex items-center gap-1.5 mb-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Como garantir os 200 pontos:
                    </h5>
                    <ul className="space-y-1 list-disc ml-4 opacity-90 leading-relaxed text-[11px]">
                      {comp.howToGet200.map((tip, idx) => (
                        <li key={idx}>{tip}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Fatal mistakes */}
                  <div className={`p-3 rounded-lg border ${
                    settings.highContrast ? 'border-yellow-400 bg-black' : 'bg-red-50/60 border-red-200 text-red-950'
                  }`}>
                    <h5 className="font-bold uppercase text-[11px] text-red-800 dark:text-yellow-400 flex items-center gap-1.5 mb-1.5">
                      <HelpCircle className="w-3.5 h-3.5" /> Erros fatais que custam pontos:
                    </h5>
                    <ul className="space-y-1 list-disc ml-4 opacity-90 leading-relaxed text-[11px]">
                      {comp.fatalMistakes.map((err, idx) => (
                        <li key={idx}>{err}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: CONECTIVOS DIVERSIFICADOS (C4) */}
      {subTab === 'conectivos' && (
        <div className="space-y-5">
          {/* Header */}
          <div className="border-b pb-2">
            <h3 className="font-extrabold text-base flex items-center gap-2">
              <LinkIcon className="w-5 h-5 text-indigo-500" />
              Guia de Conectivos &amp; Operadores Argumentativos (Sem Clichês — Nota 200 na C4)
            </h3>
            <p className="text-xs text-slate-500 dark:text-yellow-300/80 mt-0.5">
              A coesão textual nota máxima no ENEM exige diversidade e ausência de repetições mecânicas. Use este arsenal para articular seus períodos com alta sofisticação sintática:
            </p>
          </div>

          {/* Strategy alert banner */}
          <div className={`p-4 rounded-xl border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
            settings.highContrast
              ? 'border-yellow-400 bg-black text-yellow-400'
              : 'bg-rose-50/90 border-rose-200 text-rose-950'
          }`}>
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <h4 className="font-extrabold text-xs sm:text-sm text-rose-900 dark:text-yellow-300">
                  Alerta da Competência 4: Fuja de "Ademais", "Além disso" e "Portanto"!
                </h4>
                <p className="text-xs opacity-90 leading-relaxed max-w-3xl">
                  Conectivos repetitivos como <em>"Em primeira análise"</em>, <em>"Ademais"</em> e <em>"Portanto"</em> aparecem em mais de 80% das redações analisadas pela banca do Inep. Para alcançar a nota 200, os avaliadores exigem <strong>repertório coesivo diversificado interparágrafos e intraparágrafos</strong> sem repetições viciosas!
                </p>
              </div>
            </div>
            <span className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full whitespace-nowrap self-start sm:self-center ${
              settings.highContrast ? 'bg-yellow-400 text-black' : 'bg-rose-200 text-rose-950 font-mono'
            }`}>
              8 Famílias Coesivas
            </span>
          </div>

          {/* Search bar */}
          <div className={`flex items-center gap-2 px-3 py-2 rounded-xl border ${
            settings.highContrast ? 'bg-black border-yellow-400 text-yellow-400' : 'bg-slate-50 border-slate-200 text-slate-800'
          }`}>
            <Search className="w-4 h-4 opacity-60" />
            <input 
              type="text"
              value={connectiveSearch}
              onChange={(e) => setConnectiveSearch(e.target.value)}
              placeholder="Pesquisar função ou conectivo (ex: D1, D2, Conclusão, Causa, Consequência, Contraste)..."
              className="bg-transparent border-none outline-none text-xs w-full placeholder:opacity-60"
            />
            {connectiveSearch && (
              <button 
                onClick={() => setConnectiveSearch('')} 
                className="text-xs font-bold opacity-60 hover:opacity-100 cursor-pointer px-1"
                title="Limpar busca"
              >
                ✕
              </button>
            )}
          </div>

          {/* Grid of connective families */}
          {filteredConnectives.length === 0 ? (
            <div className="p-8 text-center rounded-xl border border-dashed opacity-80 text-xs">
              Nenhum grupo de conectivos encontrado para essa pesquisa. Tente outro termo!
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredConnectives.map((group, idx) => (
                <div 
                  key={idx}
                  className={`p-4 sm:p-5 rounded-xl border flex flex-col justify-between transition-all ${
                    settings.highContrast 
                      ? 'border-yellow-400 bg-black text-yellow-400' 
                      : 'bg-slate-50 border-slate-200 hover:border-rose-200 hover:shadow-xs'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <h4 className="font-extrabold text-xs sm:text-sm uppercase text-rose-700 dark:text-yellow-400">
                        {group.category}
                      </h4>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        settings.highContrast ? 'bg-yellow-400 text-black' : 'bg-indigo-100 text-indigo-900 font-mono'
                      }`}>
                        {group.connectives.length} opções
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-yellow-300/80 mb-2.5 leading-relaxed">
                      {group.description}
                    </p>

                    {/* Why avoid cliché highlight */}
                    <div className={`p-2.5 rounded-lg border text-xs mb-3 flex items-start gap-2 ${
                      settings.highContrast 
                        ? 'bg-black border-yellow-400/80 text-yellow-300' 
                        : 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                    }`}>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <p className="leading-snug text-[11px]">
                        <strong>Diferencial na C4:</strong> {group.whyAvoidCoringa}
                      </p>
                    </div>

                    {/* Connectives chips */}
                    <div className="mb-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider block mb-1.5 opacity-70">
                        Toque no conectivo para copiá-lo:
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {group.connectives.map((conn, cIdx) => (
                          <span 
                            key={cIdx}
                            onClick={() => handleCopy(`conn-${idx}-${cIdx}`, conn)}
                            className={`text-xs px-2.5 py-1 rounded-md font-mono cursor-pointer transition-all border ${
                              copiedId === `conn-${idx}-${cIdx}`
                                ? 'bg-emerald-600 text-white border-emerald-600'
                                : settings.highContrast
                                  ? 'bg-black border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black'
                                  : 'bg-white border-slate-300 hover:border-rose-400 hover:bg-rose-50 text-slate-900 font-medium shadow-2xs'
                            }`}
                            title="Clique para copiar este conectivo"
                          >
                            {copiedId === `conn-${idx}-${cIdx}` ? '✓ Copiado!' : conn}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Sample sentence usage in real context */}
                    <div className={`p-3 rounded-lg border text-xs leading-relaxed ${
                      settings.highContrast ? 'bg-black border-yellow-400 text-yellow-400' : 'bg-white border-slate-200 text-slate-800'
                    }`}>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-bold uppercase text-slate-500 dark:text-yellow-400 flex items-center gap-1">
                          📝 Exemplo em Período Real:
                        </span>
                        <button
                          onClick={() => handleCopy(`sample-${idx}`, group.sampleUsage)}
                          className={`text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1 cursor-pointer transition-all ${
                            copiedId === `sample-${idx}`
                              ? 'bg-emerald-600 text-white'
                              : 'hover:bg-slate-200 text-slate-700 dark:text-yellow-400'
                          }`}
                          title="Copiar período exemplo"
                        >
                          <Copy className="w-3 h-3" />
                          <span>{copiedId === `sample-${idx}` ? 'Copiado!' : 'Copiar Exemplo'}</span>
                        </button>
                      </div>
                      <p className="italic font-serif opacity-95">
                        "{group.sampleUsage}"
                      </p>
                    </div>
                  </div>

                  {/* Ask tutor for tips on this family */}
                  <div className="pt-3 mt-3 border-t border-slate-200/60 flex justify-end">
                    <button
                      onClick={() => {
                        const prompt = `Oi, ${activeTutor.name}! Estou aprimorando a Coesão Textual da minha redação na Competência 4. Como posso aplicar com naturalidade os conectivos da categoria "${group.category}" sem parecer artificial ou forçado? Poderia me dar um exemplo de transição entre o D1 e o D2?`;
                        handleConsultAction(prompt);
                      }}
                      className={`p-1.5 px-3 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
                        settings.highContrast
                          ? 'bg-yellow-400 text-black hover:bg-yellow-350'
                          : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs'
                      }`}
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Treinar Coesão com {activeTutor.name}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 5: TEMAS RECORRENTES & TREINO GUIADO */}
      {subTab === 'temas' && (
        <div className="space-y-6">
          <div className="border-b pb-2">
            <h3 className="font-extrabold text-base flex items-center gap-2">
              <Flame className="w-5 h-5 text-orange-500 fill-orange-500" />
              Temas Recorrentes com Teses, Repertórios e Propostas Modelo
            </h3>
            <p className="text-xs text-slate-500 dark:text-yellow-300/80 mt-0.5">
              Explore propostas de temas de alta probabilidade no ENEM e envie qualquer dúvida para a mentoria:
            </p>
          </div>

          <div className="space-y-4">
            {REDACAO_THEMES.map((themeItem) => (
              <div 
                key={themeItem.id}
                className={`p-5 rounded-xl border ${
                  settings.highContrast ? 'border-yellow-400 bg-black' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    settings.highContrast ? 'bg-yellow-400 text-black' : 'bg-rose-100 text-rose-950 font-mono'
                  }`}>
                    Eixo: {themeItem.axis}
                  </span>
                  <span className="text-xs font-extrabold text-amber-600 dark:text-yellow-400">
                    Tema Provável ⭐
                  </span>
                </div>

                <h4 className="font-extrabold text-base md:text-lg mb-2">
                  {themeItem.theme}
                </h4>

                <p className="text-xs leading-relaxed opacity-90 mb-3">
                  <strong>Contextualização do Problema:</strong> {themeItem.context}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs mb-4">
                  {/* Thesis suggestion */}
                  <div className={`p-3 rounded-lg border ${
                    settings.highContrast ? 'border-yellow-400 bg-black' : 'bg-white border-slate-200'
                  }`}>
                    <h5 className="font-bold text-[11px] uppercase text-rose-700 dark:text-yellow-400 mb-1">
                      💡 Tese Sugerida (2 Núcleos):
                    </h5>
                    <p className="leading-relaxed italic">
                      "{themeItem.suggestedThesis}"
                    </p>
                  </div>

                  {/* Recommended repertoires */}
                  <div className={`p-3 rounded-lg border ${
                    settings.highContrast ? 'border-yellow-400 bg-black' : 'bg-white border-slate-200'
                  }`}>
                    <h5 className="font-bold text-[11px] uppercase text-indigo-700 dark:text-yellow-400 mb-1">
                      📚 Repertórios Recomendados:
                    </h5>
                    <ul className="space-y-1 list-disc ml-4 leading-relaxed">
                      {themeItem.recommendedRepertoires.map((rep, rIdx) => (
                        <li key={rIdx}>{rep}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Sample Intervention */}
                <div className={`p-3 rounded-lg border text-xs mb-3 ${
                  settings.highContrast ? 'border-yellow-400 bg-black' : 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                }`}>
                  <h5 className="font-bold text-[11px] uppercase text-emerald-900 dark:text-yellow-400 mb-1">
                    🎯 Proposta de Intervenção Modelo (5 Elementos Completos):
                  </h5>
                  <p className="leading-relaxed">
                    <strong>Agente:</strong> {themeItem.sampleIntervention.agente} | 
                    <strong> Ação:</strong> {themeItem.sampleIntervention.acao} | 
                    <strong> Meio:</strong> {themeItem.sampleIntervention.meio} | 
                    <strong> Efeito:</strong> {themeItem.sampleIntervention.efeito} | 
                    <strong> Detalhamento:</strong> {themeItem.sampleIntervention.detalhamento}.
                  </p>
                </div>

                {/* Direct buttons to ask tutor */}
                <div className="flex flex-wrap items-center gap-2 pt-2">
                  <button
                    onClick={() => {
                      const prompt = `Oi, ${activeTutor.name}! Quero treinar a redação do ENEM com o tema "${themeItem.theme}". Você poderia me ajudar a montar a introdução com uma contextualização e tese, usando um dos repertórios recomendados?`;
                      handleConsultAction(prompt);
                    }}
                    className={`px-3 py-2 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all ${
                      settings.highContrast
                        ? 'bg-yellow-400 text-black hover:bg-yellow-350'
                        : 'bg-rose-600 hover:bg-rose-700 text-white shadow-xs'
                    }`}
                  >
                    <PenTool className="w-3.5 h-3.5" />
                    <span>Construir Introdução deste Tema com {activeTutor.name}</span>
                  </button>

                  <button
                    onClick={() => {
                      const prompt = `Oi, ${activeTutor.name}! Para o tema "${themeItem.theme}", como posso organizar os meus parágrafos de desenvolvimento (D1 e D2) para não ter contradição no projeto de texto?`;
                      handleConsultAction(prompt);
                    }}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-all ${
                      settings.highContrast
                        ? 'border border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black'
                        : 'bg-slate-200 hover:bg-slate-300 text-slate-800'
                    }`}
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Dicas de D1 &amp; D2</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Custom paragraph tester form */}
          <div className={`p-5 rounded-xl border ${
            settings.highContrast ? 'border-yellow-400 bg-black' : 'bg-gradient-to-br from-purple-950 via-slate-900 to-indigo-950 text-white'
          }`}>
            <h4 className="font-extrabold text-base text-amber-300 mb-1 flex items-center gap-2">
              <Sparkles className="w-4 h-4 fill-amber-300 text-amber-300" />
              Escreva ou Cole o seu Parágrafo para Análise da Tutora
            </h4>
            <p className="text-xs opacity-90 leading-relaxed mb-3">
              Cole sua introdução, parágrafo de desenvolvimento ou proposta para receber dicas personalizadas, identificação de repertório e validação gramatical.
            </p>

            <textarea
              rows={4}
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              placeholder="Cole aqui seu parágrafo ou o tema que gostaria de discutir..."
              className={`w-full p-3 text-xs sm:text-sm rounded-lg border outline-none resize-y mb-3 ${
                settings.highContrast
                  ? 'bg-black border-yellow-400 text-yellow-400 placeholder-yellow-600'
                  : 'bg-white/10 border-white/20 text-white placeholder-white/50 focus:bg-white/15'
              }`}
            />

            <div className="flex flex-wrap gap-2 justify-end">
              <button
                disabled={!customText.trim()}
                onClick={() => {
                  const prompt = `Oi, ${activeTutor.name}! Escrevi este trecho de redação para o modelo dissertativo-argumentativo do ENEM:\n\n"${customText}"\n\nVocê poderia analisar com muito carinho e me dar dicas sobre a argumentação, repertório sociocultural e sugerir uma pergunta-guia para eu aprimorar?`;
                  handleConsultAction(prompt);
                }}
                className={`py-2.5 px-4 rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-all ${
                  !customText.trim()
                    ? 'opacity-50 cursor-not-allowed bg-gray-500 text-white'
                    : settings.highContrast
                      ? 'bg-yellow-400 text-black hover:bg-yellow-350'
                      : 'bg-amber-400 text-purple-950 hover:bg-amber-300 font-extrabold shadow-md'
                }`}
              >
                <Send className="w-4 h-4" />
                <span>Pedir Feedback Pedagógico no Chat</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
