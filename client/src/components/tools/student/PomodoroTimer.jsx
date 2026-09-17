import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Coffee, Focus } from 'lucide-react';

export function PomodoroTimer() {
  const [mode, setMode] = useState('focus'); // focus, short, long
  const [timeLeft, setTimeLeft] = useState(25 * 60); // seconds
  const [isRunning, setIsRunning] = useState(false);
  
  const timerRef = useRef(null);

  const modeLengths = {
    focus: 25 * 60,
    short: 5 * 60,
    long: 15 * 60
  };

  // Synthesize notification tone using native browser AudioContext
  const playAlertSound = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime); // Pitch A5
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5); // decay
      
      osc.start();
      osc.stop(ctx.currentTime + 0.5);
    } catch (e) {
      console.warn('AudioContext alert blocked or unsupported:', e);
    }
  };

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setIsRunning(false);
            playAlertSound();
            alert(`Interval completed! Time for a break or a new focus block.`);
            return modeLengths[mode];
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [isRunning, mode]);

  const handleModeSwitch = (newMode) => {
    setIsRunning(false);
    setMode(newMode);
    setTimeLeft(modeLengths[newMode]);
  };

  const handlePlayPause = () => {
    setIsRunning(prev => !prev);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(modeLengths[mode]);
  };

  // Format time display
  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div class="space-y-8 max-w-sm mx-auto text-center">
      
      {/* Modes Navigation badges */}
      <div class="flex justify-center bg-slate-50 border border-slate-100 rounded-card p-1">
        <button
          onClick={() => handleModeSwitch('focus')}
          class={`flex-1 py-2 px-3 text-xs font-bold rounded-card flex items-center justify-center gap-1 transition-all ${
            mode === 'focus' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Focus (25m)
        </button>
        <button
          onClick={() => handleModeSwitch('short')}
          class={`flex-1 py-2 px-3 text-xs font-bold rounded-card flex items-center justify-center gap-1 transition-all ${
            mode === 'short' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Coffee class="h-3.5 w-3.5" /> Short (5m)
        </button>
        <button
          onClick={() => handleModeSwitch('long')}
          class={`flex-1 py-2 px-3 text-xs font-bold rounded-card flex items-center justify-center gap-1 transition-all ${
            mode === 'long' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Coffee class="h-3.5 w-3.5" /> Long (15m)
        </button>
      </div>

      {/* Circle countdown visualizer */}
      <div class="relative h-48 w-48 mx-auto flex items-center justify-center rounded-full border-4 border-slate-100 bg-slate-50/50 shadow-inner">
        <div class="text-4xl font-extrabold font-mono tracking-tight text-slate-800">
          {formatTime(timeLeft)}
        </div>
        <div class="absolute bottom-10 text-[10px] uppercase font-bold text-slate-400">
          {mode === 'focus' ? 'Focus Session' : 'Rest Block'}
        </div>
      </div>

      {/* Buttons controllers */}
      <div class="flex justify-center items-center gap-4">
        <button
          onClick={handleReset}
          class="p-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-500 rounded-full transition-all active:scale-95 shadow-sm"
          title="Reset timer"
        >
          <RotateCcw class="h-5 w-5" />
        </button>
        
        <button
          onClick={handlePlayPause}
          class={`p-5 rounded-full text-white shadow-premium transition-all active:scale-95 ${
            isRunning 
              ? 'bg-slate-700 hover:bg-slate-800' 
              : mode === 'focus' 
              ? 'bg-brand-500 hover:bg-brand-600' 
              : 'bg-emerald-500 hover:bg-emerald-600'
          }`}
        >
          {isRunning ? <Pause class="h-6 w-6" /> : <Play class="h-6 w-6" />}
        </button>
      </div>

    </div>
  );
}

export default PomodoroTimer;
