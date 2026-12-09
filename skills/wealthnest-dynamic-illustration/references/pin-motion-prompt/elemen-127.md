// Motion Prompt #127 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#127
//
// Ping-pong loop / ピンポンループ
// Pack: motion2 (Motion graphics moves, part 2) · element 07 · Category: Motion techniques
// What happens: A square travels to one end, then comes back along the same path as if played in reverse, again and again.
// Motion spec:
//   - One round trip per 4.7 s: 2.35 s forward, then the same motion played backwards for 2.35 s (progress g goes 0→1→0, linear).
//   - A mint rounded square (48 px, radius 13) hops from x = 92 to 447 along three arches of height 62·|sin(3πg)|, turning one full turn with g.
//   - Four ghost copies, 0.045 s apart, opacity 0.1–0.4.
//   - A playback bar below: blue with a play label while going forward, coral with a reverse label while going back. The progress bar and its knob follow g.
//   - Vertical posts mark the two turning points.
// When to use it: Use it for loaders, idle animations and any move that should repeat back and forth without a cut.
// Tags: ping-pong, loop, boomerang, yoyo, reverse, back-and-forth, loader
// Size: 539x208 px · Cycle: 4.7 s
// Needs: kit motion2 -> https://showheyohtaki.github.io/motion-prompt/api/v1/kit/motion2.js
// Live demo: https://showheyohtaki.github.io/motion-prompt/#127
//
