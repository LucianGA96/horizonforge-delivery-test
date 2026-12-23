import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatDuration } from './duration.mjs';

test('writes a duration in words and leaves out zero units', () => {
  const cases = [
    [0, '0 s'],
    [1, '1 s'],
    [59, '59 s'],
    [60, '1 min'],
    [3600, '1 h'],
    [3601, '1 h 1 s'],
    [3661, '1 h 1 min 1 s'],
    [3900, '1 h 5 min'],
    [86399, '23 h 59 min 59 s'],
    [86400, '1 d'],
    [90061, '1 d 1 h 1 min 1 s'],
    [31536000, '365 d'],
  ];
  for (const [seconds, text] of cases) {
    assert.equal(formatDuration(seconds), text, `for ${seconds}`);
  }
});

test('throws a RangeError for anything but a whole number from 0 up', () => {
  const values = [-1, 1.5, NaN, Infinity, -Infinity, '60', '', null, undefined, true, 60n, {}, []];
  for (const value of values) {
    assert.throws(() => formatDuration(value), RangeError, `for ${String(value)}`);
  }
});
