import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'

const guests = [
  { name: 'Aiko Tanaka', room: 'Room 4', at: '14:20' },
  { name: 'Tariq Aziz', room: 'Room 7', at: '15:00' },
  { name: 'Lena Fischer', room: 'Room 2', at: '15:45' },
  { name: 'Mei Chen', room: 'Room 11', at: '16:05' },
  { name: 'Mateo Rojas', room: 'Room 9', at: '17:30' },
  { name: 'Nino Beridze', room: 'Room 1', at: '18:10' },
  { name: 'Kwame Mensah', room: 'Room 6', at: '19:00' },
  { name: 'Elif Demir', room: 'Room 3', at: '20:25' },
  { name: 'Jonas Berg', room: 'Room 12', at: '21:40' },
  { name: 'Priya Nair', room: 'Room 8', at: '23:15' },
]

// Scroll it, or press Tab and use the arrow keys. The names fade out at the foot while there are more of
// them, and at the head once some have gone by; at either end that side is clear. The thumb is there
// while the pointer is, and grows under it.
export default function Demo() {
  return (
    <div className="w-full max-w-sm rounded-[20px] border border-black/10 bg-white text-sm leading-5 text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
      <h3 id="arrivals" className="px-5 pt-4 pb-2 text-[17px] leading-6 font-semibold">
        Arriving today
      </h3>
      <GlassScrollArea aria-labelledby="arrivals" className="h-72 rounded-b-[19px]" contentClassName="px-5 pb-3">
        <ul>
          {guests.map(({ name, room, at }) => (
            <li key={name} className="flex h-14 items-center gap-3">
              <GlassAvatar name={name} aria-hidden />
              <span>
                <span className="block font-medium">{name}</span>
                <span className="block text-neutral-600 dark:text-neutral-400">{room}</span>
              </span>
              <span className="ms-auto text-neutral-600 tabular-nums dark:text-neutral-400">{at}</span>
            </li>
          ))}
        </ul>
      </GlassScrollArea>
    </div>
  )
}
