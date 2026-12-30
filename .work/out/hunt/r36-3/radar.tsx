import { useState } from 'react'
import { flushSync } from 'react-dom'
const demos = import.meta.glob<any>('../../src/docs/demos/glass-{sankey-chart,funnel-chart,gantt-chart,scatter-plot,chart,bar-chart,line-chart,candlestick-chart,heatmap,treemap,flow-diagram,radar-chart,word-cloud}-*.tsx', { eager: true })
export const Stage = () => {
  const [s, set] = useState({ c: '', o: '' })
  if (typeof window !== 'undefined') Object.assign(window, { names: Object.keys(demos), put: (c: string, o = '') => { flushSync(() => set({ c: '', o })); flushSync(() => set({ c, o })) } })
  const D = s.c && demos[s.c].default
  return <div data-hand="" className={s.o}>{D && <D />}</div>
}
export const Words = () => <p hidden className="uppercase capitalize tracking-wide tracking-widest font-bold" />
