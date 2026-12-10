import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
import fs from 'node:fs'

const site = process.env.SITE
if (!site) throw new Error('Set SITE=<folder>')
const meta = JSON.parse(fs.readFileSync(path.resolve(__dirname, `src/sites/${site}/meta.json`), 'utf8'))
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), { name: 'meta', transformIndexHtml: (h) => h.replace('%SITE_TITLE%', meta.title).replace('%SITE_DESC%', meta.description) }],
  publicDir: path.resolve(__dirname, `src/sites/${site}/public`),
  resolve: { alias: { '@site': path.resolve(__dirname, `src/sites/${site}/site.js`) } },
  build: { outDir: process.env.OUT || path.resolve(__dirname, `dist/${site}`), emptyOutDir: true, assetsInlineLimit: 0 },
})
