import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
const ten = ['31', '62', '125', '250', '500', '1000', '2000', '4000', '8000', '16000']
const G = (p: any) => <div className="flex flex-col gap-3">{[ten, ['31', '62', '125', '250', '500', '1k', '2k', '4k', '8k', '16k'], ['20', '25', '31.5', '40', '50', '63', '80', '100', '125', '160', '200', '250', '315', '400', '500', '630', '800', '1k', '1.25k', '1.6k', '2k', '2.5k', '3.15k', '4k', '5k', '6.3k', '8k', '10k', '12.5k', '16k', '20k'], ['Bass', 'Middle', 'Treble'], ['Rhythmusgitarre', 'Schlagzeug', 'Hintergrundgesang', 'Bass', 'Klavier', 'Orgel']].map((b, i) => <GlassEqualizer key={i} aria-label="E" className={`h-28 ${p.w}`} bands={b} defaultValue={b.map((_, k) => (k % 2 ? -12 : 10))} />)}</div>
export const Eq10 = () => <G w="" />
export const Eq10Phone = () => <G w="w-[270px]" />
