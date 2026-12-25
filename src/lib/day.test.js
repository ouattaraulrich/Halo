import assert from 'node:assert/strict';
import test from 'node:test';
import { MOMENTS, timeAt } from './day.js';

test('the clock rests on each moment and never runs backwards', () => {
  MOMENTS.forEach(({ time }, i) => assert.equal(timeAt((i + 0.5) / MOMENTS.length), time));
  assert.equal(timeAt(0), MOMENTS[0].time);
  assert.equal(timeAt(1), MOMENTS.at(-1).time);
  const times = Array.from({ length: 201 }, (_, i) => timeAt(i / 200));
  assert.deepEqual(times, [...times].sort());
});
