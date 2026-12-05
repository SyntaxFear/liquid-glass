import { GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger } from '@/components/liquid-glass/glass-context-menu'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
export default function Demo() {
  return (
    <GlassDialog>
      <GlassDialogTrigger>Open</GlassDialogTrigger>
      <GlassDialogContent>
        <GlassDialogTitle>Trip</GlassDialogTitle>
        <GlassContextMenu>
          <GlassContextMenuTrigger tabIndex={0} className="rounded-2xl p-3">Row</GlassContextMenuTrigger>
          <GlassContextMenuContent>
            <GlassMenuItem>Rename</GlassMenuItem>
          </GlassContextMenuContent>
        </GlassContextMenu>
        <GlassPopconfirm title="Leave this trip?" confirmLabel="Go" cancelLabel="Stay" tone="red">
          Leave
        </GlassPopconfirm>
      </GlassDialogContent>
    </GlassDialog>
  )
}
