# Enchanted Portfolio (React + Vite)

A handcrafted personal portfolio inspired by magical, vintage aesthetics while using only original or licensed-friendly visual direction.

## Stack
- React + Vite
- Plain CSS (custom properties + responsive layout)
- Vanilla JS patterns with hooks (typed text, modal controls, reveal animations)

## Features
- Sticky navigation with parchment/night theme toggle and accent switch
- Hero section with rotating typed subtitle and subtle animated stars
- Filterable projects grid with accessible modal details panel
- About section with skills and timeline
- Blog/notes section with sample posts
- Contact form configured for Formspree endpoint fallback
- Semantic HTML, keyboard focus styling, reduced-motion support

## Setup
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Deploy
### Netlify
1. Push repo to GitHub.
2. New site from Git.
3. Build command: `npm run build`
4. Publish directory: `dist`

### Vercel
1. Import project.
2. Framework preset: Vite.
3. Build command: `npm run build`
4. Output directory: `dist`

## Customization
- Replace `Your Name` copy in `src/components/Hero.jsx` and metadata in `index.html`.
- Update project entries in `src/data/projects.js`.
- Adjust theme colors in `src/styles.css` CSS variables.
- Replace Formspree placeholder in `src/components/ContactForm.jsx`.

## Assets & Licensing
See `ASSETS.md` for attribution and licensing notes.
