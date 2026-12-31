import { useState } from 'react'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
export const Ph = () => { const [v, set] = useState(''); return <form><GlassPhoneInput aria-label="Phone" value={v} onValueChange={set} /><GlassPhoneInput aria-label="Refuses" value="" onValueChange={() => {}} /><GlassPhoneInput aria-label="Own" defaultValue="+12015550123" /><button type="reset">Reset</button></form> }
