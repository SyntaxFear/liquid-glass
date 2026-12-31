import { useState } from 'react'
import { GlassCommentThread, toCommentTree } from '@/components/liquid-glass/glass-comment-thread'
import { GlassDynamicIsland } from '@/components/liquid-glass/glass-dynamic-island'
import { GlassCardStack } from '@/components/liquid-glass/glass-card-stack'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const G = (d: string) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d={d} /></svg>
export function App() {
  const [call, setCall] = useState<'no' | 'rings' | 'runs'>('no'), [ex, setEx] = useState<string | null>(null), [list, setList] = useState<any[]>(Array.from({ length: 9 }, (_, i) => ({ id: 'c' + i, author: 'Person ' + i, time: Date.now() - i * 1e6, body: 'Words '.repeat(12), mine: i === 7 })))
  const [cards, setCards] = useState([1, 2, 3]), [code, setCode] = useState('')
  ;(window as any).ring = () => { setCall('rings'); setEx('call') }
  return <div className="p-4"><GlassDynamicIsland className="fixed inset-x-0 top-3 z-50" expanded={ex} onExpandedChange={setEx} activities={call === 'no' ? [] : [{ id: 'call', label: 'Mina is calling', leading: G('M4 12h16'), trailing: call, content: <div className="flex gap-2"><p className="flex-1">Mina</p><GlassSoftButton onClick={() => { setCall('no'); setEx(null) }}>Decline</GlassSoftButton><GlassSoftButton variant="solid" onClick={() => { setCall('runs'); setEx(null) }}>Answer</GlassSoftButton></div> }]} />
    <div className="mt-20 grid gap-4"><GlassSelect label="City" options={[{ value: 'a', label: 'Aa' }, { value: 'b', label: 'Bb' }]} />
    <GlassSheet><GlassSheetTrigger>Comments</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Comments</GlassSheetTitle><GlassSheetBody><GlassCommentThread aria-label="Comments" lines={2} comments={toCommentTree(list)} onSend={async (body, to) => { await wait(400); setList((l) => [...l, { id: 'x' + l.length, parentId: to?.id, author: 'Me', time: Date.now(), body, mine: true }]) }} onEdit={(c, body) => setList((l) => l.map((x) => (x.id === c.id ? { ...x, body } : x)))} onRemove={(c) => setList((l) => l.filter((x) => x.id !== c.id))} /></GlassSheetBody></GlassSheetContent></GlassSheet>
    <GlassSheet><GlassSheetTrigger>Cards</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Cards</GlassSheetTitle><GlassCardStack aria-label="Pile" className="mx-auto max-w-64">{cards.map((n) => <article key={n} className="grid gap-2"><h3>Card {n}</h3><GlassFollowButton variant="soft" aria-label={`Follow ${n}`} onPressedChange={() => wait(300)} />{n === 2 && <GlassStopwatch variant="plain" size="sm" lappable={false} className="w-full" />}<GlassSoftButton onClick={() => setCards((c) => c.filter((x) => x !== n))}>Drop {n}</GlassSoftButton></article>)}</GlassCardStack></GlassSheetContent></GlassSheet>
    <GlassDialog><GlassDialogTrigger>Log in</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Log in</GlassDialogTitle><GlassForm onSubmit={async (v: any) => { (window as any).sent = v; await wait(400); return { password: 'Not that one.' } }}><GlassField name="email"><GlassFieldLabel>Email</GlassFieldLabel><GlassInput type="email" required className="w-full" /><GlassFieldError /></GlassField><GlassField name="password"><GlassFieldLabel>Password</GlassFieldLabel><GlassPasswordInput required className="w-full" /><GlassFieldError /></GlassField><GlassFormMessage /><GlassFormSubmit>Log in now</GlassFormSubmit>
      <GlassSignInButtons onSignIn={async (w) => { (window as any).way = w; await wait(900); throw new Error('x') }}><GlassSignInButton value="key">With a passkey</GlassSignInButton><GlassSignInButton value="code">With a code</GlassSignInButton></GlassSignInButtons></GlassForm><GlassDialogClose>Close</GlassDialogClose></GlassDialogContent></GlassDialog>
    <GlassDialog><GlassDialogTrigger>Table</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Table</GlassDialogTitle><GlassForm onSubmit={(v: any) => { (window as any).sent = v }}><GlassField name="icon"><GlassFieldLabel>Mark</GlassFieldLabel><GlassIconPicker icons={['sun', 'moon'].map((n) => ({ name: n, icon: G('M4 4h9v9z') }))} /></GlassField><GlassField name="code"><GlassFieldLabel>Code</GlassFieldLabel><GlassNumberKeypad value={code} onValueChange={setCode} maxLength={3} required className="w-full" size="sm" /><GlassFieldError /></GlassField><output>{code}</output><GlassFormSubmit>Seat</GlassFormSubmit></GlassForm></GlassDialogContent></GlassDialog></div></div>
}
