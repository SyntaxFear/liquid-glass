'use client'
// Fields that keep their own text beside yours, a second time: written, emptied by the page, the same again; with a page that answers late.
import { useState, type ReactNode } from 'react'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
const w = globalThis as any; w.now = {}; w.late = 0
const useLate = (id: string, first: any) => { const [v, set] = useState(first); w.now[id] = v; return [v, (n: any) => (w.late ? setTimeout(() => set(n), w.late) : set(n)), set] as const }
const F = ({ id, children }: { id: string; children: ReactNode }) => <section data-f={id} className="mb-4 max-w-sm">{children}</section>
const Fields = () => {
  const phone = useLate('phone', ''), mask = useLate('mask', ''), pad = useLate('pad', ''), card = useLate('card', undefined as any), prompt = useLate('prompt', ''), code = useLate('code', ''), calc = useLate('calc', null as any), rich = useLate('rich', '')
  const [c, setC, putC] = useLate('card', { number: '', expiry: '', cvc: '' })
  w.clear = () => { phone[2](''); mask[2](''); pad[2](''); putC({ number: '', expiry: '', cvc: '' }); prompt[2](''); code[2](''); rich[2]('') }
  void card; void calc; void GlassCalculator; void GlassStopwatch; void GlassTransferList
  return <>
    <F id="phone"><GlassPhoneInput aria-label="Phone" defaultCountry="TR" value={phone[0]} onValueChange={phone[1]} /></F>
    <F id="mask"><GlassMaskedInput aria-label="Mask" mask="@@-###-@@" uppercase value={mask[0]} onValueChange={mask[1]} /></F>
    <F id="card"><GlassCardInput aria-label="Card" value={c} onValueChange={(v) => setC(v)} /></F>
    <F id="prompt"><GlassPromptInput placeholder="Ask" value={prompt[0]} onValueChange={prompt[1]} onSubmit={() => {}} /></F>
    <F id="code"><GlassCodeEditor title="a.ts" lang="ts" value={code[0]} onValueChange={code[1]} /></F>
    <F id="rich"><GlassRichTextEditor aria-label="Note" value={rich[0]} onValueChange={rich[1]} /></F>
    <F id="pad"><GlassNumberKeypad value={pad[0]} onValueChange={pad[1]} maxLength={6} /></F></>
}
export const Page = () => <main className="p-4"><Fields /></main>
export const InDialog = () => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>T</GlassDialogTitle><div className="max-h-[70dvh] overflow-auto"><Fields /></div></GlassDialogContent></GlassDialog>
