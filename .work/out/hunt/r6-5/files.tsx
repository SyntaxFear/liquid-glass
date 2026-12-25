import { useState } from 'react'
import { GlassFileUpload, createFileInputController } from '@/components/liquid-glass/glass-file-upload'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassField } from '@/components/liquid-glass/glass-field'
const W: any = typeof window === 'undefined' ? {} : window
W.calls = []; W.done = []
// a server: name says what it does. slow-, fail-, once- (fails the first time), stuck-
const send = (file: File, { signal, onProgress }: any) => new Promise<string>((ok, no) => { const tries = W.calls.filter((c: any) => c.name === file.name).length; const c: any = { name: file.name, state: 'on' }; W.calls.push(c); let s = 0; const t = setInterval(() => { s += /^slow/.test(file.name) ? 0.05 : 0.25; if (!/^stuck/.test(file.name)) onProgress(Math.min(1, s)); if (/^fail/.test(file.name) && s >= 0.5 || /^once/.test(file.name) && !tries && s >= 0.5) { clearInterval(t); c.state = 'failed'; return no('The server is full') } if (s >= 1 && !/^stuck/.test(file.name)) { clearInterval(t); c.state = 'done'; ok(file.name) } }, 100); signal.addEventListener('abort', () => { clearInterval(t); if (c.state === 'on') c.state = 'aborted'; no(new Error('aborted')) }) })
const F = ({ children, ...p }: any) => <form className="w-full" {...p} onSubmit={(e) => { e.preventDefault(); W.sent = [...new FormData(e.currentTarget)].map(([k, v]: any) => k + '=' + (v.name ?? v) + ':' + (v.size ?? '')) }}>{children}<button type="submit" id="send">Send</button><button type="reset" id="reset">Reset</button></form>
const all: any = {
  up: () => <div className="w-full"><GlassFileUpload multiple upload={send} onUploaded={(r: any) => W.done.push(r)} onValueChange={(v) => { W.v = v.map((f) => f.name) }} accept=".txt,image/*" maxSize={2000} maxFiles={6} /><p id="under">under</p></div>,
  form: () => <F><GlassFileUpload name="docs" multiple required onValueChange={(v) => { W.v = v.map((f) => f.name) }} /></F>,
  one: () => <F><GlassFileUpload name="doc" upload={send} onUploaded={(r: any) => W.done.push(r)} onValueChange={(v) => { W.v = v.map((f) => f.name) }} /></F>,
  btn: () => <F><GlassFileUpload variant="button" name="docs" multiple upload={send} onUploaded={(r: any) => W.done.push(r)}>Add</GlassFileUpload></F>,
  ava: () => <F><GlassFileUpload variant="avatar" name="pic" upload={send} onUploaded={(r: any) => W.done.push(r)} maxSize={3000} onValueChange={(v) => { W.v = v.map((f) => f.name) }}>Picture</GlassFileUpload></F>,
  dlg: () => <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Files</GlassDialogTitle><GlassFileUpload multiple upload={send} className="w-full" pasteTarget="document" dropTarget="document" /><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog>,
  con: () => { const [v, s] = useState<File[]>([]); W.v = v.map((f) => f.name); return <F><GlassFileUpload name="docs" multiple value={v} onValueChange={(n) => s([...n])} validate={(f: File) => f.name.startsWith('bad') ? 'It is a bad one' : null as any} /></F> },
}
export default all
