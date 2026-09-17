import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Keyboard, Check, Award } from 'lucide-react';

const testParagraphs = [
  "The quick brown fox jumps over the lazy dog. Programming is the process of creating a set of instructions that tell a computer how to perform a task.",
  "Web developers create websites using front-end and back-end frameworks. A Single Page Application loads a single HTML page and dynamically updates it.",
  "Core Web Vitals measure the performance, visual stability, and load times of a webpage. Cumulative Layout Shift monitors unexpected movement of element frames."
];

export function TypingGame() {
  const [gameState, setGameState] = useState('idle'); // idle, playing, result
  const [paragraph, setParagraph] = useState('');
  const [userInput, setUserInput] = useState('');
  const [timeLeft, setTimeLeft] = useState(60);
  
  // Scoring parameters
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);

  const timerRef = useRef(null);
  const textareaRef = useRef(null);

  // Initialize a random paragraph
  const startTest = () => {
    const selected = testParagraphs[Math.floor(Math.random() * testParagraphs.length)];
    setParagraph(selected);
    setUserInput('');
    setTimeLeft(60);
    setWpm(0);
    setAccuracy(100);
    setGameState('playing');
  };

  useEffect(() => {
    if (gameState === 'playing') {
      // Focus textarea on start
      setTimeout(() => {
        if (textareaRef.current) textareaRef.current.focus();
      }, 100);

      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setGameState('result');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }

    return () => clearInterval(timerRef.current);
  }, [gameState]);

  // Handle typing input and evaluate accuracy/WPM on the fly
  const handleTyping = (e) => {
    const val = e.target.value;
    setUserInput(val);

    // Stop early if complete
    if (val.length >= paragraph.length) {
      clearInterval(timerRef.current);
      setGameState('result');
    }

    // 1. Calculate accuracy
    let correct = 0;
    for (let i = 0; i < val.length; i++) {
      if (val[i] === paragraph[i]) correct++;
    }
    const acc = val.length > 0 ? (correct / val.length) * 100 : 100;
    setAccuracy(acc);

    // 2. Calculate dynamic WPM: (characters / 5) / elapsedMinutes
    const elapsedMinutes = (60 - timeLeft) / 60 || 0.01;
    const currentWpm = (val.length / 5) / elapsedMinutes;
    setWpm(Math.round(currentWpm));
  };

  return (
    <div class="space-y-6 max-w-lg mx-auto text-center">
      
      {gameState === 'idle' && (
        <div class="space-y-6 py-6">
          <div class="h-16 w-16 bg-brand-50 text-brand-500 rounded-full flex items-center justify-center mx-auto shadow-sm">
            <Keyboard class="h-9 w-9" />
          </div>
          <div class="space-y-2">
            <h2 class="text-xl font-bold text-slate-800">Typing Speed Master</h2>
            <p class="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
              Test your finger typing agility. Complete the highlighted paragraphs to check your Words Per Minute (WPM) and accuracy.
            </p>
          </div>
          <button
            onClick={startTest}
            class="btn-primary w-full"
          >
            <Play class="h-4.5 w-4.5" /> Start Typing Test
          </button>
        </div>
      )}

      {gameState === 'playing' && (
        <div class="space-y-6 text-left">
          
          {/* Stats Slabs */}
          <div class="flex justify-between items-center bg-slate-50 border border-slate-100 rounded-card p-3 text-xs font-bold text-slate-500 uppercase tracking-wide">
            <span class="text-brand-600">WPM: {wpm}</span>
            <span class="text-emerald-600">Accuracy: {Math.round(accuracy)}%</span>
            <span class="text-slate-700">Time Left: {timeLeft}s</span>
          </div>

          {/* Color Highlight Paragraph Box */}
          <div class="p-5 bg-slate-50 border border-slate-200 rounded-card leading-relaxed text-sm select-none font-mono tracking-wide relative">
            {paragraph.split('').map((char, index) => {
              let color = 'text-slate-400'; // Untyped
              if (index < userInput.length) {
                color = userInput[index] === char ? 'text-emerald-600 bg-emerald-50' : 'text-rose-600 bg-rose-50 font-bold';
              }
              return (
                <span key={index} class={`transition-colors duration-75 ${color}`}>
                  {char}
                </span>
              );
            })}
          </div>

          {/* Text entry field */}
          <textarea
            ref={textareaRef}
            value={userInput}
            onChange={handleTyping}
            placeholder="Start typing the text above..."
            class="w-full h-24 text-sm px-4 py-3 border border-slate-250 focus:ring-brand-500 rounded-card"
          />
        </div>
      )}

      {gameState === 'result' && (
        <div class="space-y-6 py-6 animate-fade-in-up">
          <div class="h-16 w-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-sm">
            <Award class="h-9 w-9" />
          </div>
          
          <div class="space-y-1">
            <h2 class="text-xl font-bold text-slate-800">Test Complete!</h2>
            <p class="text-xs text-slate-500">Your typing achievements:</p>
          </div>

          <div class="grid grid-cols-2 gap-4 bg-slate-50 border border-slate-100 rounded-card p-4 text-center">
            <div>
              <span class="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Speed (WPM)</span>
              <span class="text-3xl font-extrabold text-brand-600 block">{wpm}</span>
            </div>
            <div class="border-l border-slate-200">
              <span class="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Accuracy</span>
              <span class="text-3xl font-extrabold text-emerald-600 block">{Math.round(accuracy)}%</span>
            </div>
          </div>

          <button
            onClick={startTest}
            class="btn-primary w-full"
          >
            <RotateCcw class="h-4.5 w-4.5" /> Start New Test
          </button>
        </div>
      )}

    </div>
  );
}

export default TypingGame;
