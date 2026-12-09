// Motion Prompt #004 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#004
//
// Line draw / ラインドロー
// Pack: motion (Motion graphics moves) · element 04 · Category: Entrances & text
// What happens: A chart line draws itself on, and is later erased from its starting end.
// Motion spec:
//   - One pass per 4.7 s. Drawn as a trim path: animate the visible range (start fraction to end fraction) of each stroke.
//   - Axes (L shape, width 6) draw at 0.08–0.7 s; the line (mint, width 11, a smooth curve through 7 points, round caps) draws at 0.4–1.95 s. Both use cubic ease-in-out.
//   - While drawing, a yellow dot (radius 12, white centre radius 5) rides the leading tip.
//   - Arrowhead: opens at 1.9–2.2 s with backOut (s = 2.5); wings 26 long, 20 wide.
//   - A coral circle (radius 26, width 7) is drawn around one peak at 2.2–2.8 s, clockwise from the top.
//   - Erase: circle 3.5–4.0 s, line 3.65–4.45 s, axes 3.85–4.55 s, each shrinking from its starting end. The arrowhead fades at 4.3–4.45 s.
// When to use it: Use it when the stroke itself is the point: charts, routes, underlines, hand-drawn circles.
// Tags: line-draw, trim-path, stroke, draw-on, chart, path, write-on
// Size: 539x208 px · Cycle: 4.7 s
// Needs: kit motion -> https://showheyohtaki.github.io/motion-prompt/api/v1/kit/motion.js
// Live demo: https://showheyohtaki.github.io/motion-prompt/#004
//
