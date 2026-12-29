import { useEffect, useState } from 'react'
import { GlassCountryPicker } from '@/components/liquid-glass/glass-country-picker'
export const Late = () => { const [c, set] = useState<string | null>(null); (window as any).put = set; (window as any).v = c; return <main className="p-4"><GlassCountryPicker aria-label="C" value={c} onValueChange={set} /><button type="button">after</button></main> }
