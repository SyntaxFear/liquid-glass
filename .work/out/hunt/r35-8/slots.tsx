import { useState } from 'react'
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassDialog, GlassDialogContent, GlassDialogFooter, GlassDialogClose, GlassDialogTitle, GlassDialogDescription, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassStepper } from '@/components/liquid-glass/glass-stepper'
import { GlassTable, GlassTableBody, GlassTableCell, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassToaster, toast } from '@/components/liquid-glass/glass-toast'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { Switch } from '@/components/liquid-glass/controls/Switch'
const w = (typeof window === 'undefined' ? {} : window) as any
w.log = []
const say = (x: string) => () => { w.log.push(x) }
const link = <a href="#in" onClick={say('link')}>terms</a>
export const Page = () => { const [t, set] = useState('a'), [on, turn] = useState(false), [c, check] = useState(false); return <main className="flex w-[358px] flex-col gap-5 p-4">
  <div data-k="button"><GlassButton onClick={say('button')}>Save</GlassButton></div>
  <div data-k="chip"><GlassChip onPressedChange={say('chip')} defaultPressed={false}>Breakfast</GlassChip></div>
  <div data-k="tabs"><GlassTabs aria-label="T" value={t} onValueChange={(v) => { say('tab ' + v)(); set(v) }} options={['a', 'b', 'c'].map((v) => ({ value: v, label: 'Tab ' + v }))} /></div>
  <div data-k="switch"><Switch checked={on} onChange={(v) => { say('switch')(); turn(v) }} label="Letters" description="Once a month" /></div>
  <div data-k="checkbox"><Checkbox checked={c} onChange={(v) => { say('checkbox')(); check(v) }} label="Agree" description="Read them" /></div>
  <GlassAlert title={<>Read the {link}</>} dismissible actions={<><GlassAlertAction onClick={say('action')}>Do</GlassAlertAction><Switch checked={on} onChange={(v) => { say('switch')(); turn(v) }} label="Mute" /></>}>Words with {link}</GlassAlert>
  <GlassAlert title={null} data-empty="">{0}</GlassAlert>
  <GlassBanner dismissible action={<GlassBannerAction onClick={say('banner')}>Go</GlassBannerAction>}>Read the {link}</GlassBanner>
  <GlassInput aria-label="Q" start={<button onClick={say('start')}>@</button>} end={<button onClick={say('end')}>Go</button>} />
  <GlassInput aria-label="Zero" start={null} end={''} />
  <GlassAccordion variant="tiles"><GlassAccordionItem value="a"><GlassAccordionTrigger>Donaudampfschifffahrtsgesellschaftskapitän</GlassAccordionTrigger><GlassAccordionContent>{link}<Switch checked={on} onChange={(v) => { say('switch')(); turn(v) }} label="Inside" /></GlassAccordionContent></GlassAccordionItem></GlassAccordion>
  <GlassStepper aria-label="S" defaultValue="b" onValueChange={(v) => say('step ' + v)()} steps={['a', 'b', 'c'].map((v) => ({ value: v, label: 'Step ' + v }))} />
  <GlassBreadcrumb><GlassBreadcrumbItem href="#one" icon={null}>One</GlassBreadcrumbItem><GlassBreadcrumbItem>Two</GlassBreadcrumbItem></GlassBreadcrumb>
  <GlassTable aria-label="R"><GlassTableBody><GlassTableRow><GlassTableCell>{0}</GlassTableCell><GlassTableCell>{link}</GlassTableCell><GlassTableCell><Switch checked={on} onChange={(v) => { say('switch')(); turn(v) }} label="Row" /></GlassTableCell></GlassTableRow></GlassTableBody></GlassTable>
  <GlassDialog><GlassDialogTrigger>Open</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Read the {link}</GlassDialogTitle><GlassDialogDescription>{link}</GlassDialogDescription><Switch checked={on} onChange={(v) => { say('switch')(); turn(v) }} label="In dialog" /><GlassDialogFooter><GlassDialogClose>Close</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>
  <GlassButton onClick={() => { toast('Saved', { description: 'All', action: { label: 'Undo', onClick: say('undo') } }) }}>Toast</GlassButton><GlassToaster />
</main> }
