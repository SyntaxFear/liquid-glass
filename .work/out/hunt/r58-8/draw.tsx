'use client'
import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const Css = () => <style>{`@keyframes draw{from{stroke-dashoffset:100}to{stroke-dashoffset:0}}.line{stroke-dasharray:100;stroke-dashoffset:100;animation:draw 1.2s ease-out .3s forwards}@keyframes prog{0%{stroke-dasharray:0 100}}.donut{animation:prog 1s ease-out .3s both}.still{stroke-dasharray:100;stroke-dashoffset:-40}.line2{stroke-dasharray:100;animation:draw 1.2s ease-out .3s backwards}`}</style>
const Row = ({ n, children }: any) => <div className="relative h-32">{children}<GlassButton size="lg" data-n={n} className="absolute start-10 top-10 w-60">{' '}</GlassButton></div>
/** A line that draws itself in as the page comes, as a dashboard has it. */
export function Draw() { const [n, set] = useState(0)
  return <main className="min-h-[160vh] bg-white text-black"><Css />
    <Row n="plain"><svg viewBox="0 0 90 20" preserveAspectRatio="none" className="size-full"><path pathLength={100} d="M0 10H90" stroke="#ff2200" strokeWidth="8" fill="none" /></svg></Row>
    <Row n="forwards"><svg viewBox="0 0 90 20" preserveAspectRatio="none" className="size-full"><path className="line" pathLength={100} d="M0 10H90" stroke="#ff2200" strokeWidth="8" fill="none" /></svg></Row>
    <Row n="from"><svg viewBox="0 0 90 20" preserveAspectRatio="none" className="size-full"><path className="line2" pathLength={100} d="M0 10H90" stroke="#ff2200" strokeWidth="8" fill="none" /></svg></Row>
    <Row n="donut"><svg viewBox="0 0 90 20" preserveAspectRatio="none" className="size-full"><path className="donut" pathLength={100} strokeDasharray="90, 100" d="M0 10H90" stroke="#ff2200" strokeWidth="8" fill="none" /></svg></Row>
    <Row n="kit"><span key={n} data-glass-draw="" className="block size-full"><svg viewBox="0 0 90 20" preserveAspectRatio="none" className="size-full"><path pathLength={25} d="M0 10H90" stroke="#ff2200" strokeWidth="8" fill="none" /></svg></span></Row>
    <button onClick={() => set(n + 1)}>again</button></main> }
