// Lightweight Web Audio UI synthesizer & Web Speech API helpers

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctx();
  }
  if (sharedAudioCtx.state === 'suspended') {
    sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

export function playUiTone(
  type: 'tap' | 'chime' | 'listen' | 'success',
  enabled: boolean
): void {
  if (!enabled) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const playNote = (freq: number, startOffset: number, duration: number, peakGain = 0.035) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.0001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(peakGain, now + startOffset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.02);
    };

    if (type === 'tap') {
      playNote(680, 0, 0.07, 0.02);
    } else if (type === 'listen') {
      playNote(523.25, 0, 0.12, 0.03);
      playNote(783.99, 0.08, 0.16, 0.03);
    } else if (type === 'chime') {
      playNote(587.33, 0, 0.14, 0.03);
      playNote(880, 0.09, 0.22, 0.025);
    } else if (type === 'success') {
      playNote(523.25, 0, 0.11, 0.028);
      playNote(659.25, 0.07, 0.12, 0.028);
      playNote(783.99, 0.14, 0.2, 0.028);
    }
  } catch {
    // Audio playback blocked or unavailable; fail silently
  }
}

export function pickPreferredVoice(): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const preferredKeywords = ['Natural', 'Neural', 'Aria', 'Samantha', 'Google US English', 'Daniel'];
  for (const kw of preferredKeywords) {
    const match = voices.find((v) => v.name.includes(kw) && v.lang.startsWith('en'));
    if (match) return match;
  }
  return voices.find((v) => v.lang.startsWith('en')) ?? voices[0];
}

export function stopSpeaking(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    window.dispatchEvent(new CustomEvent('ads-voice-state', { detail: { active: false } }));
  } catch {
    // Ignore
  }
}

export function speakElegant(
  text: string,
  options?: {
    rate?: number;
    pitch?: number;
    onStart?: () => void;
    onEnd?: () => void;
  }
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  try {
    window.speechSynthesis.cancel();
    const cleaned = text.replace(/[*_`#]/g, '').replace(/\s+/g, ' ').trim();
    if (!cleaned) return false;

    const utterance = new SpeechSynthesisUtterance(cleaned);
    const preferred = pickPreferredVoice();
    if (preferred) utterance.voice = preferred;
    utterance.rate = options?.rate ?? 1.02;
    utterance.pitch = options?.pitch ?? 1.0;

    utterance.onstart = () => {
      window.dispatchEvent(new CustomEvent('ads-voice-state', { detail: { active: true } }));
      options?.onStart?.();
    };
    utterance.onend = () => {
      window.dispatchEvent(new CustomEvent('ads-voice-state', { detail: { active: false } }));
      options?.onEnd?.();
    };
    utterance.onerror = () => {
      window.dispatchEvent(new CustomEvent('ads-voice-state', { detail: { active: false } }));
      options?.onEnd?.();
    };

    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}
