import { useState } from 'react'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import A from '@/docs/demos/glass-code-editor-basic'
import B from '@/docs/demos/glass-code-editor-form'
import C from '@/docs/demos/glass-code-editor-json'
const W = () => window as any
const hl = (code: string, lang: string) => { W().hl = lang; return code.split('\n').map((l, i) => i ? [{ text: l, className: 'text-[#ff0000]' }] : [{ text: l.slice(0, 3), kind: 'keyword' as const }, { text: l.slice(3), style: { color: 'rgb(1, 2, 3)' } }]) }
export const Demos = () => <div className="grid gap-8 md:grid-cols-2"><div className="min-w-0"><A /></div><div className="flex min-w-0 flex-col gap-6"><B /><C /></div></div>
export function Ed() { const [o, set] = useState<any>({}); W().set = (x: any) => set((a: any) => ({ ...a, ...x })); const L = (W().log ??= []); const { hl: h, k, ...r } = o
  return <form onSubmit={(e) => { e.preventDefault(); L.push('sent ' + JSON.stringify(new FormData(e.currentTarget).get('c'))) }}><GlassCodeEditor key={k} ref={(e) => { W().el = e }} id="c" name="c" data-k="1" className="w-96" onValueChange={(v) => L.push(v)} highlight={h ? hl : undefined} {...r} /><button type="reset">reset</button><button>send</button></form> }
export function Usage() { const [t, s] = useState('{ "radius": 12 }'); return <form onSubmit={(e) => e.preventDefault()}><GlassCodeEditor title="theme.json" lang="json" value={t} onValueChange={s} /><GlassCodeEditor name="query" lang="sql" rows={6} required /><button>send</button></form> }
export const Shake = () => <form onSubmit={(e) => e.preventDefault()}><GlassCodeEditor name="a" required data-x="on" aria-label="a" /><button>send</button><GlassField name="q"><GlassFieldLabel>Q</GlassFieldLabel><GlassCodeEditor required /></GlassField></form>
export const Still = () => <form onSubmit={(e) => e.preventDefault()}><GlassCodeEditor name="a" required shake={false} aria-label="a" /><button>send</button></form>
const long = 'const a = { b: [1, 2, 3], c: "a very long line of text that goes on and on and on", d: false } // and a comment\n\tif (x) {\n\t\treturn 1\n\t}'
export const Var = () => <div className="flex flex-col gap-4"><GlassCodeEditor size="sm" lang="ts" defaultValue={long} indent="tab" rows={2} className="max-w-md" /><GlassCodeEditor size="lg" wrap lang="ts" title="wrapped.ts" copy={false} defaultValue={long} lineNumbers={false} problems={[{ line: 1, message: 'Something is wrong here, and it is told at some length' }, { line: 99, message: 'No such line' }]} className="max-w-md rounded-lg" /><div className="rounded-3xl bg-[#0f766e] p-4"><GlassCodeEditor rows={1} placeholder="Write a query" className="max-w-md" /></div><GlassCodeEditor readOnly title="read" lang="css" defaultValue={'a { color: red }\n'.repeat(12)} className="h-40 max-w-md" /><GlassCodeEditor disabled title="off" lang="bash" rows={2} defaultValue="npm i # it" className="max-w-md" /></div>
