// Motion Prompt #012 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#012
//
// Shape morph / モーフィング
// Pack: motion (Motion graphics moves) · element 12 · Category: Motion polish
// What happens: A shape changes smoothly from circle to square to star to heart, with its colour.
// Motion spec:
//   - Four shapes, 1.175 s each: circle → square with rounded-off corners → star → heart → back to circle. Base radius 64.
//   - Each segment holds first, then morphs to the next shape between 0.62 s and 0.04 s before its end (0.58 s).
//   - Every outline is stored as 240 points; points with the same index are linearly interpolated. Progress uses backOut (s = 1.6), so it overshoots slightly.
//   - Colour: blue → coral → yellow → mint, blended with quadratic ease-in-out.
//   - During the morph the scale swells by 1 + 0.07 × sin(π × progress).
//   - Four dots below; the dot for the current shape is larger and coloured.
// When to use it: Use it to turn one icon or logo into another without a cut.
// Tags: morph, morphing, shape, path, interpolate, transform, icon
// Size: 539x208 px · Cycle: 4.7 s
// Needs: kit motion -> https://showheyohtaki.github.io/motion-prompt/api/v1/kit/motion.js
// Live demo: https://showheyohtaki.github.io/motion-prompt/#012
//
