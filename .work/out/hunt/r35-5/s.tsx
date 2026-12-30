import { P } from './parts'
const K = ['hold','holdsoft','testi','testiglass','testiplate','world','candle','seat','funnel','lang','radial','poll','masked','weather','flow']
export const Styled = () => <div className="grid grid-cols-3 gap-4 p-3 text-center text-xs leading-none font-bold tracking-widest whitespace-nowrap uppercase italic">{K.map((k) => <div key={k} className="min-w-0">{P[k]()}</div>)}</div>
export const Plain = () => <div className="grid grid-cols-3 gap-4 p-3">{K.map((k) => <div key={k} className="min-w-0">{P[k]()}</div>)}</div>
export const Hot = () => <div className="p-3 pb-60 text-center text-xs leading-none font-bold whitespace-nowrap uppercase">{P.hotspot()}<div className="pt-3">{P.lang()}</div></div>
