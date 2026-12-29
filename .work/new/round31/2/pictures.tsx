import { useEffect, useRef, useState } from 'react'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassBentoGrid, GlassBentoTile } from '@/components/liquid-glass/glass-bento-grid'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassNavbar } from '@/components/liquid-glass/glass-navbar'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import Switch from '@/components/liquid-glass/controls/Switch'
const hooks = [
  { id: 'evt_1', type: 'order.paid', at: new Date(0), order: { total: 48.5, mail: 'ana@example.com', lines: [{ sku: 'LAMP', n: 1 }, { sku: 'CUP', n: 4 }] }, tries: 1 },
  { id: 'evt_2', type: 'order.refunded', order: { total: -48.5, mail: 'kwame@example.com', lines: [] }, tries: 3, error: 'Timed out after 30 s\nat step 2' },
]
export const Hooks = () => { const [at, set] = useState('0'); return <div className="grid max-w-3xl grid-cols-[14rem_1fr] gap-4"><GlassListbox aria-label="Events" value={at} onValueChange={(v: any) => v && set(v)} options={hooks.map((h, i) => ({ value: String(i), label: h.type }))} /><GlassJsonViewer title={hooks[+at]!.id + '.json'} data={hooks[+at]} search="Search" /></div> }
export const Live = () => { const [n, set] = useState(0); useEffect(() => { const t = setInterval(() => set((x) => x + 1), 500); return () => clearInterval(t) }, []); return <GlassJsonViewer aria-label="State" search="Find" data={{ tick: n, server: { cpu: n / 10, jobs: Array.from({ length: 60 }, (_, i) => ({ name: 'job ' + i, done: i < n })) } }} defaultExpanded={['/server', '/server/jobs']} className="h-80 max-w-md" /> }
const files: Record<string, string> = { 'mail.html': '<h1>Hello {{name}}</h1>\n<p>Your order is on its way.</p>\n', 'mail.css': 'h1 {\n  color: #0088ff;\n}\n', 'data.json': '{ "name": "Ana" }' }
export const Files = () => {
  const [f, setF] = useState('mail.html'), [all, setAll] = useState(files), [ran, setRan] = useState('')
  return <div className="flex max-w-xl flex-col gap-3"><GlassTabs aria-label="File" value={f} onValueChange={setF} options={Object.keys(files).map((v) => ({ value: v, label: v }))} />
    <GlassCodeEditor aria-label={f} lang={f.split('.')[1]!} value={all[f]!} onValueChange={(v) => setAll((a) => ({ ...a, [f]: v }))} rows={8} maxRows={8} wrap onKeyDown={(e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); setRan(all[f]!) } }} />
    <iframe title="Preview" srcDoc={all['mail.html']!.replace('{{name}}', 'Ana') + `<style>${all['mail.css']}</style>`} className="h-24 w-full bg-white" /><output data-out="">{ran}</output></div>
}
export const Note = () => { const r = useRef<HTMLTextAreaElement>(null); const [v, s] = useState<string>(''); return <div className="max-w-md"><GlassCodeEditor ref={r} title="README.md" lang="md" value={v} onValueChange={s} wrap placeholder="Write" /><GlassButton onClick={() => { s((x) => x + '\n## Next'); r.current?.focus() }}>Insert heading</GlassButton><GlassButton onClick={() => s('')}>Clear</GlassButton></div> }
const words: any = { en: ['Stay by the sea', 'Rooms'], de: ['Am Meer bleiben', 'Zimmer'], ar: ['ابق على البحر', 'غرف'], ja: ['海辺に泊まる', '部屋'] }
export const Site = () => { const [l, set] = useState('en'); useEffect(() => { document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr' }, [l]); return <div style={{ minHeight: 1200 }}><header className="flex items-center justify-between gap-3"><b>Pier</b><GlassLanguageSwitcher languages={Object.keys(words)} value={l} onValueChange={set} align="end" /></header><h1 className="mt-20 text-3xl">{words[l][0]}</h1><GlassLanguageSwitcher size="sm" display="code" languages={Object.keys(words)} value={l} onValueChange={set} /></div> }
const said = [['Ana Beridze', 'The oven went at six in the morning. We were open again by noon.'], ['Kwame Boateng', 'I wrote to them on a Sunday and had an answer before the coffee was ready. It was the right answer, too, which I had not expected of anybody on a Sunday, and they stayed until the thing worked. My neighbours moved over the week after, and the baker, and the school.'], ['Yuki', '👍'], ['Lucía Ortega', 'It simply works.\nEvery day.']]
export const Wall = () => <section className="mx-auto max-w-4xl"><h2 className="mb-4 text-2xl font-semibold">What people say</h2><div className="grid gap-4 md:grid-cols-2">{said.map(([n, t], i) => <GlassTestimonial key={n} name={n!} description="Owner" rating={i ? 5 : 4.5} lines={3} trailing={i === 1 ? 'Trustpilot, May 2026' : undefined} href={i ? '#' + n : undefined}>{t}</GlassTestimonial>)}</div></section>
const flat = [0, 0, 0, 0, 0, 0]
export const Player = () => { const [on, setOn] = useState(true), [g, setG] = useState(flat), [log, setLog] = useState<string[]>([]), [per, setPer] = useState('Phones'); const [mem, setMem] = useState<any>({ Phones: flat, Car: [6, 3, 0, 0, 2, 4] }); return <GlassCard className="flex w-full max-w-sm flex-col gap-4 p-5"><div className="flex justify-between"><span>Equalizer</span><Switch aria-label="On" checked={on} onChange={setOn} /></div><GlassSelect label="For" value={per} onValueChange={(v: any) => { setMem({ ...mem, [per]: g }); setPer(v); setG(mem[v]) }} options={[{ value: 'Phones', label: 'Phones' }, { value: 'Car', label: 'Car' }]} /><GlassEqualizer aria-label="Equalizer" className="w-full" value={g} disabled={!on} onValueChange={setG} onValueCommit={(v) => setLog((l) => [...l, v.join()])} /><GlassButton onClick={() => setG(flat)}>Flat</GlassButton><output data-out="">{g.join()} / {log.length}</output></GlassCard> }
const svg = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200"><rect width="900" height="1200" fill="teal"/><circle cx="450" cy="600" r="300" fill="gold"/></svg>')
export const Pic = () => <GlassBentoGrid><GlassBentoTile across={2} title="One" media={<picture><source srcSet={svg} type="image/avif" /><img src={svg} alt="" /></picture>} /><GlassBentoTile across={2} title="Two" media={<img src={svg} alt="" />} /></GlassBentoGrid>
