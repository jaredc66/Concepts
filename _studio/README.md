# JK Solutions pitch-site template (source)

Vite + React + Tailwind v4 + motion + Lenis, self-hosted @fontsource fonts.
One generic `src/App.jsx`; each business is a folder in `src/sites/<folder>/` with `site.js` (content, colors, fonts),
`meta.json` (page title) and `public/img/` (their real photos, not committed here; copy them from `../<folder>/img/`).

    npm install
    SITE=<folder> OUT=../<folder> npx vite build

Built output goes in the repo root folder `<folder>/` (served at https://concepts.jksolutionsny.com/<folder>/).
Older concepts were built from an earlier copy of this template that wasn't saved.
