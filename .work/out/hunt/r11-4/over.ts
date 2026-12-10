import { Fragment, jsx as j, jsxs as js } from 'react/jsx-runtime'
import { jsxDEV as jd } from 'react/jsx-dev-runtime'
export { Fragment }
export const names = new Map<any, string>()
let over: any = null
/** the props each part was last given by the demo itself */
export const seen: Record<string, any> = {}
export const set = (o: any) => { over = o; for (const k in seen) delete seen[k] }
const Z = 'Zebra'
export const LABELS: any = (globalThis as any).LABELS ??= {}
/** a value from its description */
const val = (s: any, was: any, p: any) => {
  if (!s || typeof s !== 'object' || !('$' in s)) return s
  switch (s.$) {
    case 'undef': return undefined
    case 'dropfirst': return was?.slice?.(1)
    case 'droplast': return was?.slice?.(0, -1)
    case 'reverse': return was && [...was].reverse()
    case 'one': return was?.slice?.(0, 1)
    case 'grow': return was && [...was, typeof was[0] === 'object' ? { ...was[0], value: was[0].value === undefined ? undefined : 'zz', id: was[0].id === undefined ? undefined : 'zz', label: Z, title: was[0].title && Z, name: was[0].name && Z, text: was[0].text && Z } : typeof was[0] === 'number' ? 99 : Z]
    case 'relabel': return was && was.map((x: any, i: number) => (typeof x === 'object' && x ? { ...x, ...(x.label !== undefined && { label: Z + i }), ...(x.title !== undefined && { title: Z + i }), ...(x.text !== undefined && { text: Z + i }) } : x))
    case 'fn': return (...a: any[]) => s.r ?? Z + ' ' + a.filter((x) => typeof x !== 'object').join(' ')
    case 'node': return j('b', { 'data-z': '', children: Z })
    case 'svg': return j('svg', { 'data-z': '', viewBox: '0 0 24 24', width: 24, height: 24, children: j('circle', { cx: 12, cy: 12, r: 9 }) })
    case 'date': return new Date(s.v)
    case 'labels': return Object.fromEntries(Object.entries(s.v).map(([k, f]) => [k, f ? (...a: any[]) => 'Z:' + k : 'Z:' + k]))
    case 'nth': { const l = p.options ?? p.items ?? p.tabs ?? p.data; const at = (x: any) => (x && typeof x === 'object' ? x.value ?? x.id : x); return s.arr ? [at(l?.[s.n])] : at(l?.[s.n]) }
  }
}
const props = (t: any, p: any) => {
  const n = names.get(t); if (!n) return p
  seen[n] ??= p
  if (!over) return p
  const mine = over[n]; if (!mine) return p
  const o = { ...p }; for (const k in mine) { const v = val(mine[k], p[k], p); if (mine[k]?.$ === 'undef') delete o[k]; else o[k] = v }
  return o
}
export const jsx = (t: any, p: any, k: any) => j(t, props(t, p), k)
export const jsxs = (t: any, p: any, k: any) => js(t, props(t, p), k)
export const jsxDEV = (t: any, p: any, k: any, s: any, a: any, b: any) => (jd as any)(t, props(t, p), k, s, a, b)
