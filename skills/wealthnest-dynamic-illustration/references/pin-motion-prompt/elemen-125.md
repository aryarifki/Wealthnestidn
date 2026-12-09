// Motion Prompt #125 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#125
//
// Pulse / パルス
// Pack: motion2 (Motion graphics moves, part 2) · element 05 · Category: Motion techniques
// What happens: A heart throbs like a heartbeat, a double beat each time, with rings spreading out.
// Motion spec:
//   - A coral heart. One beat per 1.175 s (four per 4.7 s); each beat is a double "lub-dub".
//   - Scale = 1 + 0.26·G(0.2 s, width 0.065) + 0.15·G(0.44 s, width 0.07), where G = e^(−((t − centre) ÷ width)²): a quick swell that drops straight back.
//   - Two heart-shaped outlines spread from 0.16 s and 0.40 s: scale 1.2→2.4 over 0.8 s, cubic ease-out.
//   - As they spread, their opacity goes 0.75→0 (the second at 60%) and the line width 8.5→1.5 px.
// When to use it: Use it for a like, a recording or live indicator, or a button you want pressed, to make it feel alive.
// Tags: pulse, heartbeat, throb, scale, loop, like, attention
// Size: 539x208 px · Cycle: 4.7 s
// Needs: kit motion2 -> https://showheyohtaki.github.io/motion-prompt/api/v1/kit/motion2.js
// Live demo: https://showheyohtaki.github.io/motion-prompt/#125
//
