import { useState } from 'react'
import { GlassFlipCard } from '@/components/liquid-glass/glass-flip-card'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassThemeSwitcher } from '@/components/liquid-glass/glass-theme-switcher'
import { GlassVirtualKeyboard } from '@/components/liquid-glass/glass-virtual-keyboard'
import { GlassFollowButton } from '@/components/liquid-glass/glass-follow-button'
import { GlassTicket } from '@/components/liquid-glass/glass-ticket'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
export const Tilt = () => { const [there, set] = useState(true); const [t, setT] = useState(10); Object.assign(window, { there: set, tilt: setT }); return <div className="p-10">{there && <GlassTiltCard id="t" tilt={t} className="w-72 p-5 shadow-none"><GlassTiltLayer><button>Buy</button></GlassTiltLayer></GlassTiltCard>}<div className="h-[1500px]" /></div> }
