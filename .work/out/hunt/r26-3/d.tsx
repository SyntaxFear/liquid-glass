import { useEffect, useState } from 'react'
import { GlassOrgChart, type GlassOrgItem } from '@/components/liquid-glass/glass-org-chart'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassWorkspaceSwitcher } from '@/components/liquid-glass/glass-workspace-switcher'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))
const kept = <T,>(k: string, d: T): [T, (f: T | ((v: T) => T)) => void] => { const [v, s] = useState<T>(() => JSON.parse(localStorage.getItem(k) ?? 'null') ?? d); useEffect(() => localStorage.setItem(k, JSON.stringify(v))); return [v, s] }
const State = ({ v }: any) => <pre id="state" className="text-xs whitespace-pre-wrap wrap-anywhere">{JSON.stringify(v)}</pre>
const ink = 'flex flex-col gap-5 text-neutral-900 dark:text-white'
export const Words = () => <GlassWordCloud aria-label="Words" height={200} data={[{ label: 'quiet', value: 64 }, { label: 'breakfast', value: 41, tone: 'orange' }, { label: 'garden', value: 27, tone: 'green' }]} />
/** The people of a firm: find one, read about them, hire one, let a team go. */
export const Firm = () => {
  const [items, setItems] = useState<GlassOrgItem[]>([{ value: 'ana', label: 'Ana Beridze', description: 'Owner', children: [
    { value: 'mateo', label: 'Mateo Silva', description: 'Kitchen', children: ['Ben', 'Cleo', 'Dan', 'Eva', 'Finn'].map((n) => ({ value: n, label: n, description: 'Cook' })) },
    { value: 'lena', label: 'Lena Vogt', description: 'Garden', children: [{ value: 'gus', label: 'Gus', children: [{ value: 'hal', label: 'Hal' }] }] },
    { value: 'ida', label: 'Ida Holm', description: 'House' }, { value: 'jon', label: 'Jon Moe', description: 'Books' }, { value: 'kai', label: 'Kai Lund', description: 'Boats' }] }])
  const [who, setWho] = kept<string | null>('who', null); const [open, setOpen] = kept<string[]>('open', ['ana', 'mateo', 'lena', 'gus'])
  return <div className={ink}><h1 className="text-xl font-semibold">Who is who</h1><div className="flex flex-wrap gap-2"><GlassButton onClick={() => setWho('hal')}>Find Hal</GlassButton><GlassButton onClick={() => setItems(([a]) => [{ ...a, children: [...a.children!, { value: 'new', label: 'New One', description: 'Trial' }] }])}>Hire</GlassButton><GlassButton onClick={() => setItems(([a]) => [{ ...a, children: a.children!.filter((c) => c.value !== 'lena') }])}>Close the garden</GlassButton><GlassButton onClick={() => setOpen(['ana'])}>Fold</GlassButton></div>
    <GlassOrgChart aria-label="The house" items={items} value={who} onValueChange={setWho} expanded={open} onExpandedChange={setOpen} /><State v={[who, open]} /><footer>foot</footer></div>
}
/** A snippet written, copied, saved, come back to. */
export const Snippet = () => {
  const [text, setText] = kept('code', ''); const [lang, setLang] = useState('ts'); const [saved, setSaved] = useState(false)
  return <div className={ink}><div className="flex gap-2"><GlassButton onClick={() => setSaved(true)}>{saved ? 'Saved' : 'Save'}</GlassButton><GlassButton onClick={() => setLang('css')}>CSS</GlassButton></div>
    <GlassCodeEditor title="boats.ts" lang={lang} value={text} onValueChange={(t) => (setText(t), setSaved(false))} problems={text.includes('var ') ? [{ line: 1, message: 'Use const.' }] : []} maxRows={8} /><GlassCodeEditor aria-label="Second" lang="json" defaultValue={'{ "radius": 12 }'} wrap size="lg" /><State v={text} /><footer className="h-[500px]">foot</footer></div>
}
/** An app with two firms: change, add, one goes. */
export const Firms = () => {
  const [all, setAll] = useState([{ value: 'harbour', name: 'Harbour', detail: '24 members' }, { value: 'home', name: 'Personal', detail: 'Just you' }, { value: 'long', name: 'Donaudampfschifffahrtsgesellschaft und Söhne', detail: 'Closed', disabled: true }])
  const [ws, setWs] = kept<string | null>('ws', 'harbour'); const [creating, setCreating] = useState(false); const [name, setName] = useState('')
  return <div className={ink}><header className="flex items-center gap-3"><GlassWorkspaceSwitcher workspaces={all} value={ws} onValueChange={async (v) => { await wait(600); setWs(v) }} onAdd={() => setCreating(true)} /><span className="flex-1" /><GlassWorkspaceSwitcher compact workspaces={all} value={ws} onValueChange={setWs} align="end" /></header>
    <h1 className="text-xl font-semibold">{all.find((a) => a.value === ws)?.name ?? 'None'}</h1><GlassButton onClick={() => setAll((a) => a.filter((x) => x.value !== ws))}>Leave</GlassButton>
    <GlassDialog open={creating} onOpenChange={setCreating}><GlassDialogContent><GlassDialogTitle>New workspace</GlassDialogTitle><form className="flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); setAll((a) => [...a, { value: name, name, detail: 'Just you' }]); setWs(name); setCreating(false) }}><GlassInput aria-label="Name" value={name} onValueChange={setName} /><GlassButton type="submit">Create</GlassButton></form></GlassDialogContent></GlassDialog><State v={ws} /></div>
}
/** A stand in a museum: name, how many, note, search, then sent. */
export const Stand = () => {
  const [sent, setSent] = useState('')
  return <form className={ink + ' max-w-160'} onSubmit={(e) => { e.preventDefault(); setSent(JSON.stringify([...new FormData(e.currentTarget)])) }}>
    <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput inputMode="none" className="w-full" /></GlassField>
    <GlassField name="pin"><GlassFieldLabel>Code</GlassFieldLabel><GlassInput type="password" inputMode="none" maxLength={4} className="w-full" /></GlassField>
    <GlassField name="n"><GlassFieldLabel>People</GlassFieldLabel><GlassNumberInput defaultValue={2} max={20} /></GlassField>
    <GlassField name="note"><GlassFieldLabel>Note</GlassFieldLabel><GlassTextarea inputMode="none" className="w-full" /></GlassField>
    <GlassVirtualKeyboard className="w-full" /><GlassButton type="submit">Send</GlassButton><State v={sent} /></form>
}
