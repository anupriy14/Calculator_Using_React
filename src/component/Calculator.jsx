import React, { useState } from 'react';
import Display from './Display';
import Keypad from './Keypad';

function Calculator() {
  const [display, setDisplay] = useState('0');
  const [prevValue, setPrevValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [shouldReset, setShouldReset] = useState(false);

  const handleKeyPress = (label) => {
    if (['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'].includes(label)) {
      inputNumber(label);
    } else if (label === '.') {
      inputDecimal();
    } else if (['+', '-', '×', '÷'].includes(label)) {
      handleOperator(label);
    } else if (label === '=') {
      handleEquals();
    } else if (label === 'AC') {
      handleClear();
    } else if (label === '±') {
      toggleSign();
    } else if (label === '%') {
      handlePercentage();
    }
  };

  const inputNumber = (num) => {
    if (display === '0' || shouldReset) {
      setDisplay(num);
      setShouldReset(false);
    } else {
      setDisplay(display + num);
    }
  };

  const inputDecimal = () => {
    if (shouldReset) {
      setDisplay('0.');
      setShouldReset(false);
      return;
    }
    if (!display.includes('.')) setDisplay(display + '.');
  };

  const handleOperator = (nextOp) => {
    const current = parseFloat(display);
    if (prevValue === null) {
      setPrevValue(current);
    } else if (operation && !shouldReset) {
      const result = runCalculation(prevValue, current, operation);
      setPrevValue(result);
      setDisplay(String(result));
    }
    setOperation(nextOp);
    setShouldReset(true);
  };

  const runCalculation = (p, c, op) => {
    switch (op) {
      case '+': return p + c;
      case '-': return p - c;
      case '×': return p * c;
      case '÷': return c === 0 ? 'Error' : p / c;
      default: return c;
    }
  };

  const handleEquals = () => {
    if (!operation || prevValue === null) return;
    const current = parseFloat(display);
    const result = runCalculation(prevValue, current, operation);
    setDisplay(String(result));
    setPrevValue(null);
    setOperation(null);
    setShouldReset(true);
  };

  const handleClear = () => {
    setDisplay('0');
    setPrevValue(null);
    setOperation(null);
    setShouldReset(false);
  };

  const toggleSign = () => setDisplay(String(parseFloat(display) * -1));
  const handlePercentage = () => setDisplay(String(parseFloat(display) / 100));

  return (
    <div className="flex items-center justify-center min-h-screen w-full p-4">
      {/* Explicitly sized shell container representing a luxury smartphone hardware outline */}
      <div className="w-[330px] min-h-[540px] bg-black rounded-[45px] p-5 shadow-2xl border-4 border-neutral-800 flex flex-col justify-between items-center overflow-hidden">
        <Display value={display} />
        <Keypad onKeyPress={handleKeyPress} activeOperator={operation} />
      </div>
    </div>
  );
}

export default Calculator;