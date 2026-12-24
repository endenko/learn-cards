// LearnCards — pure helpers (node:test-compatible)

export function shuffle(arr, rng = Math.random) {
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function wrapIndex(i, len) {
  if (len <= 0) return 0;
  return ((i % len) + len) % len;
}

export function toggleMark(marks, id) {
  // 'mastered' -> 'unmastered' -> none -> 'mastered'
  const cur = marks[id] || null;
  const out = { ...marks };
  if (cur === null) out[id] = 'mastered';
  else if (cur === 'mastered') out[id] = 'unmastered';
  else delete out[id];
  return out;
}

export function masteredCards(marks) {
  return Object.values(marks).filter((v) => v === 'mastered').length;
}

export function unmasteredCards(marks) {
  return Object.values(marks).filter((v) => v === 'unmastered').length;
}

export function accuracy(marks) {
  const m = masteredCards(marks);
  const u = unmasteredCards(marks);
  const total = m + u;
  if (total === 0) return 0;
  return Math.round((m / total) * 100);
}

export function masteredIds(marks) {
  return Object.keys(marks).filter((k) => marks[k] === 'mastered');
}

export function loadMastered(storage, deckId) {
  try {
    const raw = storage.getItem('learn-cards:mastered:' + deckId);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const unique = [...new Set(parsed.map(String).filter(Boolean))];
    return unique;
  } catch { return []; }
}

export function saveMastered(storage, deckId, ids) {
  try { storage.setItem('learn-cards:mastered:' + deckId, JSON.stringify([...new Set(ids)])); } catch { }
}

// marks (per card this session) kept separate from persisted mastered ids
export function sessionMasteredSet(masteredPersisted, sessionMarks) {
  // union: persisted-mastered + current 'mastered' marks
  return new Set([...masteredPersisted, ...Object.keys(sessionMarks).filter((k) => sessionMarks[k] === 'mastered')]);
}

export function sessionAccuracy(sessionMarks, masteredPersisted) {
  // accuracy = mastered / (mastered + unmastered, including persisted)
  const totalMastered = new Set([...masteredPersisted, ...Object.keys(sessionMarks).filter((k) => sessionMarks[k] === 'mastered')]).size;
  const unmastered = Object.values(sessionMarks).filter((v) => v === 'unmastered').length;
  const total = totalMastered + unmastered;
  if (total === 0) return 0;
  return Math.round((totalMastered / total) * 100);
}

export function clampIndex(i, len) {
  return Math.min(Math.max(i, 0), len - 1);
}

export function percentOf(numerator, denominator) {
  if (!denominator || denominator <= 0 || !Number.isFinite(denominator)) return 0;
  return Math.max(0, Math.min(100, Math.round((numerator / denominator) * 100)));
}
