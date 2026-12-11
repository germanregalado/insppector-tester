import { calculate } from './calculator.js';

const display = document.getElementById('display');
let current = '0';
let previous = null;
let operator = null;

const render = () => { display.textContent = current; };

document.querySelector('.keys').addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  const { num, op, action } = btn.dataset;

  if (num !== undefined) {
    if (num === '.' && current.includes('.')) return;
    current = current === '0' && num !== '.' ? num : current + num;
  } else if (op) {
    if (operator && previous !== null) current = String(calculate(previous, operator, current));
    previous = current; operator = op; current = '0';
  } else if (action === 'equals' && operator) {
    try { current = String(calculate(previous, operator, current)); }
    catch (err) { current = 'Error'; }
    previous = null; operator = null;
  } else if (action === 'clear') {
    current = '0'; previous = null; operator = null;
  } else if (action === 'back') {
    current = current.length > 1 ? current.slice(0, -1) : '0';
  }
  render();
});

render();
