'use client'
import { useEffect, useMemo, useState } from 'react'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassMaskedInput, maskText } from '@/components/liquid-glass/glass-masked-input'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassQuickLook, GlassQuickLookItem, type GlassQuickLookFile } from '@/components/liquid-glass/glass-quick-look'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassShareSheet, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassSidebar, GlassSidebarContent, GlassSidebarFooter, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarInset, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSidebarTrigger } from '@/components/liquid-glass/glass-sidebar'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
const MIN = 60_000
async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  if (W.fail) { W.fail = false; throw new Error('net') }
  return pdf.getDocument({ url: src, password }).promise
}
const flows = { june: [['Rent', 'House', 3200], ['Shop', 'House', 1400], ['House', 'Wages', 2100], ['House', 'Repairs', 900], ['House', 'Taxes', 1100], ['Repairs', 'Roof', 600], ['Repairs', 'Boiler', 300]], july: [['Rent', 'House', 3300], ['House', 'Wages', 2100], ['House', 'Taxes', 700], ['House', 'Garden', 500]] } as Record<string, [string, string, number][]>
const text = (s: string) => `data:text/plain,${encodeURIComponent(s)}`
const files0: GlassQuickLookFile[] = [
  { name: 'Roof.txt', size: 900, src: text('The roof was mended.\n'.repeat(60)) }, { name: 'Boiler.csv', size: 60, src: text('What,Euro\nPump,120\nWork,180') }, { name: 'Wages.md', size: 60, src: text('# Wages\n\nJune') }, { name: 'Taxes.zip', size: 5000, src: 'data:application/zip;base64,UEsFBgAAAAAAAAAAAAAAAAAAAAAAAA==' }]
