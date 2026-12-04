import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'

/** A flat portrait: hair, skin and shirt on one colour. Yours is a photo. */
const portrait = (ground: string, hair: string, skin: string, shirt: string, cut: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path fill="${ground}" d="M0 0h80v80H0z"/><path fill="${hair}" d="${cut}"/><path fill="${skin}" d="M33 46h14v14H33z"/><ellipse cx="40" cy="36" rx="13" ry="15.5" fill="${skin}"/><path fill="${hair}" d="M26 34c0-12 6-18 14-18s14 6 14 18c-4-2-6-6-7-9-5 4-14 5-21 9z"/><path fill="${shirt}" d="M12 80c1-14 11-22 21-23 3 4 11 4 14 0 10 1 20 9 21 23z"/></svg>`,
  )}`

const crew = [
  { name: 'Ana Beridze', role: 'Guide', status: 'online', src: portrait('#f2c14e', '#3b2417', '#f1c9a5', '#2f6f8f', 'M22 36c0-16 8-23 18-23s18 7 18 23v24H22z') },
  { name: 'Kofi Mensah', role: 'Driver', status: 'away', src: portrait('#8ecae6', '#1d1613', '#8d5a3b', '#f4f1ea', 'M25 34c0-13 6-19 15-19s15 6 15 19z') },
  { name: 'Mateo Silva', role: 'Cook', status: 'busy' },
  { name: 'Yuki Tanaka', role: 'Photographer', status: 'offline', src: portrait('#f28f79', '#17171c', '#f3d3b8', '#31323a', 'M23 36c0-15 7-22 17-22s17 7 17 22v14H23z') },
] as const

// Four people on a trip. A picture where there is one, else initials on the colour that name always
// gets. The dot is cut out of the edge, so the page shows between the two on any ground, and each
// state has a form of its own: online, away, busy, offline.
export default function Demo() {
  return (
    <ul className="grid w-full max-w-md gap-x-6 gap-y-5 sm:grid-cols-2">
      {crew.map(({ role, ...person }) => (
        <li key={person.name} className="flex items-center gap-3">
          <GlassAvatar size="lg" {...person} />
          <span className="min-w-0 text-sm leading-5">
            <span className="block truncate font-medium text-neutral-900 dark:text-white">{person.name}</span>
            <span className="block text-neutral-600 dark:text-neutral-400">{role}</span>
          </span>
        </li>
      ))}
    </ul>
  )
}
