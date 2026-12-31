import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm } from '@/components/liquid-glass/glass-form'
const say = (s: string) => ((window as any).said ??= []).push(s)
const Fields = () => <><GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required className="w-full" /><GlassFieldError /></GlassField><GlassField name="elo"><GlassFieldLabel>Strength</GlassFieldLabel><GlassNumberInput className="w-full" /></GlassField><GlassVirtualKeyboard size="sm" className="w-full" labels={{ enter: 'join' }} /></>
export const Plain = () => <form className="flex max-w-lg flex-col gap-4" onSubmit={(e) => { e.preventDefault(); say(JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)))) }}><Fields /></form>
export const Kit = () => <GlassForm className="flex max-w-lg flex-col gap-4" onSubmit={(v) => say(JSON.stringify(v))}><Fields /></GlassForm>
