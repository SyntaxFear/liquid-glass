import { useCallback, useState } from 'react'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassGradientPanel, GlassGradientPicker } from '@/components/liquid-glass/glass-gradient-picker'
const w = globalThis as any; w.calls = {}
const useCount = (k: string) => useCallback((el: HTMLDivElement | null) => { w.calls[k] = (w.calls[k] ?? 0) + 1; w[k] = el }, [k])
export const Refs = () => { const [n, set] = useState(0); w.set = set; return <div data-n={n}><GlassEqualizer aria-label="a" ref={useCount('equalizer')} /><GlassGradientPanel ref={useCount('panel')} /><GlassGradientPicker ref={useCount('picker')} /></div> }
