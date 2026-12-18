// @ts-nocheck
import { useState, useRef, useMemo, useReducer } from 'react'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassCarousel, GlassCarouselSlides, GlassCarouselItem, GlassCarouselControls } from '@/components/liquid-glass/glass-carousel'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { GlassResizablePanels, GlassResizablePanel, GlassResizableHandle } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassAccordion, GlassAccordionList, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from '@/components/liquid-glass/glass-accordion'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
const w = window as any, at = new URLSearchParams(location.search).get('at')
const o = ['one', 'two', 'three'].map((x) => ({ value: x, label: x }))
/** at: none = your code does nothing; same = it draws itself anew with the old value; late = the new one after 400 ms; yes = at once. */
function R({ k, C, v: first, h = 'onValueChange', p = 'value', children, ...rest }: any) {
  const [v, set] = useState(first), [, draw] = useReducer((n) => n + 1, 0); (w.st ??= {})[k] = v; w.heard ??= {}
  return <form data-k={k} className="w-80" onSubmit={(e) => { e.preventDefault(); (w.sent ??= {})[k] = [...new FormData(e.currentTarget)].map(([, x]) => x).join('|') }}>
    <C {...(['resize', 'carousel', 'acc', 'kanban', 'sort', 'pages', 'tree', 'treeopen'].includes(k) ? {} : { name: 'x' })} aria-label={k} {...{ [p]: v }} {...{ [h]: (n) => { (w.heard[k] ??= []).push(n); if (at === 'same') draw(); if (at === 'late') setTimeout(() => set(n), 400); if (at === 'yes') set(n) } }} {...rest}>{children}</C></form>
}
export function Refuse() { const icon = <i />; return <main className="grid min-h-dvh grid-cols-3 [&_form[data-k=pages]]:w-96 items-start gap-6 bg-stage p-6 text-neutral-900 dark:text-white">
  <R k="slider" C={RangeSlider} v={30} h="onChange" label="s" /><R k="knob" C={GlassKnob} v={30} /><R k="rating" C={GlassRating} v={2} />
  <R k="tabs" C={GlassTabs} v="one" options={o} /><R k="tabbar" C={GlassTabBar} v="one" items={o.map((x) => ({ ...x, icon }))} />
  <R k="toggles" C={GlassToggleGroup} v="one">{o.map((x) => <GlassToggleGroupItem key={x.value} value={x.value}>{x.label}</GlassToggleGroupItem>)}</R>
  <R k="listbox" C={GlassListbox} v="one" options={o} /><R k="select" C={GlassSelect} v="one" options={o} label="sel" /><R k="combo" C={GlassCombobox} v="one" options={o} />
  <R k="multi" C={GlassMultiSelect} v={['one']} options={o} /><R k="number" C={GlassNumberInput} v={5} /><R k="color" C={GlassColorPicker} v="#ff0000" />
  <R k="tags" C={GlassTagsInput} v={['one']} /><R k="switch" C={Switch} v={false} p="checked" h="onChange" label="sw" /><R k="check" C={Checkbox} v={false} p="checked" h="onChange" label="ch" />
  <R k="radio" C={RadioGroup} v="one" h="onChange" options={o} label="r" />
  <R k="card" C={GlassChoiceCardGroup} v="one">{o.map((x) => <GlassChoiceCard key={x.value} value={x.value} title={x.label} />)}</R>
  <R k="cards" C={GlassChoiceCardGroup} multiple v={['one']}>{o.map((x) => <GlassChoiceCard key={x.value} value={x.value} title={x.label} />)}</R>
  <R k="carousel" C={GlassCarousel} v={1} p="page" h="onPageChange" slideSize="200px"><GlassCarouselSlides>{o.map((x) => <GlassCarouselItem key={x.value}><div className="h-24 bg-red-500">{x.label}</div></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></R>
  <R k="pages" className="w-full" C={GlassPagination} v={2} p="page" h="onPageChange" pages={5} />
  <R k="sort" C={GlassSortableList} v={o} p="items" h="onItemsChange" /><R k="tree" C={GlassTreeView} v="one" items={[...o, { value: 'f', label: 'folder', children: [{ value: 'in', label: 'inside' }] }]} />
  <R k="treeopen" C={GlassTreeView} v={[]} p="expanded" h="onExpandedChange" items={[{ value: 'f', label: 'folder', children: [{ value: 'in', label: 'inside' }] }]} />
  <div className="h-32"><R k="resize" C={GlassResizablePanels} v={[50, 50]} p="layout" h="onLayoutChange" className="h-32!"><GlassResizablePanel>a</GlassResizablePanel><GlassResizableHandle /><GlassResizablePanel>b</GlassResizablePanel></R></div>
  <R k="acc" C={GlassAccordion} v={[]}><GlassAccordionList>{o.map((x) => <GlassAccordionItem key={x.value} value={x.value}><GlassAccordionTrigger>{x.label}</GlassAccordionTrigger><GlassAccordionContent>text</GlassAccordionContent></GlassAccordionItem>)}</GlassAccordionList></R>
  <R k="date" C={GlassDatePicker} v="2027-03-04" /><R k="time" C={GlassTimePicker} v="09:30" />
  <div className="col-span-3"><R k="kanban" C={GlassKanban} v={o.map((x) => ({ ...x, column: 'a' }))} p="cards" h="onCardsChange" columns={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]} className="h-60 w-[700px]" /></div>
</main> }
