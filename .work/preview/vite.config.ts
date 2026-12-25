import tailwindcss from '@tailwindcss/vite'
import viteReact from '@vitejs/plugin-react'
import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import { docsData } from '../../scripts/docs-data'
// The landing page as one plain script and one stylesheet: it also runs in a sandboxed frame. `npx vite build --config .work/preview/vite.config.ts` → .work/preview/dist
const here = import.meta.dirname
const src = resolve(here, '../../src')
export default defineConfig({
  root: here,
  base: './',
  publicDir: false,
  resolve: { alias: [{ find: /^[#@]\//, replacement: `${src}/` }, { find: /^@kit\//, replacement: `${src}/` }], dedupe: ['react', 'react-dom'] },
  plugins: [
    { ...docsData(), generateBundle: undefined }, tailwindcss(), viteReact(),
    { name: 'plain-tags', enforce: 'post', transformIndexHtml: (h: string) => h.replace(/<script type="module" crossorigin/g, '<script defer').replace(/ crossorigin/g, '') },
  ],
  build: {
    outDir: 'dist', emptyOutDir: true, assetsInlineLimit: 400000, cssCodeSplit: false, chunkSizeWarningLimit: 9999,
    rollupOptions: { output: { format: 'iife', codeSplitting: false, entryFileNames: 'app.js', assetFileNames: 'app[extname]' } },
  },
})
