import { useEffect, useState } from 'react'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand } from '@/components/liquid-glass/glass-navbar'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassDownloadButton } from '@/components/liquid-glass/glass-download-button'
import { GlassLikeButton } from '@/components/liquid-glass/glass-like-button'
import { GlassTestimonial } from '@/components/liquid-glass/glass-testimonial'
import { GlassBarcodeScanner } from '@/components/liquid-glass/glass-barcode-scanner'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassField, GlassFieldError, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const W: any = window, log = (...a: any[]) => (W.heard ??= []).push(a), wait = (ms: number) => new Promise((d) => setTimeout(d, ms))
async function openPdf({ src, password }: GlassPdfRequest) { const pdf = await import('pdfjs-dist'); pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href; await wait(300); log('load', password ?? null); if (password !== 'qa') throw Object.assign(new Error('password'), { name: 'PasswordException', code: password ? 2 : 1 }); return pdf.getDocument({ url: src }).promise }
const kinds = [{ value: 'work', label: 'Work', children: [{ value: 'tools', label: 'Tools' }, { value: 'travel', label: 'Travel', children: [{ value: 'train', label: 'Train' }, { value: 'car', label: 'Own car' }] }] }, { value: 'house', label: 'House', children: [{ value: 'heat', label: 'Heating' }, { value: 'roof', label: 'Roof' }] }]
const cuts = [['child', 'Children at home', 'Family'], ['care', 'Care for a parent', 'Family'], ['school', 'School fees', 'Family'], ['gifts', 'Gifts to charities', 'Giving'], ['church', 'Church', 'Giving'], ['glasses', 'Glasses and teeth', 'Health'], ['cure', 'A cure you paid', 'Health'], ['union', 'Union fees', 'Work'], ['desk', 'A desk at home', 'Work']].map(([value, label, group]) => ({ value, label, group, disabled: value === 'child' }))
let sendFails = 1
export function Tax() {
  const [at, setAt] = useState('you'), [steps, setSteps] = useState<string[]>([]), [you, setYou] = useState<any>({ name: '', no: '' }), [spent, setSpent] = useState<any[]>([]), [cut, setCut] = useState<string[]>(['child']), [scan, setScan] = useState(false), [sent, setSent] = useState(false)
  const done = (s: string, next?: string) => { setSteps((a) => [...new Set([...a, s])]); if (next) setAt(next) }
  return <div className="min-h-screen bg-[#eceff4] text-neutral-900 dark:bg-[#14161b] dark:text-white">
    <GlassNavbar><GlassNavbarBrand href="#top">Tax office</GlassNavbarBrand><GlassNavbarActions><GlassThemeSwitcher variant="plain" size="sm" options={['light', 'dark']} /><GlassNavbarAction onClick={() => toast('Somebody comes to the terminal')}>Help</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
    <main className="mx-auto grid max-w-5xl grid-cols-1 items-start gap-5 p-4 pb-96 lg:grid-cols-[1fr_20rem]"><div className="grid grid-cols-1 gap-5">
      <GlassTabs aria-label="Parts" value={at} onValueChange={setAt} options={[{ value: 'you', label: 'You' }, { value: 'spent', label: 'Spent' }, { value: 'cuts', label: 'Less tax' }, { value: 'send', label: 'Send' }]} />
      {at === 'you' && <GlassPanel className="p-5"><GlassForm onSubmit={async (v: any) => { log('you', JSON.stringify(v)); await wait(400); if (!/^\d{6}$/.test(v.no)) return { no: 'Six digits, on your letter.' }; setYou(v); done('you', 'spent') }}>
        <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required defaultValue={you.name} inputMode="none" className="w-full" /><GlassFieldError match="valueMissing">Your name, please.</GlassFieldError></GlassField>
        <GlassField name="no"><GlassFieldLabel>Tax number</GlassFieldLabel><GlassInput required maxLength={6} defaultValue={you.no} inputMode="none" className="w-full" trailing={undefined as any} /><GlassFieldHint>On the letter, or <GlassSoftButton size="sm" onClick={() => setScan(true)}>scan it</GlassSoftButton></GlassFieldHint><GlassFieldError match="valueMissing">Your number, please.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
        <GlassFormMessage /><GlassFormSubmit>Go on</GlassFormSubmit></GlassForm></GlassPanel>}
      {at === 'spent' && <GlassPanel className="p-5"><GlassForm onSubmit={async (v: any) => { log('spent', JSON.stringify(v)); await wait(300); setSpent((s) => [...s, v]); done('spent') }}>
        <GlassField name="kind"><GlassFieldLabel>What for</GlassFieldLabel><GlassCascader required search="Find a kind" options={kinds} className="w-full" /><GlassFieldError match="valueMissing">Say what for.</GlassFieldError></GlassField>
        <GlassField name="sum"><GlassFieldLabel>How much</GlassFieldLabel><GlassNumberInput required min={1} className="w-full" /><GlassFieldError match="valueMissing">Say how much.</GlassFieldError></GlassField>
        <GlassField name="note"><GlassFieldLabel>A note</GlassFieldLabel><GlassTextarea inputMode="none" className="w-full" /></GlassField>
        <GlassFormMessage sent="Written down." /><GlassFormSubmit>Write it down</GlassFormSubmit></GlassForm><ul className="text-sm">{spent.map((s, i) => <li key={i} className="flex min-h-10 items-center justify-between"><span>{[s.kind].flat().join(' / ')}{s.note && `, ${s.note}`}</span><span>{s.sum}</span></li>)}</ul></GlassPanel>}
      {at === 'cuts' && <GlassPanel className="p-5"><h2 className="pb-3 text-[17px] font-semibold">What makes it less</h2><GlassTransferList aria-label="What makes it less" filterable fromLabel="Could be yours" toLabel="Yours" options={cuts} value={cut} onValueChange={(v) => { log('cuts', v.join()); setCut(v); done('cuts') }} /><div className="flex gap-2 pt-4"><GlassSoftButton variant="solid" onClick={() => { done('cuts', 'send') }}>Go on</GlassSoftButton></div></GlassPanel>}
      {at === 'send' && <><GlassPdfViewer src="/guide.pdf" load={openPdf} aria-label="Your form" className="h-96" onLoad={(d) => log('open', d.numPages)} /><div className="flex flex-wrap items-center gap-3"><GlassDownloadButton filename="tax.pdf" onDownload={async ({ signal, progress }) => { for (let i = 1; i <= 10; i++) { await wait(200); signal.throwIfAborted(); progress(i / 10) } return new Blob(['x']) }} />
        <GlassHoldButton tone="green" disabled={steps.length < 3 || sent} pendingLabel="Sending" successLabel="Sent" errorLabel="The line is down, hold again" onConfirm={async () => { await wait(900); if (sendFails-- > 0) throw new Error('x'); done('send'); setSent(true); toast.success('Your form is with us') }}>Hold to sign and send</GlassHoldButton></div><p className="flex items-center gap-2 text-sm">Was this easy? <GlassLikeButton label="Helpful" showLabel count={212} size="sm" /></p></>}
    </div>
    <aside className="grid grid-cols-1 gap-5"><GlassOnboardingChecklist readOnly className="w-full" title="Your form" doneTitle="All sent" value={steps} steps={[{ value: 'you', label: 'Who you are', description: 'Name and number.', action: <GlassSoftButton onClick={() => setAt('you')}>Go there</GlassSoftButton> }, { value: 'spent', label: 'What you spent', description: 'One at least.', action: <GlassSoftButton onClick={() => setAt('spent')}>Go there</GlassSoftButton> }, { value: 'cuts', label: 'What makes it less', description: 'Most people have two.', action: <GlassSoftButton onClick={() => setAt('cuts')}>Go there</GlassSoftButton> }, { value: 'send', label: 'Sign and send', description: 'Read it once more.', action: <GlassSoftButton onClick={() => setAt('send')}>Go there</GlassSoftButton> }]} />
      <GlassTestimonial variant="plate" name="Ana Beridze" description="Did it here in June" rating={4}>Eleven minutes, and I had the wrong glasses on.</GlassTestimonial></aside></main>
    <GlassVirtualKeyboard className="fixed bottom-4 left-1/2 w-[min(40rem,calc(100%-2rem))] -translate-x-1/2" extra={['@', '.']} labels={{ enter: 'done' }} />
    <GlassDialog open={scan} onOpenChange={setScan}><GlassDialogContent><GlassDialogTitle>Your letter</GlassDialogTitle><GlassBarcodeScanner onProblem={(w) => log('problem', w)} onScan={({ value, typed }) => { log('scan', value, typed); setYou((y: any) => ({ ...y, no: value })); setScan(false) }} /><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
    <GlassToaster />
  </div>
}
