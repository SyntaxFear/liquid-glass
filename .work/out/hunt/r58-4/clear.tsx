import { useState } from 'react'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormMessage, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
// What a page does after it has sent something: it empties its own state.
export function App() {
  const [a, setA] = useState(''), [b, setB] = useState(''), [n, setN] = useState(0)
  return <div className="w-80"><button onClick={() => { setA('12345678'); setB('Mara') }}>fill</button><GlassForm onSubmit={async () => { await new Promise((d) => setTimeout(d, 300)); setN(n + 1); setA(''); setB('') }}>
    <GlassField name="a"><GlassFieldLabel>Plate</GlassFieldLabel><GlassMaskedInput required mask="####-####" value={a} onValueChange={setA} className="w-full" /><GlassFieldError match="valueMissing">No plate.</GlassFieldError><GlassFieldError match="customError">Short plate.</GlassFieldError></GlassField>
    <GlassField name="b"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput required value={b} onValueChange={setB} className="w-full" /><GlassFieldError match="valueMissing">No name.</GlassFieldError></GlassField>
    <GlassFormMessage sent="Booked in." /><GlassFormSubmit>Send</GlassFormSubmit></GlassForm><p>sent {n}</p></div>
}
