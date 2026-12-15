import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
const R = '/home/user/liquid-glass', L = import.meta.dirname + '/../libs/node_modules'
export default defineConfig({ root: import.meta.dirname, resolve: { dedupe: ['react', 'react-dom'], alias: [{ find: /^@\//, replacement: R + '/src/' }, { find: /^#\//, replacement: R + '/src/' }, { find: /^react$/, replacement: L + '/react/index.js' }, { find: /^react\/(.*)$/, replacement: L + '/react/$1.js' }, { find: /^react-dom$/, replacement: L + '/react-dom/index.js' }, { find: /^react-dom\/(.*)$/, replacement: L + '/react-dom/$1.js' }, { find: /^@testing-library\/(.*)$/, replacement: L + '/@testing-library/$1' }] },
  server: { fs: { strict: false } }, test: { environment: (process.env.ENV ?? 'jsdom') as any, globals: true, setupFiles: process.env.STUB ? ['./setup-docs.ts'] : [], include: ['*.test.tsx'], server: { deps: { inline: [/liquid-glass\/node_modules/] } }, testTimeout: 15000 } })
