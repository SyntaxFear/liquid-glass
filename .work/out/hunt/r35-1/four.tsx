import { useState } from 'react'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { Switch } from '@/components/liquid-glass/controls/Switch'
const log = (x: string) => void ((window as any).log ??= []).push(x)
const LONG = 'Donaudampfschifffahrtsgesellschaftskapitänsmütze'
export function Result() {
  const [n, set] = useState(0)
  return <main className="p-4 grid gap-6"><div id="r1"><GlassResultPage kind={n % 2 ? 'done' : 'error'} level={2} title={<>Go to <a href="#t">{LONG}</a></>} details={<div>Ref <GlassSoftButton onClick={() => log('copy')}>Copy</GlassSoftButton></div>} actions={<><GlassResultPageAction onClick={() => { log('again'); set(n + 1) }}>Again {LONG}</GlassResultPageAction><GlassResultPageAction variant="quiet" asChild><a href="#home">Home</a></GlassResultPageAction></>}>Write to <a href="#mail">us</a></GlassResultPage></div>
    <div id="r2"><GlassResultPage size="md" title="" icon={null} details={null} actions={null}>{0}</GlassResultPage></div>
    <div id="r3" className="flex h-80 flex-col overflow-y-auto"><GlassResultPage title="In a column" actions={<GlassResultPageAction>Go</GlassResultPageAction>} /></div></main>
}
export function Stack() {
  const [w, setW] = useState('')
  return <main className="p-6 grid gap-8 grid-cols-[minmax(0,1fr)]"><GlassCardStack id="k1" aria-label="Tips" className="max-w-72" onValueChange={(v) => log('v' + v)} countLabel={(a, b) => `Karte ${a} von ${b}`}>
    <article key="a"><h3>One</h3><a href="#one">read</a> <GlassSoftButton onClick={() => log('do')}>Do</GlassSoftButton><Switch label="S" onChange={(c) => log('sw' + c)} /><GlassInput aria-label="note" value={w} onChange={(e) => setW(e.target.value)} className="w-full" /><GlassMenu><GlassMenuTrigger>Menu</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => log('it')}>Item</GlassMenuItem></GlassMenuContent></GlassMenu></article>
    <article key="b">{LONG}</article>{null}{false}<article key="c">Three</article></GlassCardStack>
    <GlassCardStack id="k2" aria-label="None" className="max-w-72" empty={<GlassSoftButton onClick={() => log('new')}>New</GlassSoftButton>}>{[]}</GlassCardStack>
    <GlassCardStack id="k3" aria-label="One" className="max-w-72"><p>Alone</p></GlassCardStack>
  </main>
}
export function Sankey() {
  const data = [{ from: 'Salary', to: 'Budget', value: 3200 }, { from: LONG, to: 'Budget', value: 900 }, { from: 'Budget', to: 'Rent', value: 1400 }, { from: 'Budget', to: 'Food', value: 620 }, { from: 'Budget', to: 'Tiny', value: 1 }]
  const [a, set] = useState<string | number | null>(null)
  return <main className="p-6 grid gap-4 grid-cols-[minmax(0,1fr)]"><p id="act">{String(a)}</p><GlassSankeyChart id="c1" aria-label="Money" data={data} active={a} onActiveChange={(x) => { log('a:' + x); set(x) }} /><div className="flex h-60 flex-col overflow-y-auto"><GlassSankeyChart id="c2" aria-label="Two" data={data} /><p>{LONG} {LONG}</p></div><GlassSankeyChart aria-label="Three" data={[]} empty={<GlassSoftButton onClick={() => log('imp')}>Import</GlassSoftButton>} /></main>
}
