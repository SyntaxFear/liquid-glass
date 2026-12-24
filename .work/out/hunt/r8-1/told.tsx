import { useState } from 'react'
import { GlassChoiceCardGroup, GlassChoiceCard } from '@/components/liquid-glass/glass-choice-card'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
const w: any = typeof window === 'undefined' ? {} : window
const T = ({ children }: any) => <div className="w-80" onInput={() => w.n++} ref={() => { w.n = 0 }}>{children}</div>
const cards = [<GlassChoiceCard key="a" value="a" title="A" />, <GlassChoiceCard key="b" value="b" title="B" />]
export default {
  'choice-own': () => <T><GlassChoiceCardGroup aria-label="f" name="x">{cards}</GlassChoiceCardGroup></T>,
  'choice-null': () => { const [v, s] = useState<any>(null); return <div className="w-80"><T><GlassChoiceCardGroup aria-label="f" name="x" value={v} onValueChange={s}>{cards}</GlassChoiceCardGroup></T></div> },
  'radio-own': () => <T><RadioGroup label="f" name="x" options={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} {...({} as any)} /></T>,
} as any
