import { Component, Suspense, lazy, useState, type ReactNode } from 'react'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
const all = (import.meta as any).glob('../../src/docs/demos/*.tsx')
const w = window as any
class Safe extends Component<{ children: ReactNode }, { e?: any }> { state = {} as any; static getDerivedStateFromError(e: any) { return { e } } render() { return this.state.e ? <i data-bad>{String(this.state.e)}</i> : this.props.children } }
const L: any = {}
export function Rig() { const [k, set] = useState(''); w.rig = set; w.kinds = Object.keys(all); w.flips ??= []
  const D = k ? (L[k] ??= lazy(async () => { const m: any = await all[k](); return { default: m.default ?? (() => null) } })) : null
  return <div className="p-4 text-neutral-900 dark:text-white">{D && <GlassFlipCard key={k} aria-label="Card" className="w-[760px] p-5" front={<div id="it"><Safe><Suspense fallback={null}><D /></Suspense></Safe></div>} back={<p>Back</p>} onFlippedChange={(f) => w.flips.push(f)} />}</div> }
