import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassField, GlassFieldError, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassForm } from '@/components/liquid-glass/glass-form'
import { GlassInput } from '@/components/liquid-glass/glass-input'
export function Font() { const [f, set] = useState<string | null>('Georgia'); return <div className="p-10"><GlassFontPicker aria-label="Font" value={f} onValueChange={set} /><p data-v>{f}</p></div> }
export function Outside() { return <div className="p-10"><GlassForm id="x" onSubmit={async () => { await new Promise((r) => setTimeout(r, 300)); return { name: 'Taken.' } }}><GlassField name="name"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput defaultValue="Ana" /><GlassFieldError /></GlassField></GlassForm><div className="h-[1200px]" /><GlassButton type="submit" form="x">Save</GlassButton><button>Else</button></div> }
