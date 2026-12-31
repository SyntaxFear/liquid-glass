// An insurer's claims desk: the month (funnel), a claim (its papers as PDF, the raw record, the decision), paying it out on a pad with a PIN, the letter to download.
import { useEffect, useRef, useState } from 'react'
import { GlassNavbar, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassAppSwitcher } from '@/components/liquid-glass/glass-app-switcher'
import { GlassFunnelChart } from '@/components/liquid-glass/glass-funnel-chart'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassFooter, GlassFooterActions, GlassFooterBrand, GlassFooterEnd, GlassFooterGroup, GlassFooterLink, GlassFooterLinks } from '@/components/liquid-glass/glass-footer'
import { GlassAnalogClock } from '@/components/liquid-glass/glass-analog-clock'
import { GlassWheel, GlassWheelPicker } from '@/components/liquid-glass/glass-wheel-picker'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogDescription, GlassDialogFooter, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const say = (s: string) => ((window as any).said ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
async function openPdf({ src, password }: GlassPdfRequest) { const pdf = await import('pdfjs-dist'); pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href; return pdf.getDocument({ url: src, password }).promise }
const Dot = ({ d = 'M4 12h16' }: { d?: string }) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d={d} /></svg>
const MONTHS: Record<string, number[]> = { may: [420, 390, 210, 180], june: [512, 440, 120, 64] }
type Claim = { id: string; what: string; who: string; asked: number; paid: number | null; state: string }
const START: Claim[] = [{ id: 'C-1041', what: 'Water in the kitchen', who: 'Ada Berg', asked: 1840.5, paid: null, state: 'Open' }, { id: 'C-1042', what: 'Bicycle taken', who: 'Tomas Rey', asked: 690, paid: null, state: 'Open' }, { id: 'C-1043', what: 'Window broken by hail', who: 'Lin Wu', asked: 320, paid: 320, state: 'Paid' }]
export function App() {
  const [app, setApp] = useState('claims'), [claims, setClaims] = useState(START), [at, setAt] = useState<string | null>(null)
  const [month, setMonth] = useState('may'), [step, setStep] = useState<number | null>(null)
  const [view, setView] = useState('papers'), [page, setPage] = useState(1), [raw, setRaw] = useState<unknown>(null)
  const [paying, setPaying] = useState(false), [amount, setAmount] = useState(''), [stage, setStage] = useState<'amount' | 'pin'>('amount'), [pin, setPin] = useState(''), [wrong, setWrong] = useState(false), [busy, setBusy] = useState(false)
  const n = useRef(0), claim = claims.find((c) => c.id === at)
  useEffect(() => { setRaw(null); setView('papers'); setPage(1); if (!at) return; const t = setTimeout(() => setRaw({ id: at, policy: { number: 'P-88', since: '2019-04-01', covers: ['water', 'theft', 'hail'] }, holder: { name: claim?.who, phone: '+44 20 7946 0000' }, events: Array.from({ length: 40 }, (_, i) => ({ at: `2026-06-${String((i % 28) + 1).padStart(2, '0')}`, by: i % 3 ? 'system' : 'agent', note: i % 7 ? null : 'Called the holder' })) }), 1200); return () => clearTimeout(t) }, [at])
  const data = ['Reported', 'Papers complete', 'Looked at', 'Paid'].map((label, i) => ({ label, value: MONTHS[month][i], ...(i === 2 && month === 'june' ? { tone: 'orange' as const } : {}) }))
  const write = async (next: string) => { setPin(next); setWrong(false); if (next.length < 4 || busy) return; setBusy(true); await wait(500); setBusy(false); if (next !== '2580') { setWrong(true); setTimeout(() => { setPin(''); setWrong(false) }, 900); return } setClaims((c) => c.map((x) => (x.id === at ? { ...x, paid: Number(amount), state: 'Paid' } : x))); setPaying(false); toast.success(`${Number(amount).toFixed(2)} paid to ${claim?.who}`, { action: { label: 'Undo', onAction: () => setClaims((c) => c.map((x) => (x.id === at ? { ...x, paid: null, state: 'Open' } : x))) } }) }
  const letter = async ({ signal, progress }: { signal: AbortSignal; progress: (n: number | null) => void }) => { say('letter'); for (let i = 0; i <= 10; i++) { await wait(100); signal.throwIfAborted(); progress(i / 10); if (i === 5 && ++n.current === 1) throw new Error('broken off') } return new Blob(['Dear']) }
  return (
    <div className="flex min-h-dvh flex-col text-neutral-900 dark:text-white">
      <GlassNavbar>
        <GlassNavbarBrand href="#" onClick={(e: any) => { e.preventDefault(); setAt(null) }}>Harbour Mutual</GlassNavbarBrand>
        <GlassNavbarLinks aria-label="Desk"><GlassNavbarLink href="#a" current={!at} onClick={(e) => { e.preventDefault(); setAt(null) }}>Month</GlassNavbarLink></GlassNavbarLinks><GlassNavbarActions><GlassSoftButton variant="bare" size="sm" onClick={() => toast('Nobody is waiting')}>Queue</GlassSoftButton><GlassAppSwitcher variant="plain" size="sm" value={app} onValueChange={(v) => { say('app ' + v); setApp(v); setAt(null) }} apps={[{ value: 'claims', label: 'Claims', icon: <Dot />, color: '#1e6ef4' }, { value: 'policies', label: 'Policies', icon: <Dot d="M6 4h12v16H6z" />, color: '#0f9960' }, { value: 'agents', label: 'Agents and brokers', disabled: true }, { value: 'help', label: 'Help', href: '#help', target: '_blank' }]}><GlassSoftButton size="sm" onClick={() => say('all apps')}>All of them</GlassSoftButton></GlassAppSwitcher></GlassNavbarActions></GlassNavbar>
      <main className="mx-auto w-full max-w-5xl px-4 py-6">
        {app !== 'claims' ? <GlassPanel className="p-6"><h1 className="mb-4 text-xl font-semibold">Policies</h1><p className="mb-4">When may we call back?</p><GlassWheelPicker aria-label="Call back"><GlassWheel aria-label="Day" options={['Today', 'Tomorrow', { value: 'Friday', disabled: true }, 'Monday']} onValueChange={(v) => say('day ' + v)} /><GlassWheel aria-label="Hour" unit="h" loop options={Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0'))} defaultValue="09" onValueChange={(v) => say('hour ' + v)} /></GlassWheelPicker></GlassPanel>
        : !claim ? (<div className="grid gap-6 md:grid-cols-2">
          <GlassPanel className="p-5"><div className="mb-4 flex items-center gap-3"><h1 className="flex-1 text-[17px] font-semibold">From report to payment</h1><GlassSelect label="Month" value={month} onValueChange={setMonth} options={[{ value: 'may', label: 'May' }, { value: 'june', label: 'June' }]} /></div><GlassFunnelChart aria-label="From report to payment" data={data} valueLabel="Claims" active={step} onActiveChange={(i) => { say('step ' + i); setStep(i) }} /><p role="status" className="mt-3 text-sm">{step == null ? 'Point at a step.' : `${data[step].label}: ${data[step].value} claims`}</p></GlassPanel>
          <div><GlassItemGroup>{claims.map((c) => <GlassItem key={c.id} title={c.what} description={`${c.who} · ${c.asked.toFixed(2)}`} meta={<GlassChip>{c.state}</GlassChip>} onClick={() => setAt(c.id)} />)}</GlassItemGroup><div className="mt-6 flex justify-center gap-8"><GlassAnalogClock size="md" label="Here" seconds /><GlassAnalogClock size="md" label="Head office" timeZone="Asia/Kolkata" /></div></div></div>)
        : (<><div className="mb-4 flex flex-wrap items-center gap-3"><GlassSoftButton onClick={() => setAt(null)}>Back</GlassSoftButton><h1 className="flex-1 text-xl font-semibold">{claim.what}</h1><GlassTabs aria-label="View" value={view} onValueChange={setView} options={[{ value: 'papers', label: 'Papers' }, { value: 'raw', label: 'Record' }]} /></div>
          <div className="grid gap-6 md:grid-cols-[1fr_18rem]"><div className="min-w-0">
            {view === 'papers' ? <GlassPdfViewer key={claim.id} src="/guide.pdf" load={openPdf} page={page} onPageChange={(n) => { say('page ' + n); setPage(n) }} aria-label="Papers" className="h-[34rem]" actions={<GlassToolbarButton label="Mark this sheet" icon={<Dot d="M6 4v16l6-4 6 4V4z" />} onSelect={() => toast(`Sheet ${page} marked`)} />} /> : <GlassJsonViewer title={`${claim.id}.json`} data={raw} search="Find in the record" onExpandedChange={(e) => say('open ' + e.length)} />}</div>
            <GlassPanel className="flex flex-col items-start gap-3 self-start p-5"><p>{claim.who} asks for {claim.asked.toFixed(2)}</p>{claim.paid == null ? <GlassButton material="tinted" className="bg-[#0088ff] text-white" onClick={() => { setAmount(''); setPin(''); setStage('amount'); setPaying(true) }}>Pay out</GlassButton> : <p role="status">Paid {claim.paid.toFixed(2)}</p>}
              <GlassDownloadButton key={claim.id} variant="soft" label="Letter" filename={`${claim.id}.txt`} onDownload={letter} onDownloaded={() => say('letter there')} onDownloadError={() => toast.error('The letter broke off')} /><GlassSoftButton size="sm" onClick={() => { setPage(3); setView('papers') }}>To the photographs</GlassSoftButton></GlassPanel></div></>)}
      </main>
      <GlassFooter className="mt-auto px-4 py-8"><GlassFooterBrand href="#" description="Since 1902.">Harbour Mutual</GlassFooterBrand><GlassFooterLinks><GlassFooterGroup title="Desk"><GlassFooterLink href="#m" current={!at} onClick={(e: any) => { e.preventDefault(); setAt(null) }}>Month</GlassFooterLink><GlassFooterLink href="#c">Calls</GlassFooterLink></GlassFooterGroup><GlassFooterGroup title="Rules"><GlassFooterLink href="#r">What we cover</GlassFooterLink><GlassFooterLink href="#h">Hail</GlassFooterLink></GlassFooterGroup></GlassFooterLinks><GlassFooterEnd>© 2026 Harbour Mutual <GlassFooterLink href="#t">Terms</GlassFooterLink><GlassFooterActions><GlassSelect label="Language" value="en" options={[{ value: 'en', label: 'English' }, { value: 'de', label: 'Deutsch' }]} onValueChange={(v) => say('lang ' + v)} /></GlassFooterActions></GlassFooterEnd></GlassFooter>
      <GlassDialog open={paying} onOpenChange={setPaying}><GlassDialogContent><GlassDialogTitle>{stage === 'amount' ? 'How much?' : 'Your PIN'}</GlassDialogTitle><GlassDialogDescription>{stage === 'amount' ? `They ask for ${claim?.asked.toFixed(2)}.` : `${amount} to ${claim?.who}`}</GlassDialogDescription>
        <div className="grid justify-items-center gap-4">{stage === 'amount' ? <><output className="text-4xl font-semibold tabular-nums">{amount || '0'}</output><GlassNumberKeypad type="decimal" maxLength={5} value={amount} onValueChange={setAmount} /></> : <><GlassOtpInput aria-label="PIN" length={4} mask autoComplete="off" value={pin} onValueChange={write} invalid={wrong} /><p role="status" className="h-5 text-sm">{wrong ? 'Not that one' : busy ? 'Looking' : ''}</p><GlassNumberKeypad value={pin} onValueChange={write} maxLength={4} disabled={busy} corner={<GlassSoftButton variant="bare" onClick={() => setStage('amount')}>Back</GlassSoftButton>} /></>}</div>
        {stage === 'amount' && <GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassSoftButton size="xl" variant="solid" disabled={!Number(amount)} onClick={() => { setPin(''); setStage('pin') }}>Go on</GlassSoftButton></GlassDialogFooter>}</GlassDialogContent></GlassDialog>
      <GlassToaster />
    </div>
  )
}
