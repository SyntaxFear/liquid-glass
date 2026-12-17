import * as React from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
const O = [{ value: 'a', label: 'Lisbon' }, { value: 'b', label: 'Oslo' }]
export function Fade() { const [k, s] = React.useState(0); const [t, st] = React.useState('a'); (window as any).again = () => s(k + 1); return <main key={k} className="min-h-screen bg-white dark:bg-neutral-950 p-8 transition-colors duration-300"><div className="flex w-80 flex-col gap-3" data-x="stack"><GlassButton className="w-full">Save</GlassButton><GlassButton className="w-full">Save a copy</GlassButton><GlassSelect aria-label="C" options={O} defaultValue="a" /><GlassTabs aria-label="R" options={O} value={t} onValueChange={st} /></div><div className="mt-8 flex gap-3" data-x="row"><GlassButton>Cancel</GlassButton><GlassButton>Share</GlassButton><GlassButton>Copy</GlassButton><GlassActionButton onAction={() => {}}>Deploy</GlassActionButton></div><div className="mt-8 flex gap-4" data-x="wide"><GlassButton>Cancel</GlassButton><GlassButton>Share</GlassButton><GlassButton>Copy</GlassButton></div></main> }
