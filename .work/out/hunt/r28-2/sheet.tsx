import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogDescription, GlassDialogFooter, GlassDialogClose } from '@/components/liquid-glass/glass-dialog'
import { GlassMagnifier } from '@/components/liquid-glass/glass-magnifier'
import { GlassAspectRatio } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'
const pic = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><rect width="900" height="600" fill="#f4c9a4"/><circle cx="450" cy="300" r="90" fill="#1f5f7a"/></svg>')
const img = <img src={pic} alt="Plate" />
const words = (n: number) => 'Made by hand, one at a time, in a small place by the sea. '.repeat(n)
const D = ({ n, kind = 'mag' }: any) => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Plate</GlassDialogTitle>
  <div data-n="" className="contents">{kind === 'mag' ? <GlassMagnifier className="aspect-[3/2]">{img}</GlassMagnifier> : kind === 'cmp' ? <GlassCompareSlider className="aspect-[3/2]" before={img} after={img} {...({} as any)} /> : <GlassAspectRatio ratio={1.5}>{img}</GlassAspectRatio>}</div>
  <GlassDialogDescription>{words(n)}</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Done</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
export const M2 = () => <D n={2} />
export const M6 = () => <D n={6} />
export const M20 = () => <D n={20} />
export const A20 = () => <D n={20} kind="asp" />
export const C20 = () => <D n={20} kind="cmp" />
const Own = ({ cls }: any) => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Plate</GlassDialogTitle><div className={cls}><div data-n="" className="contents"><GlassMagnifier className="aspect-[3/2]">{img}</GlassMagnifier></div><p>{words(20)}</p></div></GlassDialogContent></GlassDialog>
export const OwnBlock = () => <Own cls="min-h-0 overflow-y-auto" />
export const OwnFlex = () => <Own cls="flex min-h-0 flex-col gap-4 overflow-y-auto" />
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
const Sh = ({ cls, m = '' }: any) => <GlassSheet side="right" defaultOpen><GlassSheetContent><GlassSheetTitle>Plate</GlassSheetTitle><GlassSheetBody className={cls}><div data-n="" className="contents"><GlassMagnifier className={'aspect-[3/2] ' + m}>{img}</GlassMagnifier></div><p>{words(40)}</p></GlassSheetBody></GlassSheetContent></GlassSheet>
export const SheetPlain = () => <Sh />
export const SheetFlex = () => <Sh cls="flex flex-col gap-5" />
export const SheetFlexShrink0 = () => <Sh cls="flex flex-col gap-5" m="shrink-0" />
