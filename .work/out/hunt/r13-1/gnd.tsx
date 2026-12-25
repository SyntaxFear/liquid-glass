// @ts-nocheck
import * as React from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
const T = ({ n, c = '', children }) => <div data-g={n} className={`flex w-[270px] flex-col items-start gap-2 rounded-2xl p-3 ${c}`}><span className="text-xs">{n}</span><GlassButton size="sm">Save</GlassButton><GlassInput aria-label="i" defaultValue="Words" size="sm" className="w-full" />{children}</div>
const Set = () => <>
  <T n="none" /><T n="w5" c="bg-white/5 border border-white/10" /><T n="w10" c="bg-white/10" /><T n="w20" c="bg-white/20" /><T n="w30" c="bg-white/30" /><T n="w60" c="bg-white/60" />
  <T n="b5" c="bg-black/5" /><T n="b20" c="bg-black/20" /><T n="b40" c="bg-black/40" /><T n="blue10" c="bg-blue-500/10" /><T n="red20" c="bg-red-500/20" /><T n="muted" c="bg-neutral-100 dark:bg-neutral-900" />
</>
export const Ground = () => <div className="bg-white text-neutral-900 dark:bg-neutral-950 dark:text-white"><div className="flex flex-wrap gap-2 p-2"><Set /></div><section className="flex flex-wrap gap-2 bg-neutral-900 p-2 text-white" data-in="darksec"><Set /></section><section className="flex flex-wrap gap-2 bg-white p-2 text-black" data-in="lightsec"><Set /></section></div>
const toast = createToaster({ duration: 60000 })
export const Pile = () => <div className="p-10"><GlassToaster toaster={toast} title="N" /><button onClick={() => { toast({ title: 'Update ready', dismissible: false, action: { label: 'Reload', onAction() {} } }); toast('Saved'); toast('Sent') }}>say</button></div>
