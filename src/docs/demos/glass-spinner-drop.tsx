import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'

// For the one large wait of a page: a droplet of glass runs round the ring, gathers at the top and is
// drawn out as it falls. It bends the ring as it goes.
export default function Demo() {
  return <GlassSpinner variant="drop" size="xl" label="Opening the board" showLabel className="text-sm font-medium text-neutral-900 dark:text-white" />
}
