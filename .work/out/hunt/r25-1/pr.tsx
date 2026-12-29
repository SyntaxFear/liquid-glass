import { useEffect, useState } from 'react'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassThemeSwitcher, type GlassTheme } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { Switch } from '@/components/liquid-glass/controls/Switch'
/** A plan by the hour; tasks added; each change saved by the server, which locks what has begun. */
export const Plan = () => {
  const [t, set] = useState<GlassGanttTask[]>([]), [log, sl] = useState<string[]>([])
  useEffect(() => { const x = setTimeout(() => set([{ value: 'a', label: 'Load', start: '2026-10-12T08:00', end: '2026-10-12T10:00', locked: true }, { value: 'b', label: 'Drive', start: '2026-10-12T10:00', end: '2026-10-12T14:00', after: 'a' }, { value: 'c', label: 'Unload', start: '2026-10-12T14:00', end: '2026-10-12T15:00', after: 'b' }]), 500); return () => clearTimeout(x) }, [])
  return <main className="p-4"><GlassButton onClick={() => set((l) => [...l, { value: 'n' + l.length, label: 'New ' + l.length, start: '2026-10-12T16:00', after: 'c' }])}>Add</GlassButton><GlassGanttChart aria-label="Day" now="2026-10-12T09:30" tasks={t} onTasksChange={set} onTaskChange={(x) => sl((l) => [...l, `${x.value} ${x.start}..${x.end ?? ''}`])} /><p data-l="">{log.join(' | ')}</p></main>
}
/** Bills in a table: one runs out of time, a second try works, a third says how far it is. */
export const Bills = () => { const [n, sn] = useState(0); return <main className="flex flex-col gap-3 p-4"><GlassDownloadButton label="Bill" filename="bill.txt" onDownload={async ({ progress }) => { sn(n + 1); progress(null); await new Promise((r) => setTimeout(r, 300)); if (n === 0) return new Response('gone', { status: 503 }); return new Response('ok') }} onDownloadError={(e) => document.body.setAttribute('data-e', String(e))} onDownloaded={() => document.body.setAttribute('data-ok', '1')} /><GlassDownloadButton href="/no-such.pdf" label="Contract" /></main> }
/** A shop's picture in a dialog, changed by its thumbnails. */
export const Look = () => { const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><rect width="900" height="600" fill="${c}"/><circle cx="300" cy="300" r="60" fill="#fff"/></svg>`)}`; const [c, s] = useState('#c33'); return <main className="p-4"><GlassDialog><GlassDialogTrigger>See</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Shoe</GlassDialogTitle><GlassMagnifier zoom={3} rest={{ x: 33, y: 50 }}><img src={pic(c)} alt="Shoe" /></GlassMagnifier><GlassButton onClick={() => s('#36c')}>Blue</GlassButton></GlassDialogContent></GlassDialog></main> }
/** Themes for a profile: saved with the form, undone, cleared by the server. */
export const Cover = () => { const [v, s] = useState<string | undefined>('linear-gradient(90deg, red, rgb(0 0 255 / 50%))'), [saved, ss] = useState(''); return <main className="p-4"><form onSubmit={(e) => { e.preventDefault(); ss(String(new FormData(e.currentTarget).get('cover'))) }}><GlassGradientPicker name="cover" value={v} onValueChange={s} /><button>Save</button></form><button onClick={() => s('repeating-linear-gradient(45deg, #000, #fff 10px)')}>Odd</button><button onClick={() => s('linear-gradient(to right, #111, #eee)')}>Words</button><p data-s="">{saved}</p><div className="h-10" style={{ background: v }} /></main> }
/** The account keeps the theme: the server knows it later. */
export const Account = () => { const [t, s] = useState<GlassTheme>(); useEffect(() => { const x = setTimeout(() => s('dark'), 700); return () => clearTimeout(x) }, []); useEffect(() => { if (t) document.documentElement.dataset.theme = t === 'system' ? 'light' : t }, [t]); return <main className="flex gap-3 p-4"><GlassThemeSwitcher value={t} onValueChange={(x) => setTimeout(() => s(x), 150)} /><GlassThemeSwitcher compact value={t} onValueChange={(x) => setTimeout(() => s(x), 150)} /></main> }
/** Colleagues' clocks, chosen by a switch; one zone does not exist. */
export const Team = () => { const [z, s] = useState(['Asia/Tbilisi', 'Mars/Base']); return <main className="flex flex-wrap gap-4 p-4"><GlassButton onClick={() => s(['Asia/Kolkata', 'Asia/Tbilisi', 'America/St_Johns'])}>More</GlassButton>{z.map((x) => <GlassAnalogClock key={x} timeZone={x} at="2026-10-16T09:00Z" label={x} />)}</main> }
/** Learning by cards: the next one comes face up. */
export const Cards = () => { const W = [['Haus', 'house'], ['Baum', 'tree'], ['Meer', 'sea']]; const [i, s] = useState(0), [f, sf] = useState(false); return <main className="p-4"><GlassFlipCard aria-label="Word" className="h-40 w-64 p-5" flipped={f} onFlippedChange={sf} front={<b>{W[i][0]}</b>} back={<div><b>{W[i][1]}</b><Switch label="Known" defaultChecked={false} /></div>} /><GlassButton onClick={() => { sf(false); s((i + 1) % 3) }}>Next</GlassButton></main> }
