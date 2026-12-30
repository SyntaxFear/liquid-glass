import { all } from './parts'
const pick = (...k: string[]) => () => <div className="flex flex-col gap-4 p-4" style={{ background: 'linear-gradient(160deg,#f7b267,#5b8def 60%,#2b2d42)' }}>{k.map((x) => <div key={x}>{all[x]('')}</div>)}</div>
export const A = pick('page-header', 'coupon', 'coupon-glass', 'workspace', 'workspace-plain', 'sankey')
export const B = pick('duration', 'calculator', 'xy', 'clock')
export const C = pick('news', 'tabs', 'tabs-plain', 'gradient-panel', 'gradient')
export const Corner = () => <div className="flex flex-col gap-4 p-4">{['workspace-plain', 'bell-plain', 'duration', 'tabs', 'bell'].map((x) => <div key={x} className="relative h-40 rounded-3xl bg-current/5 p-4"><p>Card</p>{all[x]('absolute top-4 right-4')}</div>)}<div className="relative h-20">{all.coupon('fixed bottom-4 inset-x-4')}</div></div>
