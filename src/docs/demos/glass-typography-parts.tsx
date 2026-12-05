import { GlassBlockquote, GlassHeading, GlassLink, GlassMark, GlassText } from '@/components/liquid-glass/glass-typography'

// The parts by themselves. What a heading is (`level`) and how large it is (`size`) are two things: the
// second one here is an h3 of 17 px. The note is cut after two lines. The two pens and the two links are
// all there is of each kind.
export default function Demo() {
  return (
    <div className="flex w-full max-w-md flex-col gap-6 text-neutral-900 dark:text-white">
      <div className="flex flex-col gap-2">
        <GlassHeading level={2} size="xl">
          What the harbour keeps
        </GlassHeading>
        <GlassText size="lg" tone="quiet">
          Seven boats, four families and one very old dog.
        </GlassText>
      </div>
      <div className="flex flex-col gap-1">
        <GlassHeading level={3} size="sm">
          The Santa Rita
        </GlassHeading>
        <GlassText lines={2}>
          Built in 1961 by Amadou Diallo and his two brothers, who had never built a boat before and never built another. She has been painted blue eleven times, and once, for a wedding, white. Nobody remembers whose.
        </GlassText>
        <GlassText size="sm">
          She sails <GlassMark tone="green">on Saturdays</GlassMark>, but <GlassMark tone="orange">not in January</GlassMark>. Ask <GlassLink href="#amadou">Amadou</GlassLink>, or <GlassLink href="#office" tone="neutral">the office</GlassLink>.
        </GlassText>
      </div>
      <GlassBlockquote by="Amadou Diallo, 2024">A boat is a hole in the water that you pour paint into.</GlassBlockquote>
    </div>
  )
}
