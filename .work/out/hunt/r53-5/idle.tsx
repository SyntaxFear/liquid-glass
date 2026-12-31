import { useEffect, useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassLockScreen } from '@/components/liquid-glass/glass-lock-screen'
import { GlassNumberKeypad } from '@/components/liquid-glass/glass-number-keypad'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassSheet, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
/** A counter that puts itself away after a while, whatever is open. */
export function App() {
  const [locked, setLocked] = useState(false); const [d, setD] = useState(false); const [s, setS] = useState(false); const [t, setT] = useState('x'); const [n, setN] = useState(''); const [h, setH] = useState(0); const [i, setI] = useState<string | null>(null)
  useEffect(() => { (window as any).lock = () => setLocked(true) }, [])
  return <div className="flex flex-col items-start gap-6 p-10"><GlassButton onClick={() => setD(true)}>Dialog</GlassButton><GlassButton onClick={() => setS(true)}>Sheet</GlassButton><GlassIconPicker aria-label="Sign" icons={[{ name: 'a', icon: <b>a</b> }, { name: 'b', icon: <b>b</b> }]} value={i} onValueChange={setI} /><GlassRadialMenu label="Mark" items={[{ label: 'One', icon: <b>1</b>, onSelect: () => setT('one') }, { label: 'Two', icon: <b>2</b>, onSelect: () => setT('two') }]} /><GlassJoystick label="Steer" onHold={(_, q) => setH((x) => x + q)} />
    <p data-s="">{JSON.stringify({ locked, d, s, t, n, h: +h.toFixed(1) })}</p>
    <GlassDialog open={d} onOpenChange={setD}><GlassDialogContent><GlassDialogTitle>Note</GlassDialogTitle><GlassInput aria-label="Note" value={t} onChange={(e) => setT(e.target.value)} /><GlassDialogClose>Done</GlassDialogClose></GlassDialogContent></GlassDialog>
    <GlassSheet open={s} onOpenChange={setS}><GlassSheetContent><GlassSheetTitle>Amount</GlassSheetTitle><GlassNumberKeypad value={n} onValueChange={setN} /></GlassSheetContent></GlassSheet>
    <GlassLockScreen locked={locked} onLockedChange={setLocked} check={(c) => c === '2512'} /></div>
}
