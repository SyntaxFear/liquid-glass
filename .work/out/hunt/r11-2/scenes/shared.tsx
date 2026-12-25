import { HugeiconsIcon } from '@hugeicons/react'
export const I = (icon: any) => <HugeiconsIcon icon={icon} />
export const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms))
export const log = (...a: unknown[]) => (window as any).log.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
export const pic = (h: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="hsl(${h} 70% 60%)"/><stop offset="1" stop-color="hsl(${h + 60} 70% 35%)"/></linearGradient></defs><rect width="640" height="420" fill="url(#g)"/><circle cx="450" cy="120" r="60" fill="hsl(${h + 30} 90% 80%)"/></svg>`)}`