const chapters = ['Cover', 'What is in it', 'The harbour', 'The old streets', 'Boats and prices', 'Where to eat']
export const App = () => {
  const [at, setAt] = useState('money'); const [lang, setLang] = useState('en'); const [month, setMonth] = useState('june')
  const [data, setData] = useState<typeof flows.june | null>(null); const [read, setRead] = useState<string | number | null>(null)
  const [files, setFiles] = useState(files0); const [page, setPage] = useState(1)
  const [firm, setFirm] = useState({ tax: '123456789', out: 15 * MIN }); const [setting, open] = useState(false)
  const [sent, setSent] = useState<null | 'pending' | 'done' | 'error'>(null); const [help, setHelp] = useState(false)
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  useEffect(() => { setData(null); const t = setTimeout(() => setData(flows[month]), 600); return () => clearTimeout(t) }, [month])
  const list = useMemo(() => (data ?? []).map(([from, to, value]) => ({ from, to, value })), [data])
  const name = typeof read === 'number' ? list[read] && `${list[read].from} > ${list[read].to}` : read
  const send = async () => { log('sending'); setSent('pending'); await wait(1000); setSent(W.sentOnce ? 'done' : 'error'); W.sentOnce = true }
  const actions = <><GlassShareSheet onOpenChange={(o) => log('share ' + o)}><GlassShareSheetTrigger asChild><GlassSoftButton size="lg">Share</GlassSoftButton></GlassShareSheetTrigger><GlassShareSheetContent title={`Report, ${month}`} url={`/reports/${month}`}><GlassShareSheetRow label="People"><GlassShareSheetTarget label="Ines Dahl" shape="circle" onSelect={() => wait(900)} /><GlassShareSheetTarget label="The bank" onSelect={(e: any) => { e.preventDefault(); log('bank') }} /></GlassShareSheetRow><GlassShareSheetActions><GlassShareSheetCopy onCopied={(t) => log('copied ' + t)} /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>
    <GlassSoftButton size="lg" variant="solid" onClick={send}>Send in</GlassSoftButton></>
  return <GlassSidebarProvider storageKey={null}>
    <GlassSidebar><GlassSidebarContent aria-label="Sections"><GlassSidebarGroup><GlassSidebarGroupContent><GlassSidebarMenu>
      {[['money', 'Money'], ['files', 'Papers'], ['read', 'Guide']].map(([v, l]) => <GlassSidebarMenuItem key={v}><GlassSidebarMenuButton current={at === v} onClick={() => { setAt(v); setSent(null) }}><Glyph name="search" />{l}</GlassSidebarMenuButton></GlassSidebarMenuItem>)}
      <GlassSidebarMenuItem><GlassSidebarMenuButton current={false} onClick={() => setHelp(true)}><Glyph name="search" />What is new</GlassSidebarMenuButton></GlassSidebarMenuItem>
    </GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup></GlassSidebarContent>
      <GlassSidebarFooter><GlassLanguageSwitcher variant="plain" side="top" languages={['en', 'fr', 'ka', 'pt-BR']} value={lang} onValueChange={(v) => { log('lang ' + v); setLang(v) }} /></GlassSidebarFooter></GlassSidebar>
    <GlassSidebarInset className="px-4 pb-16">
      <div className="py-2"><GlassSidebarTrigger /></div>
      {sent ? <GlassResultPage autoFocus kind={sent} title={sent === 'pending' ? 'Sending the report' : sent === 'error' ? 'The office did not answer' : 'The report is in'} actions={sent === 'pending' ? undefined : <><GlassResultPageAction onClick={sent === 'error' ? send : () => setSent(null)}>{sent === 'error' ? 'Try again' : 'Back to the report'}</GlassResultPageAction>{sent === 'error' && <GlassResultPageAction variant="quiet" onClick={() => setSent(null)}>Later</GlassResultPageAction>}</>}>{sent === 'error' ? 'Nothing was sent.' : 'Tax number ' + maskText('##-#######', firm.tax)}</GlassResultPage>
      : at === 'money' ? <>
        <GlassPageHeader title="Money" description={`Tax number ${maskText('##-#######', firm.tax)}, signed out after ${firm.out / MIN} min`} actions={actions}>
          <div className="flex flex-wrap gap-3"><GlassTabs aria-label="Month" value={month} onValueChange={(m) => setMonth(m)} options={[{ value: 'june', label: 'June' }, { value: 'july', label: 'July' }]} /><GlassSoftButton onClick={() => open(true)}>Settings</GlassSoftButton></div>
        </GlassPageHeader>
        <GlassSankeyChart className="mt-4" aria-label="Where it goes" data={list} empty={data ? undefined : 'Loading'} active={read} onActiveChange={(a) => { log('read ' + a); setRead(a) }} locale={lang} format={{ style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }} />
        <p data-read="">{name ?? 'Nothing read'}</p>
        <ul data-rows="">{list.filter((f) => typeof read !== 'string' || f.from === read || f.to === read).map((f, i) => <li key={i}>{f.from} to {f.to}: {f.value}</li>)}</ul>
        <GlassRadarChart className="mt-6" aria-label="Against last year" data={list.filter((f) => f.from === 'House').map((f) => ({ of: f.to, now: f.value / 100, then: f.value / 130 }))} x="of" series={[{ key: 'now', label: 'Now' }, { key: 'then', label: 'Last year' }]} />
      </> : at === 'files' ? <>
        <GlassPageHeader title="Papers" back={<GlassPageHeaderBack asChild><button type="button" onClick={() => setAt('money')}>Money</button></GlassPageHeaderBack>} description={`${files.length} papers`} />
        <GlassQuickLook files={files} onOpenChange={(o) => log('look ' + o)} onIndexChange={(i) => log('i' + i)} actions={(file: any, i) => <GlassSoftButton size="lg" variant="bare" iconOnly aria-label={`Delete ${file.name}`} onClick={() => { setFiles((a) => a.filter((x) => x !== file)); toast(`${file.name} deleted`, { action: { label: 'Undo', onAction: () => setFiles((a) => [...a.slice(0, i), file, ...a.slice(i)]) } }) }}><Glyph name="trash" /></GlassSoftButton>}>
          <div className="flex flex-wrap gap-2">{files.map((f, i) => <GlassQuickLookItem key={f.name} index={i} />)}</div></GlassQuickLook>
        {!files.length && <p>No papers</p>}
      </> : <>
        <GlassPageHeader title="Guide" description={`Chapter: ${chapters[page - 1]}`} back={<GlassPageHeaderBack asChild><button type="button" onClick={() => setAt('money')}>Money</button></GlassPageHeaderBack>} />
        <div className="flex flex-col gap-4 sm:flex-row"><GlassListbox aria-label="Chapters" options={chapters.map((label, i) => ({ value: String(i + 1), label }))} value={String(page)} onValueChange={(v) => setPage(Number(v))} className="w-full sm:w-56" />
          <GlassPdfViewer src="/guide.pdf" load={openPdf} page={page} onPageChange={(n) => { log('p' + n); setPage(n) }} aria-label="The guide" locale={lang} className="h-96 sm:flex-1" /></div>
      </>}
    </GlassSidebarInset>
    <GlassStoryViewer row={false} open={help} onOpenChange={setHelp} people={[{ id: 'us', name: 'House book', stories: [{ id: 'a', src: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280"><path fill="#264" d="M0 0h720v1280H0z"/></svg>')}`, alt: 'Flows', caption: 'Flows, new' }, { id: 'b', src: `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280"><path fill="#a53" d="M0 0h720v1280H0z"/></svg>')}`, alt: 'Papers', caption: 'Papers, new' }] }]}
      actions={(_, s) => <GlassSoftButton size="lg" onClick={() => { setHelp(false); setSent(null); setAt(s.id === 'a' ? 'money' : 'files') }}>Show me</GlassSoftButton>} />
    <GlassDialog open={setting} onOpenChange={open}><GlassDialogContent><GlassDialogTitle>Settings</GlassDialogTitle>
      <GlassForm onSubmit={async (v: any) => { await wait(500); log(JSON.stringify(v)); if (v.tax.startsWith('00')) return { tax: 'The office does not know it.' }; setFirm({ tax: v.tax, out: +v.out }); open(false); toast.success('Saved') }}>
        <GlassField name="tax"><GlassFieldLabel>Tax number</GlassFieldLabel><GlassMaskedInput required mask="##-#######" defaultValue={firm.tax} className="w-full" /><GlassFieldError match="valueMissing">Enter it.</GlassFieldError><GlassFieldError match="customError" /></GlassField>
        <GlassField name="out"><GlassFieldLabel>Signed out after</GlassFieldLabel><GlassDurationPicker step={5} min={5 * MIN} max={120 * MIN} defaultValue={firm.out} className="w-full" /></GlassField>
        <GlassFormMessage /><div className="flex justify-end gap-3"><GlassDialogClose>Cancel</GlassDialogClose><GlassFormSubmit>Save</GlassFormSubmit></div>
      </GlassForm></GlassDialogContent></GlassDialog>
    <GlassToaster side="bottom" />
  </GlassSidebarProvider>
}
