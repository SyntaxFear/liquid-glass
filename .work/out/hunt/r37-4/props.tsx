import { useState } from 'react'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassDrawingCanvas, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassHeatmap, GlassHeatmapDays } from '@/components/liquid-glass/glass-heatmap'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassMasonryGrid } from '@/components/liquid-glass/glass-masonry-grid'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassPricingTable } from '@/components/liquid-glass/glass-pricing-table'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
const log = (...a: any[]) => { ((window as any).log ??= []).push(a) }
const M = 60_000, box = 'relative flex min-h-60 w-full items-center justify-center'
const opts = [{ value: 'a', label: 'Ein Nachmittag am See', votes: 1200 }, { value: 'b', label: 'Tanzen', votes: 830, disabled: true }, { value: 'c', label: 'Beides', votes: 3 }]
const wave: GlassDrawing = { width: 440, height: 240, strokes: [{ color: 'currentColor', points: Array.from({ length: 41 }, (_, i) => [60 + i * 8, 80 + 18 * Math.sin(i / 3.2), 4] as [number, number, number]) }] }
const plans = [{ value: 's', title: 'Klein', price: { m: 9.9, y: 99 }, features: ['1 Kurs'], disabled: true }, { value: 'l', title: 'Groß', price: null, priceLabel: 'Auf Anfrage', href: '#x', actionLabel: 'Schreib uns', badge: 'Neu', featuresTitle: 'Alles aus Klein, und', features: ['8 Kurse'] }]
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="72" height="128"><path fill="${c}" d="M0 0h72v128H0z"/></svg>`)}`
export const One = () => { const [open, setOpen] = useState(false); const [pr, setPr] = useState<string>('b'); return (
  <div className="flex flex-col gap-8">
    <GlassPoll question="Was machen wir?" options={opts} results="always" locale="de" votesLabel={(n) => `${n} Stimmen`} note="noch 2 Tage" name="poll" onValueChange={(v) => log('poll', v)} />
    <GlassPoll question="Vorbei" options={opts} defaultValue="c" ended ownLabel="Deine Stimme" />
    <GlassOnboardingChecklist variant="glass" readOnly level={3} title="Erste Schritte" defaultValue={['x']} defaultOpen={false} progressLabel={(d, t) => `${d} von ${t} erledigt`} doneLabel="Erledigt" onOpenChange={(o) => log('list', o)} steps={[{ value: 'x', label: 'Konto' }, { value: 'y', label: 'Schuhe', description: 'Weiche.' }, { value: 'z', label: 'Aus', disabled: true }]} />
    <GlassPricingTable variant="glass" plans={plans} periods={[{ value: 'm', label: 'Monat', unit: 'im Monat' }, { value: 'y', label: 'Jahr', unit: 'im Jahr' }]} defaultPeriod="y" currency="EUR" locale="de" labels={{ choose: 'Nehmen', period: 'Zahlung' }} onChoose={() => {}} />
    <GlassStoryViewer people={[{ id: 'a', name: 'Ada', stories: [{ id: '1', src: pic('#c96f4a'), alt: 'Rot' }] }, { id: 'b', name: 'Bo', stories: [{ id: '2', src: pic('#2f6f8f'), alt: 'Blau', duration: 1 }, { id: '3', src: pic('#588b8b'), alt: 'Grün' }] }]} row={false} open={open} onOpenChange={(o, d) => { log('story', o, d.reason); setOpen(o) }} person={pr} onPersonChange={setPr} duration={Infinity} onSeen={(s) => log('seen', s.id)} />
    <button onClick={() => setOpen(true)}>Stories</button>
    <GlassCardStack variant="bare" controls={false} defaultValue={2} aria-label="Bilder" className="h-40 max-w-60" onValueChange={(v) => log('card', v)}>{['#8ec5e8', '#f6d6a8', '#f2b5a7', '#cfd8ea'].map((c, i) => <div key={c} className="flex size-full items-center justify-center rounded-[28px] text-neutral-900" style={{ background: c }}>Karte {i + 1}</div>)}</GlassCardStack>
  </div>) }
