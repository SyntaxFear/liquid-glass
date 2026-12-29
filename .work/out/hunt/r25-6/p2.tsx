import { useEffect, useRef, useState } from 'react'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassOrgChart, type GlassOrgItem } from '@/components/liquid-glass/glass-org-chart'
import { GlassPlaylist } from '@/components/liquid-glass/glass-playlist'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
// A gallery: one share sheet for each picture, contacts fetched as it opens; one action deletes the picture
export const Gallery = () => {
  const [pics, setP] = useState(['one', 'two']), [who, setWho] = useState<string[]>([]), [log, setLog] = useState('')
  return <div>{pics.map((n) => <GlassShareSheet key={n} onOpenChange={(o) => { if (o) void wait(500).then(() => setWho(['Ana B', 'Tom C'])) }}><GlassShareSheetTrigger>{`Share ${n}`}</GlassShareSheetTrigger>
    <GlassShareSheetContent title={`Picture ${n}`} url={`/p/${n}`}><GlassShareSheetRow label="People">{who.map((w) => <GlassShareSheetTarget key={w} label={w} shape="circle" onSelect={async () => { await wait(300); setLog(`${n} to ${w}`) }} />)}</GlassShareSheetRow>
      <GlassShareSheetActions><GlassShareSheetCopy onCopied={(t) => setLog(t)} /><GlassShareSheetAction label="Delete" onSelect={async () => { await wait(200); setP((x) => x.filter((y) => y !== n)) }} /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>)}<p data-log="">{log}</p></div>
}
// A blog: the text comes from a server, another article follows on the same page
export const Blog = () => {
  const [n, setN] = useState(0), [text, setT] = useState<string[]>([]), art = useRef<HTMLElement>(null)
  useEffect(() => { setT([]); void wait(300).then(() => setT(Array.from({ length: n ? 60 : 30 }, (_, i) => `Paragraph ${i} of article ${n}`))) }, [n])
  return <div><GlassScrollProgress from={art} className="top-0" /><header className="h-20">Blog <button className="fixed right-2 top-4 z-50" onClick={() => { setN(n + 1); scrollTo(0, 0) }}>next article</button></header><article ref={art}>{text.map((t) => <p key={t} className="h-16">{t}</p>)}</article><footer className="h-[1500px]">Comments</footer></div>
}
// A company: people are found, moved to another boss, and a branch loaded when opened
export const Company = () => {
  const [items, setI] = useState<GlassOrgItem[]>([]), [v, setV] = useState<string | null>(null)
  useEffect(() => void wait(300).then(() => setI([{ value: '1', label: 'Boss', children: [{ value: '2', label: 'Sales', children: [{ value: '4', label: 'Nia' }] }, { value: '3', label: 'Works' }] }])), [])
  return <div className="w-[500px]"><GlassOrgChart aria-label="Company" items={items} value={v} onValueChange={async (x) => { await wait(60); setV(x) }} empty="Loading" /><button onClick={() => setI([{ value: '1', label: 'Boss', children: [{ value: '2', label: 'Sales' }, { value: '3', label: 'Works', children: [{ value: '4', label: 'Nia' }, { value: '5', label: 'New one' }] }] }])}>move</button><p data-log="">{String(v)}</p></div>
}
const wav = (s: number) => { const n = 8000 * s, v = new DataView(new ArrayBuffer(44 + n)); [0x52494646, 36 + n, 0x57415645, 0x666d7420, 16, 0x10001, 8000, 8000, 0x80001, 0x64617461, n].forEach((x, i) => v.setUint32(i * 4, x, x < 0x50000000)); for (let i = 0; i < n; i++) v.setUint8(44 + i, 128); return URL.createObjectURL(new Blob([v], { type: 'audio/wav' })) }
// A radio: songs are added while one plays, a filter hides the one that plays, and the place is kept
const songs = ['Aa', 'Bb', 'Cc'].map((t, i) => ({ id: t, title: `Song ${t}`, artist: 'X', src: wav(i ? 30 : 2), duration: i ? 30 : 2 }))
export const Radio = () => { const [q, setQ] = useState(''), [l, setL] = useState(songs), [on, setOn] = useState<string | null>(null)
  return <div className="w-80"><input aria-label="find" value={q} onChange={(e) => setQ(e.target.value)} /><GlassPlaylist tracks={l.filter((s) => s.title.toLowerCase().includes(q))} value={on} onValueChange={setOn} /><button onClick={() => setL([...l, { id: 'Dd', title: 'Song Dd', artist: 'Y', src: wav(30), duration: 30 }])}>more</button><p data-log="">{String(on)}</p></div> }
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160"><path fill="${c}" d="M0 0h90v160H0z"/></svg>`)}`
// Stories opened by an avatar of the page's own, seen kept at a server, one deleted out of the viewer
export const Feed = () => { const [open, setO] = useState(false), [who, setW] = useState('a'), [seen, setS] = useState<string[]>([]), [gone, setG] = useState<string[]>([])
  const people = ['a', 'b'].map((p) => ({ id: p, name: `Person ${p}`, stories: ['1', '2'].map((s) => ({ id: p + s, src: pic(s === '1' ? '#345' : '#a63'), alt: p + s, caption: `Story ${p}${s}`, seen: seen.includes(p + s) })).filter((s) => !gone.includes(s.id)) })).filter((p) => p.stories.length)
  return <div><button onClick={() => { setW('b'); setO(true) }}>open b</button><GlassStoryViewer row={false} people={people} open={open} onOpenChange={setO} person={who} onPersonChange={setW} duration={30} onSeen={(s) => { void wait(100).then(() => setS((x) => [...x, s.id!])) }} actions={(p, s) => <button onClick={async () => { await wait(100); setG((g) => [...g, s.id!]) }}>delete {s.id}</button>} /><p data-log="">{String(open)}|{who}|{seen.join()}|{gone.join()}</p></div> }
