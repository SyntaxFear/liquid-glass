import { useState, useRef } from 'react'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels, createResizableController } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassFileName, GlassFileThumb, formatFileSize } from '@/components/liquid-glass/glass-file'
import { GlassNavigationMenu, GlassNavigationMenuCard, GlassNavigationMenuContent, GlassNavigationMenuItem, GlassNavigationMenuLink, GlassNavigationMenuTrigger, createNavigationMenuController } from '@/components/liquid-glass/glass-navigation-menu'
import { GlassPromptInput, GlassPromptModel, GlassPromptTool, GlassPromptSuggestions, createInputController } from '@/components/liquid-glass/glass-prompt-input'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassItem, GlassItemAction, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassImageCropper, createImageCropperController, type GlassImageCropperHandle } from '@/components/liquid-glass/glass-image-cropper'
const W: any = window; W.log = []; const log = (...a: any[]) => W.log.push(a.map((x) => typeof x === 'string' ? x : JSON.stringify(x)).join(' '))
const I = () => <svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="8" r="6" fill="none" stroke="currentColor" /></svg>
const rc = createResizableController(); W.rc = rc
export function Res() {
  return <div className="p-6 flex flex-col gap-6">
    <GlassResizablePanels id="a" storageKey="mail" className="h-60" onLayoutCommit={(l) => log('commit', l.map(Math.round))}><GlassResizablePanel defaultSize="240px" minSize="180px" maxSize={40} collapsible className="p-4">List words here<button>in list</button></GlassResizablePanel><GlassResizableHandle label="Resize the list" /><GlassResizablePanel minSize={30}>Two</GlassResizablePanel></GlassResizablePanels>
    <GlassResizablePanels id="b" orientation="vertical" className="h-60" controller={rc} step={5}><GlassResizablePanel defaultSize="6rem" collapsible collapsedSize="40px" minSize="80px">One<b className="in-data-collapsed:opacity-0">name</b></GlassResizablePanel><GlassResizableHandle grabber={false} /><GlassResizablePanel>
      <GlassResizablePanels defaultLayout={[20, 50, 30]}><GlassResizablePanel>x</GlassResizablePanel><GlassResizableHandle disabled label="fixed" /><GlassResizablePanel>y</GlassResizablePanel><GlassResizableHandle label="free" /><GlassResizablePanel>z</GlassResizablePanel></GlassResizablePanels></GlassResizablePanel></GlassResizablePanels>
  </div>
}
export function Up() {
  const send = (file: File, { signal, onProgress }: any) => new Promise<string>((ok, no) => { log('start', file.name); signal.addEventListener('abort', () => log('abort', file.name)); setTimeout(() => onProgress(0.5), 200); setTimeout(() => file.name.startsWith('bad') ? no('The server did not take it') : ok('ID' + file.name), 900) })
  const [on, setOn] = useState(true); W.off = () => setOn(false); const [mine, setMine] = useState<File[]>([])
  return <div className="p-6 flex flex-wrap gap-6 items-start">
    {on && <div id="u"><GlassFileUpload multiple accept="image/*,.pdf" maxSize={1000} minSize={2} maxFiles={6} hint="Pictures and PDF" validate={(f) => f.name.includes('no') ? 'has a no' : null} upload={send} onUploaded={(id, f) => log('up', id, f.name)} onValueChange={(v, d: any) => log('v', v.length, d?.added?.length, d?.removed?.length)} retryLabel="Again" removeLabel="Take" cancelLabel="Halt" waitingLabel="WAIT" uploadedLabel="THERE" uploadingLabel="GOING" errorLabel="BROKE" rejectedLabel={(n) => n + ' OUT'} closeLabel="Shut" /></div>}
    <form id="f" onSubmit={(e) => { e.preventDefault(); log('form', new FormData(e.currentTarget).getAll('p').map((f: any) => f.name)) }}><GlassFileUpload id="fi" name="p" required size="sm" icon={<I />} rejectLabel={(f, r) => f.name + ' WHY ' + r} accept=".txt" value={mine} onValueChange={setMine}>Papers</GlassFileUpload><button>send</button><button type="reset">reset</button></form>
    <div id="b"><GlassFileUpload variant="button" size="lg" list={false} multiple onValueChange={(v) => log('b', v.length)}>Pick</GlassFileUpload></div>
    <div id="v"><GlassFileUpload variant="avatar" size="lg" src="data:image/gif;base64,R0lGODlhAQABAAAAACw=" upload={send}>Face</GlassFileUpload></div>
    <div id="w"><GlassFileUpload size="lg" wellClassName="h-64 rounded-none" className="w-60" disabled /></div>
    <ul className="w-40"><li className="flex items-center gap-3"><GlassFileThumb file={{ name: 'ticket-of-a-very-long-name-2026.pdf' }} /><div className="min-w-0"><GlassFileName name="ticket-of-a-very-long-name-2026.pdf" /><span>{formatFileSize(123456)}</span></div></li></ul>
  </div>
}
const nc = createNavigationMenuController(); W.nc = nc
export function Nav() {
  const [v, setV] = useState<string | null>(null); W.setV = setV
  return <div className="p-10 flex flex-col gap-40"><div id="n"><GlassNavigationMenu aria-label="Main" controller={nc} onValueChange={(v) => log('v', v)}>
    <GlassNavigationMenuItem value="t"><GlassNavigationMenuTrigger>Travel</GlassNavigationMenuTrigger><GlassNavigationMenuContent className="w-80 sm:w-[32rem] sm:grid-cols-2"><GlassNavigationMenuLink asChild icon={<I />} description="Every line on one map"><a href="#routes" className="mine" onClick={() => log('own click')}>Routes</a></GlassNavigationMenuLink><GlassNavigationMenuCard href="#spring" media={<div className="size-full bg-red-400" />} description="Six trains, one ticket">Spring by rail</GlassNavigationMenuCard></GlassNavigationMenuContent></GlassNavigationMenuItem>
    <GlassNavigationMenuItem value="h"><GlassNavigationMenuTrigger>Help</GlassNavigationMenuTrigger><GlassNavigationMenuContent align="end"><GlassNavigationMenuLink href="#faq" current>Faq</GlassNavigationMenuLink></GlassNavigationMenuContent></GlassNavigationMenuItem>
    <GlassNavigationMenuItem value="d"><GlassNavigationMenuTrigger disabled>Dead</GlassNavigationMenuTrigger><GlassNavigationMenuContent>no</GlassNavigationMenuContent></GlassNavigationMenuItem>
    <GlassNavigationMenuItem><GlassNavigationMenuLink href="#prices">Prices</GlassNavigationMenuLink></GlassNavigationMenuItem></GlassNavigationMenu></div>
    <div id="c"><GlassNavigationMenu size="lg" openOnHover={false} value={v} onValueChange={(x, d: any) => { log('ask', x, d?.reason); setV(x) }}><GlassNavigationMenuItem value="one"><GlassNavigationMenuTrigger>One</GlassNavigationMenuTrigger><GlassNavigationMenuContent><GlassNavigationMenuLink href="#1">In one</GlassNavigationMenuLink></GlassNavigationMenuContent></GlassNavigationMenuItem><GlassNavigationMenuItem value="two"><GlassNavigationMenuTrigger>Two</GlassNavigationMenuTrigger><GlassNavigationMenuContent><GlassNavigationMenuLink href="#2">In two</GlassNavigationMenuLink></GlassNavigationMenuContent></GlassNavigationMenuItem></GlassNavigationMenu></div></div>
}
const pc = createInputController(); W.pc = pc
const people = [{ value: 'u1', label: 'Ana Beridze' }, { value: 'u2', label: 'Bo Lind' }]
export function Prompt() {
  const [s, setS] = useState(false); const [m, setM] = useState('a'); const [key, setKey] = useState('k1'); W.setKey = setKey; const [run, setRun] = useState(false); W.setRun = setRun
  return <div className="p-10 pt-80 grid grid-cols-2 gap-10">
    <div id="p"><GlassPromptInput controller={pc} placeholder="Ask anything" accept="image/*,.pdf" maxFiles={2} maxSize={1000} upload={(f) => new Promise((r) => setTimeout(() => r('R' + f.name), 900))} onSend={({ text, files, mentions }) => { log('send', text, files.map((f) => f.result), mentions as any); return text.includes('fail') ? new Promise((_, no) => setTimeout(() => no(new Error('x')), 500)) : text.includes('slow') ? new Promise((r) => setTimeout(r, 800)) : undefined }} onStop={() => log('stop')} suggestions={['Plan a trip', { label: 'Short', text: 'The long text', icon: <I /> }]}
      commands={[{ value: 'sum', label: 'Summarise', text: 'Sum up: ' }, { value: 'clear', label: 'Clear', onSelect: () => log('cleared') }]} mentions={people} labels={{ send: 'Los', attach: 'Dazu', stop: 'Halt' }} maxRows={3}>
      <GlassPromptTool icon={<I />} pressed={s} onPressedChange={(p) => { log('tool', p); setS(p) }}>Search</GlassPromptTool><GlassPromptTool icon={<I />} onClick={() => log('plain')}>Plain</GlassPromptTool><GlassPromptModel models={[{ value: 'a', label: 'Alpha', description: 'quick' }, { value: 'b', label: 'Beta' }, { value: 'c', label: 'Gamma', disabled: true }]} value={m} onValueChange={(v) => { log('model', v); setM(v) }} /></GlassPromptInput></div>
    <div id="k"><GlassPromptInput rows={3} storageKey={key} running={run} onStop={() => log('stop2')} onSend={({ text }) => log('k', text)} aria-label="Draft" mentions={(q, signal) => new Promise((r) => setTimeout(() => r(people.filter((x) => x.label.toLowerCase().includes(q.toLowerCase()))), 200))} side="bottom" boxClassName="rounded-lg" /></div>
    <div id="s"><GlassPromptSuggestions size="sm" suggestions={['One', { label: 'Two', text: 'Two text' }]} onSelect={(t) => log('sug', t)} /></div><div id="d"><GlassPromptInput disabled defaultValue="Dis" onSend={() => log('NO')} /></div>
  </div>
}
export function Items() {
  const [ms, setMs] = useState(['Ana', 'Bo', 'Cy', 'Di']); const rm = (m: string) => setMs((l) => l.filter((x) => x !== m))
  return <div className="p-6 grid grid-cols-2 gap-6"><div><GlassItemGroup aria-label="Messages" id="g">{ms.map((m) => <GlassItem key={m} media={<GlassAvatar name={m} size="lg" />} title={m} description={'text of ' + m} meta="10:00" href={'#' + m} swipeActions={[{ label: 'Delete', icon: <I />, tone: 'red', onSelect: () => { log('del', m); if (m === 'Bo') return new Promise<void>((r) => setTimeout(() => { rm(m); r() }, 700)); if (m !== 'Cy') rm(m) } }, { label: 'Pin', icon: <I />, onSelect: () => log('pin', m) }, { label: 'Off', icon: <I />, disabled: true, onSelect: () => log('NO') }]} />)}</GlassItemGroup></div>
    <GlassItemGroup size="sm" id="h" variant="bare"><GlassItem id="r1" title="Offline maps" actions={<GlassItemAction onClick={() => log('get')}>Download</GlassItemAction>} /><GlassItem onClick={() => log('press')} title="Press" selected /><GlassItem disabled onClick={() => log('NO')} title="Dis" description="d" /><GlassItem asChild title="Link"><a href="#own" onClick={() => log('own')} /></GlassItem><GlassItem size="lg" title="Large" description={<span className="block truncate">one line that is very long and goes on and on and on and on and on and on</span>} href="#x" target="_blank" rel="nofollow" className="px-10 bg-red-200">kids</GlassItem></GlassItemGroup></div>
}
const ic = createImageCropperController(); W.ic = ic
export function Crop() {
  const ref = useRef<GlassImageCropperHandle>(null); const [src, setSrc] = useState<any>(null); W.setSrc = setSrc; const [opt, setOpt] = useState<any>({ aspect: 1, shape: 'round' }); W.setOpt = setOpt
  W.cut = async (o: any) => { const f = await ref.current?.getCropped(o); if (!f) return null; const b = await createImageBitmap(f); const c = document.createElement('canvas'); c.width = b.width; c.height = b.height; const x = c.getContext('2d')!; x.drawImage(b, 0, 0); return [f.name, f.type, b.width, b.height, [...x.getImageData(0, 0, 1, 1).data], [...x.getImageData(b.width >> 1, b.height >> 1, 1, 1).data]] }
  return <div className="p-6">{src && <GlassImageCropper ref={ref} controller={ic} src={src} alt="Your picture" {...opt} onCropChange={(c) => { W.last = c }} rotateLabel="Turn" />}</div>
}
