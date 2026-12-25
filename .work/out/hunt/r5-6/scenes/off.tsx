import { useState, type ComponentProps } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'
import { GlassToolbar, GlassToolbarButton, GlassToolbarGroup, GlassToolbarMenu, GlassToolbarSelect, GlassToolbarToggle, GlassToolbarToggleGroup } from '@/components/liquid-glass/glass-toolbar'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
const say = (k: string) => (((window as any).log ??= []).push(k), undefined)
const Link = ({ to, ...r }: { to: string } & ComponentProps<'a'>) => <a href={to} {...r} />
const I = () => <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
const acts = [{ value: 'm', label: 'Merge' }, { value: 's', label: 'Squash and merge' }] as any
export default function Off() { const [off, set] = useState(true)
  const bar = (size: any, wordy: boolean, variant?: any) => <GlassToolbar aria-label={'b' + size + wordy} orientation="vertical" size={size} variant={variant} className="h-72"><GlassToolbarGroup label="g"><GlassToolbarButton label="Cut" icon={<I />} /><GlassToolbarButton label="Copy" icon={<I />} /></GlassToolbarGroup>{wordy && <GlassToolbarSelect label="Size" options={[{ value: 'a', label: 'Small' }, { value: 'b', label: 'Paragraph' }]} defaultValue="b" />}<GlassToolbarToggleGroup label="Al" defaultValue="l"><GlassToolbarToggle value="l" label="Left" icon={<I />} /><GlassToolbarToggle value="r" label="Right" icon={<I />} /></GlassToolbarToggleGroup><GlassToolbarMenu label="More" icon={<I />}><GlassMenuItem>One</GlassMenuItem></GlassToolbarMenu></GlassToolbar>
  return <main className="relative min-h-dvh bg-white p-4 text-neutral-900 dark:bg-[#1c1d20] dark:text-white"><button id="flip" onClick={() => set(!off)}>flip</button><button id="page" onClick={() => { const e = document.documentElement; e.dataset.theme = e.dataset.theme === 'dark' ? 'light' : 'dark' }}>page</button>
    <div className="my-3 flex flex-wrap items-center gap-3">
      <GlassButton asChild disabled={off} onClick={() => say('rest-a')}><a id="a1" href="#a1" onClick={() => say('a1')}>Anchor</a></GlassButton>
      <GlassButton asChild disabled={off}><Link id="a2" to="#a2" onClick={() => say('a2')}>Router</Link></GlassButton>
      <GlassSoftButton asChild disabled={off}><a id="a3" href="#a3">Soft</a></GlassSoftButton>
      <GlassButton asChild disabled={off}><button id="a4" onClick={() => say('a4')}>Btn</button></GlassButton>
      <GlassButton asChild><button id="a5" disabled>Own off</button></GlassButton>
      <GlassButton disabled={off} id="a6" onClick={() => say('a6')}>Plain</GlassButton>
      <GlassButton asChild disabled={off} tint={0.9} className="bg-blue-600/80 text-white"><a id="a7" href="#a7">Tinted</a></GlassButton>
    </div>
    <div className="my-3 flex w-full flex-wrap items-center gap-4 bg-[repeating-linear-gradient(0deg,#0000_0_10px,#e11d4833_10px_20px)] p-3">
      {[undefined, 0, 0.3, 0.9].map((t) => <GlassSplitButton key={String(t)} data-t={t ?? 'none'} actions={acts} onAction={() => {}} tint={t} />)}
      {[undefined, 0, 0.3, 0.9].map((t) => <GlassButtonGroup key={String(t)} aria-label="g" tint={t}><GlassButtonGroupItem>Merge</GlassButtonGroupItem><GlassButtonGroupItem>V</GlassButtonGroupItem></GlassButtonGroup>)}
      {(['frosted', 'hybrid', 'liquid', 'tinted'] as const).map((t) => t === 'tinted' ? <GlassSplitButton key={t} actions={acts} onAction={() => {}} material="tinted" className="bg-blue-600 text-white" /> : <GlassSplitButton key={t} actions={acts} onAction={() => {}} surface={t} tint={0.5} />)}
    </div>
    <div className="flex items-start gap-4">{bar('sm', false)}{bar('md', false)}{bar('lg', false)}{bar('md', true)}{bar('sm', true, 'glass')}{bar('md', true, 'glass')}{bar('lg', true, 'glass')}{bar('md', false, 'glass')}</div>
    <p className="mt-3 w-60 text-sm">Send it to <GlassCopyButton variant="text" value="TR12 0001 0009 0112 3456 7890 01" />, please.</p>
  </main> }
