import { defineConfig } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'
const c = process.env.COMPILER
export default defineConfig({ plugins: [react(), ...(c ? [babel({ presets: [reactCompilerPreset()] })] : []), tailwindcss()], resolve: { alias: { '@': path.resolve(import.meta.dirname, './src') } }, build: { outDir: c ? 'dist-c' : 'dist', minify: true, rollupOptions: { input: ['ref', 'media', 'shadcn', 'own', 'nopre', 'reset'].map((x) => path.resolve(import.meta.dirname, x + '.html')) } } })
