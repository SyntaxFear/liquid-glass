module.exports = [
  // A1 pricing-table in a section with text-center
  ['glass-pricing-table.tsx', 'className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-3 p-0"', 'className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(min(100%,220px),1fr))] gap-3 p-0 text-start"'],
  // B1 the same parent, smaller
  ['glass-ticket.tsx', 'className="mt-auto grid grid-cols', 'className="mt-auto grid text-start grid-cols'],
  ['glass-stopwatch.tsx', 'className={`mt-4 max-h-[13.75rem] overflow-y-auto ', 'className={`mt-4 max-h-[13.75rem] overflow-y-auto text-start '],
  ['glass-storage-meter.tsx', 'flex-1 wrap-anywhere">{label}', 'flex-1 text-start wrap-anywhere">{label}'],
  ['glass-booking-slots.tsx', 'className="flex w-56 max-w-full shrink-0 grow flex-col"', 'className="flex w-56 max-w-full shrink-0 grow flex-col text-start"'],
  ['glass-transfer-list.tsx', '@container/transfer relative flex min-w-0 flex-col ', '@container/transfer relative flex min-w-0 flex-col text-start '],
  // B2 two buttons in Product Card's actions touch
  ['glass-product-card.tsx', 'className="relative z-2 mt-3 flex *:min-w-0 *:flex-1"', 'className="relative z-2 mt-3 flex gap-2 *:min-w-0 *:flex-1"'],
  // B3 (docs only) content.ts, Wheel Picker, className
]
