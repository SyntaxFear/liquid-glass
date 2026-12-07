import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger } from '@/components/liquid-glass/glass-collapsible'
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
      <div className="rounded-[20px] border border-black/10 bg-white p-2 text-sm leading-5 text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white">
        <div className="px-3 pt-2 pb-3">
          <p className="text-[17px] leading-6 font-semibold">Harbour House</p>
          <p className="mt-0.5 text-neutral-600 dark:text-neutral-400">12 to 15 June, 2 guests</p>
        </div>
        <GlassCollapsible defaultOpen>
          <GlassCollapsibleTrigger className="tabular-nums">€420 in all</GlassCollapsibleTrigger>
          <GlassCollapsibleContent>
            <dl className="flex flex-col gap-2 tabular-nums">
              {costs.map(({ what, price }) => (
                <div key={what} className="flex justify-between gap-4">
                  <dt className="text-neutral-600 dark:text-neutral-400">{what}</dt>
                  <dd>{price}</dd>
                </div>
              ))}
            </dl>
          </GlassCollapsibleContent>
        </GlassCollapsible>
        <GlassSeparator className="mx-3 my-2" />
        <p className="px-3 pt-1 pb-2 text-neutral-600 dark:text-neutral-400">Free to cancel until 5 June.</p>
      </div>
    </div>
  )
}
