import { useRef, useState } from 'react'
import { GlassLeaderboard } from '@/components/liquid-glass/glass-leaderboard'
import { GlassMaskedInput, maskText } from '@/components/liquid-glass/glass-masked-input'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const w = (typeof window === 'undefined' ? {} : window) as any
const log = (...v: unknown[]) => void (w.said = [...(w.said ?? []), v])
const P = [
  { id: 'ana', name: 'Ana Beridze', score: 980, change: 2, description: 'Tbilisi' },
  { id: 'bo', name: 'Bo', score: 900, change: -1, href: '#bo' },
  { id: 'ci', name: 'Cian', score: 850, change: 0, onSelect: () => log('ci') },
  { id: 'di', name: 'Dilek', score: 700 }, { id: 'ed', name: 'Ed', score: 600 }, { id: 'fa', name: 'Fay', score: 500 },
  { id: 'mina', name: 'Mina Sato', score: 402, me: true }, { id: 'no', name: 'Noa', score: null },
]
export const Board = () => {
  const [p, set] = useState<any>({}); w.set = (n: any) => set((o: any) => ({ ...o, ...n }))
  return <main className="p-6"><GlassLeaderboard aria-label="This week" id="lb" data-x="1" title="t" podium max={5} items={P} {...p} /></main>
}
export const BoardDocs = () => (
  <main className="grid gap-8 p-6">
    <GlassLeaderboard aria-label="This week" podium max={5} items={[{ id: 'ana', name: 'Ana Beridze', src: '/people/ana.jpg', score: 980, change: 2 }, { id: 'mina', name: 'Mina Sato', score: 402, me: true }]} />
    <GlassLeaderboard items={P} format={{ notation: 'compact' }} size="lg" labels={{ me: 'Du', place: (n) => `Platz ${n}`, up: (n) => `${n} gewonnen`, down: (n) => `${n} verloren`, same: 'Gleicher Platz', noScore: 'Noch keine Punkte', empty: 'Noch niemand hat Punkte.' }} />
    <GlassCard className="w-80 p-4"><GlassLeaderboard variant="bare" size="sm" podium items={P} /></GlassCard>
  </main>
)
const M = (p: any) => <GlassMaskedInput aria-label="m" onValueChange={(v, d) => log(v, d.text, d.complete)} {...p} />
export const Mask = () => {
  const [p, set] = useState<any>({}); w.set = (n: any) => set((o: any) => ({ ...o, ...n }))
  const ref = useRef<HTMLInputElement>(null); w.ref = ref
  return <main className="grid gap-4 p-6"><M ref={ref} mask="@@-###-@@" uppercase {...p} /></main>
}
export const MaskAll = () => (
  <main className="grid gap-4 p-6">
    <M aria-label="lit" mask="@@-###" literals defaultValue="ab123" name="lit" />
    <M aria-label="tok" mask="#hhhhhh" tokens={{ '#': /$^/, h: /[0-9a-f]/i }} />
    <M aria-label="esc" mask="\#hhh" tokens={{ h: /[0-9a-f]/i }} />
    <M aria-label="multi" mask={['+1 (###) ###', '+44 #### ####']} literals />
    <M aria-label="ends" mask="###" start="No." end="kg" inputClassName="text-end font-bold" size="lg" />
    <M aria-label="ph" mask="##/####" placeholder="MM/YYYY" size="sm" />
    <M aria-label="ro" mask="###" readOnly defaultValue="12" /><M aria-label="off" mask="###" disabled defaultValue="12" />
    <M aria-label="mat" mask="####" material="tinted" surface="frosted" className="w-80 rounded-xl" defaultValue="12" />
    <p id="t">{maskText('@@-###-@@', 'ab123cd', { uppercase: true })}</p>
    <form id="f" onSubmit={(e) => { e.preventDefault(); log('sent', [...new FormData(e.currentTarget)]) }}>
      <GlassField name="plate"><GlassFieldLabel>Number plate</GlassFieldLabel>
        <GlassMaskedInput mask="@@-###-@@" uppercase required className="w-full" />
        <GlassFieldError match="valueMissing">Enter the plate.</GlassFieldError>
        <GlassFieldError match="customError">A plate looks like AB-123-CD.</GlassFieldError></GlassField>
      <GlassField name="other"><GlassFieldLabel>Other</GlassFieldLabel><GlassMaskedInput mask="###" shake={false} incompleteLabel="Three digits." /><GlassFieldError /></GlassField>
      <button>go</button><button type="reset">reset</button>
    </form>
  </main>
)
const Long = ({ children }: any) => <main className="p-6">{Array.from({ length: 60 }, (_, i) => <p key={i} className="py-3"><a href="#x">Line {i}</a></p>)}{children}</main>
export const Top = () => {
  const [p, set] = useState<any>({}); w.set = (n: any) => set((o: any) => ({ ...o, ...n }))
  const ref = useRef<HTMLButtonElement>(null); w.ref = ref
  return <Long><GlassBackToTop ref={ref as any} {...p} /></Long>
}
export const TopTint = () => <Long><GlassBackToTop material="tinted" buttonClassName="bg-blue-600 text-white" extended showProgress size="md" position="bottom-center" /><GlassBackToTop surface={'frosted' as any} tint={0.9} pull={false} position="bottom-start" className="bottom-24" icon={<b>^</b>} label="Nach oben" /></Long>
export const Calc = () => {
  const [p, set] = useState<any>({}); w.set = (n: any) => set((o: any) => ({ ...o, ...n }))
  const ref = useRef<HTMLDivElement>(null); w.ref = ref
  return <main className="p-6"><GlassCalculator ref={ref} id="c" data-x="1" onResult={(r, s) => log('r', r, s)} onValueChange={(v) => log('v', v)} {...p} /></main>
}
export const CalcAll = () => <main className="flex flex-wrap items-start gap-6 p-6"><GlassCalculator size="sm" defaultValue={1234.5} locale="de" /><GlassCalculator size="lg" defaultValue={0.1} /><GlassCalculator className="h-120 w-80 rounded-3xl" disabled defaultValue={-99} /></main>
