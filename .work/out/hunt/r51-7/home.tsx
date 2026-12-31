'use client'
import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassControlButton, GlassControlCenter, GlassControlGroup, GlassControlSlider, GlassControlTile, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassDurationPicker } from '@/components/liquid-glass/glass-duration-picker'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { Glyph } from '@/components/liquid-glass/glass-parts'
import { GlassPageHeader } from '@/components/liquid-glass/glass-page-header'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPdfViewer, type GlassPdfRequest } from '@/components/liquid-glass/glass-pdf-viewer'
import { GlassRadarChart } from '@/components/liquid-glass/glass-radar-chart'
import { GlassResultPage, GlassResultPageAction } from '@/components/liquid-glass/glass-result-page'
import { GlassSankeyChart } from '@/components/liquid-glass/glass-sankey-chart'
import { GlassShareSheet, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger } from '@/components/liquid-glass/glass-share-sheet'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassStoryViewer } from '@/components/liquid-glass/glass-story-viewer'
import { GlassTabBar, GlassTabBarPanel } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
const W = globalThis as any
const log = (s: string) => (W.L ??= []).push(s)
const wait = (ms: number) => new Promise<void>((d) => setTimeout(d, ms))
async function openPdf({ src, password }: GlassPdfRequest) {
  const pdf = await import('pdfjs-dist')
  pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).href
  return pdf.getDocument({ url: src, password }).promise
}
const I = <Glyph name="search" />
type Dev = { id: string; name: string; light: number }
export const App = () => {
  const [tab, setTab] = useState('home'); const [lang, setLang] = useState('en')
  const [devs, setDevs] = useState<Dev[]>([{ id: 'a', name: 'Kitchen', light: 80 }, { id: 'b', name: 'Hall', light: 0 }])
  const [timer, setTimer] = useState<number | null>(null); const [left, setLeft] = useState<number | null>(null); const [sheet, setSheet] = useState(false)
  const [add, setAdd] = useState<null | 'form' | 'pending' | 'error' | 'done'>(null); const [draft, setDraft] = useState({ name: '', mac: '' }); const [tries, setTries] = useState(0)
  const [manual, setManual] = useState(false); const [pass, setPass] = useState<null | { status: 'valid' | 'expired'; long: number }>(null); const [passSheet, setPassSheet] = useState(false)
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  useEffect(() => { if (left == null) return; if (left <= 0) { setLeft(null); toast.success('Time is up'); setDevs((a) => a.map((d) => ({ ...d, light: 0 }))); return } const t = setTimeout(() => setLeft(left - 1000), 1000); return () => clearTimeout(t) }, [left])
  const light = (id: string, v: number) => setDevs((a) => a.map((d) => (d.id === id ? { ...d, light: v } : d)))
  const on = devs.filter((d) => d.light > 0)
  const connect = async (d: typeof draft) => { setAdd('pending'); await wait(1200); setTries((n) => n + 1); if (!tries) setAdd('error'); else { setAdd('done'); setDevs((a) => [...a, { id: d.mac, name: d.name, light: 50 }]) } }
  return <>
    <GlassTabBar aria-label="Sections" value={tab} onValueChange={setTab} className="fixed bottom-6 left-1/2 -translate-x-1/2" items={[{ value: 'home', label: 'Home', icon: I }, { value: 'use', label: 'Power', icon: I }, { value: 'me', label: 'More', icon: I }]}>
      <GlassTabBarPanel value="home"><main className="px-4 pt-2 pb-32">
        <GlassPageHeader title="Home" description={on.length ? `${on.length} lights on` : 'All dark'} actions={<GlassSoftButton size="lg" onClick={() => { setDraft({ name: '', mac: '' }); setAdd('form') }}>Add</GlassSoftButton>} />
        <div className="mt-4 flex flex-col items-center gap-5">
          <GlassStoryViewer className="self-start" people={devs.map((d) => ({ id: d.id, name: d.name, stories: [{ id: 'x', src: `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="720" height="1280"><path fill="${d.light ? '#d98841' : '#24304f'}" d="M0 0h720v1280H0z"/></svg>`)}`, alt: d.name, caption: d.light ? `${d.light}%` : 'Dark' }] }))} duration={2} onOpenChange={(o, d) => log(`story ${o} ${d?.reason}`)}
            actions={(who) => <GlassSoftButton size="lg" onClick={() => light(who.id, devs.find((d) => d.id === who.id)!.light ? 0 : 60)}>Switch</GlassSoftButton>} />
          <GlassControlCenter aria-label="Home">
            {devs.map((d) => <GlassControlSlider key={d.id} label={d.name} tone="orange" icon={I} value={d.light} onValueChange={(v) => light(d.id, v)} onValueCommit={(v) => log(`commit ${d.name} ${v}`)} />)}
            <GlassControlGroup label="All"><GlassControlToggle label="Night" icon={I} pressed={!on.length} onPressedChange={(p) => { log('night ' + p); setDevs((a) => a.map((d) => ({ ...d, light: p ? 0 : 70 }))) }} /><GlassControlToggle label="Blinds" icon={I} /><GlassControlButton label="Manual" icon={I} onClick={() => setManual(true)} /></GlassControlGroup>
            <GlassControlButton columns={2} label="Lights out" description={left == null ? 'No timer' : `in ${left / 1000} s`} icon={I} onClick={() => setSheet(true)} />
            {devs.map((d) => <GlassControlToggle key={d.id} columns={2} tone="orange" label={d.name} description={d.light ? `${d.light}%` : 'Off'} icon={I} pressed={d.light > 0} onPressedChange={(p) => light(d.id, p ? 80 : 0)} />)}
            <GlassControlTile label="Pass"><button type="button" className="size-full text-sm" onClick={() => setPassSheet(true)}>Guest pass</button></GlassControlTile>
          </GlassControlCenter>
          {pass && <GlassTicket title="Guest pass" description="Back door" status={pass.status} details={[{ label: 'Good for', value: `${pass.long / 60000} min` }]} code="https://home.example/p/1" number="HP-1"><div className="flex gap-2">
            <GlassShareSheet><GlassShareSheetTrigger asChild><GlassSoftButton size="lg">Hand on</GlassSoftButton></GlassShareSheetTrigger><GlassShareSheetContent title="Guest pass" url="https://home.example/p/1"><GlassShareSheetRow label="People"><GlassShareSheetTarget label="Ana Beridze" shape="circle" onSelect={async () => { await wait(1500); log('sent') }} /></GlassShareSheetRow><GlassShareSheetActions><GlassShareSheetCopy /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet>
            <GlassSoftButton size="lg" onClick={() => setPass({ ...pass, status: pass.status === 'valid' ? 'expired' : 'valid' })}>{pass.status === 'valid' ? 'End it' : 'Renew'}</GlassSoftButton></div></GlassTicket>}
        </div>
      </main></GlassTabBarPanel>
      <GlassTabBarPanel value="use"><main className="px-4 pt-2 pb-32"><GlassPageHeader title="Power" description="Where it goes now" />
        <GlassSankeyChart aria-label="Power" className="mt-4" height={220} data={devs.map((d) => ({ from: 'Mains', to: d.name, value: d.light }))} format={(v) => `${v} W`} empty="All dark" onActiveChange={(a) => log('sankey ' + a)} />
        <GlassRadarChart aria-label="By room" className="mt-6" height={240} data={devs.map((d) => ({ room: d.name, w: d.light }))} x="room" series={[{ key: 'w', label: 'Watt' }]} max={100} onActiveChange={(a) => log('radar ' + a)} /></main></GlassTabBarPanel>
      <GlassTabBarPanel value="me"><main className="px-4 pt-2 pb-32"><GlassPageHeader title="More" /><GlassPanel className="mt-4 flex items-center justify-between p-3"><span>Language</span><GlassLanguageSwitcher variant="plain" align="end" languages={['en', 'de', 'ka', 'ar']} value={lang} onValueChange={setLang} /></GlassPanel></main></GlassTabBarPanel>
    </GlassTabBar>
    <GlassSheet open={sheet} onOpenChange={(o) => { log('timer sheet ' + o); setSheet(o) }}><GlassSheetContent><GlassSheetTitle>Lights out in</GlassSheetTitle><GlassDurationPicker aria-label="Lights out in" units={['minutes', 'seconds']} step={5} value={timer} onValueChange={(v) => { log('dur ' + v); setTimer(v) }} className="w-full" /><GlassSheetFooter><GlassSheetClose onClick={() => setLeft(null)}>Stop</GlassSheetClose><GlassSheetClose variant="solid" disabled={!timer} onClick={() => setLeft(timer)}>Start</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>
    <GlassSheet open={passSheet} onOpenChange={setPassSheet}><GlassSheetContent><GlassSheetTitle>Guest pass</GlassSheetTitle><GlassForm onSubmit={(v: any) => { log(JSON.stringify(v)); setPass({ status: 'valid', long: +v.long }); setPassSheet(false) }}><GlassField name="long"><GlassFieldLabel>Good for</GlassFieldLabel><GlassDurationPicker required step={15} className="w-full" /><GlassFieldError match="valueMissing">Say how long.</GlassFieldError></GlassField><GlassFormSubmit className="w-full">Make it</GlassFormSubmit></GlassForm></GlassSheetContent></GlassSheet>
    <GlassSheet open={manual} onOpenChange={(o) => { log('manual ' + o); setManual(o) }}><GlassSheetContent aria-label="Manual"><GlassPdfViewer src="/guide.pdf" load={openPdf} aria-label="Manual" className="h-[28rem]" /></GlassSheetContent></GlassSheet>
    <GlassDialog open={!!add} onOpenChange={(o) => { log('add ' + o); if (!o) setAdd(null) }}><GlassDialogContent aria-label="A new lamp">
      {add === 'form' ? <><GlassDialogTitle>A new lamp</GlassDialogTitle><GlassForm onSubmit={(v: any) => { log(JSON.stringify(v)); setDraft(v); void connect(v) }}>
        <GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required defaultValue={draft.name} className="w-full" /><GlassFieldError match="valueMissing">Name it.</GlassFieldError></GlassField>
        <GlassField name="mac"><GlassFieldLabel>Address on its back</GlassFieldLabel><GlassMaskedInput required mask="hh:hh:hh" tokens={{ h: /[0-9a-f]/i }} uppercase defaultValue={draft.mac} className="w-full" /><GlassFieldError match="valueMissing">Enter it.</GlassFieldError></GlassField>
        <GlassFormMessage /><GlassFormSubmit className="w-full">Find it</GlassFormSubmit></GlassForm></>
      : <GlassResultPage size="md" autoFocus kind={add ?? 'done'} title={add === 'pending' ? `Looking for ${draft.name}` : add === 'error' ? 'Not found' : `${draft.name} is there`} actions={add === 'pending' ? undefined : add === 'error' ? <><GlassResultPageAction onClick={() => void connect(draft)}>Try again</GlassResultPageAction><GlassResultPageAction variant="quiet" onClick={() => setAdd('form')}>Change the address</GlassResultPageAction></> : <GlassResultPageAction onClick={() => setAdd(null)}>Done</GlassResultPageAction>}>{add === 'error' ? `No lamp says ${draft.mac}.` : 'It takes a moment.'}</GlassResultPage>}
    </GlassDialogContent></GlassDialog>
    <GlassToaster />
  </>
}
