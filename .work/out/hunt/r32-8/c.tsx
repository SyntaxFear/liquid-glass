import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPopover, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassIconPanel, GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const w = (typeof window === 'undefined' ? {} : window) as any
const say = (...a: unknown[]) => void (w.log ??= []).push(a.map((x) => JSON.stringify(x)).join(' '))
const Dot = ({ n }: { n: number }) => <svg viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r={3 + (n % 8)} fill="none" stroke="currentColor" strokeWidth="2" /></svg>
const ICONS = Array.from({ length: 60 }, (_, i) => ({ name: `dot-${i}`, icon: <Dot n={i} />, group: i < 30 ? 'Small' : 'Large' }))
const fruit = ['Apple', 'Apricot', 'Banana', 'Cherry', 'Date', 'Fig', 'Grape', 'Kiwi', 'Lemon', 'Mango', 'Melon', 'Orange', 'Peach', 'Pear', 'Plum', 'Quince'].map((l) => ({ value: l.toLowerCase(), label: l }))
export const Menus = () => <main className="flex gap-6 p-10"><GlassMenu><GlassMenuTrigger>File</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={() => say('new')}>New</GlassMenuItem><GlassMenuSub><GlassMenuSubTrigger>Share</GlassMenuSubTrigger><GlassMenuSubContent><GlassMenuItem onSelect={() => say('mail')}>Mail</GlassMenuItem><GlassMenuItem onSelect={() => say('chat')}>Chat</GlassMenuItem></GlassMenuSubContent></GlassMenuSub><GlassMenuSub><GlassMenuSubTrigger>Export</GlassMenuSubTrigger><GlassMenuSubContent><GlassMenuItem onSelect={() => say('pdf')}>PDF</GlassMenuItem></GlassMenuSubContent></GlassMenuSub><GlassMenuItem>Close</GlassMenuItem></GlassMenuContent></GlassMenu>
  <GlassPopover><GlassPopoverTrigger>Filter</GlassPopoverTrigger><GlassPopoverContent className="w-72"><GlassPopoverTitle>Only show</GlassPopoverTitle><GlassSelect label="Role" options={fruit.slice(0, 4)} onChange={(v: any) => say(v)} /><GlassInput aria-label="Name" /></GlassPopoverContent></GlassPopover><GlassSelect label="Size" options={fruit.slice(0, 5)} onChange={(v: any) => say('size', v)} /></main>
export const Combo = () => { const [v, set] = useState<string | null>('pear'); return <main className="flex h-[1600px] flex-col gap-6 p-6"><GlassCombobox aria-label="Fruit" options={fruit} value={v} onValueChange={set} className="w-full" /><output>{v}</output></main> }
export const ComboSheet = () => <main className="p-6"><GlassSheet side="bottom"><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Edit</GlassSheetTitle><GlassSheetBody><Combo2 /></GlassSheetBody></GlassSheetContent></GlassSheet></main>
const Combo2 = () => { const [v, set] = useState<string | null>(null); return <div className="flex flex-col gap-4 p-2"><GlassCombobox aria-label="Fruit" options={fruit} value={v} onValueChange={set} className="w-full" /><output>{v}</output></div> }
const team = [{ value: 'ana', label: 'Ana Beridze', description: 'Owner', children: [{ value: 'mateo', label: 'Mateo Silva', description: 'Kitchen', children: [{ value: 'li', label: 'Li Wei' }, { value: 'eva', label: 'Eva Novak' }] }, { value: 'lena', label: 'Lena Vogt', description: 'Garden' }] }]
const other = [{ value: 'kofi', label: 'Kofi Mensah', children: [{ value: 'zoe', label: 'Zoe Laurent' }] }]
/** Two props at once: another team and its head; other goods and those taken; other steps and those done; other icons and the one chosen. */
export const Swap = () => { const [b, set] = useState(false); const [org, setOrg] = useState<string | null>('eva'), [ex, setEx] = useState<string[]>(['ana', 'mateo']), [got, setGot] = useState(['fig']), [done, setDone] = useState(['a']), [icon, setIcon] = useState<string | null>('dot-3'); w.now = () => ({ org, ex, got, done, icon })
  const go = () => { set(!b); setOrg(b ? 'eva' : 'zoe'); setEx(b ? ['ana', 'mateo'] : ['kofi']); setGot(b ? ['fig'] : ['s2']); setDone(b ? ['a'] : ['x', 'y']); setIcon(b ? 'dot-3' : 'dot-45') }
  return <main className="flex flex-col gap-6 p-4"><GlassButton onClick={go}>Swap</GlassButton><GlassOrgChart aria-label="Org" items={b ? other : team} value={org} onValueChange={(v) => { say('org', v); setOrg(v) }} expanded={ex} onExpandedChange={(v) => { say('ex', v); setEx(v) }} />
    <GlassTransferList aria-label="Goods" options={b ? [{ value: 's1', label: 'Salt' }, { value: 's2', label: 'Sugar' }] : fruit} value={got} onValueChange={(v) => { say('got', v); setGot(v) }} filterable />
    <GlassOnboardingChecklist title="Start" steps={(b ? ['x', 'y', 'z'] : ['a', 'b']).map((v) => ({ value: v, label: `Step ${v}`, description: `About ${v}`, action: <GlassSoftButton onClick={() => setDone((d) => [...d, v])}>{`Do ${v}`}</GlassSoftButton> }))} value={done} onValueChange={(v) => { say('done', v); setDone(v) }} />
    <GlassIconPanel aria-label="Icons" icons={b ? ICONS.slice(30) : ICONS} value={icon} onValueChange={(v) => { say('icon', v); setIcon(v) }} className="w-full max-w-sm" /></main> }
