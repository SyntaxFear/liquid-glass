import { C } from './comps'
export const B = () => <div className="p-2">{Object.entries(C).map(([n, X]) => <div key={n} data-n={n} className="mb-2 h-72 overflow-y-auto border p-2"><X /></div>)}</div>
export const N = () => <div>{Object.entries(C).map(([n, X]) => <div key={n} data-n={n}><X /></div>)}</div>
