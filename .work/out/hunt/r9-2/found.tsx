// What the page-by-page check of the docs (26 December) found in the components.
import { useState } from 'react'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger } from '@/components/liquid-glass/glass-menubar'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import Ask from '@/docs/demos/glass-data-table-ask'
const w = window as any
function tone() { const n = 16000, d = new DataView(new ArrayBuffer(44 + n)); [0x52494646, 36 + n, 0x57415645, 0x666d7420, 16, 0x10001, 8000, 8000, 0x80001, 0x64617461, n].forEach((x, i) => d.setUint32(i * 4, x, x < 0x50000000)); for (let i = 0; i < n; i++) d.setUint8(44 + i, 128 + 90 * Math.sin(i / 5)); return URL.createObjectURL(new Blob([d], { type: 'audio/wav' })) }
export function Bars() { const [a] = useState(tone); return <div className="p-5"><GlassAudioPlayer src={a} label="tone" /></div> }
export function Chat() { return <div style={{ height: 1600 }}><GlassMessageScroller aria-label="Chat" className="h-80 w-96">{Array.from({ length: 25 }, (_, i) => <GlassMessage key={i} name={i % 2 ? 'Ana' : 'Kofi'} time="9:41">{`Message ${i}`}</GlassMessage>)}</GlassMessageScroller></div> }
export function Bar() { const did = (x: string) => () => { (w.did ??= []).push(x) }; return <div className="p-5"><GlassMenubar aria-label="Mail"><GlassMenubarMenu><GlassMenubarTrigger>File</GlassMenubarTrigger><GlassMenubarContent><GlassMenuItem onSelect={did('new')}>New</GlassMenuItem><GlassMenuItem onSelect={did('open')}>Open</GlassMenuItem></GlassMenubarContent></GlassMenubarMenu><GlassMenubarMenu><GlassMenubarTrigger>View</GlassMenubarTrigger><GlassMenubarContent><GlassMenuItem onSelect={did('notes')}>Notes</GlassMenuItem><GlassMenuItem disabled onSelect={did('off')}>Off</GlassMenuItem></GlassMenubarContent></GlassMenubarMenu></GlassMenubar></div> }
export function Reels() { const [v, set] = useState<string | null>(null); w.v = v; return <div className="p-5"><GlassDateReel aria-label="When" mode="datetime" value={v} onValueChange={set} /><button onClick={() => set(null)}>empty</button></div> }
export { default as Half } from '@/docs/demos/glass-date-picker-time'
export function Win() { return <div className="p-5"><p>Page</p><GlassFloatingWindow title="Call" defaultOpen>Hello</GlassFloatingWindow></div> }
export function Rows() { return <div className="w-72 p-5"><GlassTable density="compact" aria-label="Figures"><GlassTableHeader><GlassTableRow>{['City', 'One', 'Two', 'Three', 'Four'].map((x) => <GlassTableHead key={x}>{x}</GlassTableHead>)}</GlassTableRow></GlassTableHeader><GlassTableBody>{['Lisbon', 'Oaxaca'].map((c) => <GlassTableRow key={c}><GlassTableHead scope="row">{c}</GlassTableHead>{[1, 2, 3, 4].map((x) => <GlassTableCell key={x} numeric>{`1${x},000`}</GlassTableCell>)}</GlassTableRow>)}</GlassTableBody></GlassTable></div> }
export { Ask }
