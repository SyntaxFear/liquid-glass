'use client'

import { GlassCascader, type GlassCascaderOption } from '@/components/liquid-glass/glass-cascader'
import { GlassField, GlassFieldLabel } from '@/components/liquid-glass/glass-field'

const Folder = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V17a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
  </svg>
)
/** What a server would answer. */
const inside: Record<string, string[]> = {
  Clients: ['Alder & Sons', 'Harbour Museum', 'North Bakery'],
  'Harbour Museum': ['Contracts', 'Photos', 'Sketches'],
  Photos: ['Opening night', 'Rooms'],
  Internal: ['Brand', 'Hiring', 'Meetings'],
}
/** (Whether there is more in it is known; what it is, is asked for.) */
const folder = (name: string): GlassCascaderOption => ({ value: name, label: name, icon: <Folder />, children: inside[name] && [] })
const roots = [...['Clients', 'Internal', 'Templates'].map(folder), { ...folder('Archive'), disabled: true }]
const fetchFolders = (name: string) => new Promise<GlassCascaderOption[]>((settle) => setTimeout(settle, 700, inside[name].map(folder)))

// Every folder can be the place, not only the last: with `anyLevel` a press takes it and shows what is in it,
// and the lists stay open. What is in a folder is fetched as it is opened. Type in the field over the lists to
// find one of those that are here by any word of its way.
export default function Demo() {
  return (
    <div className="flex h-[30rem] w-full max-w-xl items-start justify-center pt-8 sm:justify-start">
      <GlassField name="folder" className="w-80 max-w-full">
        <GlassFieldLabel>Move to</GlassFieldLabel>
        <GlassCascader options={roots} loadChildren={({ value }) => fetchFolders(value)} anyLevel search="Search folders" defaultValue={['Clients']} placeholder="Choose a folder" className="w-full" />
      </GlassField>
    </div>
  )
}
