import { useState } from 'react'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
const w = (typeof window === 'undefined' ? {} : window) as any
w.sent ??= []; w.told ??= 0
/** A form that sends itself as the code is whole. how: own, kept, refuse (no 9), late (100 ms) */
export const Send = () => {
  const [v, set] = useState(''), how = new URLSearchParams(location.search).get('how')!
  return <form className="p-6" onSubmit={(e) => { e.preventDefault(); w.sent.push(new FormData(e.currentTarget).get('code')) }}>
    <GlassField name="code"><GlassFieldLabel>Gift code</GlassFieldLabel>
      <GlassMaskedInput required mask="##-##" {...(how === 'own' ? {} : { value: v })} onValueChange={(n, d) => { w.told++; if (how === 'late') setTimeout(() => set(n), 100); else if (how !== 'refuse' || !n.includes('9')) set(n); if (d.complete) document.querySelector('form')!.requestSubmit() }} />
      <GlassFieldError match="customError">Not whole</GlassFieldError></GlassField></form>
}
