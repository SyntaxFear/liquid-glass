import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
import { GlassProse } from '@/components/liquid-glass/glass-typography'
import { CODE } from './parts'
const T = CODE + '\n// one two three four five six seven eight nine ten eleven twelve thirteen\nconst many = [alpha, beta, gamma, delta, epsilon, zeta, eta, theta]'
const M = ['', 'text-pretty', 'text-balance', 'break-all', 'uppercase', '[word-spacing:0.5em]', 'indent-8', 'hyphens-auto', 'whitespace-pre-line', '[line-break:anywhere]', 'break-keep', '[font-kerning:none] [font-feature-settings:"ss01"]', 'capitalize','[font-stretch:75%] [font-variant-caps:small-caps]']
export const All = () => <div className="grid grid-cols-4 gap-4">{[...M, 'PROSE'].map((m) => { const e = <GlassCodeEditor aria-label={'E' + m} wrap lang="tsx" defaultValue={T} />; return <div key={m} data-m={m} className={m}>{m === 'PROSE' ? <GlassProse>{e}</GlassProse> : e}</div> })}</div>
