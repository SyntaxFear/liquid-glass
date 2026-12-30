import { useState } from 'react'
import { GlassTiltCard, GlassTiltLayer } from '@/components/liquid-glass/glass-tilt-card'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { pic } from './parts'
const log = (...a: any[]) => void ((window as any).log = [...((window as any).log ?? []), a.join(':')])
const Card = ({ n, ...o }: any) => <GlassTiltCard id={n} className="w-72 p-5" {...o}><h3 className="text-lg font-semibold">Boat {n}</h3><p>From Batumi at ten.</p><GlassTiltLayer depth={40}><GlassButton onClick={() => log(n)}>Book {n}</GlassButton></GlassTiltLayer></GlassTiltCard>
export const Life = () => { const [l, set] = useState(['a', 'b', 'c']), [o, setO] = useState<any>({}); Object.assign(window as any, { setL: set, setO }); return <div className="grid grid-cols-2 gap-6 p-6">{l.map((n) => <Card key={n} n={n} {...o} />)}<GlassDialog><GlassDialogTrigger asChild><GlassButton>Open</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>T</GlassDialogTitle></GlassDialogContent></GlassDialog></div> }
export const Links = () => <div className="flex flex-col gap-8 p-10 text-right text-2xl italic"><a href="#x" className="w-fit cursor-pointer overflow-hidden rounded-3xl hover:scale-105"><Card n="k" /></a><div className="scale-75"><Card n="s" /></div><div className="w-fit rotate-1 isolate"><GlassTiltCard id="p" variant="bare" className="w-60 overflow-hidden"><img src={pic()} alt="" className="block w-full" /></GlassTiltCard></div></div>
