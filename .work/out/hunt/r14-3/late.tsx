import { R } from './all'
import * as React from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const O = [{ value: 'a', label: 'Lisbon' }, { value: 'b', label: 'Oslo' }, { value: 'c', label: 'Porto' }]
const F: any = { Select: ['options', 'b', 'a'], NativeSelect: ['options', 'b', 'a'], Combobox: ['options', 'b', 'a'], MultiSelect: ['options', ['b'], ['a']], Listbox: ['options', 'b', 'a'], RadioGroup: ['options', 'b', 'a'], Tabs: ['options', 'b', 'a'], TabBar: ['items', 'b', 'a'], TreeView: ['items', 'b', 'a'], Stepper: ['steps', 'b', 'a'] }
export function Late() { const [s, set] = React.useState<any>({ full: false, how: 'value', k: 0, swap: false }); Object.assign(window as any, { late: (x) => set((o) => ({ ...o, ...x })) })
 return <div key={s.k} className="grid gap-4 bg-stage p-3">{Object.entries(F).map(([id, [o, v]]: any) => { const X = (R as any)[id]; return <form key={id} data-xcell={id} style={{ width: 500 }}><X name="n" {...{ [o]: !s.full ? [] : s.swap ? [...O].reverse().slice(0, 2) : O, value: undefined, [s.how]: v }} {...(s.how === 'defaultValue' && /RadioGroup|Tabs/.test(id) ? { value: v } : {})} /></form> })}<GlassButton>x</GlassButton></div> }
