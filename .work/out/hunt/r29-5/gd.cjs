const fs=require('fs'); const ds=fs.readdirSync('/home/user/liquid-glass/src/docs/demos').filter(f=>/^glass-(result-page|gauge|call-controls|footer|lyrics|viewer-360|candlestick-chart|number-keypad|treemap|activity-feed|battery|month-picker|control-center|code-editor)-/.test(f)).map(f=>f.slice(0,-4))
const N=d=>d.replace(/-(.)/g,(_,c)=>c.toUpperCase()).replace(/^g/,'G')
fs.writeFileSync('demos.tsx',`import type { ReactNode } from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
const D = ({ children }: { children: ReactNode }) => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><div data-part="" className="min-w-0 w-full">{children}</div></GlassDialogContent></GlassDialog>
const S = ({ children }: { children: ReactNode }) => <GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle><GlassSheetBody><div data-part="" className="min-w-0 w-full">{children}</div></GlassSheetBody></GlassSheetContent></GlassSheet>
const F = ({ children }: { children: ReactNode }) => <main className="p-4"><GlassForm onSubmit={(v: any) => { (window as any).sent = v }}><div data-part="" className="min-w-0 w-full">{children}</div><GlassFormSubmit>Send</GlassFormSubmit></GlassForm></main>
`+ds.map(d=>`import ${N(d)} from '@/docs/demos/${d}'`).join('\n')+'\n'+ds.flatMap(d=>['D','S','F'].map(k=>`export const ${k}_${N(d)} = () => <${k}><${N(d)} /></${k}>`)).join('\n')+'\n')
fs.writeFileSync('demos.json',JSON.stringify(ds.map(N)))
