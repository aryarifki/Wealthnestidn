// Motion Prompt #124 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#124
//
// Wiggle / ウィグル
// Pack: motion2 (Motion graphics moves, part 2) · element 04 · Category: Motion techniques
// What happens: A bell keeps jittering irregularly: not one hit, but a small shake that never stops.
// Motion spec:
//   - A yellow bell pivoting at its top (centre, y = 34). It never stops moving.
//   - Angle = the sum of four sine waves: 23, 31, 43 and 59 cycles per 4.7 s (about 4.9, 6.6, 9.1 and 12.6 Hz), amplitudes 0.085, 0.065, 0.05 and 0.035 rad (up to about 0.235 rad, 13.5°, when they line up).
//   - Position also jitters: x with 29, 47 and 61 cycles (4, 3, 2 px), y with 37 and 53 cycles (2.4, 1.8 px).
//   - Every frequency is a whole number of cycles per 4.7 s, so the loop joins up; the counts share no common factor, so it does not look regular.
//   - The clapper (coral, radius 13) swings the other way (angle × 70 px). White vibration arcs (radius 86 and 110, width 6) flicker on both sides the whole time.
// When to use it: Use it on a notification, an incoming call or anything that should catch the eye, or to add a restless, handheld feel.
// Tags: wiggle, jitter, shake, random, noise, bell, notification
// Size: 539x208 px · Cycle: 4.7 s
// Needs: kit motion2 -> https://showheyohtaki.github.io/motion-prompt/api/v1/kit/motion2.js
// Live demo: https://showheyohtaki.github.io/motion-prompt/#124
//
