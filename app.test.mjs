import assert from 'node:assert/strict';
import { windowSlots, ranges } from './app.mjs';
const first = windowSlots('2026-11-15', 'America/New_York', '09:00', '17:00');
const second = windowSlots('2026-11-15', 'Europe/Paris', '09:00', '17:00');
assert.deepEqual(ranges(first.map((value, i) => value && second[i])), [[840, 960]]);
assert.deepEqual(ranges(windowSlots('2026-07-15', 'America/New_York', '09:00', '17:00')), [[780, 1260]]);
assert.deepEqual(ranges(windowSlots('2026-11-15', 'UTC', '22:00', '02:00')), [[0, 120], [1320, 1440]]);
assert.deepEqual(ranges(windowSlots('2026-11-15', 'Asia/Kathmandu', '09:00', '10:00')), [[195, 255]]);
