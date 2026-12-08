import { useEffect, useRef, useState } from 'react'

import { GlassAttachment, GlassAttachmentGroup, type GlassAttachmentProps } from '@/components/liquid-glass/glass-attachment'

const tower = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 80 80"><path fill="#cfe3ee" d="M0 0h80v80H0z"/><path fill="#7a9bb0" d="m0 60 24-34 16 18 14-22 26 38v20H0z"/><path fill="#6d5a45" d="M33 26h16v54H33z"/><path fill="#4d3f30" d="M31 22h20v6H31zm7 14h6v8h-6z"/></svg>')}`

type File = Pick<GlassAttachmentProps, 'status' | 'progress'>

// Press the one that failed: the ring fills, and when it is full its veil goes. Until anybody knows how far
// it is, the ring runs round.
export default function Demo() {
  const [picture, setPicture] = useState<File>({ status: 'failed' })
  const [table, setTable] = useState<File>({ status: 'failed' })
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(clearInterval), [])
  const send = (set: (file: File) => void) => {
    let progress = 0
    set({ status: 'uploading', progress })
    const timer = window.setInterval(() => {
      progress = Math.min(1, progress + 0.07)
      set(progress < 1 ? { status: 'uploading', progress } : {})
      if (progress === 1) clearInterval(timer)
    }, 120)
    timers.current.push(timer)
  }
  return (
    <GlassAttachmentGroup aria-label="On their way" className="w-full max-w-lg justify-center text-neutral-900 dark:text-white">
      <GlassAttachment file={{ name: 'Tower in Mestia.jpg' }} src={tower} status="uploading" progress={0.6} />
      <GlassAttachment file={{ name: 'Tower, from the back.jpg' }} src={tower} status="uploading" />
      <GlassAttachment file={{ name: 'Tower at noon.jpg' }} src={tower} {...picture} onRetry={() => send(setPicture)} />
      <GlassAttachment file={{ name: 'The walk.gpx', size: 48_000 }} variant="tile" />
      <GlassAttachment file={{ name: 'Insurance.pdf', size: 860_000 }} status="uploading" progress={0.35} />
      <GlassAttachment file={{ name: 'Who pays for what.xlsx', size: 48_000 }} failedLabel="No signal" {...table} onRetry={() => send(setTable)} />
    </GlassAttachmentGroup>
  )
}
