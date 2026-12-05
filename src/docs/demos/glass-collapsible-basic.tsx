import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'

const costs = [
  { what: '3 nights at €120', price: '€360' },
  { what: 'Cleaning', price: '€45' },
  { what: 'City tax, 2 guests', price: '€15' },
]

// Press the row: the chevron turns and what the price is made of folds away; press it again, and the
// panel grows by what is in it, no more. The browser's own find (⌘F) opens it too: look for
// "Cleaning" while it is shut.
export default function Demo() {
  return (
    <div className="h-72 w-full max-w-sm">
      <GlassPanel className="p-1.5 text-sm leading-5">
        <div className="px-3.5 pt-2 pb-3">
          <p className="text-[17px] leading-6 font-semibold">Harbour House</p>
          <p className="mt-0.5 opacity-70">12 to 15 June, 2 guests</p>
        </div>
        <GlassCollapsible defaultOpen>
          <GlassCollapsibleTrigger className="tabular-nums">€420 in all</GlassCollapsibleTrigger>
          <GlassCollapsibleContent>
            <dl className="flex flex-col gap-2 tabular-nums">
              {costs.map(({ what, price }) => (
                <div key={what} className="flex justify-between gap-4">
                  <dt className="opacity-70">{what}</dt>
                  <dd>{price}</dd>
                </div>
              ))}
            </dl>
          </GlassCollapsibleContent>
        </GlassCollapsible>
        <GlassSeparator className="mx-3.5 my-2" />
        <p className="px-3.5 pt-1 pb-2 opacity-70">Free to cancel until 5 June.</p>
      </GlassPanel>
    </div>
  )
}
