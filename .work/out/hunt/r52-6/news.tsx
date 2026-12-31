// Election night in a newsroom: a race, where the votes went, what comes in, what readers say, handed on, in three languages.
import { useEffect, useMemo, useRef, useState } from 'react'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetMore, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'

const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const H = 36e5, now = Date.now()
const WORDS: any = {
  en: { live: 'Live', votes: 'Where votes went', talk: 'Readers', share: 'Share', only: 'Only whom I follow', all: 'Everyone', from: ['Left bloc', 'Centre', 'Green list', 'Stayed at home'], to: ['Alliance', 'Union', 'Nobody'] },
  de: { live: 'Live', votes: 'Wählerwanderung', talk: 'Leserinnen und Leser', share: 'Teilen', only: 'Nur wem ich folge', all: 'Alle', from: ['Linker Block', 'Mitte', 'Grüne Liste', 'Nichtwähler'], to: ['Allianz', 'Union', 'Niemand'] },
  ar: { live: 'مباشر', votes: 'أين ذهبت الأصوات', talk: 'القراء', share: 'مشاركة', only: 'من أتابعهم فقط', all: 'الجميع', from: ['اليسار', 'الوسط', 'الخضر', 'لم يصوتوا'], to: ['التحالف', 'الاتحاد', 'لا أحد'] },
}
const PEOPLE = ['Ana Beridze', 'Kwame Mensah', 'Mina Sato', 'Jonas Weber']
const RACES = [{ value: 'nation', name: 'The whole country', detail: '312 of 400 counted' }, { value: 'north', name: 'North', detail: '58 of 60 counted' }, { value: 'coast', name: 'Coast', detail: '12 of 40 counted' }]
const VOTES: Record<string, number[]> = { nation: [410, 90, 260, 180, 310, 40, 120, 380], north: [40, 60, 90, 10, 70, 0, 20, 88], coast: [] }
export function App() {
  const [race, setRace] = useState('nation')
  const [races, setRaces] = useState(RACES)
  const [lang, setLang] = useState('en')
  const [tab, setTab] = useState<'live' | 'votes' | 'talk'>('live')
  const [read, setRead] = useState<string | number | null>(null)
  const [mine, setMine] = useState<string[]>(['Ana Beridze'])
  const [only, setOnly] = useState(false)
  const [entries, setEntries] = useState<GlassActivityEntry[]>([])
  const [older, setOlder] = useState(true)
  const [adding, setAdding] = useState(false)
  const [list, setList] = useState<any[]>([
    { id: 'a', author: 'Tomás Oliveira', time: now - 2 * H, body: 'When will the coast be counted?', likes: 3 },
    { id: 'b', parentId: 'a', author: 'Ana Beridze', time: now - H, body: 'Not before midnight, the ferry with the boxes is late.', likes: 9 },
    { id: 'c', author: 'You', time: now - 3 * H, body: 'Good evening from the north.', mine: true },
  ])
  const n = useRef(0), sends = useRef(0), moves = useRef(0), adds = useRef(0)
  const w = WORDS[lang]
  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr' }, [lang])
  useEffect(() => { const t = setTimeout(() => setEntries([0, 1, 2, 3, 4].map((i) => ({ id: 'o' + i, people: [{ name: PEOPLE[i % 4] }], action: ['wrote: Turnout at 71 %', 'called the north for the Union', 'liked the map', 'liked the map', 'is at the harbour'][i], group: i === 2 || i === 3 ? 'map' : undefined, time: now - (i + 1) * 1.4 * H, unread: i === 0 }))), 700); return () => clearTimeout(t) }, []);
  (window as any).news = (who = 1) => setEntries((all) => [{ id: 'n' + ++n.current, people: [{ name: PEOPLE[who] }], action: `counted ${n.current} more boxes`, time: Date.now() }, ...all])
  const flows = useMemo(() => VOTES[race]?.map((value, i) => ({ from: 'f' + (i >> 1), to: ['t0', 't1', 't2'][i === 6 ? 0 : i === 7 ? 2 : i % 2], value })) ?? [], [race])
  const nodes = [...w.from.map((label: string, i: number) => ({ id: 'f' + i, label, tone: (['red', 'orange', 'green', 'neutral'] as const)[i] })), ...w.to.map((label: string, i: number) => ({ id: 't' + i, label }))]
  const shown = only ? entries.filter((e) => e.people.some((p) => mine.includes(p.name))) : entries
  const change = (id: string, part: object) => setList((all) => all.map((o) => (o.id === id ? { ...o, ...part } : o)))
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-5 p-4 text-neutral-900 dark:text-white">
      <GlassNavbar>
        <GlassNavbarBrand href="#">Tide</GlassNavbarBrand>
        <GlassNavbarActions><GlassLanguageSwitcher variant="plain" display="code" align="end" languages={['en', 'de', 'ar']} value={lang} onValueChange={(l) => { say('lang ' + l); setLang(l) }} /></GlassNavbarActions>
      </GlassNavbar>
      <div className="flex flex-wrap items-center gap-3">
        <GlassWorkspaceSwitcher label="Race" heading="Races" workspaces={races} value={race} addLabel="Follow another race" onAdd={() => setAdding(true)} onValueChange={async (v) => { await wait(700); if (++moves.current === 2) { toast.error('No line to ' + v); throw new Error('x') } say('race ' + v); setRace(v) }}>
          <GlassMenuItem onSelect={() => { setRaces((all) => all.filter((r) => r.value !== race)); say('gone ' + race) }}>Leave this race</GlassMenuItem>
        </GlassWorkspaceSwitcher>
        <GlassShareSheet>
          <GlassShareSheetTrigger className="ms-auto">{w.share}</GlassShareSheetTrigger>
          <GlassShareSheetContent title={`${races.find((r) => r.value === race)?.name ?? 'Election'}, 21:30`} url={`/races/${race}?lang=${lang}`}>
            <GlassShareSheetRow label="People">{PEOPLE.map((p) => <GlassShareSheetTarget key={p} label={p} shape="circle" onSelect={async () => { await wait(700); if (++sends.current === 1) throw new Error('no'); say('sent ' + p); toast.success('Sent to ' + p) }} />)}</GlassShareSheetRow>
            <GlassShareSheetActions><GlassShareSheetCopy onCopied={(t) => say('copied ' + t)} /><GlassShareSheetAction label="Ask the readers" description="Goes to the comments" onSelect={() => setTab('talk')} /></GlassShareSheetActions>
          </GlassShareSheetContent>
        </GlassShareSheet>
      </div>
      <GlassTabs aria-label="Parts" value={tab} onValueChange={(v) => setTab(v)} options={[{ value: 'live', label: w.live }, { value: 'votes', label: w.votes }, { value: 'talk', label: w.talk }]} />
      {tab === 'live' && <div className="grid grid-cols-1 gap-5 md:grid-cols-[1fr_16rem]">
        <GlassPanel className="min-w-0 p-5">
          <div className="mb-4 flex justify-between gap-3"><h2 className="font-semibold">{w.live}</h2><GlassTabs aria-label="Whose" size="sm" value={only ? 'only' : 'all'} onValueChange={(v) => setOnly(v === 'only')} options={[{ value: 'all', label: w.all }, { value: 'only', label: w.only }]} /></div>
          <GlassActivityFeed key={String(only)} aria-label="Live" hold items={shown} onLoadMore={older ? async () => { await wait(500); setEntries((a) => [...a, { id: 'x1', people: [{ name: 'Mina Sato' }], action: 'opened the first box', time: now - 30 * H }]); setOlder(false) } : undefined} />
        </GlassPanel>
        <GlassPanel className="h-fit p-4"><h2 className="mb-2 font-semibold">Reporters</h2><ul>{PEOPLE.map((p) => <li key={p} className="flex items-center gap-2 py-1.5 text-sm"><GlassAvatar name={p} size="sm" /><span className="min-w-0 flex-1 truncate">{p}</span><GlassFollowButton variant="soft" size="sm" icon={null} aria-label={`Follow ${p}`} pressed={mine.includes(p)} onPressedChange={async (on) => { setMine((m) => (on ? [...m, p] : m.filter((x) => x !== p))); await wait(500); if (p === 'Jonas Weber') { setMine((m) => m.filter((x) => x !== p)); throw new Error('no') } say((on ? 'follow ' : 'unfollow ') + p) }} /></li>)}</ul></GlassPanel>
      </div>}
      {tab === 'votes' && <GlassPanel className="p-5"><h2 className="mb-4 font-semibold">{w.votes}</h2><GlassSankeyChart aria-label={w.votes} nodes={nodes} data={flows} active={read} onActiveChange={(a) => { say('read ' + a); setRead(a) }} empty="Nothing is counted yet" /><p className="mt-4 text-sm">{read === null ? 'Point at a band.' : typeof read === 'number' ? `Flow ${read}: ${flows[read]?.value}` : `All of ${nodes.find((x: any) => x.id === read)?.label}`}</p><GlassButton size="sm" className="mt-3" onClick={() => setRead('t1')}>The winner</GlassButton></GlassPanel>}
      {tab === 'talk' && <><p className="text-sm">Be kind.</p><GlassCommentThread aria-label="Readers" avatar={<GlassAvatar name="You" aria-hidden />} comments={toCommentTree(list)}
        onSend={async (body, to) => { await wait(500); if (/fail/.test(body)) throw new Error('no'); setList((a) => [...a, { id: 'm' + a.length, parentId: to?.id, author: 'You', time: Date.now(), body, mine: true }]); say('said ' + body) }}
        onLike={({ id, likes = 0 }, liked) => change(id, { liked, likes: likes + (liked ? 1 : -1) })} onEdit={async ({ id }, body) => { await wait(300); change(id, { body, edited: true }) }}
        onRemove={({ id }) => { const was = list; setList((a) => a.filter((o) => o.id !== id)); toast('Deleted', { action: { label: 'Undo', onAction: () => setList(was) } }) }} /></>}
      <GlassDialog open={adding} onOpenChange={setAdding}><GlassDialogContent><GlassDialogTitle>Another race</GlassDialogTitle>
        <GlassForm onSubmit={async ({ name }: any) => { await wait(400); if (++adds.current === 1) return { name: 'There is one of that name.' }; const v = String(name).toLowerCase(); setRaces((a) => [...a, { value: v, name, detail: '0 of 9 counted' }]); setRace(v); setAdding(false) }}><GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError match="valueMissing">Which one?</GlassFieldError><GlassFieldError match="customError" /></GlassField><GlassFormMessage /><GlassFormSubmit>Add</GlassFormSubmit></GlassForm></GlassDialogContent></GlassDialog>
      <GlassToaster />
    </div>
  )
}
