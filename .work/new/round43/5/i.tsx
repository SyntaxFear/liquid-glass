import { useState } from 'react'
import { GlassShareSheet, GlassShareSheetAction, GlassShareSheetActions, GlassShareSheetContent, GlassShareSheetCopy, GlassShareSheetMore, GlassShareSheetRow, GlassShareSheetTarget, GlassShareSheetTrigger, createDrawerController } from '@/components/liquid-glass/glass-share-sheet'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import Basic from '@/docs/demos/glass-share-sheet-basic'
import Sending from '@/docs/demos/glass-share-sheet-sending'
const W = window as any
const log = (k: string) => (...a: any[]) => { (W[k] ??= []).push(a) }
const M = () => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 6h16v12H4zM4 7l8 6 8-6" /></svg>
const wait = (ms: number, bad = false) => () => new Promise<void>((y, n) => setTimeout(() => (bad ? n(new Error('x')) : y()), ms))
const ctl = createDrawerController()
export function Ends() {
  const [{ k, ...o }, set] = useState<any>({}); W.set = set; W.ctl = ctl
  return <GlassShareSheet onOpenChange={(n) => log('opened')(n)}><GlassShareSheetTrigger material="tinted">Share</GlassShareSheetTrigger>
    <GlassShareSheetContent title="Harbour walk" url="/walks/harbour" image="/favicon.svg" text="Come along" {...o}>
      <GlassShareSheetRow label="People" data-row="1"><GlassShareSheetTarget label="Ana Beridze" shape="circle" badge={<span className="bg-green-600 size-4" />} onSelect={() => log('sel')('ana')} /><GlassShareSheetTarget label="Slow" shape="circle" pendingLabel="Goes" onSelect={wait(700)} /><GlassShareSheetTarget label="Bad" errorLabel="Nope" onSelect={wait(300, true)} /><GlassShareSheetTarget label="Off" disabled onSelect={() => log('sel')('off')} /><GlassShareSheetTarget label="Stay" onSelect={(e) => e.preventDefault()} /></GlassShareSheetRow>
      <GlassShareSheetRow label="Apps"><GlassShareSheetTarget label="Mail" icon={<M />} color="#1e6ef4" href="mailto:a@b.c" /><GlassShareSheetTarget label="Notes" icon={<M />} href="https://example.com" onSelect={(e) => { e.preventDefault(); log('sel')('notes') }} /><GlassShareSheetTarget label="Off link" src="/favicon.svg" href="https://example.com" disabled /><GlassShareSheetMore label="Device" /></GlassShareSheetRow>
      <GlassShareSheetActions><GlassShareSheetCopy onCopied={log('copied')} /><GlassShareSheetCopy label="Copy text" successLabel="There" value="the text" onCopied={log('copied')} /><GlassShareSheetAction label="Print" icon={<M />} description="On paper" onSelect={() => log('sel')('print')} /><GlassShareSheetAction label="Fails" errorLabel="No paper" onSelect={wait(300, true)} /><GlassShareSheetAction label="Cannot" disabled onSelect={() => log('sel')('cannot')} /></GlassShareSheetActions>
    </GlassShareSheetContent></GlassShareSheet>
}
export const Remote = () => <><button onClick={() => ctl.open()}>from afar</button><GlassShareSheet controller={ctl}><GlassShareSheetContent title="T" description={<b>About it</b>} preview={<GlassAvatar name="Q R" />}><GlassShareSheetActions variant="bare" size="lg"><GlassShareSheetCopy /></GlassShareSheetActions></GlassShareSheetContent></GlassShareSheet></>
export function Held() { const [open, set] = useState(true); return <><output>{String(open)}</output><GlassShareSheet open={open} onOpenChange={set}><GlassShareSheetTrigger asChild><a href="#x">mine</a></GlassShareSheetTrigger><GlassShareSheetContent title="Held" closeLabel="Zu"><GlassShareSheetRow label="P"><GlassShareSheetTarget label="A" /></GlassShareSheetRow></GlassShareSheetContent></GlassShareSheet></> }
export const Demos = () => <div className="flex gap-4"><Basic /><Sending /></div>