export const Two = () => { const [d, setD] = useState<GlassDrawing | null>(wave); const [v, setV] = useState<number | null>(3); return (
  <div className="flex flex-col gap-8">
    <GlassDrawingCanvas size="lg" aria-label="Blatt" value={d} onValueChange={setD} colors={[{ value: '#ff383c', label: 'Rot' }, 'currentColor']} defaultBrush={{ tool: 'marker', color: '#ff383c', thickness: 6 }} onBrushChange={(b) => log('brush', b.tool)} labels={{ pen: 'Stift' }} className="h-80" />
    <div className="flex gap-4"><GlassDrawingCanvas readOnly aria-label="Klein" value={d} className="h-24 w-40" /><GlassDrawingCanvas toolbar={false} disabled aria-label="Aus" className="h-24 w-40" /></div>
    <div className="flex flex-wrap items-center gap-3"><GlassDownloadButton size="lg" material="tinted" className="bg-[#1e6ef4] text-white" label="Alles" successLabel="Fertig" resetAfter={600} onDownload={() => log('dl')} onDownloaded={() => log('dl done')} /><GlassDownloadButton variant="soft" label="Fehler" errorLabel="Nochmal" onDownload={async () => { throw new Error('x') }} onDownloadError={(e) => log('dl err', String(e))} /><GlassDownloadButton label="Noch nicht" /><GlassDownloadButton iconOnly label="Von hier" href="data:text/plain,hello" filename="Hallo.txt" /></div>
    <GlassFontPicker aria-label="Schrift" size="lg" fonts={['Lora', { family: 'Wing', label: 'Zeichen', symbols: true, category: 'Bilder' }, { family: 'Sora', css: 'var(--x)', category: 'Serifenlos' }]} loadFont={(f) => { log('font', f) }} defaultValue="Lora" clearable={false} allLabel="Alle" empty="Nichts" name="f" />
    <GlassAddressInput legend="Lieferadresse" size="lg" defaultValue={{ country: 'DE', line1: 'Marktstraße 21', postalCode: '80331', city: 'München' }} countries={['DE', 'US']} regions={{ US: [{ value: 'CA', label: 'California' }, { value: 'NY', label: 'New York' }] }} labels={{ country: 'Land', street: 'Straße' }} optionalLabel="freiwillig" required className="max-w-120" onValueChange={(a) => log('addr', a.country, a.region)} />
    <GlassCalculator size="lg" locale="de" value={v} onValueChange={(n) => { log('calc', n); setV(n) }} labels={{ equals: 'Gleich' }} className="w-full max-w-88" />
  </div>) }
export const Three = () => (
  <div className="flex flex-col gap-8">
    <GlassDurationPicker aria-label="Pause" units={['minutes', 'seconds']} min={0.5 * M} max={10 * M} defaultValue={90_500} intro={false} onValueChange={(v) => log('dur', v)} />
    <GlassDurationPicker aria-label="Reise" units={['days', 'hours', 'minutes']} readOnly value={90_061_000} locale="de" className="w-full" />
    <GlassDurationPicker aria-label="Leer" disabled />
    <GlassHeatmap aria-label="Grad" rows={['Porto', 'Faro']} columns={['Jan', 'Feb', 'Mär', 'Apr']} data={[[-2, 4, 9, null], [0, 7, 12, 18]]} tone="orange" belowTone="blue" steps={3} min={-5} max={20} format={(v) => `${v}°`} legend={false} defaultActive={{ row: 0, column: 0 }} onActiveChange={(c) => log('cell', c)} />
    <GlassHeatmap aria-label="Leer" rows={['a']} columns={['b']} data={[[null]]} empty="Noch nichts" />
    <GlassHeatmapDays aria-label="Tage" data={[{ date: '2026-10-12', value: 5 }, { date: '2026-11-02', value: 9 }]} from="2026-10-01" to="2026-11-30" weekStartsOn={1} locale="de" color="#c2185b" />
    <GlassMasonryGrid columns={2} columnWidth={300} className="gap-6">{[60, 120, 40, 90].map((h, i) => <GlassPanel key={i} className="p-4" data-m=""><div style={{ height: h }}>{i + 1}</div></GlassPanel>)}</GlassMasonryGrid>
    <div className={box}><GlassRadialMenu label="Werkzeug" spread="top" radius={96} size="md" icon={<b>W</b>} onOpenChange={(o) => log('radial', o)} items={['Stift', 'Text', 'Kreis'].map((l) => ({ label: l, icon: <i>{l[0]}</i>, onSelect: () => log('tool', l) }))} /></div>
    <GlassHotspots className="max-w-sm"><div className="h-60 rounded-3xl bg-[#e4ebf2]" /><GlassHotspot x={0} y={0} label="Ecke" mark="A" pulse={false} side="right" align="start" cardClassName="w-40" onOpenChange={(o) => log('spot', o)}>Oben links</GlassHotspot><GlassHotspot x={100} y={100} label="Weiter" mark="B" onClick={() => log('spot plain')} /></GlassHotspots>
  </div>)
