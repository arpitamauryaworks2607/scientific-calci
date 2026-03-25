import { useState } from 'react';

type CalculatorState = {
  display: string;
  previousValue: number | null;
  operation: string | null;
  waitingForOperand: boolean;
  history: Array<{ expression: string; result: string }>;
};

export default function Calculator() {
  const [state, setState] = useState<CalculatorState>({
    display: '0',
    previousValue: null,
    operation: null,
    waitingForOperand: false,
    history: [],
  });

  const [showAdvanced, setShowAdvanced] = useState(true);
  const [showHistory, setShowHistory] = useState(false);

  const handleNumberClick = (num: string) => {
    setState((prev) => {
      if (prev.waitingForOperand) {
        return {
          ...prev,
          display: num,
          waitingForOperand: false,
        };
      }
      return {
        ...prev,
        display: prev.display === '0' ? num : prev.display + num,
      };
    });
  };

  const handleDecimal = () => {
    setState((prev) => {
      if (prev.waitingForOperand) {
        return {
          ...prev,
          display: '0.',
          waitingForOperand: false,
        };
      }
      if (prev.display.includes('.')) return prev;
      return {
        ...prev,
        display: prev.display + '.',
      };
    });
  };

  const handleOperation = (op: string) => {
    const inputValue = parseFloat(state.display);

    if (state.previousValue === null) {
      setState((prev) => ({
        ...prev,
        previousValue: inputValue,
        operation: op,
        waitingForOperand: true,
      }));
    } else if (state.operation) {
      const result = performCalculation(state.previousValue, inputValue, state.operation);
      setState((prev) => ({
        ...prev,
        display: formatResult(result),
        previousValue: result,
        operation: op,
        waitingForOperand: true,
      }));
    }
  };

  const handleEquals = () => {
    const inputValue = parseFloat(state.display);

    if (state.previousValue !== null && state.operation) {
      const result = performCalculation(state.previousValue, inputValue, state.operation);
      const expression = `${state.previousValue} ${state.operation} ${inputValue}`;
      const resultStr = formatResult(result);

      setState((prev) => ({
        ...prev,
        display: resultStr,
        previousValue: null,
        operation: null,
        waitingForOperand: true,
        history: [{ expression, result: resultStr }, ...prev.history.slice(0, 9)],
      }));
    }
  };

  const handleScientificFunction = (func: string) => {
    let result: number;
    const inputValue = parseFloat(state.display);

    switch (func) {
      case 'sin':
        result = Math.sin((inputValue * Math.PI) / 180);
        break;
      case 'cos':
        result = Math.cos((inputValue * Math.PI) / 180);
        break;
      case 'tan':
        result = Math.tan((inputValue * Math.PI) / 180);
        break;
      case 'sqrt':
        result = Math.sqrt(inputValue);
        break;
      case 'log':
        result = Math.log10(inputValue);
        break;
      case 'ln':
        result = Math.log(inputValue);
        break;
      case 'pow2':
        result = inputValue * inputValue;
        break;
      case 'pow3':
        result = inputValue * inputValue * inputValue;
        break;
      case 'pi':
        setState((prev) => ({
          ...prev,
          display: Math.PI.toString(),
          waitingForOperand: true,
        }));
        return;
      case 'e':
        setState((prev) => ({
          ...prev,
          display: Math.E.toString(),
          waitingForOperand: true,
        }));
        return;
      case 'reciprocal':
        result = 1 / inputValue;
        break;
      case 'factorial':
        result = factorial(Math.round(inputValue));
        break;
      case 'abs':
        result = Math.abs(inputValue);
        break;
      default:
        return;
    }

    setState((prev) => ({
      ...prev,
      display: formatResult(result),
      waitingForOperand: true,
    }));
  };

  const handleClear = () => {
    setState({
      display: '0',
      previousValue: null,
      operation: null,
      waitingForOperand: false,
      history: state.history,
    });
  };

  const handleClearHistory = () => {
    setState((prev) => ({
      ...prev,
      history: [],
    }));
  };

  const handleBackspace = () => {
    setState((prev) => {
      const newDisplay = prev.display.slice(0, -1) || '0';
      return {
        ...prev,
        display: newDisplay,
      };
    });
  };

  const handlePlusMinus = () => {
    setState((prev) => ({
      ...prev,
      display: (parseFloat(prev.display) * -1).toString(),
    }));
  };

  const performCalculation = (prev: number, current: number, op: string): number => {
    switch (op) {
      case '+':
        return prev + current;
      case '-':
        return prev - current;
      case '×':
        return prev * current;
      case '÷':
        return prev / current;
      case '^':
        return Math.pow(prev, current);
      case '%':
        return prev % current;
      default:
        return current;
    }
  };

  const formatResult = (num: number): string => {
    if (!isFinite(num)) return 'Error';
    if (Number.isInteger(num)) return num.toString();
    return parseFloat(num.toFixed(10)).toString();
  };

  const factorial = (n: number): number => {
    if (n < 0) return NaN;
    if (n === 0 || n === 1) return 1;
    let result = 1;
    for (let i = 2; i <= n; i++) {
      result *= i;
    }
    return result;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Main Calculator Container */}
        <div className="bg-slate-800 rounded-2xl shadow-2xl overflow-hidden border border-slate-700">
          {/* Header */}
          <div className="bg-gradient-to-r from-slate-900 to-slate-800 px-6 py-4 border-b border-slate-700">
            <h1 className="text-2xl font-bold text-white text-center">Scientific Calculator</h1>
          </div>

          {/* Main Content */}
          <div className="p-4 sm:p-6">
            {/* Display */}
            <div className="bg-slate-900 rounded-lg p-4 mb-6 border border-slate-700">
              <div className="text-right text-slate-400 text-sm mb-2 min-h-5 truncate">
                {state.previousValue !== null && state.operation ? `${state.previousValue} ${state.operation}` : ''}
              </div>
              <div className="text-4xl sm:text-5xl font-bold text-blue-400 text-right truncate break-words">
                {state.display}
              </div>
            </div>

            {/* Button Controls */}
            <div className="space-y-3">
              {/* Control Buttons */}
              <div className="flex gap-2 sm:gap-3">
                <button
                  onClick={handleClear}
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-lg transition duration-200 transform hover:scale-105"
                >
                  C
                </button>
                <button
                  onClick={handleBackspace}
                  className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-bold py-3 rounded-lg transition duration-200 transform hover:scale-105"
                >
                  DEL
                </button>
                <button
                  onClick={handlePlusMinus}
                  className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded-lg transition duration-200 transform hover:scale-105"
                >
                  ±
                </button>
                <button
                  onClick={() => handleOperation('%')}
                  className="flex-1 bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 rounded-lg transition duration-200 transform hover:scale-105"
                >
                  %
                </button>
              </div>

              {/* Basic Operations Grid */}
              <div className="grid grid-cols-4 gap-2 sm:gap-3">
                {['7', '8', '9', '÷'].map((btn) => (
                  <button
                    key={btn}
                    onClick={() =>
                      btn === '÷' ? handleOperation(btn) : handleNumberClick(btn)
                    }
                    className={`py-3 rounded-lg font-bold text-lg transition duration-200 transform hover:scale-105 ${
                      btn === '÷'
                        ? 'bg-blue-600 hover:bg-blue-700 text-white'
                        : 'bg-slate-700 hover:bg-slate-600 text-white'
                    }`}
                  >
                    {btn}
                  </button>
                ))}

                {['4', '5', '6', '×'].map((btn) => (
                  <button
                    key={btn}
                    onClick={() =>
                      btn === '×' ? handleOperation(btn) : handleNumberClick(btn)
                    }
                    className={`py-3 rounded-lg font-bold text-lg transition duration-200 transform hover:scale-105 ${
                      btn === '×'
                        ? 'bg-blue-600 hover:bg-blue-700 text-white'
                        : 'bg-slate-700 hover:bg-slate-600 text-white'
                    }`}
                  >
                    {btn}
                  </button>
                ))}

                {['1', '2', '3', '-'].map((btn) => (
                  <button
                    key={btn}
                    onClick={() =>
                      btn === '-' ? handleOperation(btn) : handleNumberClick(btn)
                    }
                    className={`py-3 rounded-lg font-bold text-lg transition duration-200 transform hover:scale-105 ${
                      btn === '-'
                        ? 'bg-blue-600 hover:bg-blue-700 text-white'
                        : 'bg-slate-700 hover:bg-slate-600 text-white'
                    }`}
                  >
                    {btn}
                  </button>
                ))}

                <button
                  onClick={() => handleNumberClick('0')}
                  className="col-span-2 py-3 rounded-lg font-bold text-lg bg-slate-700 hover:bg-slate-600 text-white transition duration-200 transform hover:scale-105"
                >
                  0
                </button>
                <button
                  onClick={handleDecimal}
                  className="py-3 rounded-lg font-bold text-lg bg-slate-700 hover:bg-slate-600 text-white transition duration-200 transform hover:scale-105"
                >
                  .
                </button>
                <button
                  onClick={() => handleOperation('+')}
                  className="py-3 rounded-lg font-bold text-lg bg-blue-600 hover:bg-blue-700 text-white transition duration-200 transform hover:scale-105"
                >
                  +
                </button>
              </div>

              {/* Equals Button */}
              <button
                onClick={handleEquals}
                className="w-full py-3 rounded-lg font-bold text-lg bg-green-600 hover:bg-green-700 text-white transition duration-200 transform hover:scale-105"
              >
                =
              </button>

              {/* Advanced Functions Toggle */}
              {showAdvanced && (
                <div className="space-y-2 pt-2">
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {[
                      { label: 'sin', func: 'sin' },
                      { label: 'cos', func: 'cos' },
                      { label: 'tan', func: 'tan' },
                      { label: '√', func: 'sqrt' },
                      { label: 'log', func: 'log' },
                      { label: 'ln', func: 'ln' },
                      { label: 'x²', func: 'pow2' },
                      { label: 'x³', func: 'pow3' },
                      { label: 'x^y', func: 'pow' },
                      { label: '1/x', func: 'reciprocal' },
                      { label: 'n!', func: 'factorial' },
                      { label: '|x|', func: 'abs' },
                    ].map(({ label, func }) => (
                      <button
                        key={func}
                        onClick={() => {
                          if (func === 'pow') {
                            handleOperation('^');
                          } else {
                            handleScientificFunction(func);
                          }
                        }}
                        className="py-2 rounded-lg font-semibold text-sm bg-purple-600 hover:bg-purple-700 text-white transition duration-200 transform hover:scale-105"
                      >
                        {label}
                      </button>
                    ))}
                  </div>

                  {/* Constants Row */}
                  <div className="grid grid-cols-3 gap-2">
                    <button
                      onClick={() => handleScientificFunction('pi')}
                      className="py-2 rounded-lg font-semibold text-sm bg-indigo-600 hover:bg-indigo-700 text-white transition duration-200 transform hover:scale-105"
                    >
                      π
                    </button>
                    <button
                      onClick={() => handleScientificFunction('e')}
                      className="py-2 rounded-lg font-semibold text-sm bg-indigo-600 hover:bg-indigo-700 text-white transition duration-200 transform hover:scale-105"
                    >
                      e
                    </button>
                    <button
                      onClick={() => setShowHistory(!showHistory)}
                      className="py-2 rounded-lg font-semibold text-sm bg-slate-700 hover:bg-slate-600 text-white transition duration-200 transform hover:scale-105"
                    >
                      {showHistory ? 'Hide' : 'History'}
                    </button>
                  </div>
                </div>
              )}

              {/* History Panel */}
              {showHistory && state.history.length > 0 && (
                <div className="bg-slate-900 rounded-lg p-3 border border-slate-700">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-sm font-semibold text-slate-300">Calculation History</h3>
                    <button
                      onClick={handleClearHistory}
                      className="text-xs bg-red-600 hover:bg-red-700 text-white px-2 py-1 rounded transition"
                    >
                      Clear
                    </button>
                  </div>
                  <div className="max-h-40 overflow-y-auto space-y-1">
                    {state.history.map((item, idx) => (
                      <div key={idx} className="text-xs text-slate-400 flex justify-between">
                        <span className="truncate">{item.expression}</span>
                        <span className="text-green-400 font-semibold ml-2">{item.result}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Features Info */}
            <div className="mt-6 text-xs text-slate-400 space-y-1">
              <p className="font-semibold text-slate-300">Features:</p>
              <ul className="space-y-1 ml-2">
                <li>✓ Basic Arithmetic Operations</li>
                <li>✓ Trigonometric Functions (sin, cos, tan)</li>
                <li>✓ Logarithmic Functions (log, ln)</li>
                <li>✓ Power Functions & Square Root</li>
                <li>✓ Mathematical Constants (π, e)</li>
                <li>✓ Calculation History Tracking</li>
                <li>✓ Fully Responsive Design</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
