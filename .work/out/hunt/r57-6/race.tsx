'use client'
import { useEffect, useState } from 'react'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassDynamicIsland, type GlassActivity } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassField, GlassFieldLabel, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassSeatPicker } from '@/components/liquid-glass/glass-seat-picker'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'

const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const pic = (bg: string, c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160"><path fill="${bg}" d="M0 0h90v160H0z"/><circle cx="45" cy="70" r="24" fill="${c}"/></svg>`)}`
const Sky = () => <><span aria-hidden className="absolute top-0 left-[6%] -z-10 size-72 rounded-full bg-[#0a84ff]" /><span aria-hidden className="absolute right-[6%] bottom-0 -z-10 size-72 rounded-full bg-[#ff9f0a]" /></>
export const App = () => {
  const [done, setDone] = useState<string[]>([]), [list, setList] = useState(true), [fold, setFold] = useState(true), [runs, setRuns] = useState<GlassActivity[]>([]), [grp, setGrp] = useState<string | null>(null)
  const [from, setFrom] = useState<string | null>('2026-04'), [to, setTo] = useState<string | null>('2026-10'), [terms, setTerms] = useState(false), [locked, setLocked] = useState(true), [km, setKm] = useState(3.2), [tent, setTent] = useState<string[]>([]), [who, setWho] = useState('5')
  useEffect(() => { const t = setInterval(() => setKm((k) => (k >= 10 ? 0 : Math.round((k + 0.1) * 10) / 10)), 1500); return () => clearInterval(t) }, [])
  const run = (id: string, label: string) => setRuns((r) => r.some((a) => a.id === id) ? r : [...r, { id, label, leading: <b>{id}</b>, trailing: label.split(' ')[0], content: <div className="space-y-3"><p className="font-semibold">{label}</p><GlassGauge label="Weg" value={km} max={10} size="sm" format={(v) => `${v}`} showRange target={10} /><GlassSoftButton size="lg" className="w-full" onClick={() => setRuns((r) => r.filter((a) => a.id !== id))}>Im Ziel</GlassSoftButton></div> }])
  return <div>
    <GlassScrollProgress />
    <GlassDynamicIsland activities={runs.map((a) => a)} size="sm" className="fixed inset-x-0 top-2 z-40" />
    <section className="relative isolate px-4 pt-20 pb-10"><Sky /><h1 className="mb-5 text-3xl font-semibold">Lauf für die Brücke</h1>
      <GlassStoryViewer className="mb-4" people={[{ id: 'a', name: 'Annegret', stories: [{ id: 'a1', src: pic('#234', '#fc6'), alt: 'Die Brücke' }] }, { id: 'b', name: 'Bürgermeister', stories: [{ id: 'b1', src: pic('#532', '#9cf'), alt: 'Ein Band', caption: 'Um zehn geht es los' }] }]} />
      <GlassBentoGrid variant="glass" columns={3}><GlassBentoTile across={2} title={<h2>Gelaufen</h2>} description="Alle zusammen"><div className="flex h-full items-end gap-6"><GlassGauge label="Kilometer" value={km} max={10} target={8} format={{ maximumFractionDigits: 1 }} showRange /><GlassSoftButton onClick={() => { run('1', 'Annegret läuft'); setTimeout(() => run('2', 'Bodo läuft'), 400); setTimeout(() => run('3', 'Chloé läuft'), 800) }}>Startschuss</GlassSoftButton></div></GlassBentoTile><GlassBentoTile title={<h2>Urkunde</h2>}><div className="flex h-full items-end gap-2"><GlassDownloadButton href="/guide.pdf" filename="Urkunde.pdf" variant="soft" label="Laden" pendingLabel="Lädt" successLabel="Geladen" /><GlassDownloadButton href="/gibt-es-nicht.pdf" variant="soft" iconOnly label="Startnummer laden" /></div></GlassBentoTile></GlassBentoGrid>
      <GlassSpotlightGroup className="mt-6 grid gap-3 sm:grid-cols-2"><GlassSpotlightCard variant="glass" className="p-5"><p className="text-[17px] font-semibold">Mitlaufen</p><GlassSelect aria-label="Strecke" value={who} onValueChange={(v: any) => setWho(v)} options={[{ value: '5', label: '5 Kilometer' }, { value: '10', label: '10 Kilometer' }]} className="mt-3 w-full" /><GlassSoftButton size="lg" className="mt-3 w-full" onClick={() => setTerms(true)}>{`${who} Kilometer anmelden`}</GlassSoftButton></GlassSpotlightCard><GlassSpotlightCard variant="glass" className="p-5"><p className="text-[17px] font-semibold">Zuschauen</p><p className="text-sm opacity-70">An der Straße ist Platz für alle.</p></GlassSpotlightCard></GlassSpotlightGroup></section>
    <section className="space-y-6 px-4 py-8"><GlassFieldRow><GlassField name="from"><GlassFieldLabel>Von</GlassFieldLabel><GlassMonthPicker today="2026-12-14" min="2025-11" max={to ?? '2026-12'} value={from} onValueChange={(v) => { log('from ' + v); setFrom(v) }} currentLabel="Dieser Monat" clearLabel="Leeren" chooseLabel="Monat wählen" className="w-full" /></GlassField><GlassField name="to"><GlassFieldLabel>Bis</GlassFieldLabel><GlassMonthPicker today="2026-12-14" min={from ?? '2025-11'} max="2026-12" value={to} onValueChange={(v) => { log('to ' + v); setTo(v) }} currentLabel="Dieser Monat" clearLabel="Leeren" chooseLabel="Monat wählen" className="w-full" /></GlassField></GlassFieldRow>
      <GlassPanel className="p-4"><GlassSankeyChart aria-label="Spenden" format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} data={from && to ? [{ from: 'Läuferinnen', to: 'Topf', value: 4200 }, { from: 'Bäckerei', to: 'Topf', value: 800 }, { from: 'Topf', to: 'Brücke', value: 4400 }, { from: 'Topf', to: 'Tee', value: 600 }] : []} empty="Kein Zeitraum" /></GlassPanel>
      <div className="grid gap-6 md:grid-cols-2"><GlassPanel className="p-4"><GlassSeatPicker aria-label="Zeltplätze" size="lg" stage="Der Fluss" max={1} freeLabel="Frei" takenLabel="Belegt" pickedLabel="Deiner" rows={['A', 'B'].map((r) => ({ label: r, seats: [`${r}1`, `${r}2`, null, `${r}3`] }))} taken={['A1']} value={tent} onValueChange={(v) => { log('tent ' + v); setTent(v) }} /></GlassPanel>
        <div className="relative mx-auto h-[440px] w-[240px] overflow-clip rounded-[40px] bg-neutral-200 dark:bg-neutral-800"><div className="grid h-full place-items-center"><GlassButton onClick={() => setLocked(true)}>Sperren</GlassButton></div><GlassLockScreen inline locked={locked} onLockedChange={(l) => { log('locked ' + l); setLocked(l) }} wallpaper={pic('#234', '#fc6')}><GlassItemGroup size="sm"><GlassItem title="Lauf" description="Morgen um zehn" /></GlassItemGroup></GlassLockScreen></div></div></section>
    <section className="relative isolate px-4 py-8"><Sky /><GlassPricingTable variant="glass" currency="EUR" labels={{ choose: 'Nehmen', pending: 'Moment', success: 'Gut', current: 'Deine Karte' }} plans={[{ value: 'k', title: 'Kind', price: 0, unit: 'pro Lauf', features: ['Startnummer'] }, { value: 'e', title: 'Erwachsen', price: 12.5, unit: 'pro Lauf', highlighted: true, features: ['Startnummer', 'Übernachtung im Zelt'] }]} onChoose={async (p) => { await wait(500); log('plan ' + p); toast.success('Gut') }} className="mx-auto max-w-lg" /></section>
    <section className="relative isolate px-3 pt-12 pb-3"><Sky /><GlassFooter variant="glass"><GlassFooterBrand href="#top" description="Ein Verein.">Brückenlauf</GlassFooterBrand><GlassFooterLinks>{[['Lauf', ['Strecke', 'Zeiten']], ['Verein', ['Satzung', 'Datenschutzerklärung']]].map(([t, l]: any) => <GlassFooterGroup key={t} title={t} open={grp === t} onOpenChange={(o) => setGrp(o ? t : null)}>{l.map((x: string) => <GlassFooterLink key={x} href="#top">{x}</GlassFooterLink>)}</GlassFooterGroup>)}</GlassFooterLinks><GlassFooterEnd>© 2026<GlassFooterActions><GlassSoftButton size="sm" onClick={() => setList(true)}>Erste Schritte</GlassSoftButton></GlassFooterActions></GlassFooterEnd></GlassFooter></section>
    {list && <GlassOnboardingChecklist variant="glass" title="Erste Schritte" doneTitle="Alles fertig" progressLabel={(a, b) => `${a} von ${b}`} dismissLabel="Weg damit" open={fold} onOpenChange={setFold} onDismiss={() => setList(false)} value={done} onValueChange={(v) => { log('steps ' + v); setDone(v) }} className="fixed end-4 bottom-4 z-30" steps={[{ value: 'shoe', label: 'Schuhe suchen', description: 'Beide.' }, { value: 'sign', label: 'Anmelden', action: <GlassSoftButton onClick={() => setTerms(true)}>Zur Anmeldung</GlassSoftButton> }]} />}
    <GlassDialog open={terms} onOpenChange={setTerms}><GlassDialogContent><GlassDialogTitle>Bedingungen</GlassDialogTitle><div className="relative"><GlassScrollProgress className="absolute" /><div className="h-48 overflow-y-auto pt-2 text-sm leading-6" tabIndex={0} role="group" aria-label="Text" id="terms">{Array.from({ length: 8 }, (_, i) => <p key={i} className="mb-3">{i + 1}. Wer läuft, läuft für sich und für die Brücke.</p>)}</div></div><GlassDialogFooter><GlassDialogClose>Nein</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { setDone((d) => [...new Set([...d, 'sign'])]); toast.success('Angemeldet') }}>Ja</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </div>
}
