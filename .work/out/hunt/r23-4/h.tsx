import { useState } from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import Icon from '@/docs/demos/glass-icon-picker-basic'
import Apps from '@/docs/demos/glass-app-switcher-basic'
import Plot from '@/docs/demos/glass-scatter-plot-basic'
import Play from '@/docs/demos/glass-playlist-basic'
import Code from '@/docs/demos/glass-code-editor-basic'
import Board from '@/docs/demos/glass-leaderboard-basic'
import Clock from '@/docs/demos/glass-world-clock-basic'
import Price from '@/docs/demos/glass-pricing-table-compare'
const D = (C: () => any) => () => <GlassDialog><GlassDialogTrigger><GlassButton>Open it</GlassButton></GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Outer</GlassDialogTitle><C /></GlassDialogContent></GlassDialog>
export const IconIn = D(Icon), AppsIn = D(Apps)
export const Hold = () => { const [n, set] = useState(0); return <div className="p-10"><GlassHoldButton onConfirm={() => set((x) => x + 1)}>Hold it</GlassHoldButton><output>{n}</output></div> }
export const Long = () => <div className="flex flex-col gap-6 p-4" style={{ paddingBottom: 1500 }}><div data-t="plot"><Plot /></div><div data-t="play"><Play /></div><div data-t="code"><Code /></div><div data-t="board"><Board /></div><div data-t="clock"><Clock /></div><div data-t="price"><Price /></div><div data-t="hold"><Hold /></div></div>
