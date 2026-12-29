import { useState } from 'react'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
const Page = ({ kind }: { kind: 'code' | 'slide' | 'dialog' }) => {
  const [on, setOn] = useState(false); (window as any).lock = () => setOn(true); (window as any).unlock = () => setOn(false)
  return <div><GlassInput aria-label="Letter" className="w-full" />{kind === 'dialog' ? <GlassDialog open={on} onOpenChange={setOn}><GlassDialogContent><GlassDialogTitle>Still there?</GlassDialogTitle><button id="in">x</button></GlassDialogContent></GlassDialog> : <GlassLockScreen locked={on} onLockedChange={setOn} check={kind === 'code' ? (c) => c === '2468' : undefined} />}</div>
}
export const Code = () => <Page kind="code" />
export const Slide = () => <Page kind="slide" />
export const Dlg = () => <Page kind="dialog" />
