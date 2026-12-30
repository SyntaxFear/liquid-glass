import { useState } from 'react'
import { all } from './parts'
import { GlassPageHeader, GlassPageHeaderBack } from '@/components/liquid-glass/glass-page-header'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
/** Every part behind a class that shows it from 768 px on, or up to there, and window.show(false) to take them away. */
const One = ({ c }: { c: string }) => <main className="p-4">{Object.entries(all).map(([k, F]: any) => <div key={k} data-k={k} className="relative mb-6"><F className={c} /></div>)}</main>
export const Wide = () => <One c="hidden md:block" />
export const Rest = () => <One c="" />
export const Narrow = () => <One c="md:hidden" />
export const Again = () => { const [n, set] = useState(0); (window as any).draw = () => set((x) => x + 1); return <main className="p-4" data-n={n}><One c={n % 2 ? 'mt-1' : ''} /></main> }
export const Hero = () => <main className="relative h-[900px] bg-sky-200"><GlassPageHeader sticky={false} className="absolute inset-x-6 top-10" title="Svaneti" actions={<GlassSoftButton size="lg">Book</GlassSoftButton>} /><div data-ref="" className="absolute inset-x-6 top-10">ref</div></main>
export const Long = () => { const [n, set] = useState(3); (window as any).n = set; return <main className="px-4"><GlassPageHeader back={<GlassPageHeaderBack href="#a">Trips</GlassPageHeaderBack>} title="Reisekostenabrechnungen für das zweite Halbjahr" description="Alles, was offen ist." actions={<GlassSoftButton size="lg" variant="solid">Neu</GlassSoftButton>}><div className="flex gap-2">{['Offen', 'Bezahlt'].map((x) => <GlassChip key={x}>{x}</GlassChip>)}</div></GlassPageHeader>{Array.from({ length: n * 10 }, (_, i) => <p key={i} className="h-12">Row {i}</p>)}</main> }
void ('hidden md:block md:hidden mt-1 absolute inset-x-6 top-10')
