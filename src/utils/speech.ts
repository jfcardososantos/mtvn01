/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Tutor } from '../types';

// Web Audio API Synthesized Sound Feedback helper
export const playChime = (type: 'success' | 'click' | 'mic-start' | 'mic-stop' | 'error') => {
  try {
    const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtxClass) return;
    
    const context = new AudioCtxClass();
    const playTone = (freq: number, start: number, duration: number, vol = 0.08) => {
      const osc = context.createOscillator();
      const gainNode = context.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      
      gainNode.gain.setValueAtTime(vol, start);
      gainNode.gain.exponentialRampToValueAtTime(0.001, start + duration);
      
      osc.connect(gainNode);
      gainNode.connect(context.destination);
      
      osc.start(start);
      osc.stop(start + duration);
    };

    const now = context.currentTime;
    if (type === 'click') {
      playTone(480, now, 0.06, 0.06); // simple pleasant click
    } else if (type === 'success') {
      playTone(523.25, now, 0.1, 0.08); // C5
      playTone(659.25, now + 0.08, 0.18, 0.08); // E5
    } else if (type === 'mic-start') {
      playTone(600, now, 0.08, 0.05);
      playTone(800, now + 0.06, 0.12, 0.05);
    } else if (type === 'mic-stop') {
      playTone(800, now, 0.08, 0.05);
      playTone(600, now + 0.06, 0.12, 0.05);
    } else if (type === 'error') {
      playTone(220, now, 0.12, 0.1); // low note
      playTone(180, now + 0.08, 0.18, 0.1);
    }
  } catch (e) {
    console.warn('Web Audio not allowed or failed:', e);
  }
};

// Global cache for synthesized speech voices
let cachedVoices: SpeechSynthesisVoice[] = [];

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  // Initial grab
  cachedVoices = window.speechSynthesis.getVoices();
  // Chrome/Edge load voices asynchronously
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoices = window.speechSynthesis.getVoices();
  };
}

// Active speech monitor interval to prevent Chrome from stopping speech mid-way (after 15 seconds)
let ttsActiveInterval: any = null;

// Helper to broadcast speaking status for visual closed-captions
const broadcastTTSState = (text: string, isSpeaking: boolean, tutorId?: string, tutorName?: string) => {
  if (typeof window === 'undefined') return;
  const event = new CustomEvent('applet-tts-change', {
    detail: { text, isSpeaking, tutorId, tutorName }
  });
  window.dispatchEvent(event);
};

/**
 * Enhanced Text to Speech with robust voice selector matching each tutor profile
 */
