import * as React from 'react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { I, log, pic, wait } from './shared'
import { Attachment01Icon, MoreHorizontalIcon, Bookmark02Icon, Notification03Icon, Delete02Icon } from '@hugeicons/core-free-icons'
import { GlassHoverCard, GlassHoverCardTrigger, GlassHoverCardContent } from '@/components/liquid-glass/glass-hover-card'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassAttachmentGroup, GlassAttachment } from '@/components/liquid-glass/glass-attachment'
import { GlassTooltip, GlassTooltipTrigger, GlassTooltipContent } from '@/components/liquid-glass/glass-tooltip'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassEmojiPicker, GlassReactionBar } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem, GlassMenuSeparator } from '@/components/liquid-glass/glass-menu'
import { toast, GlassToaster } from '@/components/liquid-glass/glass-toast'
import { GlassReadMore } from '@/components/liquid-glass/glass-collapsible'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassPopover, GlassPopoverTrigger, GlassPopoverContent, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassInputGroup, GlassInputGroupInput, GlassInputGroupButton } from '@/components/liquid-glass/glass-input-group'
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassItemGroup, GlassItem } from '@/components/liquid-glass/glass-item'
import { GlassField, GlassFieldLabel, GlassFieldHint } from '@/components/liquid-glass/glass-field'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassChoiceCardGroup, GlassChoiceCard } from '@/components/liquid-glass/glass-choice-card'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassChipGroup, GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { GlassNavbar, GlassNavbarBrand, GlassNavbarLinks, GlassNavbarLink, GlassNavbarActions } from '@/components/liquid-glass/glass-navbar'
const I_ = ({ i }: any) => I(i)
const who = ['Ana Beridze', 'Kwame Mensah', 'Yuki Tanaka', 'Ayşe Yılmaz', 'Mateo Silva', 'Ingrid Dahl']
const texts = ['The bridge is open again, and the river has taken half of the path with it. Bring boots.', 'Who has a ladder of four metres?', 'We made eleven jars of plum jam this morning. Two of them are for whoever comes first. The others go to the school on Friday, together with the bread, the paper lanterns and all the chairs that Mateo has mended since the summer, which are more than one would think if one had seen the state they were in.', 'Lost: one glove, green, left hand.']
type Post = { id: string; who: string; text: string; pics: number[]; likes: number; at: string; comments: { id: string; who: string; text: string; me?: boolean }[] }
const make = (i: number): Post => ({ id: 'post' + i, who: who[i % 6], text: texts[i % 4], pics: i % 3 === 0 ? [i * 40, i * 40 + 60, i * 40 + 120].slice(0, 1 + (i % 4)) : [], likes: 3 + ((i * 17) % 40), at: `${i + 1} h`, comments: i % 2 ? [] : [{ id: 'a', who: who[(i + 1) % 6], text: 'I can bring one.' }, { id: 'b', who: who[(i + 2) % 6], text: 'So can I, after six.' }] })
const Who = ({ name }: any) => <GlassHoverCard><GlassHoverCardTrigger href="#who" onClick={(e: any) => e.preventDefault()} className="font-semibold">{name}</GlassHoverCardTrigger><GlassHoverCardContent><Card name={name} /></GlassHoverCardContent></GlassHoverCard>
const Card = ({ name }: any) => { const [f, setF] = useState(false); return <div className="flex w-64 flex-col gap-3"><div className="flex items-center gap-3"><GlassAvatar name={name} size="lg" aria-hidden /><div><b>{name}</b><p className="text-sm opacity-70">Member since 2019</p></div></div><GlassSoftButton onClick={() => setF(!f)}>{f ? 'Following' : 'Follow'}</GlassSoftButton></div> }

