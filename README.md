# Vue Portfolio

Your original site ported into a Vue 3 + Vite app. All content, styling,
and animations (GSAP, ScrollTrigger, Lenis smooth-scroll, Three.js hero
background) are preserved as-is — just running inside Vue now.

## Run it
```
npm install
npm run dev
```
Then open the printed localhost URL.

## Build for production
```
npm run build
```
Output goes to `dist/`.

## Structure
- `src/App.vue` — main component (holds your original markup + boots the animation scripts)
- `src/style.css` — your original stylesheet, unchanged
- `src/three-bg.js`, `src/legacy-app.js` — your original animation/interaction scripts, unchanged
- `public/img`, `public/video` — your assets

## Next step for Razorpay-style polish
Your site already uses the same stack Razorpay Careers uses (GSAP +
ScrollTrigger + Lenis). To push it further: add per-section pinned
scroll transitions and staggered text-splitting on headings using
GSAP's SplitText/ScrollTrigger `pin` option inside each Vue section.
