import React, { useState } from 'react';
import { Play, RotateCcw, Check, ArrowRight, BookOpen, Star } from 'lucide-react';

export function MultiplicationGame() {
  const [gameMode, setGameMode] = useState('menu'); // menu, practice, test, result
  const [selectedTable, setSelectedTable] = useState(5);
  
  // Test states
  const [testScore, setTestScore] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [questions, setQuestions] = useState([]);
  const [userAnswer, setUserAnswer] = useState('');
  const [testLog, setTestLog] = useState([]);

  // Generate 10 random multiplication questions
  const startTest = () => {
    const qList = [];
    for (let k = 0; k < 10; k++) {
      const a = Math.floor(Math.random() * 11) + 2; // 2 to 12
      const b = Math.floor(Math.random() * 11) + 2;
      qList.push({ a, b, answer: a * b });
    }
    setQuestions(qList);
    setCurrentQuestion(0);
    setTestScore(0);
    setUserAnswer('');
    setTestLog([]);
    setGameMode('test');
  };

  const handleTestSubmit = (e) => {
    if (e) e.preventDefault();
    if (!userAnswer.trim()) return;

    const parsed = parseInt(userAnswer.trim());
    const q = questions[currentQuestion];
    const isCorrect = parsed === q.answer;

    if (isCorrect) setTestScore(prev => prev + 1);

    setTestLog(prev => [...prev, {
      question: `${q.a} \u00d7 ${q.b}`,
      correctAnswer: q.answer,
      userVal: parsed,
      isCorrect
    }]);

    if (currentQuestion < 9) {
      setCurrentQuestion(prev => prev + 1);
      setUserAnswer('');
    } else {
      setGameMode('result');
    }
  };

  return (
    <div class="space-y-6 max-w-md mx-auto text-center">
      
      {/* Menu / Selection Layout */}
      {gameMode === 'menu' && (
        <div class="space-y-6">
          <div class="space-y-2">
            <h2 class="text-xl font-bold text-slate-800">Learn & Practice Multiplications</h2>
            <p class="text-xs text-slate-500 leading-relaxed">
              Select a learning method to practice multiplication tables or take a progress test.
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Practice Selection Card */}
            <div class="bg-slate-50 border border-slate-150 p-5 rounded-card flex flex-col justify-between items-center space-y-4">
              <BookOpen class="h-8 w-8 text-brand-500" />
              <div>
                <h3 class="font-bold text-slate-800 text-sm">Practice Tables</h3>
                <p class="text-[10px] text-slate-400 mt-1">Review math tables from 1 to 12.</p>
              </div>
              <div class="flex items-center gap-1.5 w-full">
                <select
                  value={selectedTable}
                  onChange={(e) => setSelectedTable(parseInt(e.target.value))}
                  class="py-1 px-2.5 text-xs bg-white flex-grow font-semibold"
                >
                  {[...Array(12)].map((_, i) => (
                    <option key={i + 1} value={i + 1}>Table of {i + 1}</option>
                  ))}
                </select>
                <button
                  onClick={() => setGameMode('practice')}
                  class="btn-primary py-1 px-3 text-xs"
                >
                  Study
                </button>
              </div>
            </div>

            {/* Test Selection Card */}
            <div class="bg-slate-50 border border-slate-150 p-5 rounded-card flex flex-col justify-between items-center space-y-4">
              <Star class="h-8 w-8 text-amber-500" />
              <div>
                <h3 class="font-bold text-slate-800 text-sm">Take Table Test</h3>
                <p class="text-[10px] text-slate-400 mt-1">Solve 10 random tables equations.</p>
              </div>
              <button
                onClick={startTest}
                class="btn-primary w-full py-1.5 text-xs"
              >
                Start Test
              </button>
            </div>

          </div>
        </div>
      )}

      {/* study grid mode */}
      {gameMode === 'practice' && (
        <div class="space-y-6 animate-fade-in-up">
          <div class="flex items-center justify-between border-b border-slate-50 pb-2">
            <h3 class="font-bold text-slate-800 text-sm">Review Table of {selectedTable}</h3>
            <button
              onClick={() => setGameMode('menu')}
              class="text-xs font-semibold text-brand-500 hover:underline"
            >
              &larr; Back to Menu
            </button>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[...Array(10)].map((_, i) => {
              const multiple = i + 1;
              return (
                <div 
                  key={multiple}
                  class="p-2.5 bg-slate-50 border border-slate-100 rounded-card flex justify-center items-center font-mono font-bold text-xs text-slate-700"
                >
                  {selectedTable} &times; {multiple} = <span class="text-brand-600 pl-1">{selectedTable * multiple}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* test mode */}
      {gameMode === 'test' && (
        <div class="space-y-6">
          <div class="flex justify-between items-center bg-slate-50 border border-slate-100 rounded-card p-3 text-xs font-bold text-slate-500">
            <span>Question {currentQuestion + 1} of 10</span>
            <span class="text-brand-600">Points: {testScore}</span>
          </div>

          <div class="py-6 space-y-4">
            <div class="text-4xl font-extrabold tracking-tight text-slate-800 font-mono">
              {questions[currentQuestion].a} &times; {questions[currentQuestion].b} = ?
            </div>
            
            <form onSubmit={handleTestSubmit} class="max-w-[200px] mx-auto">
              <input
                type="number"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                placeholder="Answer"
                class="text-center font-extrabold text-lg py-2 h-12"
                required
                autoFocus
              />
            </form>
          </div>
        </div>
      )}

      {/* result mode */}
      {gameMode === 'result' && (
        <div class="space-y-6 animate-fade-in-up">
          <div class="h-14 w-14 bg-amber-50 text-amber-500 rounded-full flex items-center justify-center mx-auto shadow-sm">
            <Star class="h-8 w-8" />
          </div>
          
          <div class="space-y-1">
            <h2 class="text-xl font-bold text-slate-800">Test Complete!</h2>
            <p class="text-xs text-slate-500">You scored {testScore} out of 10 points.</p>
          </div>

          {/* Log listings */}
          <div class="space-y-2 max-h-56 overflow-y-auto text-left pr-1">
            {testLog.map((log, i) => (
              <div 
                key={i}
                class="flex justify-between items-center p-2.5 bg-slate-50 border border-slate-100 rounded-card text-xs"
              >
                <div class="flex items-center gap-1.5">
                  {log.isCorrect ? <Check class="h-4 w-4 text-emerald-500 shrink-0" /> : <span class="h-4 w-4 text-rose-500 shrink-0 font-bold">&times;</span>}
                  <span class="font-bold text-slate-700">{log.question} = {log.correctAnswer}</span>
                </div>
                {!log.isCorrect && (
                  <span class="text-[10px] text-rose-500">You wrote: {log.userVal}</span>
                )}
              </div>
            ))}
          </div>

          <div class="flex gap-2">
            <button
              onClick={startTest}
              class="btn-primary flex-1 py-2 text-xs"
            >
              <RotateCcw class="h-4 w-4" /> Try Again
            </button>
            <button
              onClick={() => setGameMode('menu')}
              class="btn-secondary flex-1 py-2 text-xs"
            >
              Menu
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default MultiplicationGame;
