// Motion Prompt #011 · MIT License (c) 2026 Shohei Ohtaki · https://showheyohtaki.github.io/motion-prompt/#011
//
// Squash & stretch / スクワッシュ＆ストレッチ
// Pack: motion (Motion graphics moves) · element 11 · Category: Motion polish
// What happens: A bouncing character squashes on landing and stretches as it takes off.
// Motion spec:
//   - A round character, radius 37. One bounce per 1.175 s (four per 4.7 s), a 92 px parabola. It drifts ±150 px sideways on a sine wave over the cycle.
//   - On the ground (first and last 10% of each bounce): vertical scale goes between 0.52 (moment of impact) and 1.28 (moment of leaving) on a quadratic curve.
//   - In the air: vertical scale = 1 + 0.28 × s^3, where s is the time offset from the apex (0 at the apex, 1 at take-off and touchdown), so it is stretched where it moves fast.
//   - Horizontal scale is always 1 ÷ vertical (volume is preserved). The transform is anchored at the feet.
//   - The shadow gets smaller and thinner with height. Short yellow lines flick out left and right at each landing (for about 18% of a bounce).
// When to use it: Use it to give a character or logo weight and softness.
// Tags: squash, stretch, squash-and-stretch, bounce, character, ball, animation-principle
// Size: 539x208 px · Cycle: 4.7 s
// Needs: kit motion -> https://showheyohtaki.github.io/motion-prompt/api/v1/kit/motion.js
// Live demo: https://showheyohtaki.github.io/motion-prompt/#011
//
