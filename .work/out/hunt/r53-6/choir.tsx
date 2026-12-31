// A choir's app on a phone first: stories of the last trip, a vote on the encore, who sings the concert, how full the church is, the Latin words, sheet music, a ticket order.
import { useEffect, useState } from 'react'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassGauge } from '@/components/liquid-glass/glass-gauge'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassUserMenu } from '@/components/liquid-glass/glass-user-menu'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { throwConfetti } from '@/components/liquid-glass/glass-confetti'
import { GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const pic = (a: string, b: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160"><path fill="${a}" d="M0 0h90v160H0z"/><circle cx="45" cy="70" r="26" fill="${b}"/></svg>`)}`
const dot = (c: string) => <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2"><path d={c} /></svg>
const SINGERS = [['Ana', 'Soprano'], ['Bea', 'Soprano'], ['Cleo', 'Soprano'], ['Dora', 'Alto'], ['Eva', 'Alto'], ['Fay', 'Alto'], ['Gio', 'Tenor'], ['Hugo', 'Tenor'], ['Ivo', 'Bass'], ['Jan', 'Bass']].map(([n, v]) => ({ value: n.toLowerCase(), label: n, group: v, disabled: n === 'Ivo' }))
const WORDS = [['Gloria', 'Glory'], ['Pax', 'Peace'], ['Lux', 'Light']]
export function App() {
  const [me, setMe] = useState<any>(null), [tab, setTab] = useState('home'), [seen, setSeen] = useState<string[]>(['a1']), [open, setOpen] = useState(false)
  const [encore, setEncore] = useState<string[]>([]), [ended, setEnded] = useState(false), [sing, setSing] = useState<string[]>(['ana', 'dora', 'ivo']), [sold, setSold] = useState<number | null>(null)
  const [word, setWord] = useState(0), [known, setKnown] = useState(0), [font, setFont] = useState<string | null>(null), [send, setSend] = useState(false)
  useEffect(() => { const t = setTimeout(() => { setMe({ name: 'Eva Lind', email: 'eva@choir.example', status: 'online' }); setSold(212) }, 900); return () => clearTimeout(t) }, [])
  const story = (id: string, a: string, b: string, caption: string) => ({ id, src: pic(a, b), alt: caption, caption, when: '2h', seen: seen.includes(id) })
  const people = [{ id: 'gio', name: 'Gio', stories: [story('a1', '#1c2447', '#f2b93b', 'On the bus'), story('a2', '#27493c', '#ffffff', 'The first rehearsal')] }, { id: 'bea', name: 'Bea', stories: [story('b1', '#7c3aed', '#30d158', 'Our new robes')] }, { id: 'jan', name: 'Jan', stories: [] }]
  const icon = { home: dot('M4 11l8-7 8 7v9H4z'), cast: dot('M8 11a4 4 0 100-8 4 4 0 000 8zM2 21c0-4 3-7 6-7s6 3 6 7M17 8v8M13 12h8'), words: dot('M5 4h14v16H5zM9 9h6M9 13h6'), more: dot('M5 12h.01M12 12h.01M19 12h.01') }
  return (
    <div className="mx-auto min-h-dvh max-w-2xl p-4 pb-32 text-neutral-900 dark:text-white">
      <GlassNavbar className="mb-5"><GlassNavbarBrand href="#">Lake Choir</GlassNavbarBrand><GlassNavbarActions><GlassUserMenu variant="plain" user={me}><GlassMenuItem onSelect={() => setTab('more')}>Settings</GlassMenuItem><GlassMenuItem onSelect={() => setOpen(true)}>Stories</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem onSelect={() => { setMe(null); toast('Bye') }}>Sign out</GlassMenuItem></GlassUserMenu></GlassNavbarActions></GlassNavbar>
      <GlassTabBar aria-label="Sections" value={tab} onValueChange={setTab} items={[{ value: 'home', label: 'Home', icon: icon.home }, { value: 'cast', label: 'Concert', icon: icon.cast }, { value: 'words', label: 'Words', icon: icon.words }, { value: 'more', label: 'More', icon: icon.more }]} className="fixed bottom-6 left-1/2 z-10 -translate-x-1/2">
        <GlassTabBarPanel value="home"><div className="flex flex-col gap-5">
          <GlassStoryViewer people={people} open={open} onOpenChange={(o, d: any) => { say(`story ${o} ${d?.reason}`); setOpen(o) }} onSeen={(s, p) => { say(`seen ${p.id}/${s.id}`); setSeen((a) => a.includes(s.id) ? a : [...a, s.id]) }} onPersonChange={(id) => say('person ' + id)} duration={3} actions={(p) => <form className="w-full" onSubmit={(e) => { e.preventDefault(); say('reply ' + p.id + ' ' + new FormData(e.currentTarget).get('t')); e.currentTarget.reset(); toast.success('Sent to ' + p.name) }}><GlassInput name="t" size="lg" required aria-label={`Answer ${p.name}`} placeholder={`Answer ${p.name}`} className="w-full" /></form>} />
          <GlassPoll multiple question="What shall we sing after?" voters={19} value={encore} onValueChange={(v: any) => { say('encore ' + v); setEncore(v) }} ended={ended} options={[{ value: 'a', label: 'A lullaby', votes: 12 }, { value: 'b', label: 'Something quick and loud that the whole church can clap to', votes: 9 }, { value: 'c', label: 'Nothing', votes: 1, disabled: true }]} note={ended ? 'It is over' : 'Until Friday'} />
          <GlassSoftButton onClick={() => setEnded(!ended)}>{ended ? 'Vote again' : 'End the vote'}</GlassSoftButton></div></GlassTabBarPanel>
        <GlassTabBarPanel value="cast"><div className="flex flex-col gap-5"><GlassPanel className="flex items-center justify-around gap-4 p-5"><GlassGauge size="lg" label="Seats sold" value={sold} max={240} showRange target={200} zones={[{ from: 0, label: 'Room', tone: 'blue' }, { from: 220, label: 'Nearly full', tone: 'orange' }]} /><div className="flex flex-col gap-2"><GlassSoftButton onClick={(e) => { const at = e.currentTarget; setSold((s) => { const n = Math.min(240, (s ?? 0) + 14); if (n === 240) void throwConfetti(at); return n }) }}>Sell 14</GlassSoftButton><GlassSoftButton onClick={() => setSend(true)}>Tell the singers</GlassSoftButton></div></GlassPanel>
          <GlassPanel className="p-5"><GlassTransferList aria-label="Who sings" filterable fromLabel="Choir" toLabel="On stage" options={SINGERS} value={sing} onValueChange={(v) => { say('sing ' + v); setSing(v) }} /></GlassPanel></div></GlassTabBarPanel>
        <GlassTabBarPanel value="words"><div className="flex flex-col items-center gap-5"><GlassFlipCard key={word} aria-label="Word" className="h-56 w-72 p-6" controls={false} onFlippedChange={(f) => say('flip ' + f)} front={<p className="grid h-full place-items-center text-3xl" style={{ fontFamily: font ?? undefined }}>{WORDS[word][0]}</p>} back={<div className="grid h-full place-items-center"><p className="text-3xl">{WORDS[word][1]}</p><GlassSoftButton onClick={(e) => { if (known === 2) void throwConfetti(e.currentTarget); setKnown(known + 1); setWord((word + 1) % 3) }}>I knew it</GlassSoftButton></div>} /><p role="status">{known} known</p>
          <ul className="flex w-full flex-col gap-2">{WORDS.map(([w], i) => <li key={w} className="flex items-center justify-between text-sm">{w} in E<GlassDownloadButton variant="soft" iconOnly label={`Download ${w}`} filename={`${w}.txt`} onDownloaded={() => say('got ' + w)} onDownload={async ({ signal, progress }) => { for (let k = 1; k <= 10; k++) { await wait(100); if (signal.aborted) { say('stop ' + w); return } if (i !== 1) progress(k / 10) } if (i === 2) throw new Error('no'); return new Blob([w]) }} /></li>)}</ul></div></GlassTabBarPanel>
        <GlassTabBarPanel value="more"><div className="flex flex-col gap-5"><GlassPanel className="flex flex-col gap-4 p-5"><GlassField><GlassFieldLabel>Font of the words</GlassFieldLabel><GlassFontPicker className="w-full" value={font} onValueChange={setFont} /></GlassField><div className="flex items-center justify-between"><span>Look</span><GlassThemeSwitcher variant="plain" options={['light', 'dark']} /></div></GlassPanel></div></GlassTabBarPanel>
      </GlassTabBar>
      <GlassSheet open={send} onOpenChange={setSend}><GlassSheetContent><GlassSheetTitle>Tell the singers</GlassSheetTitle><GlassSheetBody><GlassForm onSubmit={async (v: any) => { say(JSON.stringify(v)); await wait(400); if (![v.to].flat().includes('jan')) return { to: 'Without Jan there is no bass.' }; setSend(false); toast.success('Told') }}>
        <GlassField name="to"><GlassFieldLabel>To</GlassFieldLabel><GlassTransferList required fromLabel="Choir" toLabel="Told" options={SINGERS} defaultValue={[]} className="h-96" /><GlassFieldError match="valueMissing">Nobody is told yet.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
        <GlassField name="day"><GlassPoll name="day" required question="Which day?" options={[{ value: 'fri', label: 'Friday', votes: 3 }, { value: 'sat', label: 'Saturday', votes: 5 }]} /></GlassField><GlassFormMessage /><GlassFormSubmit>Tell them</GlassFormSubmit></GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassToaster />
    </div>
  )
}
