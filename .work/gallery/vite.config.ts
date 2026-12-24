import tailwindcss from '@tailwindcss/vite'
import viteReact from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { resolve } from 'node:path'
// `KIT` is a checkout of the repo with its packages installed (default: the one this folder is in).
const here = import.meta.dirname
const kit = process.env.KIT ?? resolve(here, '../..')
export default defineConfig({
  root: here,
  base: './',
  resolve: { alias: { '@demos': resolve(kit, 'src/docs/demos'), '@kit': resolve(kit, 'src'), '@': resolve(kit, 'src') }, dedupe: ['react', 'react-dom'] },
  plugins: [
    tailwindcss(), viteReact(),
    // One plain script and one stylesheet, so the page also runs in a sandboxed frame.
    { name: 'plain-tags', enforce: 'post', transformIndexHtml: (h: string) => h.replace(/<script type="module" crossorigin/g, '<script defer').replace(/ crossorigin/g, '') },
  ],
  build: {
    outDir: process.env.CAPTURE ? 'dist-capture' : 'dist', emptyOutDir: true, assetsInlineLimit: 400000, cssCodeSplit: false, chunkSizeWarningLimit: 9999,
    rollupOptions: {
      input: process.env.CAPTURE ? { capture: resolve(here, 'capture.html') } : { index: resolve(here, 'index.html') },
      output: { format: 'iife', codeSplitting: false, entryFileNames: 'app.js', chunkFileNames: '[name].js', assetFileNames: 'app[extname]' },
    },
  },
})
