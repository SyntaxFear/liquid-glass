import { useState } from 'react'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
export const All = () => { const [v, set] = useState(''), [m, setM] = useState(''); return <div className="flex flex-col gap-4"><GlassInput id="plain" /><GlassInput id="ctl" value={v} onValueChange={set as any} /><GlassMaskedInput id="mask" mask="###-###-###" /><GlassMaskedInput id="maskc" mask="###-###-###" value={m} onValueChange={setM} /><GlassPhoneInput id="tel" defaultCountry="US" /><GlassCardInput id="card" /></div> }
