# Technical specification

- React + Vite with ES6+ functional components and React hooks. Suggested components: Header, Hero, Menu, RegistrationForm, Footer.
- CSS Modules (`*.module.css`), no global selector pollution. One small global reset is permitted.
- Use semantic `<header>`, `<nav>`, `<main>`, `<section>`, `<form>`, `<footer>` and accessible labels. Set appropriate focus styles and `aria-expanded` for mobile menu.
- Follow Airbnb-style React conventions: PascalCase components, stable keys, logical component boundaries, descriptive naming.
- WebP images with width/height or aspect-ratio and `loading="lazy"` below the fold; hero image can load eagerly.
- All form handling is client-side: validate and display a local confirmation state only. Do not claim database submission, email delivery or an actual reservation.
- Responsive checkpoints: 320px, 390px, 768px, 1024px, 1440px. No horizontal overflow.
- Lighthouse mobile target >=85 for Performance under a documented reproducible test run. Report the real score/environment; do not invent Lighthouse results.
- Test in Chrome, Firefox and Safari if available; mark unavailable environments explicitly and do not falsely claim testing.
- Output source repository, README with setup instructions, deployed preview HTTPS URL, and test results in the repository. Keep `.env` secrets outside source control.
