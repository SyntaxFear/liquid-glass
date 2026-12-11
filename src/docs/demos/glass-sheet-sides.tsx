import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetDescription, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'

const stops = ['Harbour', 'Old Town', 'Botanical Garden', 'Central Station', 'University', 'Museum Quarter', 'River Park', 'Observatory', 'Fish Market', 'Lighthouse', 'Airport', 'Ferry Terminal']

const Stops = () => (
  <GlassSheetBody>
    <ul className="flex flex-col">
      {stops.map((stop, i) => (
        <li key={stop} className="flex items-center justify-between border-b border-current/15 py-3 last:border-0">
          {stop}
          <span className="text-sm tabular-nums opacity-60">{8 + Math.floor(i / 4)}:{String((i * 13) % 60).padStart(2, '0')}</span>
        </li>
      ))}
    </ul>
  </GlassSheetBody>
)

// From the right it is as tall as the screen, and its list scrolls inside it. With `snapPoints` the
// sheet rests half open first: pull it up, or press the grabber, for the rest.
export default function Demo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4">
      <GlassSheet side="right">
        <GlassSheetTrigger>From the right</GlassSheetTrigger>
        <GlassSheetContent>
          <GlassSheetTitle>Line 4</GlassSheetTitle>
          <GlassSheetDescription>Every stop, and the first tram of the day.</GlassSheetDescription>
          <Stops />
          <GlassSheetFooter>
            <GlassSheetClose variant="solid">Done</GlassSheetClose>
          </GlassSheetFooter>
        </GlassSheetContent>
      </GlassSheet>
      <GlassSheet snapPoints={[0.45, 0.9]}>
        <GlassSheetTrigger>In two steps</GlassSheetTrigger>
        <GlassSheetContent className="h-[90dvh]">
          <GlassSheetTitle>Line 4</GlassSheetTitle>
          <GlassSheetDescription>Every stop, and the first tram of the day.</GlassSheetDescription>
          <Stops />
        </GlassSheetContent>
      </GlassSheet>
    </div>
  )
}
