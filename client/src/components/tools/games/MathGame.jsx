import React, { useState, useEffect, useRef } from 'react';
import { Play, RotateCcw, Check, X, ShieldAlert, Award } from 'lucide-react';

export function MathGame() {
  const [gameState, setGameState] = useState('idle'); // idle, playing, over
  const [score, setScore] = useState(0);
  const [incorrect, setIncorrect] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [question, setQuestion] = useState({ text: '', answer: 0 });
  const [userAnswer, setUserAnswer] = useState('');
  
  const timerRef = useRef(null);
  const inputRef = useRef(null);

  // Generate a random math equation
  const generateQuestion = () => {
    const operations = ['+', '-', '*'];
    const op = operations[Math.floor(Math.random() * operations.length)];
    let num1 = 0;
    let num2 = 0;
    let text = '';
    let answer = 0;

    if (op === '+') {
      num1 = Math.floor(Math.random() * 89) + 10; // 10 to 98
      num2 = Math.floor(Math.random() * 89) + 10;
      text = `${num1} + ${num2}`;
      answer = num1 + num2;
    } else if (op === '-') {
      num1 = Math.floor(Math.random() * 89) + 10;
      num2 = Math.floor(Math.random() * (num1 - 5)) + 5; // positive result
      text = `${num1} - ${num2}`;
      answer = num1 - num2;
    } else if (op === '*') {
      num1 = Math.floor(Math.random() * 11) + 2; // 2 to 12
      num2 = Math.floor(Math.random() * 11) + 2;
      text = `${num1} \u00d7 ${num2}`;
      answer = num1 * num2;
    }

    setQuestion({ text, answer });
    setUserAnswer('');
  };

  useEffect(() => {
    if (gameState === 'playing') {
      generateQuestion();
      setTimeLeft(60);
      
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setGameState('over');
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

  // Focus input automatically
  useEffect(() => {
    if (gameState === 'playing' && inputRef.current) {
      inputRef.current.focus();
    }
  }, [gameState, question]);

  const handleStart = () => {
    setScore(0);
    setIncorrect(0);
    setGameState('playing');
  };

  const handleAnswerSubmit = (e) => {
    if (e) e.preventDefault();
    if (!userAnswer.trim()) return;

    const parsed = parseInt(userAnswer.trim());
    if (parsed === question.answer) {
      setScore(prev => prev + 1);
    } else {
      setIncorrect(prev => prev + 1);
    }

    generateQuestion();
  };

  return (
    <div class="space-y-6 max-w-sm mx-auto text-center">
      
      {gameState === 'idle' && (
        <div class="space-y-6 py-6">
          <div class="h-16 w-16 bg-brand-50 text-brand-500 rounded-full flex items-center justify-center mx-auto shadow-sm">
            <Award class="h-9 w-9" />
          </div>
          <div class="space-y-2">
            <h2 class="text-xl font-bold text-slate-800">Math Speed Challenge</h2>
            <p class="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
              Answer as many arithmetic additions, subtractions, and multiplications as you can in 60 seconds!
            </p>
          </div>
          <button
            onClick={handleStart}
            class="btn-primary w-full"
          >
            <Play class="h-4.5 w-4.5" /> Start Game
          </button>
        </div>
      )}

      {gameState === 'playing' && (
        <div class="space-y-6">
          {/* Header Stats */}
          <div class="flex justify-between items-center bg-slate-50 border border-slate-100 rounded-card p-3 text-xs font-bold text-slate-500 uppercase tracking-wide">
            <span class="text-brand-600">Score: {score}</span>
            <span class="text-rose-500">Errors: {incorrect}</span>
            <span class="text-slate-700">Time: {timeLeft}s</span>
          </div>

          {/* Equation Prompt */}
          <div class="py-6 space-y-4">
            <div class="text-4xl font-extrabold tracking-tight text-slate-800 font-mono">
              {question.text} = ?
            </div>
            
            {/* Input form */}
            <form onSubmit={handleAnswerSubmit} class="max-w-[200px] mx-auto">
              <input
                ref={inputRef}
                type="number"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Answer"
                class="text-center font-extrabold text-lg py-2 h-12"
                required
              />
            </form>
          </div>
        </div>
      )}

      {gameState === 'over' && (
        <div class="space-y-6 py-6 animate-fade-in-up">
          <div class="h-16 w-16 bg-emerald-50 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-sm">
            <Check class="h-10 w-10" />
          </div>
          <div class="space-y-1">
            <h2 class="text-xl font-bold text-slate-800">Game Over!</h2>
            <p class="text-sm text-slate-500">Your final score stats:</p>
          </div>

          <div class="grid grid-cols-2 gap-4 bg-slate-50 border border-slate-100 rounded-card p-4 text-center">
            <div>
              <span class="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Correct</span>
              <span class="text-2xl font-extrabold text-emerald-600 block">{score}</span>
            </div>
            <div class="border-l border-slate-200">
              <span class="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Incorrect</span>
              <span class="text-2xl font-extrabold text-rose-500 block">{incorrect}</span>
            </div>
          </div>

          <button
            onClick={handleStart}
            class="btn-primary w-full"
          >
            <RotateCcw class="h-4.5 w-4.5" /> Play Again
          </button>
        </div>
      )}

    </div>
  );
}

export default MathGame;
