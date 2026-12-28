import { GlassJsonViewer } from '@/components/liquid-glass/glass-json-viewer'

const KINDS = ['page.view', 'cart.add', 'cart.remove', 'order.paid', 'mail.sent']
const CITIES = ['Tbilisi', 'Lisbon', 'Kyoto', 'Oslo', 'Oaxaca', 'Nairobi']
const NOTE = 'The bank took longer than usual to answer, so the payment was tried again after ten seconds. '

/** Twenty thousand events of a day. */
const events = Array.from({ length: 20000 }, (_, i) => ({
  id: 700000 + i,
  type: KINDS[(i * 7) % 5],
  at: new Date(Date.UTC(2026, 9, 16, 0, 0, i * 4)),
  visitor: { city: CITIES[(i * 5) % 6], returning: i % 3 === 0 },
  ...(i % 5 === 2 && { total: ((i * 37) % 900) / 10, note: NOTE.repeat(4) }),
}))

// All twenty thousand are one list, and as quick as ten: only the rows that are seen are in the page. Type
// "oaxaca" or "total" over them, and what matches is left, with the way to it. A long note is cut until it is pressed.
export default function Demo() {
  return (
    <div className="flex h-[32rem] w-full max-w-xl items-center justify-center">
      <GlassJsonViewer aria-label="Events" data={events} search="Search events" defaultExpanded={['/2', '/2/visitor']} size="sm" className="h-112 w-full" />
    </div>
  )
}
