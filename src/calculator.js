export function createCalculator() {
  let display = '0';
  let storedValue = null;
  let operator = null;
  let waitingForOperand = false;

  function inputDigit(digit) {
    if (waitingForOperand) {
      display = digit;
      waitingForOperand = false;
    } else {
      display = display === '0' ? digit : display + digit;
    }
  }

  function inputDecimal() {
    if (waitingForOperand) {
      display = '0.';
      waitingForOperand = false;
    } else if (!display.includes('.')) {
      display += '.';
    }
  }

  function clear() {
    display = '0';
    storedValue = null;
    operator = null;
    waitingForOperand = false;
  }

  function toggleSign() {
    if (display !== '0') display = display.startsWith('-') ? display.slice(1) : `-${display}`;
  }

  function percent() {
    display = String(Number(display) / 100);
  }

  function calculate(left, right, operation) {
    if (operation === '+') return left + right;
    if (operation === '−') return left - right;
    if (operation === '×') return left * right;
    if (operation === '÷') return right === 0 ? null : left / right;
    return right;
  }

  function equals() {
    if (operator === null || storedValue === null) return;
    const result = calculate(storedValue, Number(display), operator);
    display = result === null ? 'Error' : String(result);
    storedValue = null;
    operator = null;
    waitingForOperand = true;
  }

  function chooseOperator(nextOperator) {
    if (display === 'Error') clear();
    const value = Number(display);
    if (storedValue !== null && operator !== null && !waitingForOperand) {
      const result = calculate(storedValue, value, operator);
      storedValue = result;
      display = result === null ? 'Error' : String(result);
    } else {
      storedValue = value;
    }
    operator = nextOperator;
    waitingForOperand = true;
  }

  return {
    press(key) {
      if (/^\d$/.test(key)) inputDigit(key);
      else if (key === '.') inputDecimal();
      else if (key === 'AC') clear();
      else if (key === '+/−') toggleSign();
      else if (key === '%') percent();
      else if (['+', '−', '×', '÷'].includes(key)) chooseOperator(key);
      else if (key === '=') equals();
      return display;
    },
    get display() {
      return display;
    }
  };
}
