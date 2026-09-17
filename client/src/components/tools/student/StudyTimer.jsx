import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Clock, RefreshCw } from 'lucide-react';

export function StudyTimer() {
  const [timerMode, setTimerMode] = useState('stopwatch'); // stopwatch or countdown
  
  // Stopwatch states
  const [time, setTime] = useState(0); // milliseconds
  const [swRunning, setSwRunning] = useState(false);
  const swRef = useRef(null);

  // Countdown states
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(30);
  const [seconds, setSeconds] = useState(0);
  const [cdTimeLeft, setCdTimeLeft] = useState(30 * 60); // seconds
  const [cdRunning, setCdRunning] = useState(false);
  const cdRef = useRef(null);

  // Audio Context Synthesizer helper
  const playAlertSound = () => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(660, ctx.currentTime); // E5
      gain.gain.setValueAtTime(0.3, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6);
      osc.start();
      osc.stop(ctx.currentTime + 0.6);
    } catch (e) {
      console.warn('Audio blocker:', e);
    }
  };

  // Stopwatch effect
  useEffect(() => {
    if (swRunning) {
      const start = Date.now() - time;
      swRef.current = setInterval(() => {
        setTime(Date.now() - start);
      }, 10);
    } else {
      clearInterval(swRef.current);
    }
    return () => clearInterval(swRef.current);
  }, [swRunning]);

  // Countdown effect
  useEffect(() => {
    if (cdRunning) {
      cdRef.current = setInterval(() => {
        setCdTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(cdRef.current);
            setCdRunning(false);
            playAlertSound();
            alert('Study session countdown finished!');
            return hours * 3600 + minutes * 60 + seconds;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(cdRef.current);
    }
    return () => clearInterval(cdRef.current);
  }, [cdRunning, hours, minutes, seconds]);

  // Stopwatch format helper (HH:MM:SS.ms)
  const formatStopwatch = (ms) => {
    const hours = Math.floor(ms / 3600000);
    const minutes = Math.floor((ms % 3600000) / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}.${centiseconds.toString().padStart(2, '0')}`;
  };

  // Countdown format helper (HH:MM:SS)
  const formatCountdown = (secs) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleStartCountdown = () => {
    if (!cdRunning) {
      const totalSecs = parseInt(hours) * 3600 + parseInt(minutes) * 60 + parseInt(seconds);
      if (totalSecs <= 0) return;
      setCdTimeLeft(totalSecs);
    }
    setCdRunning(prev => !prev);
  };

  const handleResetCountdown = () => {
    setCdRunning(false);
    const totalSecs = parseInt(hours) * 3600 + parseInt(minutes) * 60 + parseInt(seconds);
    setCdTimeLeft(totalSecs);
  };

  return (
    <div class="space-y-6 max-w-sm mx-auto text-center">
      
      {/* Mode selectors */}
      <div class="flex justify-center bg-slate-50 border border-slate-100 rounded-card p-1">
        <button
          onClick={() => setTimerMode('stopwatch')}
          class={`flex-1 py-2 px-3 text-xs font-bold rounded-card transition-all ${
            timerMode === 'stopwatch' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Stopwatch
        </button>
        <button
          onClick={() => setTimerMode('countdown')}
          class={`flex-1 py-2 px-3 text-xs font-bold rounded-card transition-all ${
            timerMode === 'countdown' ? 'bg-white text-brand-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          Countdown Timer
        </button>
      </div>

      {timerMode === 'stopwatch' ? (
        // Stopwatch Layout
        <div class="space-y-8">
          <div class="relative h-44 w-44 mx-auto flex items-center justify-center rounded-full border-4 border-slate-100 bg-slate-50 shadow-inner">
            <span class="text-2xl font-extrabold font-mono tracking-tight text-slate-800">
              {formatStopwatch(time)}
            </span>
          </div>

          <div class="flex justify-center items-center gap-4">
            <button
              onClick={() => { setSwRunning(false); setTime(0); }}
              class="p-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-500 rounded-full transition-all active:scale-95 shadow-sm"
              title="Reset stopwatch"
            >
              <RotateCcw class="h-5 w-5" />
            </button>
            <button
              onClick={() => setSwRunning(prev => !prev)}
              class={`p-5 rounded-full text-white shadow-premium transition-all active:scale-95 ${
                swRunning ? 'bg-slate-700 hover:bg-slate-800' : 'bg-brand-500 hover:bg-brand-600'
              }`}
            >
              {swRunning ? <Pause class="h-6 w-6" /> : <Play class="h-6 w-6" />}
            </button>
          </div>
        </div>
      ) : (
        // Countdown Layout
        <div class="space-y-6">
          
          {/* Form configs inputs */}
          {!cdRunning && (
            <div class="flex items-center justify-center gap-3">
              <div class="space-y-1 w-16">
                <span class="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Hours</span>
                <input
                  type="number"
                  value={hours}
                  onChange={(e) => setHours(Math.max(0, parseInt(e.target.value) || 0))}
                  min="0"
                  class="text-xs text-center py-1.5 px-2"
                />
              </div>
              <span class="font-bold text-slate-400 mt-5">:</span>
              <div class="space-y-1 w-16">
                <span class="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Mins</span>
                <input
                  type="number"
                  value={minutes}
                  onChange={(e) => setMinutes(Math.max(0, Math.min(59, parseInt(e.target.value) || 0)))}
                  min="0"
                  max="59"
                  class="text-xs text-center py-1.5 px-2"
                />
              </div>
              <span class="font-bold text-slate-400 mt-5">:</span>
              <div class="space-y-1 w-16">
                <span class="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Secs</span>
                <input
                  type="number"
                  value={seconds}
                  onChange={(e) => setSeconds(Math.max(0, Math.min(59, parseInt(e.target.value) || 0)))}
                  min="0"
                  max="59"
                  class="text-xs text-center py-1.5 px-2"
                />
              </div>
            </div>
          )}

          {/* Countdown Clock Face */}
          <div class="relative h-44 w-44 mx-auto flex items-center justify-center rounded-full border-4 border-slate-100 bg-slate-50 shadow-inner">
            <span class="text-3xl font-extrabold font-mono tracking-tight text-slate-800">
              {formatCountdown(cdRunning ? cdTimeLeft : (hours * 3600 + minutes * 60 + seconds))}
            </span>
          </div>

          {/* Controls */}
          <div class="flex justify-center items-center gap-4">
            <button
              onClick={handleResetCountdown}
              class="p-3 bg-white border border-slate-200 hover:bg-slate-50 text-slate-500 rounded-full transition-all active:scale-95 shadow-sm"
              title="Reset countdown"
            >
              <RotateCcw class="h-5 w-5" />
            </button>
            <button
              onClick={handleStartCountdown}
              class={`p-5 rounded-full text-white shadow-premium transition-all active:scale-95 ${
                cdRunning ? 'bg-slate-700 hover:bg-slate-800' : 'bg-brand-500 hover:bg-brand-600'
              }`}
            >
              {cdRunning ? <Pause class="h-6 w-6" /> : <Play class="h-6 w-6" />}
            </button>
          </div>

        </div>
      )}

    </div>
  );
}

export default StudyTimer;
