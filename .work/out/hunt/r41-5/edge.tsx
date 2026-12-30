import { useState } from 'react'
import { all } from './cls'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassCalculator } from '@/components/liquid-glass/glass-calculator'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassStopwatch } from '@/components/liquid-glass/glass-stopwatch'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'
const more: any = { ...all, audio: ['', (c: string) => <GlassAudioPlayer variant="card" src="/none.mp3" title="One" className={c} />], audiorow: ['', (c: string) => <GlassAudioPlayer src="/none.mp3" title="One" className={c} />], gradient: ['', (c: string) => <GlassGradientPicker variant={'panel' as any} aria-label="G" className={c} />], calc: ['', (c: string) => <GlassCalculator className={c} />], calclg: ['', (c: string) => <GlassCalculator size="lg" className={c} />], keypad: ['', (c: string) => <GlassNumberKeypad className={c} />], stop: ['', (c: string) => <GlassStopwatch size="lg" className={c} />], input: ['', (c: string) => <GlassInput aria-label="i" className={c} />] }
// mx-4 max-w-md max-w-sm mx-3 mx-6 max-w-full fixed inset-x-4 bottom-4 md:static
export const All = () => { const [c, set] = useState(''); (window as any).cls = set; return <div className="fixed inset-0 overflow-auto" id="box">{Object.entries(more).map(([k, [, f]]: any) => <div key={k} data-k={k}>{f(c)}</div>)}</div> }
import { GlassCardInput } from '@/components/liquid-glass/glass-card-input'
export const Pay = () => <form className="flex flex-col gap-4 p-4"><GlassField><GlassFieldLabel>Card</GlassFieldLabel><GlassCardInput className="max-w-full" /></GlassField><GlassCardInput aria-label="b" className="max-w-full" /><div><GlassInput aria-label="c" className="max-w-full" placeholder="Name" /></div><div><GlassCardInput aria-label="d" className="max-w-full" /></div><div className="grid"><GlassCardInput aria-label="e" className="max-w-full" /></div><div className="grid justify-items-start"><GlassCardInput aria-label="f" className="max-w-full" /></div><div className="flex items-center gap-2"><GlassCardInput aria-label="g" className="max-w-full" /><button>Pay</button></div><div className="flex items-center gap-2"><GlassCardInput aria-label="h" className="w-fit max-w-full" /><button>Pay</button></div><div><GlassCardInput aria-label="i" className="fixed inset-x-4 bottom-4 md:static" /></div></form>
