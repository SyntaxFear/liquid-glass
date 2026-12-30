import { useState } from 'react'
import { GlassSpotlightCard, GlassSpotlightGroup } from '@/components/liquid-glass/glass-spotlight-card'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
const Cards = ({ n, reach, v }: any) => <GlassSpotlightGroup reach={reach} className="grid grid-cols-2 gap-3">{Array.from({ length: n }, (_, i) => <GlassSpotlightCard key={i} variant={v} className="h-36 p-5">Card {i}</GlassSpotlightCard>)}</GlassSpotlightGroup>
export const Page = () => { const [s, set] = useState<any>({ n: 2, reach: 240, v: 'plain' }); (window as any).set = set; return <div className="w-[560px] p-6"><Cards {...s} /></div> }
export const Start = () => <div className="w-[560px] p-6"><Cards n={4} reach={+(new URLSearchParams(location.search).get('r') ?? 240)} v="glass" /></div>
export const Sheet = () => <GlassSheet side="bottom"><GlassSheetTrigger data-go="">go</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>T</GlassSheetTitle><GlassSheetBody><Cards n={2} reach={240} /></GlassSheetBody></GlassSheetContent></GlassSheet>
