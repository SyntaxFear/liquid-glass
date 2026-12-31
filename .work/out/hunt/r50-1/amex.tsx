import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
const v = { number: '378282246310005', expiry: '12/34', cvc: '8888' }
export const Amex = () => <div className="flex flex-col gap-3">{(['sm', 'md', 'lg'] as const).map((s) => <GlassCardInput key={s} size={s} defaultValue={v} />)}<GlassCardInput defaultValue={{ ...v, number: '6212345678901234567' }} className="w-[30rem]" /><GlassCardInput defaultValue={{ ...v, number: "6212345678901234567" }} className="w-[31rem]" /></div>
