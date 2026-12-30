import type { ReactNode } from 'react'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassHotspot, GlassHotspots } from '@/components/liquid-glass/glass-hotspot'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSub, GlassMenuSubContent, GlassMenuSubTrigger, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassPopoverDescription, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
const P = ({ children }: { children: ReactNode }) => <div className="flex flex-col gap-4">{Array.from({ length: 16 }, (_, i) => <p key={i}>She was built in Batumi in 1961 and has crossed the sea more often than anybody has counted, with fish and with guests.</p>)}<div className="flex"><span className="w-60 shrink-0" />{children}</div></div>
export const Hot = () => <P><GlassHotspots className="-ms-60"><div className="h-60 rounded-3xl bg-[#e4ebf2]" /><GlassHotspot x={81} y={50} label="Go"><GlassPopoverTitle>Weather</GlassPopoverTitle><GlassPopoverDescription>Best from May to September, in the last two hours of light.</GlassPopoverDescription></GlassHotspot></GlassHotspots></P>
export const Confirm = () => <P><GlassPopconfirm title="Send to all 214 guests?" description="They get the letter at once. It cannot be called back." confirmLabel="Send" cancelLabel="Not yet" onConfirm={() => {}}>Go</GlassPopconfirm></P>
export const Sub = () => <P><GlassMenu><GlassMenuTrigger>Go</GlassMenuTrigger><GlassMenuContent><GlassMenuItem>Share</GlassMenuItem><GlassMenuSub><GlassMenuSubTrigger>Move to</GlassMenuSubTrigger><GlassMenuSubContent><GlassMenuItem>Favourites</GlassMenuItem><GlassMenuItem>Archive</GlassMenuItem></GlassMenuSubContent></GlassMenuSub></GlassMenuContent></GlassMenu></P>
export const Tip = () => <P><GlassTooltip><GlassTooltipTrigger><GlassButton>Go</GlassButton></GlassTooltipTrigger><GlassTooltipContent>Sent to all of them at once, and not to be called back</GlassTooltipContent></GlassTooltip></P>
export const Hover = () => <P><GlassHoverCard><GlassHoverCardTrigger href="#x">Go</GlassHoverCardTrigger><GlassHoverCardContent>She was built in Batumi in 1961 and has crossed the sea more often than anybody has counted.</GlassHoverCardContent></GlassHoverCard></P>
export const Cal = () => <P><div className="-ms-60 w-full"><GlassEventCalendar aria-label="Week" defaultEvents={[{ value: "go", label: "Go", start: "2026-10-18T09:00", end: "2026-10-18T12:00" }]} defaultDate="2026-10-14" view="week" className="h-96" renderEvent={() => <p>Bring your own mat and a towel, the hall is cold in the morning.</p>} {...({} as any)} /></div></P>
