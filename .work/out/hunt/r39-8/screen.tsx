import { useEffect, useState } from 'react'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSheet, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassStepper, GlassStepperNext, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableFooter, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
const ground = 'linear-gradient(160deg,#2f6f8f,#e8b020 45%,#c8402f 75%,#205030)'
const steps = ['Trip', 'Extras', 'Review'], cities = [['BCN', 'Barcelona'], ['LIS', 'Lisbon'], ['OSL', 'Oslo'], ['TBS', 'Tbilisi']].map(([value, label]) => ({ value, label }))
const toast = createToaster()
// A booking in an app of one screen: its middle scrolls.
export function Trip() {
  const [banner, setBanner] = useState(true), [step, setStep] = useState('Trip'), [to, setTo] = useState<string | null>(null), [speed, setSpeed] = useState<string | null>('standard')
  const [nights, setNights] = useState(3), [meals, setMeals] = useState(false), [news, setNews] = useState(false), [note, setNote] = useState(''), [placed, setPlaced] = useState(false)
  const total = nights * 100 + (meals ? 40 : 0), at = steps.indexOf(step)
  return <div className="flex h-screen flex-col overflow-y-auto" style={{ background: ground }}>
    <GlassBanner open={banner} onOpenChange={setBanner} dismissible action={<GlassBannerAction>Rules</GlassBannerAction>}>New rules for bags</GlassBanner>
    <GlassCard className="mx-auto my-6 w-[min(36rem,92%)] shrink-0 p-6">
      <GlassStepper aria-label="Booking" steps={steps.map((s) => ({ value: s, label: s, done: placed || undefined }))} value={step} onValueChange={setStep}>
        <div className="mt-6 flex flex-col gap-4">
          {step === 'Trip' && <><GlassCombobox aria-label="To" options={cities} value={to} onValueChange={setTo} placeholder="Where to" /><GlassSelect aria-label="Speed" options={[{ value: 'standard', label: 'Standard' }, { value: 'express', label: 'Express' }]} value={speed} onValueChange={setSpeed} /><RangeSlider label="Nights" min={1} max={10} value={nights} onChange={setNights} /></>}
          {step === 'Extras' && <><Checkbox label="Meals" checked={meals} onChange={setMeals} /><Switch label="News" checked={news} onChange={setNews} /><GlassTextarea aria-label="Note" placeholder="A note" value={note} onChange={(e) => setNote(e.target.value)} /></>}
          {step === 'Review' && <><p id="sum">{cities.find((c) => c.value === to)?.label ?? 'Nowhere'}, {speed}, {nights} nights{meals ? ', meals' : ''}{news ? ', news' : ''}</p><p>{note}</p></>}
          <Progress label="Done" value={placed ? 100 : Math.round((at / 3) * 100)} />
          <p id="total">Total ${total}</p>
          <div className="flex justify-between"><GlassStepperPrevious /><GlassStepperNext onClick={at === 2 ? () => { setPlaced(true); toast('Booked', { description: `$${total}`, action: { label: 'Undo', onClick: () => setPlaced(false) } }) } : undefined}>{placed ? 'Booked' : at === 2 ? 'Book' : 'Next'}</GlassStepperNext></div>
        </div>
      </GlassStepper>
    </GlassCard>
    <div className="mx-auto mb-6 shrink-0"><GlassDialog><GlassDialogTrigger>Start over</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Start over?</GlassDialogTitle><GlassDialogDescription>All you filled in goes.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Keep</GlassDialogClose><GlassDialogClose variant="solid" onClick={() => { setTo(null); setNights(3); setMeals(false); setNote(''); setPlaced(false); setStep('Trip') }}>Clear all</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog></div>
    <GlassToaster toaster={toast} />
  </div>
}
const wav = () => { const n = 16000, d = new DataView(new ArrayBuffer(44 + n)); [0x52494646, 36 + n, 0x57415645, 0x666d7420, 16, 0x10001, 8000, 8000, 0x80001, 0x64617461, n].forEach((w, i) => d.setUint32(i * 4, w, w < 0x50000000)); for (let i = 0; i < n; i++) d.setUint8(44 + i, 128 + 60 * Math.sin(i / 8) * Math.sin(i / 900)); return URL.createObjectURL(new Blob([d], { type: 'audio/wav' })) }
const people = [{ id: 'ana', name: 'Ana Beridze', owed: 120 }, { id: 'kwame', name: 'Kwame Mensah', owed: 80 }, { id: 'yuki', name: 'Yuki Tanaka', owed: 45 }]
// A group's page: who is in it, what they owe, a voice note.
export function Group() {
  const [list, setList] = useState<typeof people>([]), [open, setOpen] = useState('ana'), [src, setSrc] = useState(''), [when, setWhen] = useState('No reminder'), [quiet, setQuiet] = useState(false), [n, setN] = useState(0)
  useEffect(() => { setSrc(wav()); const t = setTimeout(() => setList(people), 600); return () => clearTimeout(t) }, [])
  return <div className="min-h-screen p-4" style={{ background: ground }}><div className="mx-auto flex max-w-xl flex-col gap-4">
    <div className="flex flex-wrap items-center gap-3"><span className="relative"><GlassButton onClick={() => { setList((l) => [...l, { id: `new${n}`, name: `Guest ${n + 1}`, owed: 10 }]); setN(n + 1) }}>Add guest</GlassButton><GlassBadge className="absolute -top-2 -right-2 bg-orange-600">{list.length}</GlassBadge></span>
      <GlassPopover><GlassPopoverTrigger>{when}</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Remind them</GlassPopoverTitle>{['Tonight', 'Tomorrow'].map((t) => <GlassPopoverClose key={t} onClick={() => setWhen(t)}>{t}</GlassPopoverClose>)}</GlassPopoverContent></GlassPopover>
      <GlassDropdownMenu><GlassDropdownMenuTrigger>More</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem onSelect={() => setList((l) => [...l].reverse())}>Turn round</GlassDropdownMenuItem><GlassDropdownMenuItem destructive onSelect={() => setList((l) => l.filter((p) => p.id !== open))}>Remove chosen</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>
      <GlassTooltip><GlassTooltipTrigger render={<GlassButton>Info</GlassButton>} /><GlassTooltipContent>All in dollars</GlassTooltipContent></GlassTooltip>
      <GlassSheet><GlassSheetTrigger>Settings</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Settings</GlassSheetTitle><Switch label="Quiet" checked={quiet} onChange={setQuiet} /><GlassSheetFooter><GlassSheetClose variant="solid">Done</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet></div>
    <GlassCard className="p-4"><GlassItemGroup aria-label="Guests">{list.map((p) => <GlassItem key={p.id} title={p.name} description={`Owes $${p.owed}`} selected={p.id === open} onClick={() => setOpen(p.id)} />)}</GlassItemGroup></GlassCard>
    {src && <GlassAudioPlayer src={src} label="Voice note" />}
    <GlassTable aria-label="Money"><GlassTableHeader><GlassTableRow><GlassTableHead>Guest</GlassTableHead><GlassTableHead numeric>Owes</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{list.map((p) => <GlassTableRow key={p.id}><GlassTableCell>{p.name}</GlassTableCell><GlassTableCell numeric>${p.owed}</GlassTableCell></GlassTableRow>)}</GlassTableBody><GlassTableFooter><GlassTableRow><GlassTableCell>{list.length} guests{quiet ? ', quiet' : ''}</GlassTableCell><GlassTableCell numeric id="sum">${list.reduce((s, p) => s + p.owed, 0)}</GlassTableCell></GlassTableRow></GlassTableFooter></GlassTable>
  </div></div>
}
