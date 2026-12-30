import { GlassDrawingCanvas } from '@/components/liquid-glass/glass-drawing-canvas'
import { GlassIconPanel } from '@/components/liquid-glass/glass-icon-picker'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
const ICONS = Array.from({ length: 60 }, (_, i) => ({ name: 'icon ' + i, group: i < 20 ? 'Files' : i < 40 ? 'Tools' : 'Weather', icon: <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx="12" cy="12" r={3 + (i % 8)} /></svg> }))
/** A drawing in a dialog, and the icon panel at the widths people write. */
export function Last() {
  return <div><GlassDialog><GlassDialogTrigger>Sign</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Sign</GlassDialogTitle><GlassDrawingCanvas aria-label="Sign" /></GlassDialogContent></GlassDialog>
    {['', 'w-full', 'mx-4 max-w-md', 'w-72', 'mx-auto'].map((c) => <div key={c} data-c={c || 'none'} className="mt-3"><GlassIconPanel icons={ICONS} className={c} /></div>)}</div>
}
