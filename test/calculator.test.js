import test from 'node:test';
import assert from 'node:assert/strict';
import { createCalculator } from '../src/calculator.js';

test('adds two numbers', () => {
  const calculator = createCalculator();
  calculator.press('4'); calculator.press('+'); calculator.press('8'); calculator.press('=');
  assert.equal(calculator.display, '12');
});

test('supports chained operations and decimals', () => {
  const calculator = createCalculator();
  for (const key of ['1', '.', '5', '×', '2', '+', '3', '=']) calculator.press(key);
  assert.equal(calculator.display, '6');
});

test('shows an error for division by zero and can reset', () => {
  const calculator = createCalculator();
  for (const key of ['9', '÷', '0', '=']) calculator.press(key);
  assert.equal(calculator.display, 'Error');
  calculator.press('AC');
  assert.equal(calculator.display, '0');
});
