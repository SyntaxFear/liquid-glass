import { useRef } from 'react'

import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'

const offices = [
  { value: 'lagos', label: 'Lagos', trailing: 'Two teams', children: [] },
  { value: 'osaka', label: 'Osaka', trailing: 'One team', children: [] },
  { value: 'tbilisi', label: 'Tbilisi', trailing: 'New', children: [] },
]
const people: Record<string, string[]> = { lagos: ['Design', 'Support'], osaka: ['Hardware'], tbilisi: [], Design: ['Amara Okafor', 'Tunde Bello'], Support: ['Ngozi Eze'], Hardware: ['Haruto Sato', 'Yui Mori'] }

// What is in a folder is fetched the first time it opens (here it takes a second): press Lagos, then
// Design. Osaka fails once: it says so, and the next press tries again. In Tbilisi there is nobody yet.
export default function Demo() {
  const failed = useRef(false)
  const load = async (value: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    if (value === 'osaka' && !failed.current) {
      failed.current = true
      throw new Error('Offline')
    }
    return people[value].map((label) => ({ value: label, label, ...(people[label] && { children: [] }) }))
  }
  return <GlassTreeView aria-label="Offices" items={offices} loadChildren={load} empty="Nobody yet" size="md" className="h-88 w-72" />
}
