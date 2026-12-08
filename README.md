# Position Xero experience

Independent build-test recreation of [positionxero.com/experience](https://www.positionxero.com/experience), by Chasten Ramirez.

## Run

```sh
npm ci
npm run dev
```

```sh
npm run build
npm run preview
```

Both `/` and `/experience` open the experience on Vercel.

## Implementation

- Vanilla JavaScript, CSS, Vite and Three.js. No UI template or component kit.
- The beveled X is an extruded polygon. Its surface maps, block lettering, scratches, wireframe cylinder and binary particles are generated in code. No model, shader, JavaScript, stylesheet or HTML from the reference was downloaded or reused.
- A single scroll timeline drives object rotation and responsive HTML compositions. Wheel and touch events are never intercepted. Native scrolling, keyboard navigation and anchor links all work.
- The seven portfolio images are fresh browser screenshots of the public client sites. The founders’ photo is a browser capture of the rendered reference. These visual captures are used only to reproduce the supplied design; the branding and depicted work belong to their respective owners.
- Inter, Archivo and IBM Plex Mono are self-hosted through Fontsource.
- The calculator performs the real arithmetic shown on the original.
- Phone layouts have their own scene scale, type, spacing and project composition. Reduced motion removes idle movement and scroll interpolation. A static fallback handles devices without WebGL.
- Hidden chapters and captions are inert. The phone menu manages focus and supports Escape.
- Indexing is blocked through the robots meta tag, `robots.txt`, and Vercel's `X-Robots-Tag` response header.

## Structure

- `index.html`: semantic page content, calculator and navigation
- `src/main.js`: portfolio, supporting sections, UI and scroll timeline
- `src/scene.js`: original procedural 3D scene
- `src/style.css`: desktop, phone and short-screen compositions
- `public/`: browser captures, favicon and robots file
- `vercel.json`: deployment configuration and indexing headers

## Verification

Browser checks cover desktop and phone compositions across the hero, introduction, demand, portfolio, position-zero, calculator, method, service and closing sections; menu open/close; Escape; keyboard focus; chapter links; image loading; overflow; and reduced motion. Calculator checks include default R135,000/year and R5,000 × 50 × 20% = R600,000/year. Browser emulation does not replace testing on a physical phone.

This is a visual recreation of the supplied reference, not the original implementation. Business links lead to the corresponding official pages.
