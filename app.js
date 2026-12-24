// LearnCards — app logic (ES module)
import { DECKS, getDeck } from './data.js';
import {
  shuffle, wrapIndex, toggleMark, masteredIds, accuracy,
  sessionAccuracy, loadMastered, saveMastered, clampIndex, percentOf,
} from './utils.js';

// ---------- state ----------
let deck = null;                       // active deck object
let deckIndex = 0;                     // deck selected
let currentOrder = [];                 // array of card indices in display order
let currentIndex = 0;
let flipped = false;
let marks = {};                        // { cardId: 'mastered'|'unmastered' } — session
let masteredPersisted = [];           // ids persisted
let stampTimer = null;
let toastTimer = null;

// ---------- dom ----------
const deckScreen = document.getElementById('deck-screen');
const sessionScreen = document.getElementById('session-screen');
const deckGrid = document.getElementById('deck-grid');
const flipCard = document.getElementById('flip-card');
const flipInner = document.getElementById('flip-inner');
const frontText = document.getElementById('flip-front-text');
const backText = document.getElementById('flip-back-text');
const frontKicker = document.querySelector('#flip-front .flip-kicker');
const hintEl = document.getElementById('flip-hint');
const sessionDeck = document.getElementById('session-deck');
const sessionProgress = document.getElementById('session-progress');
const progressFill = document.getElementById('deck-progress');
const stamp = document.getElementById('mark-stamp');
const statCurrent = document.getElementById('stat-current');
const statMastered = document.getElementById('stat-mastered');
const statUnmastered = document.getElementById('stat-unmastered');
const statAccuracy = document.getElementById('stat-accuracy');
const toastEl = document.getElementById('toast');

// ---------- helpers ----------
function $(id) { return document.getElementById(id); }

function toast(msg, ms = 2200) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), ms);
}

function showStamp(kind, text) {
  stamp.textContent = text;
  stamp.className = 'stamp show ' + kind;
  clearTimeout(stampTimer);
  stampTimer = setTimeout(() => stamp.classList.remove('show'), 900);
}

function deckMasteredCount() {
  const set = new Set([...masteredPersisted, ...Object.keys(marks).filter((k) => marks[k] === 'mastered')]);
  return set.size;
}

function cardKey(deckId, idx) { return `${deckId}:${idx}`; }

// ---------- render ----------
function renderDeckSelect() {
  deckGrid.innerHTML = '';
  DECKS.forEach((d, i) => {
    const persisted = loadMastered(localStorage, d.id);
    const count = persisted.length;
    const total = d.cards.length;
    const pct = percentOf(count, total);
    const el = document.createElement('div');
    el.className = 'deck-card';
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.innerHTML = `
      <div class="deck-emoji">${d.emoji}</div>
      <div class="deck-name">${d.name}</div>
      <div class="deck-sub">${d.subtitle}</div>
      <div class="deck-stat"><span>📖 ${total} thẻ</span><span>✓ ${count}/${total}</span></div>
      <div class="deck-bar"><div class="deck-bar-fill" style="width:${pct}%"></div></div>
      <div class="deck-cta">Bắt đầu →</div>
    `;
    el.addEventListener('click', () => openDeck(d.id));
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDeck(d.id); } });
    deckGrid.appendChild(el);
  });
}

function render() {
  if (!deck) return;
  const total = deck.cards.length;
  const card = deck.cards[currentOrder[currentIndex]];
  const key = cardKey(deck.id, currentOrder[currentIndex]);
  const mark = marks[key];

  frontText.textContent = card.front;
  backText.textContent = card.back;
  hintEl.textContent = card.hint || '';
  sessionDeck.textContent = `${deck.emoji} ${deck.name}`;
  sessionProgress.textContent = `Thẻ ${currentIndex + 1}/${total}`;
  progressFill.style.width = String(percentOf(currentIndex + 1, total)) + '%';
  statCurrent.textContent = String(currentIndex + 1);
  statMastered.textContent = String(deckMasteredCount());
  statUnmastered.textContent = String(Object.values(marks).filter((v) => v === 'unmastered').length);
  statAccuracy.textContent = String(sessionAccuracy(marks, masteredPersisted)) + '%';

  flipCard.classList.toggle('is-flipped', flipped);
  flipCard.classList.toggle('mastered', mark === 'mastered');
  flipCard.classList.toggle('unmastered', mark === 'unmastered');

  // badge label
  sessionProgress.textContent = `Thẻ ${currentIndex + 1}/${total} · ${flipped ? 'mặt sau' : 'mặt trước'}`;
}

