import { useState } from 'react'
import { GlassLanguageSwitcher } from '@/components/liquid-glass/glass-language-switcher'
import { GlassIconPicker } from '@/components/liquid-glass/glass-icon-picker'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassDialog, GlassDialogContent, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassMonthPicker } from '@/components/liquid-glass/glass-month-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'
const w = (typeof window === 'undefined' ? {} : window) as any
const hit = (n: string) => () => void (w.hits = [...(w.hits ?? []), n])
const c = 'pointer-events-auto'
export const T: Record<string, () => any> = {
  lang: () => <GlassLanguageSwitcher className={c} languages={['en', 'de']} onValueChange={hit('lang')} />,
  menu: () => <GlassMenu><GlassMenuTrigger className={c}>Menu</GlassMenuTrigger><GlassMenuContent><GlassMenuItem onSelect={hit('menu')}>One</GlassMenuItem></GlassMenuContent></GlassMenu>,
  drop: () => <GlassDropdownMenu><GlassDropdownMenuTrigger className={c}>Drop</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem onSelect={hit('drop')}>One</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>,
  pop: () => <GlassPopover><GlassPopoverTrigger className={c}>Pop</GlassPopoverTrigger><GlassPopoverContent><button onClick={hit('pop')}>One</button></GlassPopoverContent></GlassPopover>,
  select: () => <GlassSelect className={c} label="Size" options={[{ value: 'one', label: 'One' }, { value: 'two', label: 'Two' }]} onValueChange={hit('select')} />,
  dialog: () => <GlassDialog><GlassDialogTrigger className={c}>Dialog</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>T</GlassDialogTitle><button onClick={hit('dialog')}>One</button></GlassDialogContent></GlassDialog>,
  sheet: () => <GlassSheet><GlassSheetTrigger className={c}>Sheet</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>T</GlassSheetTitle><button onClick={hit('sheet')}>One</button></GlassSheetContent></GlassSheet>,
  hover: () => <GlassHoverCard><GlassHoverCardTrigger className={c}>Hover</GlassHoverCardTrigger><GlassHoverCardContent><button onClick={hit('hover')}>One</button></GlassHoverCardContent></GlassHoverCard>,
  date: () => <GlassDatePicker className={c} aria-label="Day" onValueChange={hit('date')} />,
  month: () => <GlassMonthPicker className={c} aria-label="Month" onValueChange={hit('month')} />,
  time: () => <GlassTimePicker className={c} aria-label="Time" onValueChange={hit('time')} />,
  combo: () => <GlassCombobox className={c} aria-label="Town" options={[{ value: 'one', label: 'One' }]} onValueChange={hit('combo')} />,
  color: () => <GlassColorPicker className={c} onValueChange={hit('color')} />,
}
/** A map or a picture with controls lying over it. */
export function Over() {
  const [n, set] = useState('lang'); w.pick = set; const S = T[n]
  return <div className="relative h-[700px] w-full bg-[#dfe7ee]" onClick={(e) => e.currentTarget === e.target && hit('MAP')()}><div key={n} className="pointer-events-none absolute inset-x-0 top-0 flex justify-center p-4"><S /></div></div>
}
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger } from '@/components/liquid-glass/glass-menu'
T.tip = () => <GlassTooltip><GlassTooltipTrigger className={c}>Tip</GlassTooltipTrigger><GlassTooltipContent>Words of a tip</GlassTooltipContent></GlassTooltip>
T.sub = () => <GlassMenu><GlassMenuTrigger className={c}>Menu</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>First</GlassMenuItem><GlassMenuSub><GlassMenuSubTrigger>More</GlassMenuSubTrigger><GlassMenuSubContent><GlassMenuItem onSelect={hit('sub')}>Deep</GlassMenuItem></GlassMenuSubContent></GlassMenuSub></GlassMenuContent></GlassMenu>
export function Plain() {
  const [n, set] = useState('lang'); w.pick = set; const S = T[n]
  return <div className="relative h-[700px] w-full bg-[#dfe7ee]"><div className="absolute inset-0" onClick={() => hit('MAP')()} /><div key={n} className={`${w.none ? 'pointer-events-none' : ''} absolute inset-x-0 top-0 flex justify-center p-4`}><S /></div></div>
}
