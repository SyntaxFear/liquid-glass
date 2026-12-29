import { GlassCodeEditor } from '@/components/liquid-glass/glass-code-editor'
const long = Array.from({ length: 60 }, (_, i) => `const value${i} = compute(${i}) // step ${i}`).join('\n')
export const Own = () => <div className="max-w-lg"><GlassCodeEditor title="job.ts" lang="ts" defaultValue={long} maxRows={10} /></div>
export const Area = () => <textarea data-s="" defaultValue={long} rows={10} className="block w-96 font-mono text-[13px] leading-6" />
export const Div = () => <div data-s="" className="h-60 w-96 overflow-auto font-mono text-[13px] leading-6"><pre>{long}</pre></div>
export const Inner = () => <div data-s="" className="h-60 w-96 overflow-auto font-mono text-[13px] leading-6"><div className="relative"><pre>{long}</pre><textarea defaultValue={long} className="absolute inset-0 size-full resize-none overflow-hidden" /></div></div>
