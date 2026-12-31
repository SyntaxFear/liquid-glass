import { lazy, startTransition, Suspense, use, useDeferredValue, useEffect, useRef, useState, type ReactNode } from 'react'
const w = window as any
const Q = new URLSearchParams(location.search)
const mode = Q.get('mode') ?? 'now'
const log = (name: string, v: unknown) => void (w[name] ??= []).push(v)
/** Work of the page that takes a while with each value. */
const Heavy = ({ of }: { of: unknown }) => { const ms = +(Q.get('heavy') ?? 0); const t = performance.now(); while (performance.now() - t < ms); return <i hidden data-heavy="">{JSON.stringify(of) ?? ''}</i> }
/** A value of the page's that is answered in the way of `mode`. */
function useLate<T>(first: T, name = 'said'): [T, (v: T) => void] {
  const [v, set] = useState(first)
  const d = useDeferredValue(v)
  w['set_' + name] = set
  const put = (next: T) => { log(name, next); if (mode === 'frame') requestAnimationFrame(() => set(next)); else if (mode === 'trans') startTransition(() => set(next)); else if (/^late/.test(mode)) setTimeout(() => set(next), +mode.slice(4)); else set(next) }
  w['now_' + name] = mode === 'defer' ? d : v
  return [mode === 'defer' ? d : v, put]
}
const wait = <T,>(ms: number, v: T) => new Promise<T>((r) => setTimeout(() => r(v), ms))
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassCookieConsent, useCookieConsent, type GlassCookieChoice } from '@/components/liquid-glass/glass-cookie-consent'
import { GlassDock, GlassDockItem, GlassDockSeparator } from '@/components/liquid-glass/glass-dock'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassBrowserTabs, GlassBrowserTabsPanel } from '@/components/liquid-glass/glass-browser-tabs'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassViewer360 } from '@/components/liquid-glass/glass-viewer-360'

import { GlassShortcutRecorder } from '@/components/liquid-glass/glass-shortcut-recorder'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassControlCenter, GlassControlButton, GlassControlGroup, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
// Everything beside words that suspend: hidden by Suspense for half a second and shown again, twice, in the middle of what it does.
const wordsOf: Record<number, Promise<string>> = {}
const Words = ({ n }: { n: number }) => <p id="words">{n ? use((wordsOf[n] ??= wait(500, 'words ' + n))) : 'words 0'}</p>
const I = () => <svg viewBox="0 0 24 24" width="24"><circle cx="12" cy="12" r="8" fill="currentColor" /></svg>
const flat = (i: number) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><rect width="80" height="80" fill="rgb(${i * 10},100,200)"/></svg>`)}`
const D = Array.from({ length: 12 }, (_, i) => flat(i))
const tabs = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'].map((x) => ({ value: x, label: x }))
const json = { a: { b: 1 }, list: Array.from({ length: 60 }, (_, i) => i) }
export const All = () => {
  const [n, set] = useState(0); w.turn = set
  return <Suspense fallback={<p>loading</p>}><div className="grid w-[900px] grid-cols-2 gap-4">
    <GlassShortcutRecorder aria-label="Keys" onValueChange={(v) => log('keys', v)} />
    <GlassLanguageSwitcher languages={['en', 'de']} onValueChange={(v) => log('lang', v)} />
    <GlassTiltCard id="t" className="p-5">Tilt</GlassTiltCard>
    <GlassSpotlightCard className="h-24 p-4">Spot</GlassSpotlightCard>
    <GlassHoldButton id="h" duration={700} successLabel="Done" onConfirm={() => log('hold', 1)}>Hold</GlassHoldButton>
    <GlassControlCenter><GlassControlSlider label="Sound" icon={<I />} defaultValue={40} onValueChange={(v) => log('sound', v)} onValueCommit={(v) => log('soundc', v)} /><GlassControlToggle label="Own" icon={<I />} onPressedChange={(v) => log('own', v)} /></GlassControlCenter>
    <GlassCalculator onValueChange={(v) => log('calc', v)} />
    <GlassDock aria-label="Apps">{[0, 1, 2, 3].map((i) => <GlassDockItem key={i} label={`App ${i}`} icon={<I />} onSelect={() => log('dock', i)} />)}</GlassDock>
    <GlassBentoGrid columns={2} className="col-span-2">{[2, 1, 1, 1].map((a, i) => <GlassBentoTile key={i} across={a as 1} title={`T${i}`} />)}</GlassBentoGrid>
    <GlassXYPad onValueChange={(v) => log('xy', v)} onValueCommit={(v) => log('xyc', v)} />
    <GlassViewer360 alt="Thing" images={D} className="w-60" onValueChange={(v) => log('view', v)} onValueCommit={(v) => log('viewc', v)} />
    <GlassBrowserTabs aria-label="Files" className="col-span-2" defaultItems={tabs} defaultValue="nine" onValueChange={(v) => log('tab', v)}>{tabs.map((t) => <GlassBrowserTabsPanel key={t.value} value={t.value}>Panel {t.label}</GlassBrowserTabsPanel>)}</GlassBrowserTabs>
    <GlassJsonViewer data={json} title="J" className="h-60" />
    <Words n={n} /></div></Suspense>
}