// ---------- navigation ----------
function nextCard() {
  flipped = false;
  currentIndex = wrapIndex(currentIndex + 1, currentOrder.length);
  render();
}
function prevCard() {
  flipped = false;
  currentIndex = wrapIndex(currentIndex - 1, currentOrder.length);
  render();
}
function toggleFlip() {
  flipped = !flipped;
  render();
}
function doShuffle() {
  currentOrder = shuffle(currentOrder);
  currentIndex = 0;
  flipped = false;
  render();
  toast('🔀 Đã shuffle deck');
}

function markCurrent(kind) {
  if (!deck) return;
  const key = cardKey(deck.id, currentOrder[currentIndex]);
  marks = toggleMark(marks, key);
  // persist mastered ids
  const masteredNow = masteredIds(marks);
  masteredPersisted = [...new Set([...masteredPersisted, ...masteredNow])];
  saveMastered(localStorage, deck.id, masteredPersisted);

  if (kind === 'mastered') {
    showStamp('mastered', '✓ Đã nhớ');
    beep(720, 180);
  } else {
    showStamp('unmastered', '✗ Chưa nhớ');
    beep(280, 260);
  }
  render();
}

function resetDeck() {
  if (!deck) return;
  const ok = window.confirm('Reset tiến độ của bộ "' + deck.name + '"? Thao tác này KHÔNG thể hoàn tác.');
  if (!ok) return;
  masteredPersisted = [];
  marks = {};
  saveMastered(localStorage, deck.id, []);
  currentIndex = 0;
  flipped = false;
  toast('🧹 Đã reset tiến độ bộ');
  render();
}

// ---------- screens ----------
function openDeck(deckId) {
  deck = getDeck(deckId);
  if (!deck) return;
  deckIndex = DECKS.findIndex((d) => d.id === deck.id);
  masteredPersisted = loadMastered(localStorage, deck.id);
  marks = {};
  currentOrder = deck.cards.map((_, i) => i);
  currentIndex = 0;
  flipped = false;
  deckScreen.classList.add('hidden');
  sessionScreen.classList.remove('hidden');
  render();
}

function closeDeck() {
  deck = null;
  deckScreen.classList.remove('hidden');
  sessionScreen.classList.add('hidden');
  renderDeckSelect();
}

// ---------- sound ----------
let audioCtx = null;
function beep(freq, durMs) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const t0 = audioCtx.currentTime;
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = 'sine';
    o.frequency.value = freq;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.18, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + durMs / 1000);
    o.connect(g); g.connect(audioCtx.destination);
    o.start(t0); o.stop(t0 + durMs / 1000 + 0.05);
  } catch { }
}

// ---------- wiring ----------
$('btn-quit').addEventListener('click', closeDeck);
$('btn-prev').addEventListener('click', prevCard);
$('btn-next').addEventListener('click', nextCard);
$('btn-flip').addEventListener('click', toggleFlip);
$('btn-shuf').addEventListener('click', doShuffle);
$('btn-mark-mastered').addEventListener('click', () => markCurrent('mastered'));
$('btn-mark-unmastered').addEventListener('click', () => markCurrent('unmastered'));
$('btn-reset').addEventListener('click', resetDeck);
flipCard.addEventListener('click', toggleFlip);

window.addEventListener('keydown', (e) => {
  if (deckScreen.classList.contains('hidden') === false) {
    // deck select — nothing to do here (deck cards handle Enter/Space)
    return;
  }
  const k = e.key.toLowerCase();
  if (k === ' ' || k === 'enter') { e.preventDefault(); toggleFlip(); }
  else if (k === 'arrowright') { e.preventDefault(); nextCard(); }
  else if (k === 'arrowleft') { e.preventDefault(); prevCard(); }
  else if (k === 's') { e.preventDefault(); doShuffle(); }
  else if (k === 'm') { e.preventDefault(); markCurrent('mastered'); }
  else if (k === 'u') { e.preventDefault(); markCurrent('unmastered'); }
  else if (k === 'escape') { e.preventDefault(); closeDeck(); }
});

// ---------- boot ----------
renderDeckSelect();

// debug hook for QA
window.LEARN = window.LEARN || {};
window.LEARN._debug = () => ({
  deckId: deck ? deck.id : null,
  deckName: deck ? deck.name : null,
  totalCards: deck ? deck.cards.length : 0,
  currentIndex,
  currentCard: deck ? deck.cards[currentOrder[currentIndex]] : null,
  flipped,
  mastered: deck ? deckMasteredCount() : 0,
  unmastered: Object.values(marks).filter((v) => v === 'unmastered').length,
  marks: { ...marks },
  order: [...currentOrder],
});
