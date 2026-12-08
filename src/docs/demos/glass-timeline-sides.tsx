import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'

const years = [
  { id: '1902', title: 'A ferry, once a day', timeLabel: '1902', body: 'Forty seats, and goats went free.' },
  { id: '1934', title: 'The lighthouse', timeLabel: '1934', body: 'Seen from nineteen miles. Its keeper, Irakli Lomidze, wrote down every ship.' },
  { id: '1971', title: 'Electric light in every house', timeLabel: '1971' },
  { id: '2009', title: 'The school opens again', timeLabel: '2009', body: 'With eleven children.' },
  { id: '2026', title: 'Fifty-two children', timeLabel: 'This year', tone: 'blue' as const },
]

// `alternate` lets the events change sides of the line, in a place at least 640 px wide; in a narrower
// one they stand under one another. `timeLabel` says when in words of your own.
export default function Demo() {
  return <GlassTimeline alternate aria-label="The island" items={years} className="max-w-2xl text-neutral-900 dark:text-white" />
}
