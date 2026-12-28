import { useEffect, useRef, useState } from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDownloadButton, type GlassDownload } from '@/components/liquid-glass/glass-download-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (x: unknown) => { (w().said ??= []).push(x) }
const never = () => new Promise<void>(() => {})
const told = { onDownloaded: () => say('there'), onDownloadError: (e: unknown) => say(String(e)) }

export const Basic = () => <div className="flex items-center gap-2"><GlassDownloadButton href="/files/map%20one.bin?x=1" {...told} /><i data-next>next</i></div>
/** The work is the test's: window.d is { signal, progress, done, fail }. */
export const Yours = () => <div className="flex items-center gap-2"><GlassDownloadButton filename="own.txt" onDownload={(d: GlassDownload) => new Promise((done, fail) => { say('start'); w().d = { ...d, done, fail } })} {...told} /><i data-next>next</i></div>
export const Soft = () => <GlassPanel className="flex items-center gap-2 p-3"><GlassDownloadButton variant="soft" filename="own.txt" onDownload={(d: GlassDownload) => new Promise((done, fail) => { w().d = { ...d, done, fail } })} {...told} resetAfter={500} /><i data-next>next</i></GlassPanel>
export const Many = () => <GlassPanel className="flex flex-wrap gap-2 p-3">{Array.from({ length: 60 }, (_, i) => <GlassDownloadButton key={i} variant="soft" size="sm" iconOnly label={`Download ${i}`} onDownload={never} />)}</GlassPanel>
export const Empty = () => <div className="flex gap-2"><GlassDownloadButton /><GlassDownloadButton iconOnly onDownload={never} /></div>
export const Long = () => <div className="flex flex-wrap gap-2"><GlassDownloadButton label="ჩამოტვირთვა" pendingLabel="იტვირთება" successLabel="ჩამოტვირთულია" errorLabel="სცადეთ თავიდან" onDownload={never} /><GlassDownloadButton size="lg" label="Herunterladen" pendingLabel="Wird geladen" successLabel="Heruntergeladen" errorLabel="Nochmal" onDownload={never} /></div>
export const Far = () => <GlassDownloadButton href="https://elsewhere.test/a.png" {...told} />
export const Off = () => <><GlassDownloadButton data-at="off" disabled onDownload={() => say('start')} /><fieldset disabled><GlassDownloadButton data-at="set" onDownload={() => say('start')} /></fieldset></>
export const InForm = () => <form onSubmit={(e) => { e.preventDefault(); say([...new FormData(e.currentTarget).keys()].join() || 'none') }}><input name="q" aria-label="q" /><GlassDownloadButton onDownload={() => {}} /><button>Send</button></form>
export const Own = () => { const r = useRef<HTMLButtonElement>(null); w().ref = r; return <GlassDownloadButton ref={r} id="own" data-x="1" className="w-60" style={{ marginTop: 3 }} onClick={(e) => { say('click'); if (w().stop) e.preventDefault() }} onDownload={() => say('start')} aria-label="Download the map" /> }
export const Leaves = () => { const [there, set] = useState(true); w().leave = () => set(false); return there ? <GlassDownloadButton onDownload={(d) => new Promise((_, no) => { w().d = d; d.signal.addEventListener('abort', () => { say('abort'); no(d.signal.reason) }) })} {...told} /> : null }
export const InDialog = () => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><GlassDownloadButton variant="soft" onDownload={never} /></GlassDialogContent></GlassDialog>
/** A parent that draws itself again all the time, with an icon and handlers made in its render. */
export const Again = () => {
  const [n, set] = useState(0)
  useEffect(() => { const t = setInterval(() => set((x) => x + 1), 40); return () => clearInterval(t) }, [])
  return <div data-draws={n}>{(['glass', 'soft'] as const).map((v) => <GlassDownloadButton key={v} variant={v} data-at={v} onDownload={() => never()} icon={<svg viewBox="0 0 24 24" data-n={{ n } as never} fill="none" stroke="currentColor"><circle cx="12" cy="12" r="8" /></svg>} />)}</div>
}
export const Looks = () => <div className="grid justify-items-start gap-3">{(['sm', 'md', 'lg'] as const).map((s) => <div key={s} className="flex flex-wrap gap-3">{[0.42, null, 1].map((x) => <GlassDownloadButton key={String(x)} size={s} onDownload={({ progress }) => (progress(x), x === 1 ? undefined : never())} />)}<GlassDownloadButton size={s} iconOnly onDownload={({ progress }) => (progress(0.42), never())} /><GlassPanel className="flex gap-2 p-2"><GlassDownloadButton variant="soft" size={s} onDownload={({ progress }) => (progress(0.42), never())} /><GlassDownloadButton variant="soft" size={s} iconOnly onDownload={({ progress }) => (progress(0.42), never())} /></GlassPanel></div>)}<GlassDownloadButton onDownload={() => { throw new Error('no') }} /></div>
/** On a colour of yours: the ring and its square are drawn in the colour of the words. */
export const Tinted = () => <GlassDownloadButton material="tinted" className="bg-[#1e6ef4] text-white" onDownload={never} />
/** One button that is given another file: window.file(name). */
export const Other = () => { const [name, set] = useState('a'); w().file = set; return <GlassDownloadButton href={`/files/${name}`} filename={name} {...told} /> }
