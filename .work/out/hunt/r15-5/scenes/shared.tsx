// @ts-nocheck
export const wait = (ms) => new Promise((r) => setTimeout(r, ms))
export const log = (...a) => window.log.push(a.map((x) => (typeof x === 'string' ? x : JSON.stringify(x))).join(' '))
export const pic = (h) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="420"><rect width="640" height="420" fill="hsl(${h} 60% 55%)"/><circle cx="320" cy="220" r="120" fill="hsl(${h + 40} 80% 80%)"/><rect y="330" width="640" height="90" fill="hsl(${h + 200} 40% 35%)"/></svg>`)}`
export const page = 'min-h-screen bg-white text-neutral-900 dark:bg-neutral-950 dark:text-neutral-50'
