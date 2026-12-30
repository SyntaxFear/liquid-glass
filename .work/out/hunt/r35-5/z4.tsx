import { useState } from 'react'
import { boat, items, hours, days } from './parts'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger, GlassPopoverDescription, GlassPopoverTitle, GlassPopoverClose } from '@/components/liquid-glass/glass-popover'
import { GlassRadialMenu } from '@/components/liquid-glass/glass-radial-menu'
import { GlassPoll } from '@/components/liquid-glass/glass-poll'
import { GlassBackToTop } from '@/components/liquid-glass/glass-back-to-top'
import { GlassMaskedInput } from '@/components/liquid-glass/glass-masked-input'
import { GlassWeatherCard } from '@/components/liquid-glass/glass-weather-card'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Glyph } from '@/components/liquid-glass/glass-parts'
const log = (s: string) => ((window as any).log ??= []).push(s)
const Sw = () => { const [c, set] = useState(false); return <Switch label="Show" checked={c} onChange={(v) => { set(v); log('sw' + v) }} /> }
export const Hot = () => <main className="p-4"><GlassHotspots aria-label="Boat"><img src={boat} width={1200} height={800} alt="A boat" className="h-auto w-full rounded-3xl" />
  <GlassHotspot x={20} y={20} label="Sail"><GlassPopoverTitle>Donaudampfschifffahrtsgesellschaftskapitän</GlassPopoverTitle><p><a href="#sail" onClick={() => log('link')}>Read on</a></p><Sw /><GlassButton onClick={() => log('buy')}>Buy it</GlassButton></GlassHotspot>
  <GlassHotspot x={60} y={20} label="Plain" onClick={() => log('plain')}>{null}</GlassHotspot><GlassHotspot x={71} y={20} label="Near" mark={0} onClick={() => log('near')} /><GlassHotspot x={90} y={90} label="Letter" mark="Hafen" onClick={() => log('letter')} /></GlassHotspots></main>
export const Now = () => <main className="p-4 whitespace-nowrap"><GlassHotspots><img src={boat} width={1200} height={800} alt="A boat" className="h-auto w-full" /><GlassHotspot x={50} y={20} label="Sail"><GlassPopoverDescription>Cotton, sewn by hand in Batumi. It is taken down and dried after each trip.</GlassPopoverDescription></GlassHotspot></GlassHotspots><GlassPopover><GlassPopoverTrigger>Pop</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverDescription>Cotton, sewn by hand in Batumi. It is taken down and dried after each trip.</GlassPopoverDescription></GlassPopoverContent></GlassPopover></main>
export const Rad = () => <main className="flex h-96 items-center justify-center"><GlassRadialMenu label="Add" items={[...items.map((i) => ({ ...i, onSelect: () => log(i.label) })), { label: 'Donaudampfschifffahrtsgesellschaft', icon: null, onSelect: () => log('Long') }]} /></main>
const opts = [{ value: 'lake', label: 'At the lake', votes: 41, icon: <Glyph name="check" /> }, { value: 'roof', label: 'Donaudampfschifffahrtsgesellschaftskapitänswitwe', votes: 28 }, { value: 'off', label: 'Off', votes: 1, disabled: true }]
export const Poll = () => <main className="grid w-[340px] gap-4 p-4"><GlassPoll onValueChange={(v) => log('' + v)} question={<>Where? <a href="#q" onClick={() => log('q')}>Read more</a></>} options={opts} note={<GlassSoftButton size="sm" onClick={() => log('note')}>See who</GlassSoftButton>} /><GlassPoll multiple onValueChange={(v) => log(v.join('+') || '-')} question="Many" options={opts} note={0} /></main>
export const Top = () => <main className="flex flex-col gap-4 p-4"><div style={{ height: 3000 }}>x</div><GlassBackToTop extended showProgress label="Nach oben" icon={null} onClick={() => log('top')} /></main>
export const Stick = () => <main className="p-4"><div style={{ height: 2000 }}>x</div><GlassBackToTop className="sticky bottom-4" /></main>
export const Mask = () => <main className="grid w-[340px] gap-4 p-4"><GlassMaskedInput aria-label="a" mask="@@-###" start={<GlassSoftButton size="sm" iconOnly variant="bare" aria-label="Scan" onClick={() => log('scan')}><Glyph name="check" /></GlassSoftButton>} end={<GlassSoftButton size="sm" onClick={() => log('check')}>Check</GlassSoftButton>} /><GlassMaskedInput aria-label="b" mask="@@-###" start="Donaudampfschifffahrt" end={<a href="#help" onClick={() => log('help')}>Help</a>} /><GlassMaskedInput aria-label="c" mask="@@-###" start={0} end="" size="lg" className="w-full" /></main>
export const Wea = () => <main className="w-[340px] p-4"><GlassWeatherCard place={<a href="#p" onClick={() => log('place')}>Donaudampfschifffahrtsgesellschaftshafen</a>} temperature={0} condition="rain" conditionLabels={{ rain: 'Donaudampfschifffahrtsregen' }} high={0} low={-4} hours={hours} days={days} note={<GlassSoftButton size="sm" onClick={() => log('again')}>Look again</GlassSoftButton>} /></main>
