import { useEffect, useState } from 'react'

import { GlassButton } from '@/components/liquid-glass/glass-button'
import { Progress } from '@/components/liquid-glass/controls/Progress'

// Press Upload: how long it will take is not known at first, so a stretch of colour runs through
// the tube; then the parts arrive, each one as late as it likes, and the fill springs after them.
export default function Demo() {
  const [sent, setSent] = useState<number | null>(64)
  useEffect(() => {
    if (sent === 100 || sent === 64) return
    const id = setTimeout(() => setSent(sent === null ? 12 : Math.min(100, sent + 11 + Math.round(Math.random() * 22))), sent === null ? 2200 : 520)
    return () => clearTimeout(id)
  }, [sent])
  return (
    <div className="flex w-full max-w-sm flex-col items-center gap-7">
      <Progress label={sent === null ? 'Preparing' : sent === 100 ? 'Uploaded' : 'Uploading'} value={sent ?? 0} indeterminate={sent === null} size="lg" />
      <GlassButton onClick={() => setSent(null)}>{sent === 100 ? 'Upload again' : 'Upload'}</GlassButton>
    </div>
  )
}
