# Apex Restaurant India — React Landing Page

Responsive single-page React landing page for **Apex Restaurant India** (Bengaluru), built with React 18, Vite 5, and CSS Modules with BEM-style class naming.

- **Live HTTPS Preview:** https://restaurant-mu-ashy.vercel.app
- **Source Directory:** `INPUT_FILES/REACT_VITE_STARTER/`
- **QA & Deliverables:** [TEST_RESULTS.txt](./TEST_RESULTS.txt), [COMPLETION_NOTE.txt](./COMPLETION_NOTE.txt), [TECHNICAL_SUMMARY.pdf](./TECHNICAL_SUMMARY.pdf), [ACCEPTANCE_TEST_MATRIX.csv](./INPUT_FILES/QA/ACCEPTANCE_TEST_MATRIX.csv)

## Setup & Commands

Requires **Node.js 18+**.

```bash
cd INPUT_FILES/REACT_VITE_STARTER
npm install
npm run dev        # Start local dev server (http://localhost:5173)
npm run build      # Build production bundle to dist/
npm run preview    # Preview production build locally
```

## Components

- **`Header`** (`src/components/Header.jsx`): Sticky white bar with SVG brand logo, desktop navigation (`Home`, `Our Menu`, `Reservation`, `Reserve a Tasting`), and an accessible mobile hamburger menu (`aria-expanded`, `Escape` closes and restores focus).
- **`Hero`** (`src/components/Hero.jsx`): Campaign headline, approved copy, primary/secondary CTAs, and eager-loaded `hero_plate.webp` illustration.
- **`Menu`** (`src/components/Menu.jsx`): Renders 3 seasonal plates from `src/data/menuItems.json` (`Garden Harvest Bowl` ₹349, `Smoky Tandoor Plate` ₹429, `Citrus Herb Pasta` ₹389) with lazy-loaded WebP images.
- **`RegistrationForm`** (`src/components/RegistrationForm.jsx`): Client-side reservation request form with controlled inputs, `noValidate` validation on submit (and on blur/change after first submit), `role="alert"` inline errors, focus management on the first invalid field, and a `role="status"` local confirmation message. Makes zero network requests.
- **`Footer`** (`src/components/Footer.jsx`): Brand tagline, navigation links, reference-only contact (`hello@apexrestaurant.example`), and copyright.

## Dependencies

- **Runtime:** `react` (`^18.3.1`), `react-dom` (`^18.3.1`)
- **Dev / Build:** `vite` (`^5.4.12`) with `vite.config.js` (`esbuild: { jsx: 'automatic' }`)

## Deployment Notes

The production build outputs static files to `INPUT_FILES/REACT_VITE_STARTER/dist/`. Deploy that directory to Vercel or Netlify with build command `npm run build` and output directory `dist`.
