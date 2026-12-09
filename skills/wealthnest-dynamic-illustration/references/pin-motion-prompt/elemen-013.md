// Motion Prompt #013 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#013
//
// Liquid motion / リキッドモーション
// Pack: motion (Motion graphics moves) · element 13 · Category: Motion polish
// What happens: A blob stretches out, breaks into drops and merges back into one.
// Motion spec:
//   - Lead circle (radius 44): moves 300 px right at 0.35–1.45 s with cubic-bezier(.7, 0, .2, 1), rising 34 px on a sine arc while moving; returns the same way at 2.7–3.8 s.
//   - Seven circles follow the same path, each 0.065 s later, radius tapering 44→15, wobbling ±6 px vertically.
//   - Even while it rests, three small circles (radius 15, 13, 11) move in and out between 34 and 64 px from it, twice per cycle.
//   - Merged look: draw the circles in white → blur 9 px → threshold the alpha (soft only between 112 and 144) → fill what remains with colour.
//   - Fill is a diagonal gradient mint → blue → violet (#7C5CFF), with a white elliptical highlight on the lead circle.
// When to use it: Use it for an organic, soft look in logos, backgrounds and connecting moves.
// Tags: liquid, blob, goo, gooey, metaball, fluid, organic, drip
// Size: 539x208 px · Cycle: 4.7 s
// Needs: kit motion -> https://showheyohtaki.github.io/motion-prompt/api/v1/kit/motion.js
// Live demo: https://showheyohtaki.github.io/motion-prompt/#013
//
