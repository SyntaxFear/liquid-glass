import { useRef, useState, type ReactNode } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassLockScreen, type GlassLockScreenProps } from '@/components/liquid-glass/glass-lock-screen'

const w = () => (typeof window === 'undefined' ? {} : window) as any
const say = (...x: unknown[]) => void (w().said ??= []).push(x.join(' '))
const svg = (c: string) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="300" height="600"><path fill="${c}" d="M0 0h300v600H0z"/></svg>`)}`
const at = new Date('2026-06-18T07:41:00Z')
const Box = ({ children, inside, tall = true }: { children: ReactNode; inside?: ReactNode; tall?: boolean }) => (
  <div data-box="" className={`relative w-full max-w-[340px] overflow-clip rounded-3xl bg-white dark:bg-neutral-900 ${tall ? 'h-[600px]' : 'h-[300px]'}`}>
    <button onClick={() => say('under')}>Under</button>
    {inside}
    {children}
  </div>
)
const News = ({ n }: { n: number }) => (
  <GlassItemGroup>
    {Array.from({ length: n }, (_, i) => (
      <GlassItem key={i} title={`Ana ${i + 1}`} description="The jeep leaves at six, from the square by the old harbour" meta="2 min" />
    ))}
  </GlassItemGroup>
)

export const Basic = () => (
  <Box>
    <GlassLockScreen inline time={at} timeZone="Asia/Tbilisi" wallpaper={svg('#2f6f8f')} onLockedChange={(x) => say('locked', x)}>
      <News n={1} />
    </GlassLockScreen>
  </Box>
)
export const Many = () => (
  <Box>
    <GlassLockScreen inline time={at} timeZone="UTC" wallpaper={<div style={{ background: 'white' }} />}>
      <News n={12} />
    </GlassLockScreen>
  </Box>
)
export const Long = () => (
  <Box>
    <GlassLockScreen inline time={at} timeZone="UTC" locale="de" labels={{ slide: 'Zum Entsperren nach rechts schieben, bitte' }} start={<GlassButton size="lg" className="w-12 px-0!" aria-label="Torch">T</GlassButton>} end={<GlassButton size="lg" className="w-12 px-0!" aria-label="Camera">C</GlassButton>} />
  </Box>
)
export const Empty = () => (
  <Box tall={false}>
    <GlassLockScreen inline />
  </Box>
)

/** Yours to keep: `window.set(true)`. What it is asked is in `said`. */
const Kept = ({ from = false, answer = 'yes', children, ...rest }: GlassLockScreenProps & { from?: boolean; answer?: 'yes' | 'no' | 'late' }) => {
  const [locked, set] = useState(from)
  w().set = set
  return (
    <>
      <GlassButton onClick={() => set(true)}>Lock</GlassButton>
      <GlassLockScreen {...rest} locked={locked} onLockedChange={(x) => (say('locked', x), answer === 'yes' ? set(x) : answer === 'late' && void setTimeout(() => set(x), 1500))}>
        {children}
      </GlassLockScreen>
    </>
  )
}
export const Page = () => (
  <>
    <a href="#there">Before</a>
    <Kept data-mine="1" id="cover" aria-describedby="why" className="tinted" />
    <p id="why">Why</p>
  </>
)
export const Refusing = () => <Kept answer="no" />
export const Late = () => <Kept answer="late" />
export const FromServer = () => (
  <>
    <p>Private words</p>
    <GlassLockScreen onLockedChange={(x) => say('locked', x)} />
  </>
)
/** `window.answer(true)` answers the oldest question. */
const Coded = (p: GlassLockScreenProps) => (
  <Kept
    {...p}
    check={(code) => {
      say('asked', code)
      if (code === '0000') throw new Error('no')
      if (code === '1111') return true
      if (code === '2222') return 'yes' as never
      if (code === '3333') return Promise.reject(new Error('gone'))
      return new Promise<boolean>((yes) => (w().waits ??= []).push(yes))
    }}
  />
)
export const Code = () => <Coded />
export const LongCode = () => <Coded codeLength={8} />
export const InBox = () => {
  const [more, setMore] = useState(false)
  w().more = setMore
  return (
    <Box inside={more && <button>Later</button>}>
      <Coded inline from wallpaper={svg('#b0607a')} />
    </Box>
  )
}
export const InForm = () => (
  <form className="w-full" onSubmit={(e) => (e.preventDefault(), say('submit'))}>
    <GlassInput aria-label="Name" name="name" />
    <Coded />
    <button>Send</button>
  </form>
)
export const InDialog = () => {
  const [locked, set] = useState(false)
  w().page = set
  return (
    <>
      <GlassDialog>
        <GlassDialogTrigger asChild>
          <GlassButton>Dialog</GlassButton>
        </GlassDialogTrigger>
        <GlassDialogContent>
          <GlassDialogTitle>Outer</GlassDialogTitle>
          <GlassInput aria-label="Name" />
          <Box tall={false}>
            <Coded inline />
          </Box>
        </GlassDialogContent>
      </GlassDialog>
      <GlassLockScreen locked={locked} onLockedChange={set} aria-label="Page" />
    </>
  )
}
export const Clock = () => <GlassLockScreen timeZone="UTC" locale="en" hour12 />
export const Odd = () => (
  <Box>
    <GlassLockScreen inline time={new Date(NaN)} dim={7} wallpaper="/nothing/here.jpg" />
  </Box>
)
export const Refs = () => {
  const ref = useRef<HTMLDivElement>(null)
  w().held = ref
  return (
    <Box>
      <GlassLockScreen ref={ref} inline />
    </Box>
  )
}
/** Over the whole window, with a message. */
export const Over = () => (
  <GlassLockScreen wallpaper={svg('#2f6f8f')}>
    <News n={1} />
  </GlassLockScreen>
)
export const RefusingCode = () => <Kept answer="no" check={() => true} />
export const BesideBox = () => (
  <>
    <button>Outside</button>
    <Box>
      <Coded inline />
    </Box>
  </>
)
