import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'

const crew = {
  ana: { page: '#ana', name: 'Ana Beridze', role: 'Mountain guide', about: 'Grew up in Stepantsminda and has walked to the glacier more than two hundred times.', trips: 48, speaks: 'Georgian, English, French' },
  kofi: { page: '#kofi', name: 'Kofi Mensah', role: 'Cook', about: 'Two pots, one fire, and nobody has gone to bed hungry yet.', trips: 31, speaks: 'English, Twi' },
  yuki: { page: '#yuki', name: 'Yuki Tanaka', role: 'Photographer', about: 'Up before the sun. You get the pictures a week after the walk.', trips: 12, speaks: 'Japanese, English' },
}
type Person = (typeof crew)[keyof typeof crew]

const COLS = 13
const ROWS = 7

/** 1 around the middle of the grid, falling to 0 at its edge. */
const fade = (col: number, row: number) => {
  const distance = Math.hypot((col - (COLS - 1) / 2) / (COLS / 2), (row - (ROWS - 1) / 2) / (ROWS / 2))
  return Math.min(1, Math.max(0, (1 - distance) / 0.45))
}

const link = (person: Person) => (
  <GlassHoverCardTrigger href={person.page} payload={person}>
    {person.name.split(' ')[0]}
  </GlassHoverCardTrigger>
)

// Rest the pointer on a name: a card grows out of it and says who that is, and stays while you are on
// it. Go on to the next name: the same card travels there and takes the size of what it now says. Tab
// opens it too, a moment after it reaches a name. Behind the text, only the Press demo's fine grid on
// the page's own colour: plain DOM, every cell draws its own top and left line, fainter towards the edge.
export default function Demo() {
  return (
    <div className="relative isolate flex h-[22rem] w-full max-w-xl justify-center pt-10.5">
      <div aria-hidden className="absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]">
        {Array.from({ length: COLS * ROWS }, (_, i) => (
          <span key={i} className="relative size-10" style={{ opacity: fade(i % COLS, Math.floor(i / COLS)) }}>
            <span className="absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" />
            <span className="absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" />
          </span>
        ))}
      </div>
      <GlassHoverCard>
        <p className="text-[17px] leading-7 text-neutral-900 dark:text-white">
          To Kazbek on Friday, with {link(crew.ana)}, {link(crew.kofi)} and {link(crew.yuki)}.
        </p>
        <GlassHoverCardContent>
          {({ name, role, about, trips, speaks }: Person) => (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <GlassAvatar aria-hidden name={name} size="lg" />
                <div className="min-w-0">
                  <p className="truncate font-semibold">{name}</p>
                  <p className="text-sm opacity-70">{role}</p>
                </div>
              </div>
              <p className="text-sm">{about}</p>
              <p className="text-[13px] opacity-70">
                {trips} trips · {speaks}
              </p>
            </div>
          )}
        </GlassHoverCardContent>
      </GlassHoverCard>
    </div>
  )
}
