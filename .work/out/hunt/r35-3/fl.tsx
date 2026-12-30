import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
const say = (x: unknown) => void ((window as any).said ??= []).push(x)
const F = <div className="flex h-full flex-col justify-between"><p>Portuguese</p><p className="text-3xl">Saudade</p></div>
export const Def = () => <div className="grid gap-3 p-4"><GlassFlipCard aria-label="A" defaultFlipped className="h-40 p-5" front={F} back={<p>The back is <a href="#x">up</a></p>} /><GlassFlipCard aria-label="B" variant="bare" flipped className="h-40" front={F} back={<p>Yours is up</p>} /></div>
export const Column = () => <div className="p-2"><div className="flex h-64 flex-col gap-4 overflow-y-auto border p-3">{['a', 'b', 'c'].map((n) => <GlassFlipCard key={n} aria-label={n} className="p-5" front={F} back={<p>{'Long back '.repeat(20)}</p>} />)}<GlassNumberKeypad /></div></div>
export const Form = () => <div className="p-4"><form id="f" onSubmit={(e) => { e.preventDefault(); say(JSON.stringify([...new FormData(e.currentTarget)])) }}><button>Send</button><button type="reset">Reset</button></form><GlassField name="pin"><GlassFieldLabel>PIN</GlassFieldLabel><GlassNumberKeypad form="f" required defaultValue="12" onValueChange={say} /><GlassFieldError match="valueMissing">Write it</GlassFieldError></GlassField></div>
export const Up = () => <div className="p-4 text-center text-xs leading-none font-bold tracking-widest whitespace-nowrap uppercase"><GlassNumberKeypad letters type="phone" size="lg" defaultValue="+1" /></div>
