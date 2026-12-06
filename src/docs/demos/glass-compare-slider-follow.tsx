import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'

const days = [
  { day: 'Mon', from: 12, to: 19 },
  { day: 'Tue', from: 11, to: 21 },
  { day: 'Wed', from: 14, to: 24 },
  { day: 'Thu', from: 13, to: 18 },
]

/** One page, in two sets of colours. */
function Page({ dark = false }: { dark?: boolean }) {
  // kit-ok: a page of an app, as it is in light and in dark.
  const ink = dark ? 'bg-[#1c1d20] text-white' : 'bg-white text-neutral-900'
  const quiet = dark ? 'text-neutral-400' : 'text-neutral-600'
  return (
    <div className={`flex h-full flex-col gap-5 p-6 sm:p-8 ${ink}`}>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[17px] leading-6 font-semibold">Tbilisi</p>
          <p className={`text-sm ${quiet}`}>Clear until the evening</p>
        </div>
        <p className="text-4xl font-semibold tabular-nums">19°</p>
      </div>
      <div className="flex flex-col gap-3">
        {days.map(({ day, from, to }) => (
          <div key={day} className="flex items-center gap-3 text-sm">
            <span className="w-9 font-medium">{day}</span>
            <span className={`w-7 text-end tabular-nums ${quiet}`}>{from}°</span>
            <span className={`relative h-1.5 flex-1 rounded-full ${dark ? 'bg-white/12' : 'bg-black/8'}`}>
              <span className={`absolute inset-y-0 rounded-full ${dark ? 'bg-[#ff9230]' : 'bg-[#ff8d28]'}`} style={{ left: `${(from - 8) * 5}%`, right: `${(28 - to) * 5}%` }} />
            </span>
            <span className="w-7 tabular-nums">{to}°</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// Not a picture: the same card twice, in light and in dark. With `follow` the line goes with the pointer
// and nothing has to be pressed; a finger still drags it.
export default function Demo() {
  return <GlassCompareSlider follow before={<Page />} after={<Page dark />} beforeLabel="Light" afterLabel="Dark" label="Light and dark" className="h-80 max-w-md" />
}
