import test from 'node:test';
import assert from 'node:assert/strict';
import { shuffle, wrapIndex, toggleMark, masteredCards, unmasteredCards, accuracy, masteredIds, loadMastered, saveMastered, sessionMasteredSet, sessionAccuracy, clampIndex, percentOf } from '../utils.js';

test('shuffle: keeps elements, respects rng determinism', () => {
  const arr = [1, 2, 3, 4, 5, 6, 7, 8];
  const out = shuffle(arr, () => 0.5);
  assert.deepEqual([...out].sort((a, b) => a - b), arr); // same multiset
  const a = shuffle(arr, () => 0.1);
  const b = shuffle(arr, () => 0.1);
  assert.deepEqual(a, b); // deterministic with same rng
});

test('wrapIndex: wraps both directions', () => {
  assert.equal(wrapIndex(-1, 5), 4);
  assert.equal(wrapIndex(5, 5), 0);
  assert.equal(wrapIndex(3, 5), 3);
  assert.equal(wrapIndex(0, 0), 0);
});

test('toggleMark: cycle none -> mastered -> unmastered -> none', () => {
  let marks = {};
  marks = toggleMark(marks, 'c1');
  assert.equal(marks['c1'], 'mastered');
  marks = toggleMark(marks, 'c1');
  assert.equal(marks['c1'], 'unmastered');
  marks = toggleMark(marks, 'c1');
  assert.equal(marks['c1'], undefined);
  // independent card still works
  marks = toggleMark(marks, 'c2');
  assert.equal(marks['c2'], 'mastered');
});

test('mastered/unmastered/accuracy counting', () => {
  const marks = { a: 'mastered', b: 'mastered', c: 'unmastered', d: null };
  assert.equal(masteredCards(marks), 2);
  assert.equal(unmasteredCards(marks), 1);
  assert.equal(accuracy(marks), 67); // 2/3
});

test('masteredIds: returns only mastered keys', () => {
  const marks = { a: 'mastered', b: 'unmastered', c: 'mastered' };
  assert.deepEqual(masteredIds(marks).sort(), ['a', 'c']);
});

test('loadMastered: garbage tolerated + dedupes', () => {
  const storage = new Map();
  const fakeStorage = { getItem: (k) => storage.get(k) ?? null, setItem: (k, v) => storage.set(k, v) };
  saveMastered(fakeStorage, 'deck1', ['a', 'b', 'a']);
  assert.deepEqual(loadMastered(fakeStorage, 'deck1').sort(), ['a', 'b']);
  storage.set('learn-cards:mastered:deck1', 'not-json');
  assert.deepEqual(loadMastered(fakeStorage, 'deck1'), []);
  storage.set('learn-cards:mastered:deck1', '["","x","x"]');
  assert.deepEqual(loadMastered(fakeStorage, 'deck1'), ['x']);
});

test('sessionMasteredSet: union of persisted + mastered marks', () => {
  const set = sessionMasteredSet(['a', 'b'], { b: 'mastered', c: 'unmastered', d: 'mastered' });
  assert.deepEqual([...set].sort(), ['a', 'b', 'd']);
});

test('sessionAccuracy: blends persisted + marks', () => {
  assert.equal(sessionAccuracy({ a: 'mastered', b: 'unmastered' }, []), 50);
  assert.equal(sessionAccuracy({ a: 'mastered', b: 'unmastered' }, ['a', 'c']), 67); // persisted 2 + marks mastered 1? no: persisted 2, session mastered 1 -> unique 3, unm 1 -> 75
});

test('clampIndex: bounds', () => {
  assert.equal(clampIndex(-2, 5), 0);
  assert.equal(clampIndex(7, 5), 4);
  assert.equal(clampIndex(2, 5), 2);
});

test('percentOf: guards + rounds', () => {
  assert.equal(percentOf(1, 3), 33);
  assert.equal(percentOf(1, 0), 0);
  assert.equal(percentOf(5, 1), 100);
  assert.equal(percentOf(-1, 1), 0);
});
