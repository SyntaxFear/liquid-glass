'use client'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const Css = () => <style>{`:root{--accent:#ff7a00}:root[data-accent=green],:root[data-theme=forest]{--accent:#0a8f3c}`}</style>
const Row = ({ n, children }: any) => <div className="relative h-32">{children}<GlassButton size="lg" data-n={n} className="absolute start-10 top-10 w-60">{n}</GlassButton></div>
export function Accent() { const r = () => document.documentElement
  return <main className="min-h-[160vh] bg-white text-black"><Css />
    <Row n="box"><div className="h-full bg-(--accent)" /></Row>
    <Row n="drawing"><svg viewBox="0 0 90 20" preserveAspectRatio="none" className="size-full"><path d="M0 20V0H90V20z" fill="var(--accent)" /></svg></Row>
    <Row n="chart"><svg viewBox="0 0 90 20" preserveAspectRatio="none" className="size-full"><defs><linearGradient id="a"><stop offset="0" stopColor="var(--accent)" /><stop offset="1" stopColor="var(--accent)" /></linearGradient></defs><path d="M0 20V0H90V20z" fill="url(#a)" /></svg></Row>
    <button onClick={() => r().style.setProperty('--accent', '#0a8f3c')}>style</button> <button onClick={() => { r().dataset.theme = 'forest' }}>theme</button> <button onClick={() => { r().dataset.theme = 'light' }}>back</button></main> }
