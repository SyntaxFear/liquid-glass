import { useMemo, useState } from 'react'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage } from '@/components/liquid-glass/glass-form'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const wait = (ms = 200) => new Promise((r) => setTimeout(r, ms))
const L = ((window as any).log = (window as any).log ?? ([] as any[]))
const LONG = Array.from({ length: 80 }, (_, i) => `const line${i + 1} = ${i} // some words here${i % 9 ? '' : ' and a very long line that goes on and on and on to the right of all that can be seen in a small box, does it not'}`).join('\n')
export function Files() {
  const [t, setT] = useState<Record<string, string>>({ 'app.ts': LONG, 'theme.json': '{\n  "a": 1\n}', 'x.css': '.a { color: red; }' }); const [f, setF] = useState('app.ts'); const [saved, setSaved] = useState('')
  return <div className="flex flex-col gap-3" onKeyDown={(e) => { if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); wait().then(() => setSaved(f)) } }}><GlassTabs aria-label="File" value={f} onValueChange={setF} options={Object.keys(t).map((v) => ({ value: v, label: v }))} /><GlassCodeEditor title={f} lang={f.split('.')[1]} maxRows={12} value={t[f]} onValueChange={(v) => setT((o) => ({ ...o, [f]: v }))} /><p id="saved">{saved}</p></div>
}
export function Hook() {
  const [j, setJ] = useState('{\n  "to": "https://a.b"\n}'); const problems = useMemo(() => { try { JSON.parse(j); return [] } catch { return [{ line: 2, message: 'Not JSON' }] } }, [j])
  return <GlassDialog><GlassDialogTrigger asChild><GlassButton>Edit</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Hook</GlassDialogTitle><GlassCodeEditor aria-label="Body" lang="json" value={j} onValueChange={setJ} problems={problems} /><GlassButton disabled={!!problems.length} onClick={async () => { await wait(); L.push(j) }}>Save</GlassButton></GlassDialogContent></GlassDialog>
}
export const Snip = () => <GlassForm className="grid w-full max-w-md gap-3" onSubmit={async () => { L.push(new FormData(document.querySelector('form')!).get('code')); await wait() }}><GlassField name="code"><GlassFieldLabel>Code</GlassFieldLabel><GlassCodeEditor required lang="ts" rows={4} maxLength={40} placeholder="Paste" wrap /><GlassFieldError match="valueMissing">Write some.</GlassFieldError></GlassField><GlassFormMessage sent="Sent" /><GlassButton type="submit">Send</GlassButton></GlassForm>
export const Read = () => <GlassCodeEditor readOnly aria-label="Log" value={LONG} className="h-60" />
