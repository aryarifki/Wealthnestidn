// Motion Prompt #130 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#130
//
// Wave text / ウェーブテキスト
// Pack: motion2 (Motion graphics moves, part 2) · element 10 · Category: Text & shapes
// What happens: The letters of "WAVE TEXT" rise and fall one after another, like a wave.
// Motion spec:
//   - "WAVE TEXT" (70 px, bold, 4 px letter spacing). Three waves per 4.7 s (1.567 s per wave).
//   - Vertical offset of letter i = −28·sin(φ − 0.62i), with φ = 2π × 3 × time ÷ 4.7 (each letter lags the previous by 0.62 rad).
//   - Rising letters stretch vertically (1 + 0.06·s) and shift from white towards yellow (s is the sine value, clamped to 0–1 for the colour).
//   - A shadow ellipse under each letter shrinks as the letter rises.
// When to use it: Use it on a logo, a short heading or a caption timed to music, to add fun and rhythm.
// Tags: wave-text, wave, text, letters, stagger, bounce, kinetic-type
// Size: 539x208 px · Cycle: 4.7 s
// Needs: kit motion2 -> https://showheyohtaki.github.io/motion-prompt/api/v1/kit/motion2.js
// Live demo: https://showheyohtaki.github.io/motion-prompt/#130
//
