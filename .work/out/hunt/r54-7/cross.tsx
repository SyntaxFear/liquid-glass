import { useState } from 'react'
import { GlassInput } from '@/components/liquid-glass/glass-input'
// (For PATCH: Tailwind reads files and not what is patched: [&::-webkit-search-cancel-button]:hidden)
export const Find = () => { const [q, setQ] = useState(''); return <div className="grid gap-6 p-10"><GlassInput type="search" placeholder="Find a game" aria-label="Find a game" value={q} onValueChange={setQ} className="w-80" /><GlassInput type="search" clearable={false} aria-label="Bare" className="w-80" /></div> }
