// @ts-nocheck
import * as B from '@/components/liquid-glass/glass-button'
import * as SB from '@/components/liquid-glass/glass-soft-button'
import * as P from '@/components/liquid-glass/glass-popover'
import * as M from '@/components/liquid-glass/glass-menu'
import * as DM from '@/components/liquid-glass/glass-dropdown-menu'
import * as PC from '@/components/liquid-glass/glass-popconfirm'
import * as S from '@/components/liquid-glass/glass-sheet'
import * as D from '@/components/liquid-glass/glass-dialog'
import * as T from '@/components/liquid-glass/glass-toggle'
import * as TG from '@/components/liquid-glass/glass-toggle-group'
import * as BG from '@/components/liquid-glass/glass-button-group'
import * as SP from '@/components/liquid-glass/glass-split-button'
import * as C from '@/components/liquid-glass/glass-chip'
import * as BA from '@/components/liquid-glass/glass-badge'
import * as A from '@/components/liquid-glass/glass-action-button'
import * as TB from '@/components/liquid-glass/glass-toolbar'
import * as I from '@/components/liquid-glass/glass-item'
import * as AC from '@/components/liquid-glass/glass-accordion'
import * as CO from '@/components/liquid-glass/glass-collapsible'
import * as N from '@/components/liquid-glass/glass-navbar'
import * as MB from '@/components/liquid-glass/glass-menubar'
import * as BC from '@/components/liquid-glass/glass-breadcrumb'
import * as MK from '@/components/liquid-glass/glass-marker'
import * as F from '@/components/liquid-glass/glass-field'
import * as SL from '@/components/liquid-glass/glass-slide-to-confirm'
import * as E from '@/components/liquid-glass/glass-empty-state'
import * as AL from '@/components/liquid-glass/glass-alert'
import * as IG from '@/components/liquid-glass/glass-input-group'
import * as SI from '@/components/liquid-glass/glass-sidebar'
import * as CP from '@/components/liquid-glass/glass-copy-button'
import * as BN from '@/components/liquid-glass/glass-banner'
import * as ST from '@/components/liquid-glass/glass-stepper'
import * as PR from '@/components/liquid-glass/glass-prompt-input'
import * as CC from '@/components/liquid-glass/glass-choice-card'
import * as MS from '@/components/liquid-glass/glass-message'
import { Component } from 'react'
class Catch extends Component { state = {}; static getDerivedStateFromError(e) { return { e } } render() { return this.state.e ? <i data-bad>{String(this.state.e).slice(0, 90)}</i> : this.props.children } }
const K = {
  Button: (c) => <B.GlassButton>{c}</B.GlassButton>, ButtonAsChild: (c) => <B.GlassButton asChild><a href="#x">{c}</a></B.GlassButton>, Soft: (c) => <SB.GlassSoftButton>{c}</SB.GlassSoftButton>,
  PopoverTrigger: (c) => <P.GlassPopover><P.GlassPopoverTrigger>{c}</P.GlassPopoverTrigger></P.GlassPopover>, MenuTrigger: (c) => <M.GlassMenu><M.GlassMenuTrigger>{c}</M.GlassMenuTrigger></M.GlassMenu>, DropdownTrigger: (c) => <DM.GlassDropdownMenu><DM.GlassDropdownMenuTrigger>{c}</DM.GlassDropdownMenuTrigger></DM.GlassDropdownMenu>, DropdownOver: (c) => <DM.GlassDropdownMenu over="center"><DM.GlassDropdownMenuTrigger>{c}</DM.GlassDropdownMenuTrigger></DM.GlassDropdownMenu>,
  Popconfirm: (c) => <PC.GlassPopconfirm title="x" onConfirm={() => {}}>{c}</PC.GlassPopconfirm>, SheetTrigger: (c) => <S.GlassSheet><S.GlassSheetTrigger>{c}</S.GlassSheetTrigger></S.GlassSheet>, DialogTrigger: (c) => <D.GlassDialog><D.GlassDialogTrigger>{c}</D.GlassDialogTrigger></D.GlassDialog>,
  Toggle: (c) => <T.GlassToggle>{c}</T.GlassToggle>, ToggleItem: (c) => <TG.GlassToggleGroup aria-label="x"><TG.GlassToggleGroupItem value="a">{c}</TG.GlassToggleGroupItem></TG.GlassToggleGroup>, GroupItem: (c) => <BG.GlassButtonGroup aria-label="x"><BG.GlassButtonGroupItem>{c}</BG.GlassButtonGroupItem></BG.GlassButtonGroup>,
  Chip: (c) => <C.GlassChip>{c}</C.GlassChip>, ChipPress: (c) => <C.GlassChip defaultPressed>{c}</C.GlassChip>, ChipRemove: (c) => <C.GlassChip onRemove={() => {}}>{c}</C.GlassChip>, Action: (c) => <A.GlassActionButton onAction={() => {}}>{c}</A.GlassActionButton>,
  ToolbarButton: (c) => <TB.GlassToolbar aria-label="x"><TB.GlassToolbarButton label="x">{c}</TB.GlassToolbarButton></TB.GlassToolbar>, ItemAction: (c) => <I.GlassItemAction>{c}</I.GlassItemAction>, ItemTitle: (c) => <I.GlassItem title={<>{c}</>} meta={<>{c}</>} />,
  Accordion: (c) => <AC.GlassAccordion><AC.GlassAccordionList><AC.GlassAccordionItem value="a"><AC.GlassAccordionTrigger>{c}</AC.GlassAccordionTrigger><AC.GlassAccordionContent>x</AC.GlassAccordionContent></AC.GlassAccordionItem></AC.GlassAccordionList></AC.GlassAccordion>,
  Collapsible: (c) => <CO.GlassCollapsible><CO.GlassCollapsibleTrigger>{c}</CO.GlassCollapsibleTrigger></CO.GlassCollapsible>, NavAction: (c) => <N.GlassNavbar><N.GlassNavbarActions><N.GlassNavbarAction>{c}</N.GlassNavbarAction></N.GlassNavbarActions></N.GlassNavbar>,
  Brand: (c) => <N.GlassNavbar><N.GlassNavbarBrand>{c}</N.GlassNavbarBrand></N.GlassNavbar>, SidebarLink: (c) => <SI.GlassSidebarProvider><SI.GlassSidebar><SI.GlassSidebarContent><SI.GlassSidebarMenu><SI.GlassSidebarMenuItem><SI.GlassSidebarMenuButton asChild><a href='#x'>{c}</a></SI.GlassSidebarMenuButton></SI.GlassSidebarMenuItem></SI.GlassSidebarMenu></SI.GlassSidebarContent></SI.GlassSidebar></SI.GlassSidebarProvider>,
  Menubar: (c) => <MB.GlassMenubar aria-label="x"><MB.GlassMenubarMenu><MB.GlassMenubarTrigger>{c}</MB.GlassMenubarTrigger></MB.GlassMenubarMenu></MB.GlassMenubar>, Crumb: (c) => <BC.GlassBreadcrumb><BC.GlassBreadcrumbItem href="#">{c}</BC.GlassBreadcrumbItem></BC.GlassBreadcrumb>, Marker: (c) => <MK.GlassMarker variant="pill">{c}</MK.GlassMarker>, FieldLabel: (c) => <F.GlassField><F.GlassFieldLabel>{c}</F.GlassFieldLabel><F.GlassFieldHint>{c}</F.GlassFieldHint></F.GlassField>,
  Slide: (c) => <SL.GlassSlideToConfirm onConfirm={() => {}}>{c}</SL.GlassSlideToConfirm>, EmptyAction: (c) => <E.GlassEmptyStateAction>{c}</E.GlassEmptyStateAction>, AlertTitle: (c) => <AL.GlassAlert title={<>{c}</>}>{c}</AL.GlassAlert>, GroupButton: (c) => <IG.GlassInputGroup><IG.GlassInputGroupInput aria-label="x" /><IG.GlassInputGroupText>{c}</IG.GlassInputGroupText><IG.GlassInputGroupButton>{c}</IG.GlassInputGroupButton></IG.GlassInputGroup>,
  Sidebar: (c) => <SI.GlassSidebarProvider><SI.GlassSidebar><SI.GlassSidebarContent><SI.GlassSidebarMenu><SI.GlassSidebarMenuItem><SI.GlassSidebarMenuButton>{c}</SI.GlassSidebarMenuButton></SI.GlassSidebarMenuItem></SI.GlassSidebarMenu></SI.GlassSidebarContent></SI.GlassSidebar></SI.GlassSidebarProvider>, Copy: (c) => <CP.GlassCopyButton value="x">{c}</CP.GlassCopyButton>, Next: (c) => <ST.GlassStepper steps={[{ value: 'a', label: 'A' }, { value: 'b', label: 'B' }]}><ST.GlassStepperNext>{c}</ST.GlassStepperNext></ST.GlassStepper>,
  Choice: (c) => <CC.GlassChoiceCardGroup aria-label="x"><CC.GlassChoiceCard value="a" title={<>{c}</>} trailing={<>{c}</>} /></CC.GlassChoiceCardGroup>, Message: (c) => <MS.GlassMessage>{c}</MS.GlassMessage>, Tool: (c) => <PR.GlassPromptInput onSend={() => {}}><PR.GlassPromptTool icon={<i />}>{c}</PR.GlassPromptTool></PR.GlassPromptInput>,
}
const n = 4
export const Words = () => <div className="flex flex-col items-start gap-3 p-6">{Object.entries(K).map(([k, f]) => <div key={k} data-k={k} className="flex gap-8"><span className="w-28 text-xs">{k}</span><Catch><div className="flex w-[34rem] items-start justify-start" data-one="">{f(`${n} guests`)}</div></Catch><Catch><div className="flex w-[34rem] items-start justify-start" data-two="">{f([n, ' guests'].length && <>{n} guests</>)}</div></Catch><Catch><div className="flex w-[34rem] items-start" data-three="">{THREE(f)}</div></Catch></div>)}</div>
import { cloneElement, Children, isValidElement } from 'react'
// (As JSX gives them: two children, a number and a text.)
const swap = (el) => { if (!isValidElement(el)) return el; const c = el.props.children; const done = c === MARK ? [n, ' guests'] : Array.isArray(c) ? c.map(swap) : isValidElement(c) ? swap(c) : c; return Array.isArray(done) && c === MARK ? cloneElement(el, undefined, n, ' guests') : c === undefined ? el : cloneElement(el, undefined, ...(Array.isArray(done) ? done : [done])) }
const MARK = '@@'
const THREE = (f) => swap(f(MARK))
