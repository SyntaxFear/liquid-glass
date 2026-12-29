import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
const lines = (n: number, w = '') => Array.from({ length: n }, (_, i) => `const line${i + 1} = ${i}${w}`).join('\n')
export const Wrap = () => <GlassCodeEditor aria-label="c" wrap className="h-60 w-72" defaultValue={lines(60, ' // a long remark that goes on over the edge of the box')} />
export const Read = () => <GlassCodeEditor aria-label="c" readOnly className="h-60 w-72" defaultValue={lines(60)} />
export const Short = () => <GlassCodeEditor aria-label="c" className="h-60 w-72" defaultValue={lines(3)} />
export const Empty = () => <GlassCodeEditor aria-label="c" className="h-60 w-72" defaultValue="" />
