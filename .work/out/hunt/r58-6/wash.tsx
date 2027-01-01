'use client'
import { useEffect, useMemo, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Calendar03Icon, Route01Icon, Settings01Icon, UserGroupIcon, SentIcon, LibraryIcon } from '@hugeicons/core-free-icons'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassNotificationCenter, type GlassNotification } from '@/components/liquid-glass/glass-notification-center'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassReceipt } from '@/components/liquid-glass/glass-receipt'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
const W = globalThis as any, log = (s: string) => (W.L ??= []).push(s), wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const I = (i: any) => <HugeiconsIcon icon={i} />
const ICONS = [['Hemd', Route01Icon, 'Kleidung'], ['Mantel', UserGroupIcon, 'Kleidung'], ['Kleid', SentIcon, 'Kleidung'], ['Decke', LibraryIcon, 'Haus'], ['Vorhang', Calendar03Icon, 'Haus'], ['Teppich', Settings01Icon, 'Haus']].map(([name, i, group]: any) => ({ name, icon: I(i), group }))
const TIMES: Record<string, number[]> = { Baumwolle: [40, 60, 90], Wolle: [20, 30], Seide: [20] }
const MIX: Record<string, number[]> = { Baumwolle: [6, 4, 2], Wolle: [3, 1, 5], Seide: [2, 0, 7] }
const wav = (sec: number) => { const r = 8000, n = r * sec, v = new DataView(new ArrayBuffer(44 + n)); [0x52494646, 36 + n, 0x57415645, 0x666d7420, 16, 0x10001, r, r, 0x80001, 0x64617461, n].forEach((w, i) => v.setUint32(i * 4, w, w < 0x50000000)); for (let i = 0; i < n; i++) v.setUint8(44 + i, 128); return URL.createObjectURL(new Blob([v], { type: 'audio/wav' })) }
type Job = { id: string; what: string; cloth: string; min: number; eur: number; state: 'da' | 'läuft' | 'fertig' }
let n = 3, fails = 0
export const App = () => {
  const [view, setView] = useState('jobs'), [jobs, setJobs] = useState<Job[]>([{ id: 'j1', what: 'Mantel', cloth: 'Wolle', min: 30, eur: 18.5, state: 'fertig' }, { id: 'j2', what: 'Decke', cloth: 'Baumwolle', min: 60, eur: 12.9, state: 'läuft' }])
  const [news, setNews] = useState<readonly GlassNotification[]>([]), [cloth, setCloth] = useState('Baumwolle'), [deg, setDeg] = useState<any>(40), [mix, setMix] = useState(MIX.Baumwolle!), [what, setWhat] = useState<string | null>(null)
  const [eur, setEur] = useState<number | null>(12.9), [calc, setCalc] = useState(false), [files, setFiles] = useState<string[]>([]), [hit, setHit] = useState<string | null>(null), [play, setPlay] = useState(false)
  useEffect(() => { const u = [wav(6), wav(5)]; setFiles(u); const t = setTimeout(() => setNews([{ id: 'a', title: 'Mantel ist fertig', description: 'Fach 12, bis Samstag um sechs', group: 'Aufträge', type: 'success', time: new Date(Date.now() - 65 * 60e3), href: '#j1', onSelect: (e: any) => { e.preventDefault(); setHit('j1') } }, { id: 'b', title: 'Waschmittel geht zur Neige', group: 'Laden', type: 'warning', time: new Date(Date.now() - 50 * 3600e3) }]), 600); return () => { clearTimeout(t); u.forEach((x) => URL.revokeObjectURL(x)) } }, [])
  const words = useMemo(() => { const m = new Map<string, number>(); jobs.forEach((j) => { m.set(j.what, (m.get(j.what) ?? 0) + 3); m.set(j.cloth, (m.get(j.cloth) ?? 0) + 1) }); return [...m].map(([label, value]) => ({ label, value })) }, [jobs])
  W.done = (id: string) => { setJobs((a) => a.map((j) => (j.id === id ? { ...j, state: 'fertig' } : j))); setNews((a) => [{ id: id + 'x', title: `${jobs.find((j) => j.id === id)?.what} ist fertig`, group: 'Aufträge', type: 'success', time: new Date() }, ...a]) }
  const pick = (c: string) => { setCloth(c); setMix(MIX[c]!); if (!TIMES[c]!.includes(deg)) setDeg(TIMES[c]![0]) }
  return <div className="min-h-dvh"><header className="mx-auto flex max-w-3xl flex-wrap items-center gap-3 p-4"><h1 className="flex-1 text-xl font-semibold">Wäscherei Kern</h1>
    <GlassSheet side="right"><GlassSheetTrigger>{`Neues (${news.filter((i) => !i.read).length})`}</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Was es Neues gibt</GlassSheetTitle><GlassSheetBody><GlassNotificationCenter variant="bare" title="Neues" className="w-full" items={news} onItemsChange={(a) => { log(`news ${a.length}/${a.filter((i) => !i.read).length}`); setNews(a) }} labels={{ clear: 'Leeren', empty: 'Nichts Neues', unread: (c: number) => `${c} ungelesen`, markRead: 'Gelesen', remove: 'Entfernen' } as any} /></GlassSheetBody><GlassSheetFooter><GlassSheetClose>Zu</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet></header>
    <main className="mx-auto max-w-3xl space-y-6 p-4">
      <GlassTabs aria-label="Ansicht" value={view} onValueChange={setView} options={[{ value: 'jobs', label: 'Aufträge' }, { value: 'new', label: 'Annahme' }, { value: 'shop', label: 'Laden' }]} />
      {view === 'jobs' && <GlassAccordion>{jobs.map((j) => <GlassAccordionItem key={j.id} value={j.id} className={hit === j.id ? 'outline-2 outline-[#0088ff]' : ''}><GlassAccordionTrigger>{`${j.what}, ${j.state}`}</GlassAccordionTrigger><GlassAccordionContent><GlassReceipt variant="bare" className="w-full" title="Wäscherei Kern" currency="EUR" details={[{ label: 'Auftrag', value: j.id.toUpperCase(), copy: true }]} items={[{ id: 'w', title: j.what, description: `${j.cloth}, ${j.min} Grad`, price: j.eur }]} adjustments={[{ label: 'davon Mehrwertsteuer 19 %', amount: (j.eur * 0.19 / 1.19).toLocaleString('de', { style: 'currency', currency: 'EUR' }) }]} payments={j.state === 'fertig' ? [{ label: 'Bar', amount: j.eur }] : []} labels={{ subtotal: 'Zwischensumme', total: 'Gesamt', copy: 'Kopieren' }} /><div className="mt-3 flex gap-2">{j.state === 'läuft' && <GlassSoftButton onClick={() => W.done(j.id)}>Fertig</GlassSoftButton>}<GlassSoftButton onClick={() => { const was = jobs; setJobs(jobs.filter((x) => x !== j)); toast(`${j.what} abgeholt`, { action: { label: 'Zurück', onAction: () => setJobs(was) } }) }}>Abgeholt</GlassSoftButton></div></GlassAccordionContent></GlassAccordionItem>)}</GlassAccordion>}
      {view === 'new' && <GlassPanel className="p-5"><GlassForm className="space-y-6" onReset={() => { log('reset'); pick('Baumwolle'); setWhat(null); setEur(12.9) }} onSubmit={async (v: any) => { log(JSON.stringify(v)); await wait(600); if (!fails++) throw new Error('printer'); const id = 'j' + n++; setJobs((a) => [{ id, what: v.what, cloth, min: deg, eur: eur ?? 0, state: 'läuft' }, ...a]); setView('jobs'); toast.success('Angenommen') }}>
        <GlassField name="what"><GlassFieldLabel>Was ist es</GlassFieldLabel><GlassIconPicker asChild icons={ICONS} required value={what} onValueChange={(w) => { log('what ' + w); setWhat(w) }} labels={{ search: 'Suchen' } as any}><GlassButton type="button">{what ?? 'Wählen'}</GlassButton></GlassIconPicker><GlassFieldError match="valueMissing">Bitte wählen.</GlassFieldError></GlassField>
        <GlassSelect label="Stoff" options={Object.keys(TIMES).map((v) => ({ value: v, label: v }))} value={cloth} onValueChange={(c: any) => pick(c)} />
        <GlassField name="deg"><GlassFieldLabel>Wie warm</GlassFieldLabel><GlassWheelPicker unit="Grad" options={TIMES[cloth]!} value={deg} onValueChange={(d) => { log('deg ' + d); setDeg(d) }} /></GlassField>
        <GlassField name="mix"><GlassFieldLabel>Mittel</GlassFieldLabel><GlassEqualizer className="w-full max-w-xs" name="mix" bands={['Seife', 'Bleiche', 'Weich']} min={0} max={8} format={(v) => `${v} ml`} curve={false} value={mix} onValueChange={setMix} onValueCommit={(m) => log('mix ' + m)} /></GlassField>
        <GlassField name="eur"><GlassFieldLabel>Preis</GlassFieldLabel><div className="flex gap-2"><GlassInput className="min-w-0 flex-1" inputMode="decimal" value={eur == null ? '' : eur.toLocaleString('de')} onChange={(e: any) => { const v = parseFloat(e.target.value.replace(',', '.')); setEur(isNaN(v) ? null : v) }} /><GlassButton type="button" onClick={() => setCalc(true)}>Rechnen</GlassButton></div></GlassField>
        <GlassFormMessage failed="Der Drucker schläft. Noch einmal." /><div className="flex gap-3"><GlassButton type="reset">Zurücksetzen</GlassButton><GlassFormSubmit>Annehmen</GlassFormSubmit></div></GlassForm></GlassPanel>}
      {view === 'shop' && <><GlassPanel className="p-5"><GlassWordCloud aria-label="Was wir waschen" data={words} empty="Noch nichts" /></GlassPanel><GlassButton onClick={() => setPlay(true)}>Musik im Laden</GlassButton></>}
    </main>
    <GlassDialog open={calc} onOpenChange={setCalc}><GlassDialogContent><GlassDialogTitle>Preis</GlassDialogTitle><GlassCalculator className="w-full" value={eur} onValueChange={setEur} onResult={(r, s) => log(`${s} = ${r}`)} /><GlassDialogFooter><GlassDialogClose variant="solid">Übernehmen</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassDialog open={play} onOpenChange={setPlay}><GlassDialogContent><GlassDialogTitle>Musik</GlassDialogTitle><GlassPlaylist className="w-full" title="Im Laden" speeds={[1, 1.5]} tracks={[{ id: 'm1', title: 'Seifenblasen', src: files[0] ?? '', duration: 6 }, { id: 'm2', title: 'Schleudergang', src: files[1] ?? '', duration: 5 }]} onValueChange={(s) => log('song ' + s)} /><GlassDialogFooter><GlassDialogClose>Zu</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </div>
}
