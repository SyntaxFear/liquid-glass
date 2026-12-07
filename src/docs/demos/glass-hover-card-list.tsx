import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'

const guests = [
  { id: 'mateo', name: 'Mateo Silva', trip: 'Tbilisi to Batumi', from: '4 Jun', nights: 7, paid: true, note: 'Allergic to walnuts. Asks for a room that faces the yard.' },
  { id: 'farah', name: 'Farah Aziz', trip: 'Wine in Kakheti', from: '6 Jun', nights: 2, paid: false, note: 'Lands at 03:40.' },
  { id: 'tomasz', name: 'Tomasz Nowak', trip: 'Kazbek on foot', from: '9 Jun', nights: 3, paid: true, note: 'Brings his own tent, and a dog who has been here before.' },
  { id: 'leilani', name: 'Leilani Kahale', trip: 'Black Sea coast', from: '11 Jun', nights: 4, paid: false, note: 'Travels with her mother: ground floor, please.' },
]
type Guest = (typeof guests)[number]

// The trigger is the whole row (`asChild` puts it on your own link), and the card opens beside it
// (`side="right"`), so the rows under it stay free. Run the pointer down the list and the card goes
// along; what a row has no room for is in it. Press a row and the link just works.
export default function Demo() {
  return (
    <div className="flex w-full max-w-xl pt-4 pb-20">
      <GlassHoverCard>
        <ul className="w-60 rounded-[20px] border border-black/10 bg-white p-1.5 text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
          {guests.map((guest) => (
            <li key={guest.id}>
              <GlassHoverCardTrigger asChild payload={guest}>
                <a href={`#${guest.id}`} className="flex items-center gap-3 rounded-[14px] p-2 outline-none hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-[#3291FF] dark:hover:bg-white/8">
                  <GlassAvatar aria-hidden name={guest.name} />
                  <span className="text-sm font-medium">{guest.name}</span>
                </a>
              </GlassHoverCardTrigger>
            </li>
          ))}
        </ul>
        <GlassHoverCardContent side="right" align="start" sideOffset={14} className="w-64">
          {({ trip, from, nights, paid, note }: Guest) => (
            <div className="flex flex-col gap-2.5">
              <div className="flex items-center justify-between gap-3">
                <p className="min-w-0 truncate font-semibold">{trip}</p>
                <GlassChip size="sm" tone={paid ? 'green' : 'orange'} dot>
                  {paid ? 'Paid' : 'Due'}
                </GlassChip>
              </div>
              <p className="text-sm">{note}</p>
              <p className="text-[13px] opacity-70">
                {from} · {nights} nights
              </p>
            </div>
          )}
        </GlassHoverCardContent>
      </GlassHoverCard>
    </div>
  )
}
