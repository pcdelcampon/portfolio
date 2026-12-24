# Portfolio PCDCN

Static, bilingual (ES/EN) portfolio for Data Science & Statistics built with semantic HTML, local compiled Tailwind CSS, dark/light theming, an accessible canvas hero animation, and WebP-optimized assets.

## Quick start
- **Live site:** https://pcdelcampon.github.io/portfolio/
- **Local preview:** `python -m http.server 8000` (then open `http://localhost:8000`).
- **Switch language / theme:** Use the `ES` / `EN` and sun/moon toggles in the top navigation bar (saved in `localStorage`).

## Project structure

- `index.html`: Main landing page (hero, about & skills, portfolio grid, contact) with JSON-LD structured data.
- `404.html`: Custom bilingual not-found page matching the portfolio theme.
- `project_template.html`: Reusable template for new case studies (`noindex`).
- `robots.txt`, `sitemap.xml`, `.nojekyll`: SEO and GitHub Pages static publishing configuration.
- `projects/`: Individual project case studies.
  - `anuario-movilidad.html`: Bogotá Road Casualty Yearbook (2017–2022).
  - `cluster-carac.html`: ClusterCarac R package.
  - `factoclass.html`: FactoClass CRAN package.
- `assets/`:
  - `css/`:
    - `tailwind.min.css`: Precompiled Tailwind CSS bundle (built from `tailwind.src.css` + `tailwind.config.js`).
    - `theme.css`: Theme variables (dark/light), responsive grid, reduced-motion rules, and component styling.
    - `project-layout.css`: Shared layout, metadata strip, code blocks, and pager styles for project pages.
  - `js/`:
    - `i18n.js`: ES/EN translation dictionaries, dynamic `<title>` and bilingual image switching.
    - `main.js`: Hero particle canvas (with `prefers-reduced-motion` support), scroll animations, mobile nav, copy-email button, and theme toggle.
  - `img/`: WebP-optimized visuals and PNG favicon/social preview.
- `.github/workflows/ci.yml`: Automated quality checks on PRs and pushes to `main` (broken local references, JSON-LD validity, image size budget, and repo hygiene).

## Features
- Responsive 3-column portfolio grid and dark/light theme with anti-FOUC initialization.
- Bilingual ES/EN toggle with dynamic `<title>` updates and on-demand localized image loading (e.g., FactoClass diagram).
- Accessible mobile menu (`aria-expanded`, `Escape` and outside-click dismiss) and `prefers-reduced-motion` support.
- One-click **Copy email** button alongside `mailto:` in the contact footer.
- SEO-ready metadata (canonical URLs, Open Graph, Twitter Cards, `robots.txt`, `sitemap.xml`, JSON-LD).

## Customization
- **Rebuild Tailwind CSS:** Install dev dependencies once (`npm install`) and run `npm run build:css`.
- **Theme & Palette:** Edit CSS variables in `assets/css/theme.css` or extend `tailwind.config.js`.
- **Hero Animation:** Adjust `particleCount`, `connectionDistance`, and `mouseDistance` in `assets/js/main.js`.
- **Content & Translations:** Update dictionaries in `assets/js/i18n.js`.
- **Adding a New Project:**
  1. Duplicate `project_template.html`.
  2. Rename and move it to the `projects/` folder.
  3. Update relative asset links to `../assets/` and remove the `noindex` meta tag.
  4. Add the project card in `index.html` and its URL in `sitemap.xml`.
