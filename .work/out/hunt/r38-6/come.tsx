import { useEffect, useRef, useState, type ReactNode } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCard } from '@/components/liquid-glass/glass-card'
const src = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800"><path fill="#2f6f8f" d="M0 0h1200v800H0z"/><path fill="#c8402f" d="M600 0h600v800H600z"/></svg>')}`
const Hero = () => <div className="relative w-96"><img src={src} width={1200} height={800} alt="" className="block w-full rounded-2xl" /><div className="absolute inset-0 grid place-items-center"><GlassCard className="w-64 p-4"><p>By the water</p><GlassButton>Book a room</GlassButton></GlassCard></div></div>
export const Still = () => <section><Hero /></section>
// a CSS animation, as `animate-in fade-in` writes it
export const Animated = () => <section style={{ animation: 'up .6s ease-out both' }}><style>{'@keyframes up{from{opacity:0;translate:0 24px}}'}</style><Hero /></section>
// a class that is put on as it comes into sight, as most "reveal" hooks do
export const Reveal = () => { const el = useRef<HTMLElement>(null), [on, set] = useState(false); useEffect(() => { const io = new IntersectionObserver(([e]) => e.isIntersecting && set(true)); io.observe(el.current!); return () => io.disconnect() }, []); return <section ref={el} className={`transition-all duration-700 ${on ? 'opacity-100' : 'translate-y-6 opacity-0'}`}><Hero /></section> }
// the Web Animations API, as motion libraries do
export const Waapi = () => { const el = useRef<HTMLElement>(null); useEffect(() => void el.current!.animate({ opacity: [0, 1], translate: ['0 24px', '0 0'] }, { duration: 600, easing: 'ease-out' }), []); return <section ref={el}><Hero /></section> }
