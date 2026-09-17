import React, { useState } from 'react';
import { HelpCircle, RefreshCw } from 'lucide-react';

export function ScientificCalculator() {
  const [display, setDisplay] = useState('');
  const [angleMode, setAngleMode] = useState('Deg'); // Deg or Rad
  const [error, setError] = useState('');

  // Tokenizer and Safe Math Evaluator (No eval or new Function)
  const tokenize = (expr) => {
    const tokens = [];
    let i = 0;
    
    // Replace visual symbols with parsing tokens
    let cleanExpr = expr
      .replace(/&times;|×/g, '*')
      .replace(/&divide;|÷/g, '/')
      .replace(/π/g, Math.PI.toString())
      .replace(/e/g, Math.E.toString());

    while (i < cleanExpr.length) {
      const char = cleanExpr[i];

      if (/\s/.test(char)) {
        i++;
        continue;
      }

      // 1. Number parsing
      if (/\d/.test(char) || (char === '.' && i + 1 < cleanExpr.length && /\d/.test(cleanExpr[i + 1]))) {
        let numStr = '';
        while (i < cleanExpr.length && (/\d/.test(cleanExpr[i]) || cleanExpr[i] === '.')) {
          numStr += cleanExpr[i];
          i++;
        }
        tokens.push({ type: 'NUMBER', value: parseFloat(numStr) });
        continue;
      }

      // 2. Alphabetic function parsing (sin, cos, tan, log, ln, sqrt)
      if (/[a-zA-Z]/.test(char)) {
        let funcStr = '';
        while (i < cleanExpr.length && /[a-zA-Z]/.test(cleanExpr[i])) {
          funcStr += cleanExpr[i];
          i++;
        }
        tokens.push({ type: 'FUNCTION', value: funcStr });
        continue;
      }

      // 3. Operators and Parentheses
      if (['+', '-', '*', '/', '^', '%', '(', ')', '!'].includes(char)) {
        tokens.push({ type: 'OPERATOR', value: char });
        i++;
        continue;
      }

      // If invalid character
      throw new Error(`Unexpected character: ${char}`);
    }
    return tokens;
  };

  // Evaluate postfix tokens using a simple stack evaluation
  const evaluateExpr = (tokens) => {
    // 1. Convert Infix to Postfix (Shunting-Yard Algorithm)
    const outputQueue = [];
    const operatorStack = [];
    
    const precedence = {
      '+': 1, '-': 1,
      '*': 2, '/': 2, '%': 2,
      '^': 3,
      'FUNCTION': 4,
      '!': 5
    };

    const associativity = {
      '+': 'L', '-': 'L',
      '*': 'L', '/': 'L', '%': 'L',
      '^': 'R'
    };

    for (let token of tokens) {
      if (token.type === 'NUMBER') {
        outputQueue.push(token);
      } else if (token.type === 'FUNCTION') {
        operatorStack.push(token);
      } else if (token.type === 'OPERATOR' && token.value === '!') {
        // Factorial is unary postfix, apply immediately to top output
        outputQueue.push(token);
      } else if (token.type === 'OPERATOR' && token.value !== '(' && token.value !== ')') {
        const op = token.value;
        while (operatorStack.length > 0) {
          const top = operatorStack[operatorStack.length - 1];
          if (top.type === 'OPERATOR' && top.value !== '(') {
            const topOp = top.value;
            if (
              (associativity[op] === 'L' && precedence[op] <= precedence[topOp]) ||
              (associativity[op] === 'R' && precedence[op] < precedence[topOp])
            ) {
              outputQueue.push(operatorStack.pop());
            } else {
              break;
            }
          } else if (top.type === 'FUNCTION') {
            outputQueue.push(operatorStack.pop());
          } else {
            break;
          }
        }
        operatorStack.push(token);
      } else if (token.type === 'OPERATOR' && token.value === '(') {
        operatorStack.push(token);
      } else if (token.type === 'OPERATOR' && token.value === ')') {
        let hasParen = false;
        while (operatorStack.length > 0) {
          const top = operatorStack[operatorStack.length - 1];
          if (top.type === 'OPERATOR' && top.value === '(') {
            operatorStack.pop();
            hasParen = true;
            break;
          } else {
            outputQueue.push(operatorStack.pop());
          }
        }
        if (!hasParen) throw new Error('Mismatched parentheses');
      }
    }

    while (operatorStack.length > 0) {
      const top = operatorStack[operatorStack.length - 1];
      if (top.type === 'OPERATOR' && (top.value === '(' || top.value === ')')) {
        throw new Error('Mismatched parentheses');
      }
      outputQueue.push(operatorStack.pop());
    }

    // 2. Evaluate Postfix Expression
    const evalStack = [];
    
    // Factorial Helper
    const factorial = (n) => {
      if (n < 0) throw new Error('Factorial of negative number');
      if (n === 0 || n === 1) return 1;
      let res = 1;
      for (let k = 2; k <= Math.min(n, 150); k++) res *= k; // Limit to 150 to prevent memory blowouts
      return res;
    };

    const toRadians = (deg) => (deg * Math.PI) / 180;

    for (let token of outputQueue) {
      if (token.type === 'NUMBER') {
        evalStack.push(token.value);
      } else if (token.type === 'OPERATOR' && token.value === '!') {
        if (evalStack.length < 1) throw new Error('Invalid factorial format');
        const operand = evalStack.pop();
        evalStack.push(factorial(Math.floor(operand)));
      } else if (token.type === 'OPERATOR') {
        const op = token.value;
        if (evalStack.length < 2) throw new Error('Malformed expression');
        const b = evalStack.pop();
        const a = evalStack.pop();
        
        switch (op) {
          case '+': evalStack.push(a + b); break;
          case '-': evalStack.push(a - b); break;
          case '*': evalStack.push(a * b); break;
          case '/': 
            if (b === 0) throw new Error('Division by zero');
            evalStack.push(a / b); 
            break;
          case '%': evalStack.push(a % b); break;
          case '^': evalStack.push(Math.pow(a, b)); break;
          default: throw new Error(`Unknown operator: ${op}`);
        }
      } else if (token.type === 'FUNCTION') {
        const func = token.value.toLowerCase();
        if (evalStack.length < 1) throw new Error('Missing function parameter');
        const arg = evalStack.pop();

        let value = arg;
        switch (func) {
          case 'sin': 
            value = angleMode === 'Deg' ? toRadians(arg) : arg;
            evalStack.push(Math.sin(value)); 
            break;
          case 'cos': 
            value = angleMode === 'Deg' ? toRadians(arg) : arg;
            evalStack.push(Math.cos(value)); 
            break;
          case 'tan': 
            value = angleMode === 'Deg' ? toRadians(arg) : arg;
            evalStack.push(Math.tan(value)); 
            break;
          case 'sqrt': 
            if (arg < 0) throw new Error('Square root of negative number');
            evalStack.push(Math.sqrt(arg)); 
            break;
          case 'log': 
            if (arg <= 0) throw new Error('Log of negative number/zero');
            evalStack.push(Math.log10(arg)); 
            break;
          case 'ln': 
            if (arg <= 0) throw new Error('Log of negative number/zero');
            evalStack.push(Math.log(arg)); 
            break;
          default: throw new Error(`Unknown function: ${func}`);
        }
      }
    }

    if (evalStack.length !== 1) throw new Error('Failed to evaluate stack');
    return evalStack[0];
  };

  const handleEqual = () => {
    if (!display.trim()) return;
    setError('');
    try {
      const tokens = tokenize(display);
      const output = evaluateExpr(tokens);
      if (isNaN(output) || !isFinite(output)) {
        throw new Error('Arithmetic Error');
      }
      setDisplay(Number(output.toFixed(10)).toString());
    } catch (err) {
      setError(err.message || 'Error');
    }
  };

  const handleKey = (key) => {
    setError('');
    if (key === 'C') {
      setDisplay('');
    } else if (key === 'DEL') {
      setDisplay(prev => prev.slice(0, -1));
    } else if (key === '=') {
      handleEqual();
    } else {
      setDisplay(prev => prev + key);
    }
  };

  const buttons = [
    ['sin(', 'cos(', 'tan(', 'deg/rad', 'C'],
    ['log(', 'ln(', 'sqrt(', '(', ')'],
    ['^', '!', '%', '÷', 'DEL'],
    ['7', '8', '9', '×', 'π'],
    ['4', '5', '6', '-', 'e'],
    ['1', '2', '3', '+', '='],
    ['0', '.', '', '', '']
  ];

  return (
    <div class="space-y-6 max-w-md mx-auto">
      
      {/* Display Card */}
      <div class="bg-slate-900 text-white rounded-card p-5 space-y-2 text-right relative overflow-hidden shadow-premium">
        
        {/* Helper Slabs (Angle Mode indicators) */}
        <div class="flex justify-between items-center text-[10px] uppercase font-bold text-slate-500">
          <span>{angleMode} mode</span>
          <button 
            onClick={() => setAngleMode(prev => prev === 'Deg' ? 'Rad' : 'Deg')}
            class="text-brand-400 hover:text-brand-300 transition-colors flex items-center gap-0.5"
          >
            <RefreshCw class="h-2.5 w-2.5" /> Toggle
          </button>
        </div>

        {/* Dynamic Display value */}
        <div class="text-3xl font-mono tracking-tight h-10 truncate text-slate-100">
          {display || '0'}
        </div>

        {/* Inline Error label */}
        {error && (
          <div class="text-rose-400 text-xs font-semibold h-4 animate-fade-in-up">
            {error}
          </div>
        )}
      </div>

      {/* Button Layout grid */}
      <div class="grid grid-cols-5 gap-2">
        {buttons.flatMap((row, rIdx) => 
          row.map((btn, cIdx) => {
            if (btn === '') return <div key={`${rIdx}-${cIdx}`} class="hidden sm:block"></div>;
            
            // Override actions
            const isAction = ['C', 'DEL', '=', '+', '-', '×', '÷', '^', '%', '!'].includes(btn);
            const isParen = ['sin(', 'cos(', 'tan(', 'log(', 'ln(', 'sqrt(', '(', ')'].includes(btn);
            const isMode = btn === 'deg/rad';

            let label = btn;
            if (btn === 'deg/rad') label = angleMode;

            return (
              <button
                key={`${rIdx}-${cIdx}`}
                type="button"
                onClick={() => {
                  if (isMode) {
                    setAngleMode(prev => prev === 'Deg' ? 'Rad' : 'Deg');
                  } else {
                    handleKey(btn);
                  }
                }}
                class={`py-3 px-1 text-center font-semibold rounded-card transition-all active:scale-95 duration-100 text-xs select-none ${
                  btn === '='
                    ? 'col-span-1 bg-brand-500 hover:bg-brand-600 text-white shadow-premium'
                    : btn === 'C'
                    ? 'bg-rose-50 text-rose-600 hover:bg-rose-100'
                    : btn === 'DEL'
                    ? 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    : isAction
                    ? 'bg-slate-100/70 text-slate-700 hover:bg-slate-200 font-bold'
                    : isParen
                    ? 'bg-brand-50/50 text-brand-700 hover:bg-brand-100/70 font-semibold'
                    : 'bg-white hover:bg-slate-50 border border-slate-100 text-slate-800'
                } ${btn === '0' ? 'col-span-2' : ''}`}
              >
                {label}
              </button>
            );
          })
        )}
      </div>

      <div class="p-3 bg-slate-50 text-[10px] text-slate-400 rounded-card flex gap-1.5 leading-relaxed">
        <HelpCircle class="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" />
        <div>
          Example formulas: <code>sin(45) + cos(45)</code>, <code>5!</code>, <code>2^8</code>. Ensure you close parentheses <code>)</code> correctly. Angles default to Deg (Degrees).
        </div>
      </div>

    </div>
  );
}

export default ScientificCalculator;
