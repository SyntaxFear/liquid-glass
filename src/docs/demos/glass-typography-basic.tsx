import { GlassLink, GlassMark, GlassProse } from '@/components/liquid-glass/glass-typography'

// Plain h2, p, ul and blockquote inside a GlassProse: it sets them. The highlighter draws its stroke when
// it comes into view. Rest the pointer on the link: a full line draws itself in over the faint one, from
// the start.
export default function Demo() {
  return (
    <GlassProse className="max-w-md text-neutral-900 dark:text-white">
      <h2>The last ferry</h2>
      <p>
        From pier two it is twenty minutes to Cacilhas, and the city turns gold behind you. Go <GlassMark>an hour before sunset</GlassMark>, and look up the way back on <GlassLink href="#times">the timetable</GlassLink> first.
      </p>
      <ul>
        <li>Stand on the left going over.</li>
        <li>Eat at the lighthouse, not at the pier.</li>
      </ul>
      <blockquote>
        <p>We missed it twice, and were glad both times.</p>
      </blockquote>
    </GlassProse>
  )
}
