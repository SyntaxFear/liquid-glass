import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassMessage, GlassMessageAction } from '@/components/liquid-glass/glass-message'
import { GlassTrace } from '@/components/liquid-glass/glass-trace'

export default function Demo() {
  const [n, setN] = useState(0)
  return (
    <div className="grid min-h-[30rem] w-full place-items-center bg-[#1b2a6b]">
      <GlassDialog>
        <GlassDialogTrigger asChild><GlassButton>Open</GlassButton></GlassDialogTrigger>
        <GlassDialogContent>
          <GlassDialogTitle>Inside</GlassDialogTitle>
          <div className="flex flex-col gap-3">
            <GlassMessage name="Ana" reactions={[{ emoji: '❤️', count: 2 }, { emoji: '🥐', count: 3, mine: true }]} onReact={() => setN(n + 1)} actions={<GlassMessageAction label="Reply">R</GlassMessageAction>}>Hello there</GlassMessage>
            <GlassAttachmentGroup size="sm">
              <GlassAttachment file={{ name: 'A.pdf', size: 1000 }} onRemove={() => setN(n + 1)} onClick={() => setN(n + 100)} />
              <GlassAttachment file={{ name: 'B.png' }} status="failed" onRetry={() => setN(n + 10)} />
            </GlassAttachmentGroup>
            <GlassAudioPlayer variant="card" title="Song" artist="Someone" peaks={[0.2, 0.9, 0.4, 0.7]} duration={65} onNext={() => {}} onPrevious={() => {}} />
            <GlassTrace defaultOpen steps={[{ id: 'a', title: 'Failed one', status: 'failed', detail: 'Why it failed' }, { id: 'b', title: 'Read', sources: [{ title: 'T', url: 'https://example.com/a' }] }]} />
            <output id="n">{n}</output>
          </div>
        </GlassDialogContent>
      </GlassDialog>
    </div>
  )
}
