import { useState } from 'react'
import { GlassWordCloud } from '@/components/liquid-glass/glass-word-cloud'
import { GlassTreemap } from '@/components/liquid-glass/glass-treemap'
import { GlassGanttChart } from '@/components/liquid-glass/glass-gantt-chart'
const words = ['harbour', 'light', 'glass', 'water', 'slow', 'boat', 'morning'].map((label, i) => ({ label, value: 40 - i * 5 }))
const parts = [{ label: 'Home', children: [{ label: 'Rent', value: 40 }, { label: 'Power', value: 8 }] }, { label: 'Food', children: [{ label: 'Market', value: 20 }, { label: 'Out', value: 3 }] }]
const flat = [{ label: 'Rent', value: 40 }, { label: 'Food', value: 20 }, { label: 'Boats', value: 10 }]
const tasks = [{ value: 'a', label: 'Walls', start: '2026-01-30', end: '2026-02-03' }, { value: 'b', label: 'Paint', start: '2026-02-04', end: '2026-02-04', after: 'a' }, { value: 'c', label: 'Open', start: '2026-02-08', milestone: true, after: 'b' }]
const use = (k: string, first: any) => { const [d, set] = useState<any>(first); const [a, setA] = useState<any>(null); (window as any)[k] = set; return [d, a, setA] }
export const Cloud = () => { const [d, a, setA] = use('data', words); return <div><button>before</button><GlassWordCloud aria-label="W" data={d} height={220} active={a} onActiveChange={setA} /><button>after</button><output>{String(a)}</output></div> }
export const Tree = () => { const [d, a, setA] = use('data', parts); return <div><button>before</button><GlassTreemap aria-label="T" data={d} height={220} active={a} onActiveChange={setA} /><button>after</button><output>{String(a)}</output></div> }
export const Gantt = () => { const [d, setD] = useState<any>(tasks); const [a, setA] = useState<any>(null); (window as any).data = setD; return <div><button>before</button><GlassGanttChart aria-label="G" now="2026-02-08" tasks={d} onTasksChange={setD} active={a} onActiveChange={setA} /><button>after</button><output>{String(a)}</output><pre>{d.map((t: any) => `${t.value} ${t.start.slice(5)}..${t.end?.slice(5) ?? ''}`).join('  ')}</pre></div> }
export const Sets = { words, parts, flat, tasks }
if (typeof window !== 'undefined') (window as any).sets = Sets
