// Motion Prompt #016 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#016
//
// Parallax / パララックス
// Pack: motion (Motion graphics moves) · element 16 · Category: Motion polish
// What happens: A landscape pans sideways; near layers move more and far layers move less, creating depth.
// Motion spec:
//   - Camera pan: ±108 px on a sine wave, one round trip per 4.7 s.
//   - Each layer is offset by pan × factor in the opposite direction. Factors from back to front: stars 0.05, moon 0.1, far ridge 0.28, middle ridge 0.6, front hill and trees 1.25, nearest dark shapes 2.1.
//   - Far layers use darker colours close to the background, nearer layers brighter ones; the nearest layer is a large dark silhouette along the bottom.
//   - Every layer is drawn at least 200 px beyond both sides of the frame so its ends never show.
// When to use it: Use it to give flat artwork or photos depth: backgrounds, landscapes, scrolling scenes.
// Tags: parallax, depth, layers, pan, 2.5d, background, landscape
// Size: 539x208 px · Cycle: 4.7 s
// Needs: kit motion -> https://showheyohtaki.github.io/motion-prompt/api/v1/kit/motion.js
// Live demo: https://showheyohtaki.github.io/motion-prompt/#016
//
