// Motion Prompt #129 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#129
//
// Text scramble / テキストスクランブル
// Pack: motion2 (Motion graphics moves, part 2) · element 09 · Category: Text & shapes
// What happens: Random characters keep changing, then lock into the right word from left to right.
// Motion spec:
//   - "HELLO" in the first 2.35 s, "WORLD" in the second. Five monospaced letters (92 px).
//   - Unsettled slots show random characters from A–Z (without I and O), 0–9 and #$%&@?, changing 76 times per 4.7 s (about every 0.062 s), mint at 75% opacity.
//   - Slots lock from left to right: slot i at 0.45 + 0.18i s (the last at 1.17 s). A newly locked letter is yellow for 0.22 s, then white, settling with scale 1 + 0.2·e^(−14t).
//   - From 1.85 s the slots return to random from right to left (slot i at 1.85 + 0.08 × (4 − i) s).
//   - A bar under each slot: blue when locked, yellow for the next one to lock, navy otherwise.
// When to use it: Use it to bring in a headline, a number or a code name with a decoding, hacker or tech feel.
// Tags: text-scramble, scramble, decode, shuffle, random, text, hacker
// Size: 539x208 px · Cycle: 4.7 s
// Needs: kit motion2 -> https://showheyohtaki.github.io/motion-prompt/api/v1/kit/motion2.js
// Live demo: https://showheyohtaki.github.io/motion-prompt/#129
//
