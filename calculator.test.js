import { test } from 'node:test';
import assert from 'node:assert/strict';
import { calculate } from './calculator.js';

test('suma', () => assert.equal(calculate(2, '+', 3), 5));
test('resta', () => assert.equal(calculate(10, '-', 4), 6));
test('multiplicación', () => assert.equal(calculate(6, '*', 7), 42));
test('división', () => assert.equal(calculate(9, '/', 3), 3));
test('porcentaje', () => assert.equal(calculate(200, '%', 15), 30));
test('decimales sin error de coma flotante', () => assert.equal(calculate(0.1, '+', 0.2), 0.3));
test('dividir entre cero lanza error', () => assert.throws(() => calculate(1, '/', 0)));
