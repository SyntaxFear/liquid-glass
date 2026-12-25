// @ts-nocheck
import * as React from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
export const lang = new URLSearchParams(location.search).get('lang') === 'tr' ? 'tr' : 'en'
export const t = (en: string, tr: string) => (lang === 'tr' ? tr : en)
export const I = ({ i }: any) => <HugeiconsIcon icon={i} />
/** A picture: a sky, a sun, hills. */
export const pic = (h: number, w = 900, hh = 600) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${hh}" viewBox="0 0 900 600" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="hsl(${h} 80% 62%)"/><stop offset="1" stop-color="hsl(${h + 50} 85% 78%)"/></linearGradient></defs><rect width="900" height="600" fill="url(#g)"/><circle cx="640" cy="190" r="70" fill="hsl(${h + 90} 95% 82%)"/><path d="M0 430 200 260 380 400 560 230 900 450V600H0z" fill="hsl(${h + 10} 45% 35%)"/><path d="M0 520 260 400 520 510 720 430 900 520V600H0z" fill="hsl(${h + 20} 50% 24%)"/></svg>`)}`
export const wait = <T,>(ms: number, v?: T) => new Promise<T>((r) => setTimeout(() => r(v as T), ms))
export const wav = (hz: number, s = 6) => { const r = 8000, n = r * s, b = new DataView(new ArrayBuffer(44 + n)); const w = (o: number, x: string) => [...x].forEach((c, i) => b.setUint8(o + i, c.charCodeAt(0))); w(0, 'RIFF'); b.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); b.setUint32(16, 16, true); b.setUint16(20, 1, true); b.setUint16(22, 1, true); b.setUint32(24, r, true); b.setUint32(28, r, true); b.setUint16(32, 1, true); b.setUint16(34, 8, true); w(36, 'data'); b.setUint32(40, n, true); for (let i = 0; i < n; i++) b.setUint8(44 + i, 128 + 20 * Math.sin((i / r) * hz * 6.28) * Math.abs(Math.sin(i / 3000))); return URL.createObjectURL(new Blob([b.buffer], { type: 'audio/wav' })) }
