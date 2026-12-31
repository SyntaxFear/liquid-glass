// A game's lobby on a phone: a card of one's own (gradient), the arena to try (two sticks), friends, saved games, what is said about the season, an invitation.
import { useEffect, useRef, useState } from 'react'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassGradientPicker, GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassActivityFeed, type GlassActivityEntry } from '@/components/liquid-glass/glass-activity-feed'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { createDrawerController, GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget } from '@/components/liquid-glass/glass-share-sheet'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormReset, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const PLAYERS = ['Ivo', 'Tamar', 'Lena', 'Sami'], now = Date.now()
// gradient-ok: a gradient is what is chosen here.
const COVERS = [{ value: 'linear-gradient(90deg, #ff2d55, #6155f5)', label: 'Dusk' }, { value: 'radial-gradient(circle, #34c759, #00c3d0)', label: 'Pond' }]
type Card = { name: string; cover: string }
export function App() {
  const [tab, setTab] = useState<'play' | 'friends' | 'saves' | 'me'>('play')
  const [invite] = useState(() => createDrawerController())
  const [card, setCard] = useState<Card>({ name: 'Fox', cover: COVERS[0].value })
  const [edit, setEdit] = useState(false)
  const [live, setLive] = useState(COVERS[0].value)
  const [friends, setFriends] = useState<string[]>(['Ivo'])
  const [saves, setSaves] = useState([{ label: 'The mill', value: 420e6 }, { label: 'Harbour', value: 260e6 }, { label: 'Replay of Sunday', value: 1.9e9 }])
  const [free, setFree] = useState<string | null>(null)
  const [feed, setFeed] = useState<GlassActivityEntry[]>([{ id: 'a', people: [{ name: 'Ivo' }], action: 'won in The mill', time: now - 36e5 }])
  const [talk, setTalk] = useState<any[]>([{ id: 'q', author: 'Ivo', time: now - 9e5, body: 'Same time tomorrow?' }])
  const [pause, setPause] = useState(false), [easy, setEasy] = useState(false), [lost, setLost] = useState(false)
  const [aim, setAim] = useState({ x: 0, y: 0 })
  const field = useRef<HTMLDivElement>(null), me = useRef<HTMLSpanElement>(null), at = useRef({ x: 0, y: 0 }), sent = useRef(0), tries = useRef(0)
  useEffect(() => { const t = setTimeout(() => setFeed((f) => [{ id: 'b', people: [{ name: 'Tamar' }], action: 'is in the lobby', time: Date.now() }, ...f]), 2500); return () => clearTimeout(t) }, [])
  const put = (x: number, y: number) => { at.current = { x, y }; if (me.current) me.current.style.translate = `${x}px ${y}px` }
  return (
    <div className="mx-auto min-h-dvh max-w-3xl p-4 pb-32 text-neutral-900 dark:text-white">
      <header className="mb-5 flex items-center gap-3"><span className="grid size-12 place-items-center rounded-2xl font-semibold text-white" style={{ background: card.cover }}>{card.name[0]}</span><h1 className="min-w-0 flex-1 truncate text-xl font-semibold">{card.name}</h1><GlassButton size="sm" onClick={() => invite.open()}>Invite</GlassButton></header>
      <GlassTabBar aria-label="Parts" value={tab} onValueChange={(v) => { say('tab ' + v); setTab(v) }} items={[{ value: 'play', label: 'Play', icon: <Glyph name="star" /> }, { value: 'friends', label: 'Friends', icon: <Glyph name="users" /> }, { value: 'saves', label: 'Saves', icon: <Glyph name="file" /> }, { value: 'me', label: 'Me', icon: <Glyph name="home" /> }] as any} className="fixed bottom-6 left-1/2 -translate-x-1/2">
        <GlassTabBarPanel value="play"><div className="flex flex-col gap-5">
          <div ref={field} className="relative grid h-52 place-items-center overflow-hidden rounded-[20px] bg-[#8fcf8a] dark:bg-[#3f7d4a]"><span className="absolute top-8 right-10 size-10 rounded-full bg-[#7cc7e8]" /><span ref={me} className="relative size-7 rounded-full" style={{ background: card.cover }} />{lost && <p className="absolute bottom-3 rounded-full bg-white px-3 text-sm text-black">You fell in the pond</p>}</div>
          <fieldset disabled={pause}><div className="flex justify-around gap-4">
            <GlassJoystick label="Walk" disabled={lost} onHold={({ x, y }, s) => { const f = field.current!; const k = (n: number, m: number) => Math.max(-m, Math.min(m, n)); put(k(at.current.x + x * (easy ? 60 : 170) * s, f.clientWidth / 2 - 14), k(at.current.y - y * (easy ? 60 : 170) * s, f.clientHeight / 2 - 14)); if (at.current.x > f.clientWidth / 2 - 80 && at.current.y < -35) { setLost(true); say('fell') } }} onValueChange={(v) => { if (!v.x && !v.y) say('walk 0') }} />
            <GlassJoystick label="Aim" directions={8} onValueChange={(v) => { setAim(v); if (!v.x && !v.y) say('aim 0') }} />
          </div></fieldset>
          <p className="text-center text-sm tabular-nums">Aims {Math.round(aim.x * 100)}, {Math.round(aim.y * 100)}</p>
          <div className="flex flex-wrap items-center justify-center gap-4"><Switch label="Slow" checked={easy} onChange={setEasy} /><GlassButton onClick={() => setPause(!pause)}>{pause ? 'Go on' : 'Pause'}</GlassButton><GlassButton onClick={() => { put(0, 0); setLost(false) }}>From the start</GlassButton></div>
        </div></GlassTabBarPanel>
        <GlassTabBarPanel value="friends"><div className="flex flex-col gap-5"><GlassPanel className="p-3"><ul>{PLAYERS.map((p) => <li key={p} className="flex items-center gap-3 p-2"><GlassAvatar name={p} size="sm" /><span className="flex-1 text-sm">{p}</span><GlassFollowButton variant="soft" label="Add" pressedLabel="Friend" undoLabel="Remove" aria-label={`Add ${p}`} pressed={friends.includes(p)} onPressedChange={(on) => { setFriends((f) => (on ? [...f, p] : f.filter((x) => x !== p))); setFeed((f) => [{ id: `f${f.length}`, people: [{ name: card.name }], action: `${on ? 'added' : 'removed'} ${p}`, time: Date.now(), group: 'mine' }, ...f]) }} /></li>)}</ul></GlassPanel>
          <GlassPanel className="p-5"><GlassActivityFeed aria-label="News" size="sm" groupByDay={false} items={feed} /></GlassPanel>
          <GlassPanel className="p-5"><GlassCommentThread aria-label="Talk" avatar={<GlassAvatar name={card.name} aria-hidden />} comments={toCommentTree(talk)} maxDepth={1} onSend={async (body, to) => { await wait(300); setTalk((a) => [...a, { id: 't' + a.length, parentId: to?.id, author: card.name, body, time: Date.now(), mine: true }]) }} onRemove={({ id }) => setTalk((a) => a.filter((x) => x.id !== id))} /></GlassPanel></div></GlassTabBarPanel>
        <GlassTabBarPanel value="saves"><GlassPanel className="flex flex-col gap-5 p-5"><GlassStorageMeter label="Your room" max={2.6e9} data={saves} /><ul className="text-sm">{saves.map((s) => <li key={s.label} className="flex items-center justify-between py-1.5">{s.label}<GlassSoftButton size="sm" aria-label={`Delete ${s.label}`} onClick={() => setFree(s.label)}>Delete</GlassSoftButton></li>)}</ul>{!saves.length && <p>Nothing is saved.</p>}</GlassPanel></GlassTabBarPanel>
        <GlassTabBarPanel value="me"><div className="flex flex-col items-start gap-5"><div className="grid h-36 w-full max-w-xs place-items-center rounded-3xl text-2xl font-semibold text-white" style={{ background: live }}>{card.name}</div><GlassButton onClick={() => setEdit(true)}>Change the card</GlassButton><GlassGradientPanel aria-label="Try colours" alpha={false} presets={COVERS} value={live} onValueChange={setLive} onValueCommit={(v) => say('commit ' + v)} /></div></GlassTabBarPanel>
      </GlassTabBar>
      <GlassSheet open={edit} onOpenChange={setEdit}><GlassSheetContent><GlassSheetTitle>Your card</GlassSheetTitle><GlassSheetBody>
        <GlassForm onSubmit={async (v: any) => { say(JSON.stringify(v)); await wait(500); if (++tries.current === 1) throw new Error('offline'); setCard(v); setLive(v.cover); setEdit(false); toast.success('Saved') }}>
          <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required defaultValue={card.name} className="w-full" /></GlassField>
          <GlassField name="cover"><GlassFieldLabel>Colours</GlassFieldLabel><GlassGradientPicker defaultValue={live} presets={COVERS} className="w-full" /></GlassField><GlassFormMessage /><div className="flex gap-2"><GlassFormReset /><GlassFormSubmit>Save</GlassFormSubmit></div></GlassForm></GlassSheetBody></GlassSheetContent></GlassSheet>
      <GlassDialog open={!!free} onOpenChange={(o) => !o && setFree(null)} alert><GlassDialogContent><GlassDialogTitle>Delete {free}?</GlassDialogTitle><GlassDialogDescription>It cannot come back. Or it can.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep it</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { const was = saves; setSaves(was.filter((s) => s.label !== free)); toast('Deleted', { action: { label: 'Undo', onAction: () => setSaves(was) } }) }}>Delete</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
      <GlassShareSheet controller={invite}><GlassShareSheetContent title="A game at nine" description={`${card.name} asks you to play`} url="/lobby/9" preview={<span className="size-12 rounded-xl" style={{ background: card.cover }} />}>
        <GlassShareSheetRow label="Friends">{friends.map((p) => <GlassShareSheetTarget key={p} label={p} shape="circle" onSelect={async () => { await wait(500); if (++sent.current === 1) throw new Error('x'); setFeed((f) => [{ id: `i${f.length}`, people: [{ name: card.name }], action: `invited ${p}`, time: Date.now() }, ...f]) }} />)}</GlassShareSheetRow>
        <GlassShareSheetActions><GlassShareSheetCopy /><GlassShareSheetAction label="Find more friends" onSelect={() => setTab('friends')} /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>
      <GlassToaster />
    </div>
  )
}
