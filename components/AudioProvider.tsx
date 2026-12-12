'use client';

import React, { createContext, useContext, useState, useEffect, useRef, useCallback } from 'react';

interface AudioContextType {
  isPlaying: boolean;
  toggleAudio: () => void;
  playPulse: () => void;
}

const AudioContextState = createContext<AudioContextType>({
  isPlaying: false,
  toggleAudio: () => {},
  playPulse: () => {},
});

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const masterGainRef = useRef<GainNode | null>(null);
  const oscsRef = useRef<OscillatorNode[]>([]);
  const filterRef = useRef<BiquadFilterNode | null>(null);
  const chordGainsRef = useRef<GainNode[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const ensureContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!audioCtxRef.current) {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (Ctx) {
        audioCtxRef.current = new Ctx();
      }
    }
    return audioCtxRef.current;
  }, []);

  useEffect(() => {
    if (isPlaying) {
      try {
        const ctx = ensureContext();
        if (!ctx) return;

        if (ctx.state === 'suspended') {
          ctx.resume();
        }

        if (!masterGainRef.current) {
          const mGain = ctx.createGain();
          mGain.gain.setValueAtTime(0, ctx.currentTime);
          mGain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + 1.8);
          mGain.connect(ctx.destination);
          masterGainRef.current = mGain;

          // Deep 55Hz sub-bass anchor
          const subOsc = ctx.createOscillator();
          subOsc.type = 'triangle';
          subOsc.frequency.setValueAtTime(55, ctx.currentTime);

          const subFilter = ctx.createBiquadFilter();
          subFilter.type = 'lowpass';
          subFilter.frequency.setValueAtTime(110, ctx.currentTime);
          filterRef.current = subFilter;

          const subGain = ctx.createGain();
          subGain.gain.setValueAtTime(0.32, ctx.currentTime);

          subOsc.connect(subFilter);
          subFilter.connect(subGain);
          subGain.connect(mGain);
          subOsc.start();
          oscsRef.current.push(subOsc);

          // Harmonic minor cathedral drone
          const frequencies = [82.41, 110, 130.81, 164.81];
          frequencies.forEach((freq) => {
            const osc = ctx.createOscillator();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, ctx.currentTime);

            const chordGain = ctx.createGain();
            chordGain.gain.setValueAtTime(0.04, ctx.currentTime);

            osc.connect(chordGain);
            chordGain.connect(mGain);
            osc.start();
            oscsRef.current.push(osc);
            chordGainsRef.current.push(chordGain);
          });

          const modulate = () => {
            if (!audioCtxRef.current) return;
            const now = audioCtxRef.current.currentTime;
            chordGainsRef.current.forEach((g) => {
              const targetVol = 0.015 + Math.random() * 0.055;
              const duration = 3.5 + Math.random() * 3.5;
              g.gain.setValueAtTime(g.gain.value, now);
              g.gain.linearRampToValueAtTime(targetVol, now + duration);
            });
            if (filterRef.current) {
              const targetFreq = 80 + Math.random() * 65;
              filterRef.current.frequency.setValueAtTime(filterRef.current.frequency.value, now);
              filterRef.current.frequency.linearRampToValueAtTime(targetFreq, now + 4.5);
            }
          };

          modulate();
          intervalRef.current = setInterval(modulate, 5500);
        } else {
          const now = ctx.currentTime;
          masterGainRef.current.gain.setValueAtTime(masterGainRef.current.gain.value, now);
          masterGainRef.current.gain.linearRampToValueAtTime(0.18, now + 1.2);
        }
      } catch (err) {
        console.warn('Web Audio synthesis unavailable', err);
      }
    } else if (audioCtxRef.current && masterGainRef.current) {
      const now = audioCtxRef.current.currentTime;
      masterGainRef.current.gain.setValueAtTime(masterGainRef.current.gain.value, now);
      masterGainRef.current.gain.linearRampToValueAtTime(0.0, now + 1.0);
    }
  }, [isPlaying, ensureContext]);

  useEffect(() => {
    const oscs = oscsRef;
    const interval = intervalRef;
    const ctx = audioCtxRef;
    return () => {
      if (interval.current) clearInterval(interval.current);
      oscs.current.forEach((o) => {
        try {
          o.stop();
        } catch {
          // ignore already stopped
        }
      });
      if (ctx.current) {
        try {
          ctx.current.close();
        } catch {
          // ignore close error
        }
      }
    };
  }, []);

  const toggleAudio = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  const playPulse = useCallback(() => {
    if (!isPlaying || !audioCtxRef.current || !masterGainRef.current) return;
    try {
      const ctx = audioCtxRef.current;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.exponentialRampToValueAtTime(110, now + 0.18);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      osc.connect(gain);
      gain.connect(masterGainRef.current);
      osc.start(now);
      osc.stop(now + 0.25);
    } catch {
      // ignore transient audio errors
    }
  }, [isPlaying]);

  return (
    <AudioContextState.Provider value={{ isPlaying, toggleAudio, playPulse }}>
      {children}
    </AudioContextState.Provider>
  );
}

export function useAudio() {
  return useContext(AudioContextState);
}
