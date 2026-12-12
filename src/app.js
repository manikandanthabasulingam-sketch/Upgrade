import { createCalculator } from './calculator.js';

const calculator = createCalculator();
const display = document.querySelector('[data-display]');
const keys = document.querySelector('[data-keys]');

function updateDisplay() {
  display.textContent = calculator.display;
  display.setAttribute('aria-label', `Calculator display: ${calculator.display}`);
}

keys.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  calculator.press(button.dataset.key);
  updateDisplay();
});

document.addEventListener('keydown', (event) => {
  const keyMap = { '/': '÷', '*': '×', '-': '−', Enter: '=', Escape: 'AC' };
  const key = keyMap[event.key] ?? event.key;
  if (/^\d$/.test(key) || ['.', '+', '−', '×', '÷', '=', 'AC', '%'].includes(key)) {
    event.preventDefault();
    calculator.press(key);
    updateDisplay();
  }
});

updateDisplay();
