import { createElement, Fragment, useState, useEffect } from 'react'
import { flushSync } from 'react-dom'
import * as O from './over'
const W: any = window
/** One part of the kit with props given from the test: `gen(name, props)`, then `put({ …changed })`. `keep: 'value'` keeps a value as an app does. */
W.h = createElement; W.F = Fragment
W.log = []
export function Gen() {
  const [, tick] = useState(0)
  useEffect(() => { W.put = (p: any) => flushSync(() => { W.GEN.p = { ...W.GEN.p, ...p }; for (const k in p) if (p[k] === undefined) delete W.GEN.p[k]; tick((n) => n + 1) }); W.keep = (key: string) => (v: any) => { W.log.push(key + '=' + JSON.stringify(v)); const how = W.HOW, go = () => { W.GEN.p = { ...W.GEN.p, [key]: v }; tick((n) => n + 1) }; if (how === 'take') go(); else if (how === 'late') setTimeout(go, 300); else if (how === 'stay' && v) go(); else if (how === 'refuse' || how === 'stay') tick((n) => n + 1) }; W.again = () => flushSync(() => tick((n) => n + 1)) }, [])
  W.K ??= Object.fromEntries([...O.names].map(([v, k]) => [k, v]))
  const g = W.GEN; if (!g) return <p>none</p>
  const make = () => (typeof g.make === 'function' ? g.make(W.K, createElement, g.p) : createElement(W.K[g.c], g.p, ...(g.kids ?? [])))
  return <div className={'flex w-full flex-col items-center gap-6 ' + (g.cls ?? '')}><button id="before">before</button>{make()}<button id="after">after</button></div>
}
