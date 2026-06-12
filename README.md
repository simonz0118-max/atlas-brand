# ATLAS One Brand Site

Single-page React/Vite brand site for ATLAS One, a repairable multilingual pocket hardware concept from NEOVORA.

## Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS 4
- Framer Motion
- lucide-react

## Scripts

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

## Localization

The site supports Chinese, French, and English through `src/i18n/translations.ts`.

Visible product copy, navigation, contact form states, footer copy, specification rows, and accessibility labels are localized.

## Image Sources

The two local photos in `public/images` are real Unsplash photography, not generated imagery.

- `public/images/hero-bg.jpg`: circuit board photo by Sven Alleblas on Unsplash.
  Source: https://unsplash.com/photos/a-close-up-shot-of-a-circuit-board-ma3ypTuD88Y
- `public/images/atelier.jpg`: electronics workbench photo by Stacey Zinoveva on Unsplash.
  Source: https://unsplash.com/photos/man-working-on-electronics-at-a-cluttered-desk-vaz_CQSvTMw

Unsplash license reference: https://unsplash.com/license

## Notes Before Public Launch

- Replace placeholder social/footer links with final destinations.
- Finalize legal notice, warranty terms, and privacy policy before accepting real orders.
- Connect the waitlist form to a real backend before using it in production.
