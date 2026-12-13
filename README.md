# Usman Elahi — Portfolio

A responsive React + Vite portfolio with Framer Motion animations.

## Features
- Responsive hero, navigation and content sections
- Ambient animated background shapes and particles (no photo background behind the hero)
- Mouse-following parallax, card tilt and hover effects
- Scroll progress indicator and animated technology marquee
- Projects loaded from the public GitHub repository API, with local JSON fallback
- Resume download and email contact links
- Reduced-motion and touch-device handling

## Requirements
- Node.js 20.19+ or 22.12+ recommended
- npm

## Local development
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Vercel
Import the GitHub repository into Vercel. Framework: Vite. Build command: `npm run build`. Output directory: `dist`. No backend, database, serverless function, environment variable or secret key is required for the current feature set.

## Public assets
Keep these files in `public/`:
- `profile-professional.png`
- `hero-visual.png` (used only as the small Creative Developer card image, not as the page background)
- `resume.pdf`
- `favicon.svg`
- `portfolio-data.json`
