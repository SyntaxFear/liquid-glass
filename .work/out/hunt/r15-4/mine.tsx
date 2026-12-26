// @ts-nocheck
import * as React from 'react'
import { R } from './all'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
const X = (k, p = {}) => { const Y = R[k]; return <Y {...p} /> }
export function Mine() { return <main className="min-h-screen bg-white p-6 text-neutral-900 dark:bg-neutral-950 dark:text-white"><div className="mx-auto flex w-[36rem] flex-col">
<GlassMessage from="me">Here is the file, see <a href="#x">the map</a> and <code>app.ts</code>.</GlassMessage>
<GlassMessage from="me" data-m="progress">{X('Progress')}</GlassMessage>
<GlassMessage from="me"><div className="flex flex-col gap-3">{X('Attachment')}{X('AudioPlayer')}{X('Alert')}</div></GlassMessage>
<GlassMessage from="me"><div className="flex w-72 flex-col gap-3">{X('CodeBlock')}{X('Switch')}{X('Chip')}{X('ChipRemove')}{X('StatusDot')}{X('Rating')}{X('Checkbox')}{X('DescriptionList')}</div></GlassMessage>
<GlassMessage from="me" bubbleClassName="bg-neutral-200 text-black">{X('Progress')}</GlassMessage>
</div></main> }