export const speakWithTTS = (
  text: string,
  settings: { soundFeedback: boolean; autoReadAloud?: boolean },
  onStart?: () => void,
  onEnd?: () => void,
  tutor?: Tutor,
  force?: boolean
) => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    console.warn('SpeechSynthesis is not supported in this environment.');
    return;
  }

  // Check if we should block tutor voice/narration based on settings.autoReadAloud (Leitura Automatica / Tutor Fala)
  const isFeedback = settings.soundFeedback && (
    text.startsWith('Tamanho da letra') ||
    text.startsWith('Modo') ||
    text.startsWith('Leitura automática') ||
    text.startsWith('Efeitos sonoros') ||
    text.startsWith('Mudar para') ||
    text.startsWith('Dificuldade comum') ||
    text.startsWith('Tutor ') ||
    text.startsWith('Matéria ') ||
    text.startsWith('Histórico ') ||
    text.startsWith('Nome do aplicativo') ||
    text.startsWith('Parar gravação') ||
    text.startsWith('Falar pergunta') ||
    text.includes('Ajuda') ||
    text.includes('Botão') ||
    text.includes('Clique') ||
    text.includes('passar o mouse') ||
    text.toLowerCase().includes('legenda')
  );

  if (!settings.autoReadAloud && !force && !isFeedback) {
    if (onEnd) onEnd();
    return;
  }

  // Clear any active heartbeat timers
  if (ttsActiveInterval) {
    clearInterval(ttsActiveInterval);
    ttsActiveInterval = null;
  }

  // Cancel any ongoing speech and broadcast stop
  window.speechSynthesis.cancel();
  broadcastTTSState('', false);

  // Clear markdown, brackets and LaTeX math patterns to ensure accessible, clean screen reader flow
  const cleanSpeechText = text
    // Strip all emojis and high-unicode symbols to prevent the browser from spelling them out or pausing artificially
    .replace(/[\u2700-\u27BF]|[\uE000-\uF8FF]|\uD83C[\uDC00-\uDFFF]|\uD83D[\uDC00-\uDFFF]|[\u2011-\u26FF]|\uD83E[\uDC00-\uDFFF]/g, '')
    .replace(/\$\$([\s\S]+?)\$\$/g, '$1') // Clear double LaTeX money signs
    .replace(/\$([^$]+?)\$/g, '$1')       // Clear single LaTeX money signs
    .replace(/\\text\{([^{}]+)\}/gi, '$1') // e.g. \text{quanto} -> quanto
    .replace(/\\times/g, 'vezes')          // LaTeX symbol equivalents
    .replace(/\\frac\{([^{}]+)\}\{([^{}]+)\}/g, '$1 dividido por $2')
    .replace(/\*\*([^*]+)\*\*/g, '$1')   // Bold
    .replace(/\*([^*]+)\*/g, '$1')       // Italic
    .replace(/#[#]*\s/g, '')             // Headings
    .replace(/[`]([^`]+)[`]/g, '$1')     // Inline code blocks
    .replace(/-\s+/g, ' ')               // Bullet dashes to space instead of pauses
    .replace(/:\s+/g, ', ')              // Colons to commas for a lighter, more natural transition pause
    .replace(/;\s+/g, ', ')              // Semicolons to commas
    .replace(/\.{2,}/g, ', ')            // Multi-dots (ellipsis) to simple comma or space
    .replace(/([!?])\1+/g, '$1')         // Remove multiple sequential ! or ? to avoid extreme pitch swings
    .replace(/\(([^)]+)\)/g, ', $1,')    // Wrap parentheses content in soft commas for smoother narrative flow
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // Links
    .replace(/[\n\r]+/g, ' ')            // Newlines to space
    .replace(/\s+/g, ' ')                // Extra spaces to single space
    .trim();

  if (!cleanSpeechText.trim()) {
    if (onEnd) onEnd();
    return;
  }

  const utterance = new SpeechSynthesisUtterance(cleanSpeechText);
  utterance.lang = 'pt-BR';

  // Dynamic voice matching
  const voices = cachedVoices.length > 0 ? cachedVoices : window.speechSynthesis.getVoices();
  const ptBRVoices = voices.filter(
    (v) => v.lang.startsWith('pt-BR') || v.lang.startsWith('pt_BR') || v.lang.toLowerCase().includes('pt-br')
  );
  const ptPTVoices = voices.filter(
    (v) => v.lang.startsWith('pt') || v.lang.toLowerCase().includes('portug')
  );
  const candidateVoices = ptBRVoices.length > 0 ? ptBRVoices : ptPTVoices;

  // Prioritize premium/online/natural/neural/Google/Microsoft voices for maximum realism
  const sortedVoices = [...candidateVoices].sort((a, b) => {
    const aName = a.name.toLowerCase();
    const bName = b.name.toLowerCase();
    
    // Check for "natural" or "neural"
    const aNatural = aName.includes('natural') || aName.includes('neural') || aName.includes('online');
    const bNatural = bName.includes('natural') || bName.includes('neural') || bName.includes('online');
    if (aNatural && !bNatural) return -1;
    if (!aNatural && bNatural) return 1;
    
    // Check for "google" or "microsoft"
    const aBrand = aName.includes('google') || aName.includes('microsoft');
    const bBrand = bName.includes('google') || bName.includes('microsoft');
    if (aBrand && !bBrand) return -1;
    if (!aBrand && bBrand) return 1;
    
    return 0;
  });

  let selectedVoice: SpeechSynthesisVoice | null = null;
  const isFemale = tutor ? tutor.gender === 'female' : true;

  if (isFemale) {
    // Helena, Amanda - look for female voices
    const femaleIndicators = ['google português do brasil', 'maria', 'heloisa', 'luciana', 'daniela', 'francisca', 'joana', 'ana', 'zira', 'female', 'mulher', 'feminina', 'helen', 'clara', 'vitoria', 'helena', 'amanda', 'leila'];
    selectedVoice = sortedVoices.find(v => 
      femaleIndicators.some(indicator => v.name.toLowerCase().includes(indicator))
    ) || null;
  } else {
    // Lucas, Rodrigo - look for male voices
    const maleIndicators = ['daniel', 'ricardo', 'felipe', 'antonio', 'claudio', 'tiago', 'lucas', 'rodrigo', 'male', 'homem', 'masculino', 'filipe', 'antônio', 'fabio'];
    selectedVoice = sortedVoices.find(v => 
      maleIndicators.some(indicator => v.name.toLowerCase().includes(indicator))
    ) || null;
  }

  // Fallback to the first available premium/natural voice
  if (!selectedVoice && sortedVoices.length > 0) {
    selectedVoice = sortedVoices[0];
  }

  if (selectedVoice) {
    utterance.voice = selectedVoice;
  }

  // Fine-tune tone parameters. Keep them extremely close to 1.0 (natural pitch) and slightly energetic rate for smooth, conversational flow
  let pitch = 1.0;
  let rate = 1.18;

  if (tutor) {
    if (tutor.id === 'helena') {
      pitch = 1.02; // Close to 1.0 for high naturalness, friendly female tutor
      rate = 1.18;  // Fast, natural, and beautifully paced
    } else if (tutor.id === 'amanda') {
      pitch = 1.04; // Energetic, bright female math teacher
      rate = 1.22;  // High-energy, swift and clear
    } else if (tutor.id === 'lucas') {
      pitch = 0.98; // Relaxed male voice, very smooth
      rate = 1.20;  // Modern, fast conversational flow
    } else if (tutor.id === 'rodrigo') {
      pitch = 1.00; // Natural balanced male advisor voice
      rate = 1.19;  // Encouraging, swift and professional
    } else {
      pitch = tutor.gender === 'female' ? 1.02 : 0.98;
      rate = 1.18;
    }
  } else {
    pitch = 1.0;
    rate = 1.18;
  }

  utterance.pitch = pitch;
  utterance.rate = rate;

  utterance.onstart = () => {
    // Prevent chromium speechSynthesis from stalling during long texts by issuing a resume pulse
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      ttsActiveInterval = setInterval(() => {
        window.speechSynthesis.resume();
      }, 5000);
    }
    
    // Broadcast active subtitle details
    broadcastTTSState(cleanSpeechText, true, tutor?.id, tutor?.name);
    if (onStart) onStart();
  };
  
  const handleSpeechEnd = () => {
    if (ttsActiveInterval) {
      clearInterval(ttsActiveInterval);
      ttsActiveInterval = null;
    }
    broadcastTTSState('', false);
    if (onEnd) onEnd();
  };

  utterance.onend = handleSpeechEnd;
  utterance.onerror = (err) => {
    console.error('SpeechSynthesis error:', err);
    handleSpeechEnd();
  };

  try {
    window.speechSynthesis.speak(utterance);
  } catch (err) {
    console.error('TTS trigger failed:', err);
    handleSpeechEnd();
  }
};

// Simplified accessibility cue narrator matching the core requirements
export const speakAccessibilityCue = (text: string, settings: { soundFeedback: boolean }) => {
  if (!settings.soundFeedback) return;
  speakWithTTS(text, settings);
};
