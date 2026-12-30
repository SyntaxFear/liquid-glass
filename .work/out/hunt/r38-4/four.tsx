import { useState } from 'react'
import { GlassControlCenter, GlassControlSlider, GlassControlToggle } from '@/components/liquid-glass/glass-control-center'
import { GlassHoldButton } from '@/components/liquid-glass/glass-hold-button'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassButton } from '@/components/liquid-glass/glass-button'
const w = window as any
const Dot = () => <svg viewBox="0 0 24 24" width="24" height="24"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
export const S = () => { const [p, set] = useState<any>({}), [s, sl] = useState<any>({ value: 50 }), [j, jo] = useState<any>({}); Object.assign(w, { hold: (o: any) => set((x: any) => ({ ...x, ...o })), sl: (o: any) => sl((x: any) => ({ ...x, ...o })), jo: (o: any) => jo((x: any) => ({ ...x, ...o })), s })
  return <div className="flex flex-col items-start gap-6 p-6"><GlassHoldButton icon={<Dot />} resetAfter={0} duration={600} pendingLabel="Working" successLabel="Done" onConfirm={() => new Promise((r) => { w.done = r })} {...p}>Hold to delete</GlassHoldButton>
    <GlassControlCenter aria-label="C"><GlassControlSlider label="Bright" icon={<Dot />} onValueChange={(value) => { (w.vs ??= []).push(value); sl((x: any) => ({ ...x, value })) }} {...s} /><GlassControlSlider label="Own" columns={2} orientation="horizontal" icon={<Dot />} defaultValue={30} /><GlassControlToggle label="T" icon={<Dot />} defaultPressed /></GlassControlCenter>
    <GlassJoystick aria-label="J" onValueChange={(v) => { w.j = v }} {...j} /></div> }
export const P = () => <div className="p-6"><GlassPopover><GlassPopoverTrigger><GlassButton>Open</GlassButton></GlassPopoverTrigger><GlassPopoverContent className="w-80"><GlassControlCenter variant="bare" aria-label="C"><GlassControlToggle columns={2} label="Wifi" icon={<Dot />} defaultPressed /><GlassControlSlider label="b" icon={<Dot />} defaultValue={70} /></GlassControlCenter><div className="mt-3 flex items-center gap-3"><GlassHoldButton variant="soft">Hold to delete</GlassHoldButton><GlassJoystick size="sm" label="Move" /></div></GlassPopoverContent></GlassPopover></div>
