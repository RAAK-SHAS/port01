import { useCallback } from 'react';
import { useTheme } from '@/contexts/ThemeContext';

type SoundType = 'open' | 'close' | 'minimize' | 'click' | 'maximize' | 'startup' | 'unlock' | 'notification' | 'error';

const audioContextRef = { current: null as AudioContext | null };

const getAudioContext = () => {
  if (!audioContextRef.current) {
    audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  return audioContextRef.current;
};

const playTone = (frequency: number, duration: number, type: OscillatorType = 'sine', volume = 0.08, detune = 0) => {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = type;
    osc.frequency.value = frequency;
    osc.detune.value = detune;
    
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(volume, ctx.currentTime + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + duration);
  } catch {
    // silently fail
  }
};

const sounds: Record<SoundType, () => void> = {
  open: () => {
    playTone(600, 0.15, 'sine', 0.06);
    setTimeout(() => playTone(900, 0.12, 'sine', 0.05), 60);
    setTimeout(() => playTone(1200, 0.1, 'sine', 0.04), 120);
  },
  close: () => {
    playTone(800, 0.12, 'sine', 0.05);
    setTimeout(() => playTone(500, 0.15, 'sine', 0.04), 50);
    setTimeout(() => playTone(300, 0.2, 'sine', 0.03), 100);
  },
  minimize: () => {
    playTone(700, 0.1, 'sine', 0.04);
    setTimeout(() => playTone(400, 0.15, 'sine', 0.03), 60);
  },
  maximize: () => {
    playTone(500, 0.1, 'sine', 0.04);
    setTimeout(() => playTone(800, 0.12, 'sine', 0.05), 70);
  },
  click: () => {
    playTone(1000, 0.05, 'sine', 0.03);
  },
  startup: () => {
    playTone(440, 0.3, 'sine', 0.06);
    setTimeout(() => playTone(554, 0.25, 'sine', 0.06), 200);
    setTimeout(() => playTone(659, 0.25, 'sine', 0.05), 400);
    setTimeout(() => playTone(880, 0.4, 'triangle', 0.05), 600);
    setTimeout(() => playTone(1100, 0.5, 'sine', 0.03, 5), 850);
  },
  unlock: () => {
    playTone(800, 0.1, 'sine', 0.05);
    setTimeout(() => playTone(1000, 0.1, 'sine', 0.05), 80);
    setTimeout(() => playTone(1300, 0.2, 'triangle', 0.04), 160);
  },
  notification: () => {
    playTone(880, 0.12, 'sine', 0.05);
    setTimeout(() => playTone(1100, 0.12, 'sine', 0.04), 120);
    setTimeout(() => playTone(880, 0.15, 'sine', 0.03), 240);
  },
  error: () => {
    playTone(300, 0.15, 'square', 0.04);
    setTimeout(() => playTone(250, 0.2, 'square', 0.03), 150);
  },
};

/** Play a sound directly without needing ThemeContext (always plays) */
export const playSoundDirect = (type: SoundType) => {
  sounds[type]();
};

export const useSoundEffects = () => {
  const { soundEnabled } = useTheme();

  const playSound = useCallback((type: SoundType) => {
    if (!soundEnabled) return;
    sounds[type]();
  }, [soundEnabled]);

  return { playSound };
};
