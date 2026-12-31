'use client'
// A folded call window and the round button of the page, both at their own places.
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
const w = globalThis as any; w.L = []
const P = ({ c = '' }) => <main className="p-4"><p>Page</p><GlassFloatingActionButton className={c} label="Add" onClick={() => w.L.push('add')} /><GlassFloatingWindow defaultOpen title="Call" width={280}><p>Hello</p></GlassFloatingWindow></main>
export const Page = () => <P />
export const Lifted = () => <P c="max-sm:bottom-20" />
