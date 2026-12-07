# Navixpress freight globe (React)

Vite + React site for Navixpress Logistics LLP.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # output in dist/
npm run preview  # serve production build
```

## Structure

```
src/
  App.jsx              routes + scene mount on home
  components/          Hero, Stats, Services, Sectors, Contact, SiteBar
  pages/               services, sectors, legal pages
  lib/                 freightScene.js, statsReveal.js
  data/                services, sectors, company
public/assets/         images, video, brand
```