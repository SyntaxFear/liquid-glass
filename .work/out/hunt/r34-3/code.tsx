import { useMemo, useRef, useState } from 'react'
import { GlassCodeEditor, type GlassCodeProblem, type GlassCodeToken } from '@/components/liquid-glass/glass-code-editor'
import { GlassField, GlassFieldHint, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassInputError } from '@/components/liquid-glass/glass-input'
import { GlassDialog, GlassDialogContent, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import Demo1 from '@/docs/demos/glass-code-editor-basic'
export { Demo1 }
const w = window as any
export function Usage() {
  const [text, setText] = useState('{ "radius": 12 }')
  w.setT = setText
  return <div className="w-96"><GlassCodeEditor title="theme.json" lang="json" value={text} onValueChange={(t) => { w.v = t; (w.n = (w.n ?? 0) + 1); setText(t) }} />
    <form id="f" onSubmit={(e) => { e.preventDefault(); w.sent = Object.fromEntries(new FormData(e.currentTarget)) }}><GlassCodeEditor name="query" lang="sql" rows={6} required /><button>go</button><button type="reset">re</button></form><input data-after /></div>
}
export function Props() {
  const r = useRef<HTMLTextAreaElement>(null); w.r = r
  return <div className="flex w-[600px] flex-col gap-3">
    <GlassCodeEditor ref={r} id="x1" aria-label="One" data-one="" placeholder="Write" maxLength={12} className="h-40 rounded-3xl w-80" style={{ marginTop: 7 }} lineNumbers={false} copy={false} indent="tab" lang="js" defaultValue={'a\r\nb'} onValueChange={(t) => { w.one = t }} />
    <GlassCodeEditor aria-label="Two" readOnly defaultValue={'if (a) {\n  b\n}'} size="sm" wrap />
    <GlassCodeEditor aria-label="Three" disabled defaultValue="x" size="lg" problems={[{ line: 1, message: 'No' }]} />
    <GlassCodeEditor rows={2} maxRows={4} closeBrackets={false} indent={4} lang="css" labels={{ copy: 'Kopieren', line: 'Zeile {n}', keys: 'Tab', editor: 'Quelltext' }} problems={[{ line: 2, message: 'Falsch' }]} defaultValue={'a {\n  color: red;\n}'} />
  </div>
}
const up = (code: string): GlassCodeToken[][] => code.split('\n').map((l) => [{ text: l, className: 'own', style: { color: 'rgb(1, 2, 3)' } }])
export function InForm() {
  return <form onSubmit={(e) => { e.preventDefault(); w.sent = Object.fromEntries(new FormData(e.currentTarget)) }}><fieldset><GlassField name="query"><GlassFieldLabel>Query</GlassFieldLabel>
    <GlassCodeEditor required lang="sql" highlight={up} rows={6} /><GlassFieldHint>Reads only.</GlassFieldHint><GlassInputError match="valueMissing">Write a query first.</GlassInputError></GlassField></fieldset><button>go</button></form>
}
export function InDialog() {
  return <GlassDialog><GlassDialogTrigger asChild><GlassButton>Open</GlassButton></GlassDialogTrigger><GlassDialogContent title="Edit"><GlassCodeEditor lang="ts" defaultValue="const a = 1" title="a.ts" /><button>last</button></GlassDialogContent></GlassDialog>
}
