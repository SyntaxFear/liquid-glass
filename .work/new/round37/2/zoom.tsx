'use client'
import { useState } from 'react'
import { GlassGanttChart, type GlassGanttTask } from '@/components/liquid-glass/glass-gantt-chart'
import { GlassTransferList } from '@/components/liquid-glass/glass-transfer-list'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'
import { GlassSignInButton, GlassSignInButtons } from '@/components/liquid-glass/glass-sign-in-buttons'
const T: GlassGanttTask[] = [{ value: 'a', label: 'Pack the crates', start: '2026-12-28', end: '2026-12-31' }, { value: 'b', label: 'Boat to Poti', start: '2027-01-02', end: '2027-01-04', after: 'a' }, { value: 'c', label: 'Σωτήρης ταξί', start: '2027-01-06' , milestone: true }]
const G = () => { const [t, set] = useState(T); (window as any).tasks = t; return <GlassGanttChart aria-label="Plan" tasks={t} onTasksChange={set} now="2026-12-30" /> }
export const Small = () => <div className="w-[900px] origin-top-left scale-75"><G /></div>
export const Large = () => <div className="w-[600px] origin-top-left scale-125"><G /></div>
export const Spaced = () => <div className="w-[700px] tracking-widest uppercase"><G /></div>
export const Rest = () => <article className="prose w-96 space-y-6"><GlassTransferList aria-label="A" options={[{ value: 'x', label: 'X' }]} empty={null} /><GlassTransferList aria-label="B" options={[]} empty={<p>Pick on the left, <a href="#a">or add one</a></p>} /><GlassStorageMeter label="Files" max={64e9} data={[{ label: 'A', value: 1e9 }, { label: 'A very long name of a folder that nobody shortens, ever, for any reason', value: 4e9 }]} /><GlassSignInButtons onSignIn={() => {}}><GlassSignInButton value="a">Mail</GlassSignInButton></GlassSignInButtons></article>
