// Motion Prompt #135 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#135
//
// Kaleidoscope / カレイドスコープ
// Pack: motion2 (Motion graphics moves, part 2) · element 15 · Category: Text & shapes
// What happens: An 8-way symmetrical pattern turns and spreads out from the centre, like a kaleidoscope.
// Motion spec:
//   - The area around the centre is split into eight 45° wedges; every other wedge is drawn mirrored, giving eight mirror-symmetric sections.
//   - One wedge holds 13 shapes (circles, diamonds, triangles; four colours; fixed random seed). They travel outward from the centre to radius 300, one full radius per 4.7 s, wrapping back to the centre.
//   - Shapes grow as they go out ((5 + 0.1r) × 0.7–1.4) and spin 0.02 rad per px. They fade in over the first 30 px and out over the last 70 px; each sways ±0.08 rad once per 4.7 s.
//   - The whole pattern turns 90° per 4.7 s (two wedges, so the loop joins up).
//   - A white eight-point star at the centre (radius 20 ± 4, pulsing twice per 4.7 s).
// When to use it: Use it for music videos, live backdrops or dreamy scene changes, wherever a pattern has to hold up on repeat.
// Tags: kaleidoscope, symmetry, mirror, mandala, pattern, radial, psychedelic
// Size: 539x208 px · Cycle: 4.7 s
// Needs: kit motion2 -> https://showheyohtaki.github.io/motion-prompt/api/v1/kit/motion2.js
// Live demo: https://showheyohtaki.github.io/motion-prompt/#135
//
