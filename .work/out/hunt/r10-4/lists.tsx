// @ts-nocheck
// Nothing, one, very many: every component that takes a list
import * as React from 'react'
import { GlassTable, GlassTableHeader, GlassTableRow, GlassTableHead, GlassTableBody, GlassTableCell } from '@/components/liquid-glass/glass-table'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassLineChart, GlassBarChart, GlassDonutChart, GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassTrace } from '@/components/liquid-glass/glass-trace'
import { GlassQuestionnaire } from '@/components/liquid-glass/glass-questionnaire'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { GlassCommand } from '@/components/liquid-glass/glass-command'
import { GlassFilters } from '@/components/liquid-glass/glass-filters'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassStepper } from '@/components/liquid-glass/glass-stepper'
import { GlassAccordion, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from '@/components/liquid-glass/glass-accordion'
import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassDropdownMenu, GlassDropdownMenuTrigger, GlassDropdownMenuContent, GlassDropdownMenuItem } from '@/components/liquid-glass/glass-dropdown-menu'
const q = new URLSearchParams(location.search), [num, pick] = (q.get('at') ?? '0').split('~'), n = +num
const L = Array.from({ length: n }, (_, i) => ({ value: 'v' + i, label: 'Row ' + i, id: 'v' + i, title: 'Row ' + i, x: 'd' + i, y: i % 17, time: '2026-10-12T10:00' }))
const A = () => ({
  Listbox: <GlassListbox aria-label="l" options={L} className="max-h-60" />, Tree: <GlassTreeView aria-label="l" items={L} className="max-h-60" />, Sortable: <GlassSortableList aria-label="l" items={L} className="max-h-60" />, Items: <GlassItemGroup aria-label="l">{L.map((o) => <GlassItem key={o.id} title={o.label} />)}</GlassItemGroup>,
  Table: <GlassTable aria-label="l" className="max-h-60"><GlassTableHeader><GlassTableRow><GlassTableHead>A</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{L.map((o) => <GlassTableRow key={o.id}><GlassTableCell>{o.label}</GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable>,
  DataTable: <GlassDataTable aria-label="l" columns={[{ accessor: 'label', header: 'A' }]} data={L} pageSize={5} />, DataLoading: <GlassDataTable aria-label="l" columns={[{ accessor: 'label', header: 'A' }]} data={L} pageSize={5} loading />,
  Timeline: <GlassTimeline aria-label="l" items={L} />, Description: <GlassDescriptionList>{L.map((o) => <GlassDescriptionItem key={o.id} label={o.label}>x</GlassDescriptionItem>)}</GlassDescriptionList>,
  Line: <GlassLineChart aria-label="l" data={L} x="x" series={[{ key: 'y' }]} />, Bar: <GlassBarChart aria-label="l" data={L} x="x" series={[{ key: 'y' }]} />, Donut: <GlassDonutChart aria-label="l" data={L.map((o) => ({ label: o.label, value: o.y }))} />, Spark: <GlassSparkline data={L.map((o) => o.y)} />,
  Stats: <GlassStatGroup aria-label="l">{L.map((o) => <GlassStat key={o.id} label={o.label} value={o.y} />)}</GlassStatGroup>, Avatars: <GlassAvatarGroup aria-label="l" max={4}>{L.map((o) => <GlassAvatar key={o.id} name={o.label} />)}</GlassAvatarGroup>,
  Attachments: <GlassAttachmentGroup aria-label="l">{L.map((o) => <GlassAttachment key={o.id} file={{ name: o.label + '.pdf', size: 999 }} />)}</GlassAttachmentGroup>, Breadcrumb: <GlassBreadcrumb>{L.map((o) => <GlassBreadcrumbItem key={o.id} href="#">{o.label}</GlassBreadcrumbItem>)}</GlassBreadcrumb>,
  Marquee: <GlassMarquee aria-label="l">{L.map((o) => <b key={o.id}>{o.label}</b>)}</GlassMarquee>, Messages: <GlassMessageScroller aria-label="l" className="h-60">{L.map((o) => <GlassMessage key={o.id} from="them" name="A">{o.label}</GlassMessage>)}</GlassMessageScroller>,
  Events: <GlassEventCalendar className="h-96" events={L.map((o) => ({ ...o, start: '2026-10-13T10:00', end: '2026-10-13T10:45' }))} defaultDate="2026-10-13" />, Kanban: <GlassKanban className="h-60" aria-label="l" columns={L.slice(0, 40)} cards={[]} />, KanbanCards: <GlassKanban className="h-60" aria-label="l" columns={[{ value: 'a', label: 'To do' }]} cards={L.map((o) => ({ ...o, column: 'a' }))} />,
  Trace: <GlassTrace steps={L} />, Questionnaire: <GlassQuestionnaire aria-label="l" questions={L.map((o) => ({ id: o.id, title: o.title, options: [{ value: 'a', label: 'A' }] }))} />, QuestionOptions: <GlassQuestionnaire aria-label="l" questions={[{ id: 'a', title: 'T', options: L }]} />,
  Command: <GlassCommand items={L} />, Filters: <GlassFilters fields={L} defaultValue={[]} />, Search: <GlassSearch label="s" placeholder="Search" layers={L.slice(0, 6).map((o) => ({ ...o, items: L }))} />,
  Tabs: <GlassTabs aria-label="l" options={L.slice(0, 40)} value={L[0]?.value ?? null} onValueChange={() => {}} />, TabBar: <GlassTabBar aria-label="l" items={L.slice(0, 7).map((o) => ({ ...o, icon: <i>i</i> }))} value={L[0]?.value ?? null} onValueChange={() => {}} />,
  ToggleGroup: <GlassToggleGroup aria-label="l">{L.slice(0, 40).map((o) => <GlassToggleGroupItem key={o.id} value={o.value}>{o.label}</GlassToggleGroupItem>)}</GlassToggleGroup>, ButtonGroup: <GlassButtonGroup aria-label="l">{L.slice(0, 40).map((o) => <GlassButtonGroupItem key={o.id}>{o.label}</GlassButtonGroupItem>)}</GlassButtonGroup>,
  Pagination: <GlassPagination pages={n} />, Stepper: <GlassStepper aria-label="l" steps={L.slice(0, 40)} />, Accordion: <GlassAccordion>{L.slice(0, 40).map((o) => <GlassAccordionItem key={o.id} value={o.value}><GlassAccordionTrigger>{o.label}</GlassAccordionTrigger><GlassAccordionContent>w</GlassAccordionContent></GlassAccordionItem>)}</GlassAccordion>,
  Chips: <GlassChipGroup aria-label="l">{L.slice(0, 200).map((o) => <GlassChip key={o.id}>{o.label}</GlassChip>)}</GlassChipGroup>, Code: <GlassCodeBlock lang="ts" title="a.ts" maxLines={8} code={L.map((o) => `const ${o.id} = 1`).join('\n')} />,
  Radio: <RadioGroup label="Radio" options={L.slice(0, 40)} />, Cards: <GlassChoiceCardGroup aria-label="l">{L.slice(0, 40).map((o) => <GlassChoiceCard key={o.id} value={o.value} title={o.label} />)}</GlassChoiceCardGroup>,
  Select: <GlassSelect label="S" placeholder="Choose" options={L} />, Native: <GlassNativeSelect placeholder="Choose" options={L} />, Combobox: <GlassCombobox aria-label="c" options={L} placeholder="Choose" />, Multi: <GlassMultiSelect aria-label="c" options={L} placeholder="Choose" />,
  Menu: <GlassMenu><GlassMenuTrigger>Menu</GlassMenuTrigger><GlassMenuContent>{L.map((o) => <GlassMenuItem key={o.id}>{o.label}</GlassMenuItem>)}</GlassMenuContent></GlassMenu>, Dropdown: <GlassDropdownMenu><GlassDropdownMenuTrigger>Dropdown</GlassDropdownMenuTrigger><GlassDropdownMenuContent>{L.slice(0, 60).map((o) => <GlassDropdownMenuItem key={o.id}>{o.label}</GlassDropdownMenuItem>)}</GlassDropdownMenuContent></GlassDropdownMenu>,
})
class Safe extends React.Component { state = {}; static getDerivedStateFromError(e) { return { e } } render() { return this.state.e ? <p data-broke style={{ color: 'red' }}>{String(this.state.e).slice(0, 200)}</p> : this.props.children } }
export const Lists = () => <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,290px)', gap: '18px 20px', padding: 20, alignItems: 'start' }} className="text-neutral-900 dark:text-white">{Object.entries(A()).filter(([k]) => !pick || pick.split('-').includes(k)).map(([id, el]) => <div key={id} data-cell={id} style={{ minWidth: 0, maxHeight: 420, overflow: 'clip', contain: 'paint' }}><p style={{ font: '10px sans-serif', color: '#e0e' }}>{id}</p><Safe>{el}</Safe></div>)}</div>
