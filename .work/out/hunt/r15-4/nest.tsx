// @ts-nocheck
import * as React from 'react'
import { GlassPopover, GlassPopoverContent, GlassPopoverTrigger, GlassPopoverTitle } from '@/components/liquid-glass/glass-popover'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
export function Nest() { const k = new URLSearchParams(location.search).get('at'); return <main className="min-h-screen bg-white p-8 text-neutral-900"><GlassPopover><GlassPopoverTrigger>Pick</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>When?</GlassPopoverTitle><p>A few words that take more than one line here.</p>{k === 'date' ? <GlassDatePicker aria-label="D" /> : <GlassPopover><GlassPopoverTrigger>Inner</GlassPopoverTrigger><GlassPopoverContent><GlassCalendar variant="plain" aria-label="C" /></GlassPopoverContent></GlassPopover>}</GlassPopoverContent></GlassPopover></main> }
