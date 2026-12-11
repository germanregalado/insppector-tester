// Lógica pura de la calculadora: sin DOM, para poder probarla con Node.

export function add(a, b) { return a + b; }
export function subtract(a, b) { return a - b; }
export function multiply(a, b) { return a * b; }
export function divide(a, b) {
  if (b === 0) throw new Error('No se puede dividir entre cero');
  return a / b;
}
export function percent(a, b) { return (a * b) / 100; }

const OPS = { '+': add, '-': subtract, '*': multiply, '/': divide, '%': percent };

export function calculate(a, op, b) {
  const fn = OPS[op];
  if (!fn) throw new Error(`Operación desconocida: ${op}`);
  // Redondeo para evitar cosas como 0.1 + 0.2 = 0.30000000000000004
  return Math.round(fn(Number(a), Number(b)) * 1e10) / 1e10;
}
