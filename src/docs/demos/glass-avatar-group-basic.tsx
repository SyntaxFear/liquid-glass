import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'

/** A flat portrait: hair, skin and shirt on one colour. Yours is a photo. */
const portrait = (ground: string, hair: string, skin: string, shirt: string, cut: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><path fill="${ground}" d="M0 0h80v80H0z"/><path fill="${hair}" d="${cut}"/><path fill="${skin}" d="M33 46h14v14H33z"/><ellipse cx="40" cy="36" rx="13" ry="15.5" fill="${skin}"/><path fill="${hair}" d="M26 34c0-12 6-18 14-18s14 6 14 18c-4-2-6-6-7-9-5 4-14 5-21 9z"/><path fill="${shirt}" d="M12 80c1-14 11-22 21-23 3 4 11 4 14 0 10 1 20 9 21 23z"/></svg>`,
  )}`

const people = [
  { name: 'Ana Beridze', src: portrait('#f2c14e', '#3b2417', '#f1c9a5', '#2f6f8f', 'M22 36c0-16 8-23 18-23s18 7 18 23v24H22z') },
  { name: 'Kofi Mensah', src: portrait('#8ecae6', '#1d1613', '#8d5a3b', '#f4f1ea', 'M25 34c0-13 6-19 15-19s15 6 15 19z') },
  { name: 'Mateo Silva' },
  { name: 'Yuki Tanaka', src: portrait('#f28f79', '#17171c', '#f3d3b8', '#31323a', 'M23 36c0-15 7-22 17-22s17 7 17 22v14H23z') },
  { name: 'Priya Nair', src: portrait('#a8c686', '#221511', '#b97a50', '#e4572e', 'M22 36c0-16 8-23 18-23s18 7 18 23v24H22z') },
]

// Point at a face: the row spreads apart around it, it rises a little and says its name. Move
// along, or reach the row with Tab and use the arrow keys. Each stands in a notch cut out of the
// next, so the page shows between them. On a touch screen, tap one.
export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-3">
      <GlassAvatarGroup size="lg" total={12} aria-label="On this trip">
        {people.map((person) => (
          <GlassAvatar key={person.name} {...person} />
        ))}
      </GlassAvatarGroup>
      <p className="text-sm text-neutral-600 dark:text-neutral-400">12 people on this trip</p>
    </div>
  )
}
