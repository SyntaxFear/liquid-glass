import { useEffect, useState } from 'react'
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassAddressInput } from '@/components/liquid-glass/glass-address-input'
/** A checkout with a clock that counts down over it. */
export const Clock = () => {
  const [n, set] = useState(600), [text, setText] = useState('')
  useEffect(() => void ((window as any).tick = () => set((n) => n - 1)), [])
  return <div className="flex flex-col gap-4"><p>Held for {n} s</p><GlassCardInput /><GlassMaskedInput aria-label="Mask" mask="(###) ###-####" /><GlassInput aria-label="Plain" value={text} onValueChange={(v: string) => setText(v)} /><GlassPhoneInput aria-label="Phone" /></div>
}
