import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'
import { GlassTrace, type GlassTraceStep } from '@/components/liquid-glass/glass-trace'

const call = JSON.stringify({ from: 'Tbilisi', to: 'Stepantsminda', date: '2026-10-30', seats: 3 }, null, 2)

const steps: GlassTraceStep[] = [
  { id: 'think', kind: 'think', title: 'Thought about who drives', duration: 2100, detail: 'Three people and skis: the small car will not do. A van from the station, or a jeep with a driver.' },
  { id: 'vans', kind: 'tool', title: 'find_vans', status: 'failed', duration: 5000, detail: 'The timetable did not answer within 5 seconds.' },
  { id: 'jeeps', kind: 'tool', title: 'find_jeeps', duration: 840, detail: <GlassCodeBlock size="sm" lang="json" code={call} /> },
  { id: 'compare', title: 'Compared 4 offers', duration: 3300 },
]

// What an assistant ran, after the fact, with `defaultOpen`: nothing folds by itself. Press a step for what is
// in it: a thought, or what a tool was given. The one that failed says why without being asked.
export default function Demo() {
  return (
    <div className="flex min-h-[24rem] w-full max-w-md flex-col gap-4 text-[15px] leading-6 text-neutral-900 dark:text-white">
      <GlassTrace defaultOpen steps={steps} duration={11240} />
      <p>Nino has a jeep with room for three and the skis: 180 ₾ there and back.</p>
    </div>
  )
}
