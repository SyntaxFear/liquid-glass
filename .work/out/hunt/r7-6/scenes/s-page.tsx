import { useState } from 'react'
import { HugeiconsIcon } from '@hugeicons/react'
import { TextBoldIcon, TextItalicIcon, EllipsisIcon, HeartIcon, Delete02Icon, Link01Icon } from '@hugeicons/core-free-icons'
import { GlassToolbar, GlassToolbarButton, GlassToolbarGroup, GlassToolbarSelect, GlassToolbarToggle } from '@/components/liquid-glass/glass-toolbar'
import { GlassScrollBar, NO_BARS } from '@/components/liquid-glass/glass-scroll-bar'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassButtonGroup } from '@/components/liquid-glass/glass-button-group'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassVideoPlayer } from '@/components/liquid-glass/glass-video-player'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { Switch } from '@/components/liquid-glass/controls/Switch'
const text = 'The night train leaves Tbilisi at nine and is by the sea before breakfast. Take the lower berth: the window is yours in the morning. The market is on the way back. Aiko wants the sour plums; everybody else wants the bread.'
const wav = (() => { const n = 16000, d = new DataView(new ArrayBuffer(44 + n));[0x52494646, 36 + n, 0x57415645, 0x666d7420, 16, 0x10001, 8000, 8000, 0x80001, 0x64617461, n].forEach((w, i) => d.setUint32(i * 4, w, w < 0x50000000)); for (let i = 0; i < n; i++) d.setUint8(44 + i, 128 + 50 * Math.sin(i / 9) * Math.abs(Math.sin(i / 700))); return typeof URL.createObjectURL === 'function' ? URL.createObjectURL(new Blob([d], { type: 'audio/wav' })) : '' })()
const pic = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 90"><path fill="#f6b38b" d="M0 0h160v90H0z"/><circle cx="112" cy="33" r="11" fill="#fff1c9"/><path fill="#4a5a8a" d="M0 60h160v30H0z"/></svg>')}`
export default function S() {
  const [v, setV] = useState(40), [w, setW] = useState(true), [t, setT] = useState('a')
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-6 px-4 py-6 text-neutral-900 dark:text-white">
      <div className="relative h-72 overflow-hidden rounded-[20px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]">
        <div tabIndex={0} role="region" aria-label="Note" className={`h-full space-y-3 overflow-y-auto px-6 pt-20 pb-24 text-[15px] leading-6 ${NO_BARS}`}>{[1, 2, 3, 4].map((i) => <p key={i}>{text}</p>)}</div>
        <GlassScrollBar />
        <div className="absolute inset-x-4 top-4 flex items-center gap-3"><GlassTabs aria-label="View" value={t} onValueChange={setT} options={[{ value: 'a', label: 'Read' }, { value: 'b', label: 'Write' }]} /><GlassButtonGroup className="ms-auto max-sm:hidden"><GlassButton>Share</GlassButton><GlassButton>Copy</GlassButton></GlassButtonGroup><GlassButton>Done</GlassButton></div>
        <GlassToolbar aria-label="Text" slack={{ y: 64 }} className="absolute inset-x-4 bottom-4 w-auto justify-items-center">
          <GlassToolbarSelect label="Style" options={[{ value: 'b', label: 'Body' }, { value: 't', label: 'Title' }]} defaultValue="b" />
          <GlassToolbarGroup label="Letters"><GlassToolbarToggle label="Bold" icon={<HugeiconsIcon icon={TextBoldIcon} />} defaultPressed /><GlassToolbarToggle label="Italic" icon={<HugeiconsIcon icon={TextItalicIcon} />} /></GlassToolbarGroup>
          <GlassToolbarButton label="Link" icon={<HugeiconsIcon icon={Link01Icon} />} />
        </GlassToolbar>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <GlassCard className="flex flex-col gap-4 p-5">
          <div className="flex items-center gap-3"><GlassAvatar name="Ana Beridze" size="lg" /><div className="min-w-0"><p className="text-[17px] leading-6 font-semibold">Ana Beridze</p><p className="text-[13px] opacity-70">Guide in Kazbegi</p></div>
            <div className="ms-auto"><GlassMenu><GlassMenuTrigger aria-label="More" className="h-10 w-10 px-0" id="more"><HugeiconsIcon icon={EllipsisIcon} /></GlassMenuTrigger><GlassMenuContent align="end"><GlassMenuItem><HugeiconsIcon icon={HeartIcon} />Save</GlassMenuItem><GlassMenuItem>Share</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem destructive><HugeiconsIcon icon={Delete02Icon} />Delete</GlassMenuItem></GlassMenuContent></GlassMenu></div></div>
          <p className="text-sm leading-5">Two beds in the hut are ours. The jeep leaves at six.</p>
          <div className="flex gap-2"><GlassChip>Hiking</GlassChip><GlassChip tone="green">Free</GlassChip></div>
          <Progress label="Booked" value={70} />
        </GlassCard>
        <div className="flex flex-col gap-5">
          <GlassAudioPlayer src={wav} label="Voice note" />
          <RangeSlider label="Volume" value={v} onChange={setV} startIcon="moon" endIcon="sun" />
          <div className="flex items-center gap-6"><GlassKnob aria-label="Bass" defaultValue={40} /><Switch label="Loop" checked={w} onChange={setW} /></div>
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2">
        <GlassVideoPlayer src="" poster={pic} label="A boat" />
        <GlassCompareSlider aria-label="Before and after" before={<img src={pic} alt="" className="block w-full" />} after={<img src={pic} alt="" className="block w-full hue-rotate-90" />} />
      </div>
    </div>
  )
}
