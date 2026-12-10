import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { FOCUS_INSIDE, INK, PLATE, QUIET } from '@/components/liquid-glass/glass-parts'

const bookings = [
  { name: 'Ines', place: 'Harbour room', when: '12 June', color: '#0a84ff' },
  { name: 'Davit', place: 'Under the roof', when: '14 June', color: '#ff6b3d' },
  { name: 'Mei', place: 'Garden room', when: '14 June', color: '#30a46c' },
  { name: 'Omar', place: 'The corner', when: '19 June', color: '#8e4ec6' },
  { name: 'Freya', place: 'Old kitchen', when: '21 June', color: '#e5484d' },
]

// The same on end: a column that runs up. It has a height of its own (`h-80` here), and with only five rows
// in it still no end. Tab goes to each name once, and brings it into sight.
export default function Demo() {
  return (
    <GlassMarquee orientation="vertical" speed={24} aria-label="Booked today" className="h-80 w-72" contentClassName="gap-2">
      {bookings.map(({ name, place, when, color }) => (
        <a
          key={name}
          href={`#${name.toLowerCase()}`}
          onClick={(event) => event.preventDefault()}
          className={`flex items-center gap-3 rounded-[20px] p-3 text-sm leading-5 ${PLATE} ${INK} ${FOCUS_INSIDE}`}
        >
          <span aria-hidden className="size-9 shrink-0 rounded-full" style={{ background: color }} />
          <span className="min-w-0 flex-1">
            <span className="block font-medium">{place}</span>
            <span className={`block ${QUIET}`}>
              {name}, from {when}
            </span>
          </span>
        </a>
      ))}
    </GlassMarquee>
  )
}
