import { useEffect, useState } from 'react'
import { GlassOrgChart } from '@/components/liquid-glass/glass-org-chart'
import { GlassOnboardingChecklist } from '@/components/liquid-glass/glass-onboarding-checklist'
import { GlassScrollProgress } from '@/components/liquid-glass/glass-scroll-progress'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { useLate } from '/home/user/liquid-glass/.work/out/hunt/r44-2/late'
const w = () => window as any
const P = (value: string, children?: any[]) => ({ value, label: value + ' Long', description: 'Works on ' + value, children })
const T: any = { 1: [P('Ana', [P('Bo'), P('Cy')])], 2: [P('Ana', [P('Bo', [P('Di'), P('Eve')]), P('Cy', [P('Fay'), P('Gus')])])], 3: [P('Ana', [P('Cy', [P('Fay'), P('Gus'), P('Hal')]), P('Bo', [P('Di')])])] }
export const Org = () => { const [v, set] = useLate<string | null>('Eve'); const [n, setN] = useState(2); useEffect(() => void (w().data = setN), []); return <div style={{ width: w().wide ?? '100%' }}><GlassOrgChart aria-label="Team" items={T[n]} value={v} onValueChange={set} /></div> }
export const Checks = () => { const [v, set] = useLate<string[]>([]); return <div className="flex flex-wrap gap-6">{(['plain', 'glass'] as const).map((k) => <GlassOnboardingChecklist key={k} id={k} variant={k} title="Get started" doneTitle="All done" value={v as any} onValueChange={set as any} steps={['a', 'b', 'c', 'd'].map((x) => ({ value: x, label: 'Step ' + x, description: 'What it is good for', action: <GlassSoftButton onClick={() => (window as any).act(x)}>{'Do ' + x}</GlassSoftButton> }))} />)}<Act v={v} set={set} /></div> }
const Act = ({ v, set }: any) => { useEffect(() => { w().act = (x: string) => set([...(w().value ?? v), x]) }); return null }
export const Progress = () => { const [n, set] = useState(0); useEffect(() => { w().long = set; setTimeout(() => set(4), 700); setTimeout(() => set(9), 1500) }, []); return <div><GlassScrollProgress /><GlassScrollProgress from="#story" className="top-10" color="#f60" />{n > 0 && <article id="story">{Array.from({ length: n }, (_, i) => <p key={i} style={{ height: 300 }}>Part {i}</p>)}</article>}<div style={{ height: 500 }} /></div> }
export { TransferOwn, Editor as Ed } from '/home/user/liquid-glass/.work/out/hunt/r44-2/e1'
