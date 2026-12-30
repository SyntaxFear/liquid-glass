import { useState } from 'react'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassNotificationBell, GlassNotificationCenter } from '@/components/liquid-glass/glass-notification-center'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { news } from './hand'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (n: string, v: unknown) => void (w.log = [...(w.log ?? []), `${n}:${typeof v === 'object' ? JSON.stringify(v) : v}`])
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const act = (id: string) => ({ id, label: `Act ${id}`, leading: '*', trailing: `${id} min`, content: <><GlassPopoverTitle>{`Story ${id}`}</GlassPopoverTitle><GlassSoftButton onClick={() => (log('stop', id), w.setA((l: string[]) => l.filter((x) => x !== id)))}>{`Stop ${id}`}</GlassSoftButton><input aria-label={`In ${id}`} /></> })
export function Island() {
  const [a, setA] = useState(['t', 's']), [on, turn] = useState(true); Object.assign(w, { setA, turn })
  return <div className="text-center">{on && <GlassDynamicIsland activities={a.map(act)} onExpandedChange={(x) => log('ex', x)} />}<button id="page">Page</button></div>
}
export function News() {
  const [l, set] = useState<any>(news), [on, turn] = useState(true); Object.assign(w, { set, news, turn })
  return on ? <div className="flex gap-6 text-center"><div id="a"><GlassNotificationCenter items={l} maxVisible={1} onItemsChange={(x) => (log('n', x.map((i: any) => i.id + (i.read ? '-' : '+')).join('')), set(x))} /></div><div id="b"><GlassNotificationBell items={l} onItemsChange={(x) => (log('b', x.map((i: any) => i.id + (i.read ? '-' : '+')).join('')), set(x))} /></div></div> : null
}
export function Steps() {
  const S = [{ value: 'a', label: 'Account', description: 'Your trips.' }, { value: 'h', label: 'Home', description: 'Your station.', action: <GlassSoftButton onClick={() => w.setV((v: string[]) => [...v, 'h'])}>Do home</GlassSoftButton> }, { value: 'f', label: 'Friends', description: 'They see.', action: <GlassSoftButton onClick={() => w.setV((v: string[]) => [...v, 'f'])}>Do friends</GlassSoftButton> }]
  const [v, setV] = useState<string[]>([]), [st, setS] = useState<any[]>(S), [on, turn] = useState(true); Object.assign(w, { setV, setS, S, turn })
  return on ? <div className="flex gap-6 text-center"><div id="a"><GlassOnboardingChecklist title="Begin" doneTitle="All done" steps={st} value={v} onValueChange={(x) => (log('v', x.join('')), setV(x))} /></div><div id="b"><GlassOnboardingChecklist title="Begin" steps={st} onValueChange={(x) => log('own', x.join(''))} onOpenChange={(o) => log('open', o)} /></div></div> : null
}
export function Sign() {
  const [on, turn] = useState(true); Object.assign(w, { turn })
  return on ? <div className="w-80 text-center"><GlassSignInButtons onSignIn={async (x) => { log('in', x); await wait(300); if (w.fail) throw new Error('no') }}><GlassSignInButton value="mail">Mail</GlassSignInButton><GlassSignInButton value="key">Key</GlassSignInButton><GlassSignInButton value="work" asChild><a href="#work">Work</a></GlassSignInButton></GlassSignInButtons></div> : null
}
