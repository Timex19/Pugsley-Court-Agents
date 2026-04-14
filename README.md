# Pugsley Court Agents — Next.js (migrated)

This repository contains the Pugsley Court Agents marketing site and region directory. The project started from a Vite/React template and has been migrated to Next.js with TypeScript and Tailwind CSS. It includes regional pages (Locations), an animated homepage, and a simple Leaflet-based map preview for each region.

Key technologies
- Next.js (pages router)
- React 18 + TypeScript
- Tailwind CSS for styling
- GSAP + ScrollTrigger for some scroll animations
- react-leaflet + Leaflet + OpenStreetMap tiles for the region map previews

Quick start (development)

1. Install dependencies

```powershell
npm install
```

2. Run the dev server

```powershell
npm run dev
```

3. Open the site in your browser (default port 3000, Next may pick a different port if 3000 is in use):

http://localhost:3000

Project structure (important files)
- `pages/_app.tsx` — global wrapper, imports global CSS and Leaflet styles
- `src/data/locationsData.ts` — regional data (names, cities). A `regionCenters` map was added to provide approximate centroid coordinates for map previews.
- `src/components/CoverageMap.tsx` — client-only Leaflet map preview component used on region detail pages
- `src/pages/locations` — locations listing and per-region pages

Mapping notes
- We use react-leaflet + Leaflet with OpenStreetMap tiles for free map previews. To avoid runtime geocoding and rate limits, the repo contains a precomputed `regionCenters` mapping (approximate centroids) merged into region data at read-time. This ensures every region page can render an interactive map centered on the region.
- Marker images are wired into the bundler in `CoverageMap.tsx` so the default Leaflet marker appears correctly under Next.js.

Next steps (optional)
- Add more accurate centroids or per-city coordinates for richer markers (no external API required if you provide coordinates).
- Add unit / integration tests (client-only smoke test for `CoverageMap`).
- Run `npm audit fix` to address any npm audit findings if you expect to ship to production.

How to verify the map locally

1. Ensure mapping packages are installed (react-leaflet + leaflet). If not, run:

```powershell
npm install react-leaflet@^4.0.0 leaflet
```

2. Start the dev server and open a region detail page with coordinates, for example:

```text
http://localhost:3000/locations/alberta
```

You should see a small interactive map in the sidebar centered on the approximate region centroid with a marker popup listing the major cities.

Troubleshooting
- If markers don't appear, ensure Leaflet CSS is imported in `pages/_app.tsx` and the app has the `leaflet` static assets available (we import default marker images in the component to avoid asset path issues).
- If `npm install` fails because of peer dependency conflicts, install react-leaflet@^4.0.0 to match React 18.

## Getting Started

1. Run `npm install`
2. Run `npm run dev`
