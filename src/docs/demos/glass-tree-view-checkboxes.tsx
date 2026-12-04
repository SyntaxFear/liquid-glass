import { useState } from 'react'

import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'

const rooms = [
  {
    value: 'kitchen',
    label: 'Kitchen',
    children: [
      { value: 'walls', label: 'Paint the walls', trailing: '6 h' },
      { value: 'tiles', label: 'New tiles', trailing: '2 days' },
      { value: 'sink', label: 'Change the sink', trailing: '3 h' },
    ],
  },
  {
    value: 'bathroom',
    label: 'Bathroom',
    children: [
      { value: 'mirror', label: 'Hang the mirror', trailing: '1 h' },
      { value: 'shower', label: 'Seal the shower', trailing: '2 h' },
    ],
  },
  { value: 'balcony', label: 'Oil the balcony floor', trailing: '4 h' },
]

// `checkboxes` puts a box before each row. A press on a folder's box ticks all that is in it, and it is
// half on while only some of it is. The value lists what is ticked and holds nothing else: here, the jobs.
export default function Demo() {
  const [jobs, setJobs] = useState(['walls', 'sink', 'balcony'])
  return (
    <div className="flex w-full max-w-72 flex-col gap-3">
      <GlassTreeView aria-label="Jobs" multiple checkboxes items={rooms} value={jobs} onValueChange={setJobs} defaultExpanded={['kitchen', 'bathroom']} />
      <p aria-live="polite" className="px-5 text-[13px] text-neutral-600 dark:text-neutral-400">
        {jobs.length ? `${jobs.length} ${jobs.length === 1 ? 'job' : 'jobs'} for this month` : 'Nothing for this month'}
      </p>
    </div>
  )
}
