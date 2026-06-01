/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Play, Square, Volume2, Sliders, Music, Info, HelpCircle } from 'lucide-react';

export default function AudioEngine() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [frequency, setFrequency] = useState(110); // Low A hum
  const [secondaryFreq, setSecondaryFreq] = useState(111.5); // Minor beating frequency
  const [waveType, setWaveType] = useState<OscillatorType>('sine');
  const [droneVolume, setDroneVolume] = useState(0.3);
  const [isLfoActive, setIsLfoActive] = useState(true);
  const [lfoRate, setLfoRate] = useState(0.2); // Hz (subtle wave pulse)

  const audioCtxRef = useRef<AudioContext | null>(null);
  const osc1Ref = useRef<OscillatorNode | null>(null);
  const osc2Ref = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const lfoRef = useRef<OscillatorNode | null>(null);
  const lfoGainRef = useRef<GainNode | null>(null);

  // Clean transition stop
  const stopAudio = () => {
    if (osc1Ref.current) {
      try { osc1Ref.current.stop(); } catch(e){}
      osc1Ref.current.disconnect();
      osc1Ref.current = null;
    }
    if (osc2Ref.current) {
      try { osc2Ref.current.stop(); } catch(e){}
      osc2Ref.current.disconnect();
      osc2Ref.current = null;
    }
    if (lfoRef.current) {
      try { lfoRef.current.stop(); } catch(e){}
      lfoRef.current.disconnect();
      lfoRef.current = null;
    }
    if (gainNodeRef.current) {
      gainNodeRef.current.disconnect();
      gainNodeRef.current = null;
    }
    setIsPlaying(false);
  };

  const startAudio = async () => {
    if (isPlaying) {
      stopAudio();
      return;
    }

    try {
      // 1. Initialise Audiocontext on interactive gesture
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      // 2. Setup master main gain node
      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0, ctx.currentTime);
      // Slight smooth fade-in to prevent digital pop
      masterGain.gain.linearRampToValueAtTime(droneVolume, ctx.currentTime + 0.5);
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      // 3. Primary industrial carrier oscillator
      const osc1 = ctx.createOscillator();
      osc1.type = waveType;
      osc1.frequency.setValueAtTime(frequency, ctx.currentTime);
      osc1.connect(masterGain);
      osc1.start();
      osc1Ref.current = osc1;

      // 4. Secondary detuned oscillator to create the "tension" beat frequency
      const osc2 = ctx.createOscillator();
      osc2.type = waveType === 'sine' ? 'triangle' : waveType; // slightly softer detune
      osc2.frequency.setValueAtTime(secondaryFreq, ctx.currentTime);
      osc2.connect(masterGain);
      osc2.start();
      osc2Ref.current = osc2;

      // 5. Connect low-frequency modulator for visual breathing hum
      if (isLfoActive) {
        const lfo = ctx.createOscillator();
        lfo.frequency.setValueAtTime(lfoRate, ctx.currentTime);

        const lfoGain = ctx.createGain();
        lfoGain.gain.setValueAtTime(0.08, ctx.currentTime); // mod depth

        lfo.connect(lfoGain);
        lfoGain.connect(masterGain.gain); // modulate overall loudness
        lfo.start();

        lfoRef.current = lfo;
        lfoGainRef.current = lfoGain;
      }

      setIsPlaying(true);
    } catch (err) {
      console.error("Audio Context initialisation failed", err);
    }
  };

  // Live adjustments when sliders move
  useEffect(() => {
    if (isPlaying && osc1Ref.current) {
      osc1Ref.current.frequency.setValueAtTime(frequency, audioCtxRef.current!.currentTime);
    }
  }, [frequency, isPlaying]);

  useEffect(() => {
    if (isPlaying && osc2Ref.current) {
      osc2Ref.current.frequency.setValueAtTime(secondaryFreq, audioCtxRef.current!.currentTime);
    }
  }, [secondaryFreq, isPlaying]);

  useEffect(() => {
    if (isPlaying && gainNodeRef.current) {
      gainNodeRef.current.gain.linearRampToValueAtTime(droneVolume, audioCtxRef.current!.currentTime + 0.1);
    }
  }, [droneVolume, isPlaying]);

  useEffect(() => {
    if (isPlaying) {
      // Re-initialize oscillator wave types
      if (osc1Ref.current) osc1Ref.current.type = waveType;
      if (osc2Ref.current) osc2Ref.current.type = waveType === 'sine' ? 'triangle' : waveType;
    }
  }, [waveType, isPlaying]);

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, []);

  return (
    <div className="border border-black bg-white p-6 relative">
      <div className="absolute top-3 right-3 text-[9px] font-mono select-none tracking-widest text-neutral-400">
        SYS_GEN_FREQ_V.01
      </div>

      <div className="flex items-center gap-2 mb-4">
        <div className="w-2.5 h-2.5 bg-black animate-pulse rounded-full" />
        <h4 className="font-mono text-xs uppercase tracking-widest font-bold">
          Sonic Architecture: Noisy Silence
        </h4>
      </div>

      <p className="text-xs text-neutral-600 font-serif mb-6 leading-relaxed italic border-l-2 border-black pl-3">
        "A physical sonic loop mimicking the ambient resonance of empty industrial galleries. Detuned waves create acoustic beating tension, simulating industrial architecture."
      </p>

      {/* Controller Controls */}
      <div className="space-y-4 mb-6">
        <div>
          <div className="flex justify-between text-[10px] font-mono mb-1">
            <span className="text-neutral-500">BASE OSCILLATOR (Hz)</span>
            <span className="text-black font-semibold">{frequency} Hz</span>
          </div>
          <input
            type="range"
            min="55"
            max="330"
            step="1"
            value={frequency}
            onChange={(e) => {
              const val = Number(e.target.value);
              setFrequency(val);
              // Maintain pleasant micro-tension beat
              setSecondaryFreq(val + (val * 0.015));
            }}
            className="w-full accent-black h-1 bg-neutral-200 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-[10px] font-mono mb-1">
            <span className="text-neutral-500">MICRO-DETUNE BEATING (TENSION)</span>
            <span className="text-black font-semibold">{secondaryFreq.toFixed(1)} Hz</span>
          </div>
          <input
            type="range"
            min={frequency}
            max={frequency + 40}
            step="0.1"
            value={secondaryFreq}
            onChange={(e) => setSecondaryFreq(Number(e.target.value))}
            className="w-full accent-black h-1 bg-neutral-200 cursor-pointer"
          />
        </div>

        <div>
          <div className="flex justify-between text-[10px] font-mono mb-1">
            <span className="text-neutral-500">AMPLITUDE SHIFT (GAIN)</span>
            <span className="text-black font-semibold">{(droneVolume * 100).toFixed(0)}%</span>
          </div>
          <input
            type="range"
            min="0"
            max="0.8"
            step="0.05"
            value={droneVolume}
            onChange={(e) => setDroneVolume(Number(e.target.value))}
            className="w-full accent-black h-1 bg-neutral-200 cursor-pointer"
          />
        </div>

        {/* Waveform Selector */}
        <div className="grid grid-cols-4 gap-1 pt-2">
          {(['sine', 'triangle', 'sawtooth', 'square'] as OscillatorType[]).map((type) => (
            <button
              key={type}
              onClick={() => setWaveType(type)}
              className={`py-1.5 text-[9px] font-mono uppercase border transition-all ${
                waveType === type
                  ? 'bg-black text-white border-black'
                  : 'bg-neutral-50 hover:bg-neutral-100 text-neutral-600 border-neutral-300'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      {/* Play/Stop Trigger Bar */}
      <div className="flex gap-2">
        <button
          onClick={startAudio}
          className={`flex-1 group py-3 px-4 flex items-center justify-center gap-2 border text-[11px] font-mono uppercase tracking-widest font-semibold transition-all ${
            isPlaying
              ? 'bg-red-600 text-white border-red-600 hover:bg-neutral-800 hover:border-black'
              : 'bg-black hover:bg-neutral-900 border-black text-white hover:shadow-md'
          }`}
        >
          {isPlaying ? (
            <>
              <Square className="w-3.5 h-3.5 fill-current" />
              <span>KILL STREAM [STOP]</span>
            </>
          ) : (
            <>
              <Play className="w-3.5 h-3.5 fill-current group-hover:scale-110 transition-transform" />
              <span>ENGAGE FREQUENCIES</span>
            </>
          )}
        </button>
      </div>

      <div className="mt-3 flex items-center justify-between text-[9px] font-mono text-neutral-400">
        <span>DAC: ACCU_PASS_32BIT</span>
        <span>OUTPUT: STEREO BI_FIELD</span>
      </div>
    </div>
  );
}
