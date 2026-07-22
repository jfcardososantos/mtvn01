/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AccessibilitySettings } from '../types';
import { playChime, speakWithTTS } from '../utils/speech';
import { Eye, Type, Volume2, Music, Trash2, Sliders } from 'lucide-react';

interface AccessibilityControlProps {
  settings: AccessibilitySettings;
  setSettings: (val: AccessibilitySettings | ((prev: AccessibilitySettings) => AccessibilitySettings)) => void;
  onClearChat: () => void;
  hasMessages: boolean;
}

export default function AccessibilityControl({
  settings,
  setSettings,
  onClearChat,
  hasMessages
}: AccessibilityControlProps) {
  
  const toggleContrast = () => {
    setSettings((prev) => {
      const nextVal = !prev.highContrast;
      playChime('success');
      const text = nextVal 
        ? 'Modo alto contraste ativado. Cores de alta visibilidade ativas.' 
        : 'Modo de cores normal ativado.';
      speakWithTTS(text, prev, undefined, undefined, undefined, true);
      return { ...prev, highContrast: nextVal };
    });
  };

  const changeFontSize = () => {
    const sizes: ('sm' | 'md' | 'lg' | 'xl')[] = ['sm', 'md', 'lg', 'xl'];
    setSettings((prev) => {
      const currentIndex = sizes.indexOf(prev.fontSize);
      const nextIndex = (currentIndex + 1) % sizes.length;
      const nextSize = sizes[nextIndex];
      playChime('click');
      
      let speechSizeLabel = 'Normal';
      if (nextSize === 'sm') speechSizeLabel = 'Piqueno';
      if (nextSize === 'lg') speechSizeLabel = 'Grande';
      if (nextSize === 'xl') speechSizeLabel = 'Muito Grande';
      
      speakWithTTS(`Tamanho da letra alterado para ${speechSizeLabel}`, prev, undefined, undefined, undefined, true);
      return { ...prev, fontSize: nextSize };
    });
  };

  const toggleAutoRead = () => {
    setSettings((prev) => {
      const nextVal = !prev.autoReadAloud;
      playChime('success');
      const text = nextVal 
        ? 'Leitura automática ativada. O tutor irá falar todas as respostas.' 
        : 'Leitura automática desativada.';
      speakWithTTS(text, { ...prev, autoReadAloud: nextVal }, undefined, undefined, undefined, true);
      return { ...prev, autoReadAloud: nextVal };
    });
  };

  const toggleSoundFeedback = () => {
    setSettings((prev) => {
      const nextVal = !prev.soundFeedback;
      playChime('success');
      const text = nextVal 
        ? 'Efeitos sonoros e dicas de voz ativadas.' 
        : 'Efeitos sonoros desativados.';
      speakWithTTS(text, { ...prev, soundFeedback: nextVal }, undefined, undefined, undefined, true);
      return { ...prev, soundFeedback: nextVal };
    });
  };

  const explainSetting = (text: string) => {
    if (settings.soundFeedback) {
      speakWithTTS(text, settings);
    }
  };

  return (
    <div 
      className={`p-4 rounded-xl shadow-md border ${
        settings.highContrast 
          ? 'bg-black border-yellow-400 text-yellow-400' 
          : 'bg-white border-purple-100 text-purple-950'
      }`}
      aria-label="Painel de Acessibilidade"
      id="accessibility-control-panel"
    >
      <div className="flex items-center gap-2 mb-3 border-b pb-2 border-dashed border-current">
        <Sliders className="w-5 h-5 text-amber-500" />
        <h2 className="font-bold text-lg tracking-tight uppercase">Acessibilidade e Ajustes</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {/* Font Size Toggle */}
        <button
          onClick={changeFontSize}
          onFocus={() => explainSetting('Botão de tamanho do texto. Clique para alternar entre Pequeno, Médio, Grande e Extra Grande')}
          onMouseEnter={() => explainSetting('Botão de tamanho do texto. Clique para alterar o tamanho das letras')}
          className={`flex items-center justify-center gap-3 p-3 rounded-lg font-semibold transition-all duration-200 cursor-pointer text-left focus:ring-4 focus:ring-yellow-500 min-h-[48px] ${
            settings.highContrast
              ? 'bg-black border-2 border-yellow-400 hover:bg-yellow-400 hover:text-black text-yellow-400'
              : 'bg-purple-50 hover:bg-purple-100 text-purple-950 border border-purple-200'
          }`}
          aria-label={`Tamanho do texto atual: ${settings.fontSize}. Clique para alterar.`}
          id="btn-font-size-toggle"
        >
          <Type className="w-5 h-5 flex-shrink-0 text-amber-500" />
          <div className="text-sm">
            <span className="block font-bold">Letra: {settings.fontSize.toUpperCase()}</span>
            <span className="text-xs opacity-80">Aumentar letra</span>
          </div>
        </button>

        {/* High Contrast Toggle */}
        <button
          onClick={toggleContrast}
          onFocus={() => explainSetting('Botão de Alto Contraste. Clique para ativar visualização preta e amarela de alta legibilidade')}
          onMouseEnter={() => explainSetting('Botão de Alto Contraste. Clique para mudar as cores da tela')}
          className={`flex items-center justify-center gap-3 p-3 rounded-lg font-semibold transition-all duration-200 cursor-pointer text-left focus:ring-4 focus:ring-yellow-500 min-h-[48px] ${
            settings.highContrast
              ? 'bg-yellow-400 text-black border-2 border-yellow-400 hover:bg-opacity-90'
              : 'bg-purple-900 border border-purple-800 text-white hover:bg-purple-850'
          }`}
          aria-label={settings.highContrast ? 'Alto contraste ativado. Clique para desativar.' : 'Alto contraste desativado. Clique para ativar.'}
          id="btn-high-contrast"
        >
          <Eye className="w-5 h-5 flex-shrink-0 text-yellow-300" />
          <div className="text-sm">
            <span className="block font-bold">Alto Contraste</span>
            <span className="text-xs opacity-90">{settings.highContrast ? "Desativar" : "Ativar Cores Fortes"}</span>
          </div>
        </button>

        {/* Sound Feedback / Auditive Aids Toggle */}
        <button
          onClick={toggleSoundFeedback}
          onFocus={() => explainSetting('Botão de dicas faladas. Ativa anúncios de áudio ao passar o mouse ou tocar em botões')}
          onMouseEnter={() => explainSetting('Botão de dicas faladas. Ativa áudio de ajuda nos botões')}
          className={`flex items-center justify-center gap-3 p-3 rounded-lg font-semibold transition-all duration-200 cursor-pointer text-left focus:ring-4 focus:ring-yellow-500 min-h-[48px] ${
            settings.highContrast
              ? `border-2 border-yellow-400 ${settings.soundFeedback ? 'bg-yellow-400 text-black' : 'bg-black text-yellow-400 hover:bg-yellow-450 hover:text-black'}`
              : `${settings.soundFeedback ? 'bg-purple-600 text-white hover:bg-purple-750' : 'bg-purple-50 text-purple-950 border border-purple-200 hover:bg-purple-100'}`
          }`}
          aria-label={settings.soundFeedback ? 'Audiodescrição de botões ligada. Clique para desligar.' : 'Audiodescrição de botões desligada. Clique para ligar.'}
          id="btn-sound-feedback"
        >
          <Music className={`w-5 h-5 flex-shrink-0 ${settings.soundFeedback ? 'text-current' : 'text-amber-500'}`} />
          <div className="text-sm">
            <span className="block font-bold">Dicas em Áudio</span>
            <span className="text-xs opacity-80">{settings.soundFeedback ? "Dicas Ativas" : "Dicas Inativas"}</span>
          </div>
        </button>
      </div>

      {hasMessages && (
        <div className="mt-3 flex justify-end">
          <button
            onClick={() => {
              playChime('error');
              speakWithTTS('Histórico de conversa apagado com sucesso.', settings);
              onClearChat();
            }}
            onFocus={() => explainSetting('Botão para apagar conversa. Clique para reiniciar o chat')}
            onMouseEnter={() => explainSetting('Apagar toda a conversa')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold cursor-pointer focus:ring-4 focus:ring-red-500 transition-all ${
              settings.highContrast
                ? 'border-2 border-red-500 text-red-500 hover:bg-red-500 hover:text-white bg-black'
                : 'text-red-650 bg-red-50 border border-red-100 hover:bg-red-100'
            }`}
            aria-label="Limpar histórico de mensagens"
            id="btn-clear-chat-history"
          >
            <Trash2 className="w-4 h-4" />
            <span>Limpar Conversa</span>
          </button>
        </div>
      )}
    </div>
  );
}
