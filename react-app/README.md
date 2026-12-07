# KV Freight — React

React (Vite) version of the original `freight-globe/index.html`, same design and behaviour.

## Run

```bash
npm install
npm run dev      # dev server, opens http://localhost:5173
npm run build    # production build into dist/
npm run preview  # serve the production build
```

## Structure

```
src/
  App.jsx                  page shell; starts the scene engine on mount
  components/Hero.jsx      logo, nav, headline, globe canvas, horizon glow
  components/Stats.jsx     "We move freight" pinned block + animated numbers
  components/Services.jsx  scroll-scrubbed video + services card strip
  lib/freightScene.js      globe renderer, scroll effects, video scrub, reveals (returns cleanup)
  data/landDots.json       land-dot coordinates for the globe
  fonts/                   Anton, Archivo, JetBrains Mono (extracted from the original)
  styles.css               original stylesheet
public/assets/             poster image, stats photo, services video
```

Note: on screens 900px wide or narrower the services section loads its mobile video
from the original CloudFront URL (that file was never in `assets/`), exactly as the
original page did.