const Things = () => <div className="flex flex-col gap-4"><GlassOrgChart aria-label="Org" items={team} defaultValue="mateo" /><GlassTransferList aria-label="Goods" options={fruit.slice(0, 6)} defaultValue={['fig']} /><GlassOnboardingChecklist title="Get started" defaultValue={['a']} steps={['a', 'b', 'c'].map((v) => ({ value: v, label: `Step ${v}`, description: 'So that we know your station and its times.', action: <GlassSoftButton>Go there</GlassSoftButton> }))} /><GlassIconPanel aria-label="Icons" icons={ICONS} defaultValue="dot-40" className="w-full" /><GlassMaskedInput aria-label="Plate" mask="@@-###" className="w-full" defaultValue="AB12" /><GlassOtpInput aria-label="Code" groups={[3, 3]} defaultValue="12" /></div>
export const Bottom = () => <main className="p-6"><GlassSheet side="bottom"><GlassSheetTrigger>Open</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Edit</GlassSheetTitle><GlassSheetBody><Things /></GlassSheetBody></GlassSheetContent></GlassSheet></main>
export const Narrow = () => <main className="flex items-start gap-6 p-4">{[160, 240, 300].map((x) => <div key={x} data-w={x} style={{ width: x }}><Things /></div>)}</main>
export const Wide = () => <main className="p-4"><Things /></main>
/** Codes: sent and refused, cleared by the page, the next one typed. */
export const Code = () => { const [v, set] = useState(''), [bad, setBad] = useState(false), [p, setP] = useState(''); return <main className="flex flex-col gap-4 p-4"><GlassField><GlassFieldLabel>Code</GlassFieldLabel><GlassOtpInput value={v} onValueChange={(x: string) => { setBad(false); set(x) }} invalid={bad} onComplete={(c) => { say('c', c); setTimeout(() => { setBad(true); set('') }, 200) }} /></GlassField><GlassOtpInput aria-label="Free" onComplete={(c) => say('free', c)} />
  <GlassMaskedInput aria-label="Phone" mask={['(###) ###-####', '+## ### ### ### ###']} value={p} onValueChange={(x, d) => { say('m', x, d.complete); setP(x) }} /><output>{p}</output><GlassMaskedInput aria-label="Free plate" mask="@@-###" uppercase onValueChange={(x, d) => say('plate', x, d.text, d.complete)} /></main> }
export const Glass = () => <main id="scene" className="relative isolate p-6" style={{ background: 'linear-gradient(90deg,#f60,#06f)' }}><div data-under="" className="absolute inset-0 -z-10" style={{ background: 'repeating-linear-gradient(45deg,#fff 0 20px,#222 20px 40px)' }} /><div className="grid grid-cols-2 gap-6"><GlassCard backdrop="main" className="p-5">Main</GlassCard><GlassCard backdrop="[data-under]" className="p-5">Under</GlassCard><GlassCard backdrop=".nothing" className="p-5">Nothing such</GlassCard><GlassCard className="p-5">Plain</GlassCard></div></main>
export const Picks = () => <main className="flex gap-6 p-10"><GlassIconPicker aria-label="Icon" icons={ICONS} defaultValue="dot-3" /></main>
