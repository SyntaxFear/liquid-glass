import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassXYPad } from '@/components/liquid-glass/glass-xy-pad'
import { GlassEqualizer } from '@/components/liquid-glass/glass-equalizer'
import { GlassJoystick } from '@/components/liquid-glass/glass-joystick'
import { GlassColorPanel } from '@/components/liquid-glass/glass-color-picker'
import { GlassGradientPanel } from '@/components/liquid-glass/glass-gradient-picker'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
export const Page = () => <main className="flex w-[380px] flex-col gap-3 p-4"><GlassKnob label="Gain" defaultValue={30} /><GlassKnob label="Pan" min={-7} max={11} defaultValue={2} /><GlassXYPad aria-label="Pad" defaultValue={{ x: 33, y: 71 }} /><GlassEqualizer aria-label="Eq" defaultValue={[1, 5, -3, 4, 0, 6]} /><GlassJoystick aria-label="Stick" /><GlassColorPanel aria-label="Colour" defaultValue="#3377aa" /><GlassGradientPanel aria-label="Grad" defaultValue="linear-gradient(90deg, #ff2d55 0%, #6155f5 73%)" /><GlassAudioPlayer src="/none.mp3" title="Song" /></main>
