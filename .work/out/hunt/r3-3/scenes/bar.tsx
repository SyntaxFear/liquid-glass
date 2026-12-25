import { useState } from 'react'
import { Page } from './parts'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassDialog, GlassDialogContent, GlassDialogFooter, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassToolbarButton } from '@/components/liquid-glass/glass-toolbar'
export default function Scene() {
  const [n, setN] = useState(0), [ask, setAsk] = useState(false)
  return <Page tall={false}><GlassButton onClick={() => setN(3)}>Choose</GlassButton><p>left {n}</p>
    <GlassActionBar open={n > 0} count={n} onClear={() => setN(0)}>
      <GlassToolbarButton label="Bin" onSelect={() => setAsk(true)} />
      <GlassPopconfirm asChild title="Archive 3?" confirmLabel="Yes archive" onConfirm={() => setN(0)}><GlassSoftButton>Archive</GlassSoftButton></GlassPopconfirm>
      <GlassDialog alert open={ask} onOpenChange={setAsk}><GlassDialogContent data-t="ask"><GlassDialogTitle>Delete {n}?</GlassDialogTitle><GlassDialogFooter><GlassSoftButton onClick={() => setAsk(false)}>Keep</GlassSoftButton><GlassSoftButton onClick={() => { setAsk(false); setN(0) }}>Delete it</GlassSoftButton></GlassDialogFooter></GlassDialogContent></GlassDialog>
    </GlassActionBar></Page>
}
