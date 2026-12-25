import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'
export default function Demo() {
  return (
    <div className="flex flex-col items-center gap-6">
      <GlassDialog>
        <GlassDialogTrigger>Open</GlassDialogTrigger>
        <GlassDialogContent>
          <GlassDialogTitle>Papers</GlassDialogTitle>
          <GlassEditableText label="Name" defaultValue="Porto" />
        </GlassDialogContent>
      </GlassDialog>
      <GlassSignaturePad disabled defaultValue={{ text: 'Ana' }} />
    </div>
  )
}