function Compose({ send }: any) {
  const [text, setText] = useState(''), [files, setFiles] = useState<any[]>([]), [kind, setKind] = useState<any>('all'), box = useRef<HTMLTextAreaElement>(null), input = useRef<HTMLInputElement>(null)
  const put = (e: string) => { const t = box.current!; const a = t.selectionStart ?? text.length, b = t.selectionEnd ?? a; setText(text.slice(0, a) + e + text.slice(b)); requestAnimationFrame(() => t.setSelectionRange(a + e.length, a + e.length)) }
  const add = (l: File[]) => { const n = l.map((file) => ({ id: file.name + Math.random(), file, status: 'uploading' as any, progress: 0 })); setFiles((f) => [...f, ...n]); for (const x of n) { let p = 0; const t = setInterval(() => { p += 0.25; setFiles((f) => f.map((y) => (y.id === x.id ? { ...y, progress: p, status: p >= 1 ? undefined : 'uploading' } : y))); if (p >= 1) clearInterval(t) }, 200) } }
  return <GlassPanel className="flex flex-col gap-3 p-4" data-t="compose">
    <div className="flex gap-3"><GlassAvatar name="You Too" aria-hidden /><GlassTextarea ref={box} aria-label="Write a post" placeholder="What is going on?" rows={1} maxRows={8} value={text} onValueChange={(v) => setText(v)} className="w-full" /></div>
    {!!files.length && <GlassAttachmentGroup aria-label="Attached">{files.map((f) => <GlassAttachment key={f.id} file={f.file} status={f.status} progress={f.progress} onRemove={() => { log('unattach', f.file.name); setFiles((x) => x.filter((y) => y.id !== f.id)) }} />)}</GlassAttachmentGroup>}
    <div className="flex flex-wrap items-center gap-2"><input ref={input} type="file" multiple hidden onChange={(e) => { add([...e.target.files!]); e.target.value = '' }} data-t="file" />
      <GlassTooltip><GlassTooltipTrigger asChild><GlassButton aria-label="Add a file" className="w-10 !px-0" icon={<I_ i={Attachment01Icon} />} onClick={() => input.current!.click()} /></GlassTooltipTrigger><GlassTooltipContent>Add a file</GlassTooltipContent></GlassTooltip>
      <GlassEmojiPicker aria-label="Emoji" storageKey={null} onEmojiSelect={(e) => { log('emoji', e); put(e) }} finalFocus={() => box.current} />
      <GlassNativeSelect aria-label="Who sees it" className="w-32" value={kind} onValueChange={setKind} options={[{ value: 'all', label: 'Everybody' }, { value: 'near', label: 'Neighbours' }]} />
      <GlassButton material="tinted" className="ms-auto bg-blue-600 text-white" disabled={!text.trim() && !files.length} onClick={() => { log('post', text, files.length); send(text, files); setText(''); setFiles([]) }}>Post</GlassButton></div>
  </GlassPanel>
}
function PostCard({ p, set, del }: any) {
  const [mine, setMine] = useState<string | null>(null), [open, setOpen] = useState(false), [reply, setReply] = useState('')
  return <GlassPanel className="flex flex-col gap-3 p-4" data-post={p.id}>
    <div className="flex items-center gap-3"><GlassAvatar name={p.who} aria-hidden /><div className="min-w-0 flex-1"><Who name={p.who} /><p className="text-sm opacity-60">{p.at}</p></div>
      <GlassMenu><GlassMenuTrigger asChild><GlassSoftButton iconOnly variant="bare" aria-label={`More of ${p.id}`}><I_ i={MoreHorizontalIcon} /></GlassSoftButton></GlassMenuTrigger><GlassMenuContent align="end"><GlassMenuItem onSelect={() => { navigator.clipboard?.writeText('x').catch(() => {}); toast.success('Copied') }}>Copy the link</GlassMenuItem><GlassMenuItem onSelect={() => toast(`Fewer from ${p.who}`)}>Less of this</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem destructive onSelect={del}>Delete</GlassMenuItem></GlassMenuContent></GlassMenu></div>
    {p.text && <GlassReadMore lines={3}>{p.text}</GlassReadMore>}
    {!!p.pics.length && <GlassLightbox label="Pictures"><div className="grid gap-2" style={{ gridTemplateColumns: `repeat(${p.pics.length},minmax(0,1fr))` }}>{p.pics.map((h: number, i: number) => <GlassLightboxImage key={h} src={pic(h)} alt={`Picture ${i + 1}`} width={640} height={420} className="aspect-[3/2] w-full" />)}</div></GlassLightbox>}
    <div className="flex items-center gap-2"><GlassPopover><GlassPopoverTrigger className="h-8 px-3 text-sm" aria-label="React">{mine ?? '🙂'} <span className="tabular-nums">{p.likes + (mine ? 1 : 0)}</span></GlassPopoverTrigger><GlassPopoverContent className="w-fit p-2"><GlassReactionBar size="md" value={mine} onValueChange={(v) => { log('react', p.id, v); setMine(v) }} /></GlassPopoverContent></GlassPopover>
      <GlassSoftButton aria-expanded={open} onClick={() => setOpen(!open)}>{`${p.comments.length} answers`}</GlassSoftButton><GlassToggle size="sm" className="ms-auto" aria-label={`Keep ${p.id}`} icon={<I_ i={Bookmark02Icon} />} /></div>
    {open && <div className="flex flex-col gap-2">{p.comments.map((c: any) => <GlassMessage key={c.id} from={c.me ? 'me' : 'them'} name={c.me ? undefined : c.who} avatar={c.me ? undefined : <GlassAvatar name={c.who} size="sm" aria-hidden />}>{c.text}</GlassMessage>)}
      <form onSubmit={(e) => { e.preventDefault(); if (!reply.trim()) return; log('reply', reply); set({ ...p, comments: [...p.comments, { id: 'c' + Date.now(), who: 'You', me: true, text: reply }] }); setReply('') }}><GlassInputGroup className="w-full"><GlassInputGroupInput aria-label="Answer" placeholder="Answer" value={reply} onValueChange={setReply} /><GlassInputGroupButton type="submit">Send</GlassInputGroupButton></GlassInputGroup></form></div>}
  </GlassPanel>
}
function Feed() {
  const [posts, setPosts] = useState(() => Array.from({ length: 6 }, (_, i) => make(i))), [fresh, setFresh] = useState(0), end = useRef<HTMLDivElement>(null), busy = useRef(false)
  useEffect(() => { const o = new IntersectionObserver(async ([e]) => { if (!e.isIntersecting || busy.current) return; busy.current = true; await wait(700); setPosts((p) => (p.length > 40 ? p : [...p, ...Array.from({ length: 5 }, (_, i) => make(p.length + i))])); busy.current = false }, { rootMargin: '200px' }); o.observe(end.current!); return () => o.disconnect() }, [])
  useEffect(() => { const t = setTimeout(() => setFresh(3), 4000); return () => clearTimeout(t) }, [])
  return <div className="flex min-w-0 flex-col gap-4">
    <Compose send={(text: string, files: any[]) => setPosts((p) => [{ id: 'mine' + Date.now(), who: 'You Too', text, pics: files.length ? [200] : [], likes: 0, at: 'now', comments: [] }, ...p])} />
    {!!fresh && <GlassButton className="sticky top-24 z-10 self-center" size="sm" onClick={() => { setPosts((p) => [...Array.from({ length: fresh }, (_, i) => ({ ...make(i + 1), id: 'fresh' + i, at: 'now' })), ...p]); setFresh(0); scrollTo({ top: 0, behavior: 'smooth' }) }}>{`${fresh} new`}</GlassButton>}
    {posts.map((p) => <PostCard key={p.id} p={p} set={(n: Post) => setPosts((x) => x.map((y) => (y.id === p.id ? n : y)))} del={() => { log('delete', p.id); const was = posts; setPosts((x) => x.filter((y) => y.id !== p.id)); toast('Post deleted', { action: { label: 'Undo', onAction: () => setPosts(was) } }) }} />)}
    <div ref={end} className="flex h-16 items-center justify-center"><GlassSpinner label="More posts" /></div>
  </div>
}
function Profile() {
  const [name, setName] = useState('Lali Too'), [about, setAbout] = useState(''), [tab, setTab] = useState<any>('posts'), [face, setFace] = useState<string | null>(null)
  return <div className="flex min-w-0 flex-col gap-5">
    <GlassPanel className="flex flex-col gap-4 overflow-clip pb-5"><div className="h-32" style={{ background: `url("${pic(260)}") center/cover` }} />
      <div className="flex items-end gap-4 px-5"><GlassAvatar name={name} src={face ?? undefined} size="xl" className="-mt-14" /><div className="min-w-0 flex-1"><GlassEditableText as="h1" label="Name" required maxLength={30} value={name} onSave={async (v) => { log('name', v); await wait(500); if (v === 'bad') throw new Error('x'); setName(v) }} className="text-2xl font-semibold" /></div></div>
      <div className="px-5"><GlassEditableText as="p" multiline label="About you" placeholder="Say who you are" value={about} onSave={(v) => { log('about', v); setAbout(v) }} /></div></GlassPanel>
    <GlassTabs aria-label="Profile" value={tab} onValueChange={setTab} options={[{ value: 'posts', label: 'Posts' }, { value: 'pics', label: 'Pictures' }, { value: 'people', label: 'People' }]} />
    {tab === 'posts' ? <PostCard p={make(2)} set={() => {}} del={() => {}} /> : tab === 'pics' ? <GlassLightbox label="Pictures"><div className="grid grid-cols-3 gap-2">{Array.from({ length: 12 }, (_, i) => <GlassLightboxImage key={i} src={pic(i * 30)} alt={`Picture ${i + 1}`} width={640} height={420} className="aspect-square w-full" />)}</div></GlassLightbox>
      : <GlassItemGroup aria-label="People">{who.map((n) => <GlassItem key={n} media={<GlassAvatar name={n} size="lg" aria-hidden />} title={n} description="Two friends of yours know them" actions={<GlassToggle size="sm" onPressedChange={(v) => log('follow', n, v)}>Follow</GlassToggle>} onClick={() => log('person', n)} />)}</GlassItemGroup>}
  </div>
}
function Settings() {
  const [s, setS] = useState<any>({ mail: true, push: false, near: true, size: 100, tone: 'auto', lang: 'en', color: '#0a84ff', days: ['mo', 'tu'], who: 'all', quiet: ['22:00', '07:00'], words: ['spoiler'], volume: 40, zone: 'tbs', digest: 'week', bio: '' }), set = (k: string) => (v: any) => { log(k, v); setS((x: any) => ({ ...x, [k]: v })) }

  const row = (label: string, el: any, hint?: string) => <GlassField orientation="horizontal"><GlassFieldLabel>{label}</GlassFieldLabel>{el}{hint && <GlassFieldHint>{hint}</GlassFieldHint>}</GlassField>
  return <div className="flex min-w-0 flex-col gap-5">
    <GlassPanel className="flex flex-col gap-5 p-5"><h2 className="font-semibold">Notifications</h2>
      {row('By mail', <Switch label="" checked={s.mail} onChange={set('mail')} />)}{row('On this phone', <Switch label="" checked={s.push} onChange={set('push')} />, 'We ask your browser first.')}{row('Only from neighbours', <Checkbox label="" checked={s.near} onChange={set('near')} />)}
      <GlassSeparator />{row('Digest', <GlassToggleGroup size="sm" aria-label="Digest" value={s.digest} onValueChange={set('digest')}><GlassToggleGroupItem value="day">Day</GlassToggleGroupItem><GlassToggleGroupItem value="week">Week</GlassToggleGroupItem></GlassToggleGroup>)}
      {row('Quiet from', <GlassTimePicker size="sm" className="w-32" value={s.quiet[0]} onValueChange={(v) => set('quiet')([v, s.quiet[1]])} />)}<RangeSlider label="Volume" value={s.volume} onChange={set('volume')} /></GlassPanel>
    <GlassPanel className="flex flex-col gap-5 p-5"><h2 className="font-semibold">Looks</h2>
      <RadioGroup label="Theme" value={s.tone} onChange={set('tone')} options={[{ value: 'auto', label: 'As the system' }, { value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }]} />
      {row('Your colour', <GlassColorPicker size="sm" aria-label="Your colour" value={s.color} onValueChange={set('color')} />)}{row('Language', <GlassNativeSelect size="sm" className="w-40" value={s.lang} onValueChange={set('lang')} options={[{ value: 'en', label: 'English' }, { value: 'ka', label: 'ქართული' }, { value: 'tr', label: 'Türkçe' }]} />)}
      <GlassSelect label="Time zone" className="w-full" value={s.zone} onValueChange={set('zone')} options={[{ value: 'tbs', label: 'Tbilisi' }, { value: 'ist', label: 'İstanbul' }, { value: 'lis', label: 'Lisbon' }]} /></GlassPanel>
    <GlassPanel className="flex flex-col gap-5 p-5"><h2 className="font-semibold">Who sees you</h2>
      <GlassChoiceCardGroup aria-label="Who sees you" value={s.who} onValueChange={set('who')}><GlassChoiceCard value="all" title="Everybody" description="Also without an account" /><GlassChoiceCard value="near" title="Neighbours" description="Within two kilometres" /></GlassChoiceCardGroup>
      <GlassField><GlassFieldLabel>Words you do not want to see</GlassFieldLabel><GlassTagsInput className="w-full" value={s.words} onValueChange={set('words')} /></GlassField>
      <GlassChipGroup aria-label="Days">{['mo', 'tu', 'we', 'th', 'fr'].map((d) => <GlassChip key={d} pressed={s.days.includes(d)} onPressedChange={(on) => set('days')(on ? [...s.days, d] : s.days.filter((x: string) => x !== d))}>{d.toUpperCase()}</GlassChip>)}</GlassChipGroup>
      <GlassField><GlassFieldLabel>Password</GlassFieldLabel><GlassPasswordInput className="w-full" /></GlassField>
      <GlassPopconfirm title="Leave for good?" description="Your posts go with you." tone="red" confirmLabel="Leave" onConfirm={async () => { await wait(500); log('left') }}>Leave the club</GlassPopconfirm></GlassPanel>
  </div>
}
function Bell() {
  const [rows, setRows] = useState(() => who.map((n, i) => ({ id: 'n' + i, n, text: ['liked your post', 'answered you', 'follows you'][i % 3], unread: i < 3 }))), un = rows.filter((r) => r.unread).length
  return <div className="relative"><GlassPopover onOpenChange={(o) => log('bell', o)}><GlassPopoverTrigger aria-label="Notifications" className="relative h-10 w-10 px-0"><I_ i={Notification03Icon} /></GlassPopoverTrigger>
    <GlassPopoverContent className="w-88"><div className="flex items-center justify-between gap-2"><GlassPopoverTitle>Notifications</GlassPopoverTitle><GlassSoftButton size="sm" disabled={!un} onClick={() => setRows((r) => r.map((x) => ({ ...x, unread: false })))}>All read</GlassSoftButton></div>
      {rows.length ? <GlassScrollArea className="max-h-72"><GlassItemGroup variant="bare" size="sm" aria-label="Notifications">{rows.map((r) => <GlassItem key={r.id} media={<GlassAvatar name={r.n} aria-hidden />} title={r.n} description={r.text} meta={r.unread ? <GlassStatusDot tone="blue" label="Unread" showLabel={false} /> : null} onClick={() => { log('note', r.id); setRows((x) => x.map((y) => (y.id === r.id ? { ...y, unread: false } : y))) }} swipeActions={[{ label: 'Clear', icon: I(Delete02Icon), tone: 'red', removes: true, onSelect: () => { log('clear', r.id); setRows((x) => x.filter((y) => y.id !== r.id)) } }]} />)}</GlassItemGroup></GlassScrollArea> : <GlassEmptyState size="sm" kind="done" title="All read" />}
    </GlassPopoverContent></GlassPopover>{!!un && <GlassStatusDot tone="red" count={un} label={`${un} unread`} showLabel={false} className="absolute -top-0.5 -end-0.5" />}</div>
}
export default function Club() {
  const [at, setAt] = useState(new URLSearchParams(location.search).get('at') ?? 'feed'), go = (p: string) => { log('go', p); setAt(p); scrollTo(0, 0) }
  return <div className="min-h-dvh bg-[#f3f1ee] text-neutral-900 dark:bg-[#131110] dark:text-white">
    <GlassNavbar hideOnScroll><GlassNavbarBrand href="#feed" onClick={(e: any) => { e.preventDefault(); go('feed') }}>Commons</GlassNavbarBrand><GlassNavbarLinks>{[['feed', 'Feed'], ['profile', 'You'], ['settings', 'Settings']].map(([v, l]) => <GlassNavbarLink key={v} href={'#' + v} current={at === v} onClick={(e: any) => { e.preventDefault(); go(v) }}>{l}</GlassNavbarLink>)}</GlassNavbarLinks><GlassNavbarActions><Bell /></GlassNavbarActions></GlassNavbar>
    <main id="main" className="mx-auto max-w-2xl px-4 pt-4 pb-24">{at === 'feed' ? <Feed /> : at === 'profile' ? <Profile /> : <Settings />}</main><GlassToaster /></div>
}
