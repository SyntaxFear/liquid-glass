import { useEffect, useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { Bookmark02Icon, Share01Icon, TextFontIcon, Moon02Icon } from '@hugeicons/core-free-icons'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassQuickLook, GlassQuickLookItem } from '@/components/liquid-glass/glass-quick-look'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassDrawingCanvas, type GlassDrawing } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetClose } from '@/components/liquid-glass/glass-sheet'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Switch } from '@/components/liquid-glass/controls/Switch'
const W: any = window
const log = (...a: any[]) => (W.heard ??= []).push(a)
const wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
const I = (i: any) => <HugeiconsIcon icon={i} />
const Harbour = () => <svg viewBox="0 0 600 340" role="img" aria-label="A plan of the harbour" className="block w-full bg-[#dcebf5]"><path d="M0 220q120-60 240 0t360-20v140H0z" fill="#7fb3cf" /><path d="M60 60h120v60H60zM220 40h150v80H220zM420 70h110v50H420z" fill="#c9b99a" />{['Pier 1', 'Fish hall', 'Customs'].map((t, i) => <text key={t} x={80 + i * 170} y={95} fontSize="9" fill="#222">{t}, built 19{10 + i * 7}</text>)}<text x="200" y="280" fontSize="7" fill="#123">depth 4.2 m at low water</text></svg>
type C = { id: number; name: string; text: string; likes: number; liked: boolean; sketch?: GlassDrawing | null }
const art = {
  harbour: { title: 'The harbour gets a new pier', likes: 1282, q: 'Should cars stay off the pier?', opts: [['yes', 'Yes, always', 41], ['summer', 'In summer', 33], ['no', 'No', 12]] as const, place: 'Batumi', sky: { temperature: 18, condition: 'rain' as const, high: 20, low: 13 }, comments: [{ id: 1, name: 'Nino Kapanadze', text: 'About time. The old one creaks.', likes: 24, liked: true }, { id: 2, name: 'Tomás Rivera', text: 'And the fishermen?', likes: 3, liked: false }] as C[] },
  snow: { title: 'First snow on the pass', likes: 86, q: 'Will you drive up this week?', opts: [['go', 'Yes', 5], ['wait', 'I wait', 9]] as const, place: 'Gudauri', sky: { temperature: -4, condition: 'snow' as const, high: -1, low: -9 }, comments: [] as C[] },
}
type Id = keyof typeof art
const para = 'The council met for six hours on Tuesday and nobody left early. The plan had lain in a drawer since the spring, and the drawer, as the clerk put it, had been warm. By the evening there was a vote, a list of what is to be built, and a second list of what is not. '
export function News() {
  const [page, setPage] = useState<Id | 'desk'>('harbour')
  const [vote, setVote] = useState<Record<string, string | null>>({}), [liked, setLiked] = useState<Record<string, boolean>>({}), [saved, setSaved] = useState<Id[]>([])
  const [comments, setComments] = useState<Record<Id, C[]>>({ harbour: art.harbour.comments, snow: [] }), [writing, setWriting] = useState(false)
  const [sky, setSky] = useState<any>(null), [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark'), [big, setBig] = useState(false), [which, setWhich] = useState<Id>('harbour')
  useEffect(() => { document.documentElement.dataset.theme = dark ? 'dark' : 'light' }, [dark])
  useEffect(() => { setSky(null); if (page === 'desk') return; const t = setTimeout(() => setSky(art[page].sky), 800); return () => clearTimeout(t) }, [page])
  const go = (n: Id | 'desk') => ({ href: '#' + n, current: page === n, onClick: (e: any) => { e.preventDefault(); setPage(n); scrollTo(0, 0) } })
  const a = page === 'desk' ? null : art[page], id = page as Id
  const reach = (k: Id) => { const base = art[k].opts.reduce((n, o) => n + o[2], 0) + (vote[k] ? 1 : 0); return [{ label: 'Opened it', value: art[k].likes * 9 }, { label: 'Read to the end', value: art[k].likes * 3 }, { label: 'Liked it', value: art[k].likes + (liked[k] ? 1 : 0), tone: 'red' as const }, { label: 'Voted', value: base }] }
  return <div className={`flow-root min-h-screen bg-[#fbfaf7] text-neutral-900 dark:bg-[#17181b] dark:text-white ${big ? 'text-[19px] leading-8' : ''}`}>
    <GlassNavbar><GlassNavbarBrand href="#h">The Quay</GlassNavbarBrand><GlassNavbarLinks><GlassNavbarLink {...go('harbour')}>Harbour</GlassNavbarLink><GlassNavbarLink {...go('snow')}>Snow</GlassNavbarLink><GlassNavbarLink {...go('desk')}>Desk</GlassNavbarLink></GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction onClick={() => setDark(!dark)}>{dark ? 'Day' : 'Night'}</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main id="main" className="mx-auto max-w-2xl px-4 py-6">
      {a && <article key={page} className="grid gap-6 leading-7">
        <h1 className="text-3xl font-semibold">{a.title}</h1>
        <div className="flex flex-wrap items-center gap-3"><GlassLikeButton label="Like the story" count={a.likes + (liked[id] ? 1 : 0)} pressed={!!liked[id]} onPressedChange={(p) => { log('like', p); setLiked((l) => ({ ...l, [id]: p })) }} />
          <GlassLikeButton label="Keep" showLabel tone="blue" icon={I(Bookmark02Icon)} defaultPressed={saved.includes(id)} onPressedChange={async (p) => { await wait(500); if (!W.net) { W.net = 1; throw new Error('offline') } setSaved((s) => p ? [...s, id] : s.filter((x) => x !== id)) }} onPressError={() => toast.error('Not kept. Try again.')} /></div>
        <p>{para}{para}</p>
        <GlassSkeleton loading={!sky} shape="block" className="min-h-32 max-w-80">{sky && <GlassWeatherCard place={a.place} {...sky} days={[{ date: '2026-10-17', condition: 'clear', high: 21, low: 13 }, { date: '2026-10-18', condition: 'rain', high: 17, low: 12, rain: .7 }]} />}</GlassSkeleton>
        <p>{para}</p>
        <figure><GlassMagnifier zoom={3}><Harbour /></GlassMagnifier><figcaption className="mt-2 text-sm">Point at it to read the small print.</figcaption></figure>
        <p>{para}{para}{para}</p>
        <GlassPoll question={a.q} options={a.opts.map(([value, label, votes]) => ({ value, label, votes }))} value={vote[id] ?? null} onValueChange={(v) => { log('vote', v); setVote((all) => ({ ...all, [id]: v as string })) }} note="2 days left" />
        {vote[id] && <GlassSoftButton className="justify-self-start" onClick={() => setVote((all) => ({ ...all, [id]: null }))}>Take my vote back</GlassSoftButton>}
        <GlassQuickLook files={[{ name: 'Plan.svg', src: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="600" height="400" fill="#7fb3cf"/></svg>')}`, size: 800 }, { name: 'Minutes.txt', src: 'data:text/plain,Six%20hours.', size: 11 }, { name: 'Lost.csv', src: '/nowhere/lost.csv', size: 99 }]}><div className="flex flex-wrap gap-3">{[0, 1, 2].map((i) => <GlassQuickLookItem key={i} index={i} />)}</div></GlassQuickLook>
        <p>{para}{para}{para}{para}</p>
        <section className="grid gap-3"><div className="flex items-center"><h2 className="text-lg font-semibold">Letters {comments[id].length}</h2><GlassSoftButton className="ms-auto" onClick={() => setWriting(true)}>Write one</GlassSoftButton></div>
          {!!comments[id].length && <GlassPanel className="p-2"><ul>{comments[id].map((c) => <li key={c.id} className="flex gap-3 p-3"><GlassAvatar name={c.name} size="sm" /><div className="min-w-0 flex-1 text-sm leading-5"><p className="font-semibold">{c.name}</p><p>{c.text}</p>{c.sketch && <GlassDrawingCanvas readOnly value={c.sketch} aria-label={`Sketch by ${c.name}`} className="mt-2 h-28 w-48" />}</div><GlassLikeButton variant="soft" size="sm" label={`Like the letter by ${c.name}`} count={c.likes} defaultPressed={c.liked} onPressedChange={(p) => { log('letter', c.id, p) }} /></li>)}</ul></GlassPanel>}</section>
      </article>}
      {page === 'desk' && <div className="grid gap-5"><h1 className="text-3xl font-semibold">Desk</h1><GlassTabs aria-label="Story" value={which} onValueChange={(v) => setWhich(v as Id)} options={[{ value: 'harbour', label: 'Harbour' }, { value: 'snow', label: 'Snow' }]} /><GlassFunnelChart aria-label="How far they come" data={reach(which)} xLabel="Step" valueLabel="Readers" /><GlassPoll results="always" question={art[which].q} options={art[which].opts.map(([value, label, votes]) => ({ value, label, votes }))} value={vote[which] ?? null} ended note="as it stands" /></div>}
    </main>
    <GlassBackToTop showProgress className="bottom-24" />
    <GlassRadialMenu label="The story" className="fixed right-4 bottom-4 z-20" icon={I(Share01Icon)} items={[{ label: 'Share', icon: I(Share01Icon), onSelect: () => { log('share'); toast('Address copied') } }, { label: 'Larger words', icon: I(TextFontIcon), onSelect: () => setBig((b) => !b) }, { label: 'Night', icon: I(Moon02Icon), onSelect: () => setDark((d) => !d) }]} />
    <GlassSheet side="right" open={writing} onOpenChange={setWriting}><GlassSheetContent><GlassSheetTitle>A letter</GlassSheetTitle><GlassForm onSubmit={async (v: any) => { await wait(500); if (/spam/.test(v.text)) return { text: 'Not like this.' }; setComments((all) => ({ ...all, [id]: [...all[id], { id: Date.now(), name: 'You', text: v.text, likes: 0, liked: false, sketch: W.sketch }] })); setWriting(false); toast('Printed') }}><GlassSheetBody className="grid gap-4"><GlassField name="text"><GlassFieldLabel>Your words</GlassFieldLabel><GlassTextarea required className="w-full" /><GlassFieldError match="valueMissing">Write something.</GlassFieldError></GlassField><GlassField name="sketch"><GlassFieldLabel>A sketch, if you like</GlassFieldLabel><GlassDrawingCanvas onValueChange={(d) => { W.sketch = d }} /></GlassField></GlassSheetBody><GlassSheetFooter><GlassSheetClose>Not now</GlassSheetClose><GlassFormSubmit pendingLabel="Sending">Send</GlassFormSubmit></GlassSheetFooter></GlassForm></GlassSheetContent></GlassSheet>
    <div className="px-4 pb-8 pt-4"><Switch label="Large words" checked={big} onChange={setBig} /></div>
    <GlassToaster side="top" />
  </div>
}
