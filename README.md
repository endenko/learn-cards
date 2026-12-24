# 📚 LearnCards — Flash Cards cute

Flash cards cute cho tự học: 3 bộ (Vocab EN↔VI, Frontend Basics, Math Pocket) với flip animation, progress tracking, persistent mastered ids, shuffle.

**0 dependencies, vanilla JS, hand-drawn, localStorage.**

## ✨ Tính năng
- **3 bộ thẻ** built-in (10 thẻ mỗi bộ) — Vocab EN↔VI · Frontend Basics · Math Pocket
- **Flip animation** (CSS 3D) — front/back, góc mặc định front
- **Progress tracking** — mark ✓/✗ cho từng thẻ, progress bar deck, accuracy counter (%)
- **Mastered ids** persist trong localStorage — tiếp tục đúng chỗ lần sau
- **Shuffle deck** — trộn trật tự thẻ
- **Reset progress** (với confirm)
- Keyboard bindings: Space = lật · ←/→ = trước/sau · S = shuffle · M = nhớ · U = chưa nhớ · Esc = thoát
- Stamp feedback (✓ Đã nhớ / ✗ Chưa nhớ) + beep sound

## ⚙️ Cách chạy
Mở `index.html` trực tiếp — không build.

```
index.html · style.css · app.js · utils.js · data.js · tests/utils.test.js
```

## 🧪 Test

```bash
npm test   # node --test tests/
```
10 tests: shuffle · wrapIndex · toggleMark · mastered/unmastered/accuracy · masteredIds · loadMastered · sessionMasteredSet · sessionAccuracy · clampIndex · percentOf

## ✅ Kiểm thử headless (Playwright)
- Deck select render (3 bộ + nút CTA) ✓
- Click deck → session screen ✓ front "Hello" → hint ✓
- Space flip → back "Xin chào" ✓
- ArrowRight → next card ✓
- m (mark mastered) → counter=1 ✓ stamp ✓ render updated ✓
- s (shuffle) → order 10 cards ✓
- Esc → deck select ✓ persisted mastered 1/10 ✓
- 0 errors in all flows
