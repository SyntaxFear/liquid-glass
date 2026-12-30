import { useState } from 'react'
import { GlassCommentThread } from '@/components/liquid-glass/glass-comment-thread'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassShareSheet, GlassShareSheetTrigger, GlassShareSheetContent, GlassShareSheetActions, GlassShareSheetAction, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget } from '@/components/liquid-glass/glass-share-sheet'
const log = (x: string) => void ((window as any).log ??= []).push(x)
const LONG = 'Donaudampfschifffahrtsgesellschaftskapitänsmütze'
const pic = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280" viewBox="0 0 90 160"><path fill="${c}" d="M0 0h90v160H0z"/></svg>`)}`
export function Thread() {
  const [more, setMore] = useState(true)
  return <main className="p-4"><GlassCommentThread aria-label="Comments" avatar={<GlassAvatar name="Me" aria-hidden />} onSend={(t, to) => log('send ' + t + ' ' + (to?.id ?? '-'))} onLike={(c, l) => log('like' + c.id + l)} onEdit={(c, t) => log('edit' + t)} onRemove={(c) => log('rm' + c.id)} menu={(c) => <GlassMenuItem onSelect={() => log('report' + c.id)}>Report</GlassMenuItem>} onLoadMore={more ? () => { log('more'); setMore(false) } : undefined}
    comments={[{ id: 'a', author: LONG, href: '#ana', badge: <button type="button" onClick={() => log('badge')}>Guide</button>, time: 1766000000000, body: <span>See <a href="#body">this</a> and <GlassSoftButton size="sm" onClick={() => log('inbody')}>Vote</GlassSoftButton></span>, likes: 0, mine: true, replies: [{ id: 'b', author: 'Kwame', time: 1766000000000, body: LONG + LONG, mine: true, likes: 1234567 }, { id: 'c', author: '', body: '', avatar: null }] }]} /></main>
}
export function Story() {
  const people = ['Nino', LONG, 'Ana'].map((name, i) => ({ id: name, name, stories: [{ id: '1', src: pic('#24304f'), alt: 'Night', caption: i ? <a href="#cap">Read more</a> : <>Words <a href="#cap">Read more</a></>, when: i ? 0 : <b>2h</b> }, { id: '2', src: pic('#2f6f8f'), alt: 'Sea' }] }))
  return <main className="p-4"><GlassStoryViewer duration={60} people={people as any} onOpenChange={(o) => log('o' + o)} onPersonChange={(p) => log('p' + p.slice(0, 5))} onSeen={(s, p) => log(`s${p.name.slice(0, 4)}${s.id}`)} actions={(p) => <div className="flex w-full items-center gap-2"><a href="#act" className="text-white">Profile</a><Switch label="Mute" onChange={(c) => log('mute' + c)} /><GlassMenu><GlassMenuTrigger>More</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => log('rep')}>Report</GlassMenuItem></GlassMenuContent></GlassMenu></div>} /></main>
}
export function Stick() {
  return <main className="p-10 grid justify-items-start gap-6"><GlassJoystick id="j1" label={<a href="#help">Camera help</a>} onValueChange={({ x, y }) => log(`${x},${y}`)} /><GlassJoystick id="j2" size="sm" label={LONG} onValueChange={({ x, y }) => log(`B${x},${y}`)} /><GlassJoystick id="j3" size="sm" label="" aria-label="none" /></main>
}
export function Share() {
  return <main className="p-10"><GlassShareSheet onOpenChange={(o) => log('o' + o)}><GlassShareSheetTrigger>Share</GlassShareSheetTrigger><GlassShareSheetContent title={LONG} description={<a href="#d">the place</a>} preview={<button type="button" onClick={() => log('prev')} className="size-12">P</button>} url="/walks/harbour">
    <GlassShareSheetRow label="People">{['Ana Beridze', LONG, 'Mei', 'Omar', 'Lu', 'Kim', 'Bo', 'Ed'].map((n) => <GlassShareSheetTarget key={n} label={n} shape="circle" badge="3" onSelect={(e) => { log('t' + n.slice(0, 4)); e.preventDefault() }} />)}</GlassShareSheetRow>
    <GlassShareSheetRow label="None">{null}</GlassShareSheetRow>
    <GlassShareSheetActions><GlassShareSheetCopy onCopied={(t) => log('c' + t)} /><GlassShareSheetAction label="Save" description={LONG + LONG} onSelect={(e) => { log('save'); e.preventDefault() }} /><GlassShareSheetAction label="Mail" href="#mail" onSelect={(e) => { log('mail') }} /></GlassShareSheetActions>
  </GlassShareSheetContent></GlassShareSheet></main>
}