// Apps with rights that come from the server; one is chosen and the page is slow
export const Suite = () => { const [apps, setA] = useState<any[]>([]), [on, setOn] = useState('mail'), [ask, setAsk] = useState(false)
  useEffect(() => void wait(1500).then(() => setA([{ value: 'mail', label: 'Mail' }, { value: 'docs', label: 'Docs' }, { value: 'admin', label: 'Admin', disabled: true }, { value: 'help', label: 'Help' }])), [])
  return <div className="flex justify-end"><GlassAppSwitcher apps={apps} value={on} align="end" onValueChange={async (v) => { if (v === 'help') return setAsk(true); await wait(200); setOn(v) }} /><GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Leave?</GlassDialogTitle></GlassDialogContent></GlassDialog><p data-log="">{on}</p></div> }
// A canvas: the menu's actions depend on what is chosen, and one opens a dialog
export const Board = () => { const [has, setHas] = useState(false), [ask, setAsk] = useState(false), [log, setLog] = useState('')
  const items = [{ label: 'New', icon: <Glyph name="plus" />, onSelect: () => { setHas(true); setLog('new') } }, { label: 'File', icon: <Glyph name="file" />, onSelect: () => setLog('file') }, { label: 'Delete', icon: <Glyph name="trash" />, disabled: !has, onSelect: () => setAsk(true) }]
  return <div className="h-[700px]"><div className="fixed right-4 bottom-4"><GlassRadialMenu label="Do" items={items} /></div><GlassDialog open={ask} onOpenChange={setAsk}><GlassDialogContent><GlassDialogTitle>Delete it?</GlassDialogTitle><button onClick={() => { setHas(false); setAsk(false) }}>Yes</button></GlassDialogContent></GlassDialog><p data-log="">{log}</p></div> }
const gl = ['plus', 'file', 'trash', 'check', 'search'] as const
// Folders in a list, each with its icon saved at a server that refuses one
export const Folders = () => { const [f, setF] = useState<{ n: string; i: string | null }[]>([{ n: 'One', i: 'file' }, { n: 'Two', i: null }])
  return <form onSubmit={(e) => { e.preventDefault() }} className="w-80">{f.map((x) => <div key={x.n} className="flex gap-3 p-2"><GlassIconPicker aria-label={`Icon of ${x.n}`} name={x.n} icons={gl.map((name) => ({ name, icon: <Glyph name={name} /> }))} value={x.i} onValueChange={async (i) => { await wait(80); if (i !== 'trash') setF((l) => l.map((y) => (y.n === x.n ? { ...y, i } : y))) }} /><b>{x.n}</b></div>)}<p data-log="">{f.map((x) => x.n + x.i).join()}</p></form> }
// Learning: cards come in pages from a server, the last one asks for more
export const Words = () => { const [w, setW] = useState(['one', 'two', 'three']), [at, setAt] = useState(0), asked = useRef(false)
  useEffect(() => { if (at >= w.length - 1 && !asked.current) { asked.current = true; void wait(300).then(() => setW((x) => [...x, 'four', 'five'])) } }, [at, w])
  return <div className="w-72"><GlassCardStack aria-label="Words" value={at} onValueChange={setAt}>{w.map((x) => <p key={x} className="h-24">{x}</p>)}</GlassCardStack><p data-log="">{at}</p></div> }
// Settings: files one goes between, saved with a delay, checked at a server
export const Files = () => { const [txt, setTxt] = useState<Record<string, string>>({ 'a.json': '{\n  "a": 1\n}', 'b.css': '.x {\n  color: red;\n}' }), [f, setF] = useState('a.json'), [pr, setPr] = useState<any[]>([])
  useEffect(() => { let on = true; void wait(200).then(() => { if (!on) return; try { if (f.endsWith('json')) JSON.parse(txt[f]); setPr([]) } catch { setPr([{ line: 2, message: 'Not JSON' }]) } }); return () => { on = false } }, [txt, f])
  return <div className="w-[500px]"><button onClick={() => setF('a.json')}>a.json</button><button onClick={() => setF('b.css')}>b.css</button><GlassCodeEditor title={f} lang={f.split('.')[1]} value={txt[f]} onValueChange={(v) => setTxt((t) => ({ ...t, [f]: v }))} problems={pr} /><pre data-log="">{txt[f]}</pre></div> }
