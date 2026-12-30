import { useState } from 'react'
import { GlassFontPicker } from '@/components/liquid-glass/glass-font-picker'
import { GlassCascader } from '@/components/liquid-glass/glass-cascader'
const deep = Array.from({ length: 24 }, (_, i) => ({ value: 'r' + i, label: 'Region ' + (i + 1), children: Array.from({ length: 20 }, (_, k) => ({ value: 'c' + k, label: 'City ' + (k + 1) })) }))
const fonts = Array.from({ length: 300 }, (_, i) => ({ family: 'Family ' + (i + 1), category: i % 2 ? 'serif' : 'mono' }))
export const Ends = () => { const [f, set] = useState<string | null>('Family 300'), [list, setL] = useState(fonts); (window as any).cut = () => setL((l) => l.slice(0, -1)); return <div className="flex flex-col gap-4 p-4"><output id="out">{String(f)}</output>
  <GlassFontPicker id="a" aria-label="Font" fonts={list} value={f} onValueChange={set} loadFont={async () => {}} suggested={['Family 7', 'Family 300']} clearLabel="Clear" className="max-w-md mx-auto" />
  <GlassFontPicker id="b" aria-label="One" fonts={['Georgia']} className="w-1/2" /><GlassFontPicker id="c" aria-label="None" fonts={[]} />
  <GlassCascader id="d" aria-label="Deep" options={deep} defaultValue={['r23', 'c19']} />
</div> }
