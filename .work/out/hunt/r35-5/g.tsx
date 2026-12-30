import { P } from './parts'
const S = (...ks: string[]) => () => <main className="p-5"><div className="grid grid-cols-2 items-start gap-5">{ks.map((k) => <div key={k} className="min-w-0">{P[k]()}</div>)}</div></main>
export const A = S('flow', 'flowh', 'hold', 'holdsoft', 'testi', 'testiplate', 'world', 'candle')
export const B = S('seat', 'funnel', 'lang', 'masked', 'poll', 'weather', 'hotspot', 'radial')
export const Dk = () => <main className="grid grid-cols-2 gap-4 bg-[#c2410c] p-5">{['testiglass', 'poll', 'world', 'weather', 'hold', 'lang'].map((k) => <div key={k} className="min-w-0">{P[k]()}</div>)}</main>
