// @ts-nocheck
import { useState } from 'react'
import { page } from './shared'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassMessage, GlassMessageAction } from '@/components/liquid-glass/glass-message'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassInput } from '@/components/liquid-glass/glass-input'
const ACT = new URLSearchParams(location.search).get('at')?.startsWith('act')
const text = (i) => i === (new URLSearchParams(location.search).get('at') === '0' ? 1 : 2) ? <p>The way is on <a href="#map">the map</a>.</p> : i === 6 ? <p>And <a href="#hut">the hut</a> is open.</p> : ['Did the tent dry?', 'Nearly. It hangs in the hall and drips on the shoes.', 'I bring the stove and two cups.'][i % 3]
export function Links() { const [n, setN] = useState(+(new URLSearchParams(location.search).get('at')?.slice(3) || 16))
  return <div className={page + ' flex flex-col gap-4 p-6'}><h1>Trip</h1><GlassButton onClick={() => setN(n + 1)}>Search</GlassButton>
    <GlassMessageScroller aria-label="Trip" className={ACT ? 'h-120 w-96' : 'h-80 w-96'}>{Array.from({ length: n }, (_, i) => <GlassMessage key={i} from={i % 3 === 2 ? 'them' : 'me'} name="Ana" time="9:41" reactions={i === (ACT ? n - 9 : 4) ? [{ emoji: '👍', count: 2 }] : undefined} onReact={() => {}} actions={ACT && <GlassMessageAction asChild label="Copy"><GlassCopyButton value="x" variant="soft" size="sm" iconOnly /></GlassMessageAction>}>{text(i)}</GlassMessage>)}</GlassMessageScroller>
    <GlassInput aria-label="Write" className="w-96" />
    <GlassScrollArea stickToEnd aria-label="Log" className="h-40 w-96">{Array.from({ length: 30 }, (_, i) => <p key={i}>Line {i} {i === 3 && <a href="#log">of the log</a>}</p>)}</GlassScrollArea></div> }
