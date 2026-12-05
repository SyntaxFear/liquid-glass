import { GlassScrollArea, type GlassScrollAreaProps } from '@/components/liquid-glass/glass-scroll-area'

const edges: GlassScrollAreaProps['edges'][] = ['fade', 'blur', 'line']
const rules = [
  'Breakfast is from seven to ten, on the roof when the wind allows it.',
  'The front door is locked at midnight. Your room key opens it.',
  'Towels for the beach are in the basket by the stairs.',
  'Please keep the window shut while the heating is on.',
  'The ferry to the islands leaves at ten past nine, from the second pier.',
  'Leave the key at the desk when you go. If nobody is there, the green box is for keys.',
]

// The same text three times: scroll each, and watch its head and its foot. On a phone `blur` only fades.
export default function Demo() {
  return (
    <div className="grid w-full max-w-2xl gap-6 text-sm leading-5 text-neutral-900 sm:grid-cols-3 dark:text-white">
      {edges.map((edge) => (
        <div key={edge}>
          <h3 id={`edge-${edge}`} className="mb-2 px-4 font-semibold">
            {edge}
          </h3>
          <GlassScrollArea edges={edge} aria-labelledby={`edge-${edge}`} className="h-44" contentClassName="flex flex-col gap-3 px-4">
            {rules.map((rule) => (
              <p key={rule}>{rule}</p>
            ))}
          </GlassScrollArea>
        </div>
      ))}
    </div>
  )
}
