import { useEffect, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'

// Press Upload: how long it takes is not known at first, so a stretch of colour runs round in the tube.
// Then the parts arrive, each as late as it likes: the fill runs on to the top and springs after them,
// and the number rolls. At the end the ring closes, and a check draws itself in the middle.
export default function Demo() {
  const [sent, setSent] = useState<number | null>(64)
  useEffect(() => {
    if (sent === 100 || sent === 64) return
    const id = setTimeout(() => setSent(sent === null ? 12 : Math.min(100, sent + 11 + Math.round(Math.random() * 22))), sent === null ? 2200 : 620)
    return () => clearTimeout(id)
  }, [sent])
  return (
    <div className="flex flex-col items-center gap-6">
      <GlassProgressCircle size="lg" celebrate indeterminate={sent === null} value={sent ?? 0} label={sent === null ? 'Preparing' : sent === 100 ? 'Uploaded' : 'Uploading'} />
      <GlassButton onClick={() => setSent(null)}>{sent === 100 ? 'Upload again' : 'Upload'}</GlassButton>
    </div>
  )
}
