import { useState } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassToolbar, GlassToolbarButton, GlassToolbarToggle } from '@/components/liquid-glass/glass-toolbar'
export default function S() {
  const [off, set] = useState(false), [a, sa] = useState(true), [b, sb] = useState(false); const W = window as any; W.off = set
  return <div className="flex flex-col items-start gap-4 p-6">
    <GlassButton disabled={off} data-k="button">Send it</GlassButton><GlassSoftButton disabled={off} data-k="soft">Soft</GlassSoftButton>
    <GlassButtonGroup disabled={off} aria-label="bg" data-k="bg"><GlassButtonGroupItem data-k="bg1">One</GlassButtonGroupItem><GlassButtonGroupItem disabled data-k="bg2">Two</GlassButtonGroupItem></GlassButtonGroup>
    <GlassToggleGroup disabled={off} aria-label="tg" multiple defaultValue={['x']} data-k="tg"><GlassToggleGroupItem value="x" data-k="tg1">Bold</GlassToggleGroupItem><GlassToggleGroupItem value="y" data-k="tg2">Italic</GlassToggleGroupItem></GlassToggleGroup>
    <GlassToolbar disabled={off} aria-label="tb" data-k="tb"><GlassToolbarToggle label="Bold" pressed={a} onPressedChange={sa} data-k="t1">B</GlassToolbarToggle><GlassToolbarToggle label="Italic" pressed={b} onPressedChange={sb} data-k="t2">I</GlassToolbarToggle><GlassToolbarButton label="Undo" data-k="t3">U</GlassToolbarButton></GlassToolbar>
  </div>
}
