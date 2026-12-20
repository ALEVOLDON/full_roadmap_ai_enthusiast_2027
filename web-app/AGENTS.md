# Web App Rules (`web-app/`)

Applies to all UI, styling, and data changes inside `web-app/`.

## Design System & Visual Craft

- **Palette & Atmosphere:** Keep the midnight-indigo architectural grid (`#0f172a`) with violet (`#ddb7ff`), cyan (`#4cd7f6`), and emerald (`#4edea3`) accents. Avoid heavy pure-black gloom or loud neon gradients.
- **Surfaces:** Use `.glass-panel` (`rounded-2xl`, 1px `rgba(255,255,255,0.08)` border, subtle top highlight). Never reintroduce `border-image` on rounded cards.
- **Icons:** Zero UI emojis in JSX components, titles, or buttons. Use `lucide-react` icons consistently.
- **Layout:** Keep `<main>` centered inside `lg:pl-64` with `max-w-[1440px] mx-auto` so wide and ultrawide screens stay balanced.
- **3D & Motion:** Keep `Hero3DScene` lightweight (pure canvas, `prefers-reduced-motion` aware, no heavy 3D bundle bloat).

## Data & Localization

- Every user-visible string in `src/data/content.js` and `src/data/translations.js` must provide both `en` and `ru` entries.
- Keep `vite.config.js` `base` set to `'/full_roadmap_ai_enthusiast_2027/'` for GitHub Pages.
- When adding or modifying projects/lessons, keep `src/data/content.js` and `src/components/AIMentorWidget.jsx` in sync.

## Verification

Always run `npm run lint` and `npm run build` in `web-app/` after edits.
