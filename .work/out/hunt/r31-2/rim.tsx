import { useState } from 'react'
import { GlassBattery } from '@/components/liquid-glass/glass-battery'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
const Two = () => <><GlassBattery size="lg" value={60} label="Bike" /><GlassProgressCircle size="lg" value={60} aria-label="x" /></>
export const Section = () => <div data-theme="dark" className="flex gap-4 p-6" style={{ background: '#111' }}><Two /></div>
export const Whole = () => <div className="flex gap-4 p-6"><Two /><button onClick={() => { const e = document.documentElement; e.dataset.theme = e.dataset.theme === 'dark' ? 'light' : 'dark' }}>sw</button></div>
