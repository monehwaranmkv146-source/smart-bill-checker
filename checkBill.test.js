import test from 'node:test';
import assert from 'node:assert/strict';
import { checkBill } from './src/checkBill.js';
import { SAMPLES } from './src/samples.js';

test('finds all five mistakes', () => {
  const r = checkBill(SAMPLES[0]());
  assert.deepEqual(r.issues.map(x => x.type), ['math', 'dup', 'svc', 'gst', 'total']);
  assert.equal(r.fair, 672);
  assert.equal(r.over, 188);
});
test('finds only the service charge', () => {
  const r = checkBill(SAMPLES[1]());
  assert.deepEqual(r.issues.map(x => x.type), ['svc']);
  assert.equal(r.over, 92);
});
test('passes a correct bill', () => assert.equal(checkBill(SAMPLES[2]()).issues.length, 0));
