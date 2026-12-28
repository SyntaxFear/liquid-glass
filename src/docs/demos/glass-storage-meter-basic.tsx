import { useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassStorageMeter } from '@/components/liquid-glass/glass-storage-meter'

const GB = 1e9
const DATA = [
  { label: 'Photos', value: 46.4 * GB },
  { label: 'Videos', value: 31.8 * GB },
  { label: 'Apps', value: 22.6 * GB },
  { label: 'Music', value: 6.1 * GB },
  { label: 'Mail', value: 0.3 * GB },
]

// Delete the videos: their piece runs together, the others close up after it, and there is more room at the end.
// The mail is not a three hundredth of it, and can still be seen.
export default function Demo() {
  const [videos, setVideos] = useState(true)
  return (
    <div className="flex w-full flex-col items-center gap-6">
      <GlassStorageMeter label="Phone" max={128 * GB} data={DATA.filter(({ label }) => videos || label !== 'Videos')} />
      <GlassButton onClick={() => setVideos(!videos)}>{videos ? 'Delete the videos' : 'Bring them back'}</GlassButton>
    </div>
  )
}
