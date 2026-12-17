// @ts-nocheck
import * as React from 'react'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger, GlassPopoverTitle, GlassPopoverDescription } from '@/components/liquid-glass/glass-popover'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
export function Cal() { const [w, k] = new URLSearchParams(location.search).get('at').split(':'); const more = k === 'range' ? { mode: 'range', defaultValue: ['2026-10-14', '2026-10-20'], months: 2 } : {}; return <main className="min-h-screen bg-white p-8 text-neutral-900"><GlassPopover><GlassPopoverTrigger>Pick</GlassPopoverTrigger><GlassPopoverContent className={w === 'none' ? '' : w}><GlassPopoverTitle>When?</GlassPopoverTitle>{k !== 'only' && <GlassPopoverDescription>The harbour is shut on the first Monday of the month.</GlassPopoverDescription>}<GlassCalendar variant="plain" aria-label="Cal" defaultValue="2026-10-16" {...more} /></GlassPopoverContent></GlassPopover></main> }
