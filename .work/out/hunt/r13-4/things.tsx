// @ts-nocheck
import { HugeiconsIcon } from '@hugeicons/react'
import * as React from 'react'
import { GlassField, GlassFieldLabel, GlassFieldError } from '@/components/liquid-glass/glass-field'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassPromptInput } from '@/components/liquid-glass/glass-prompt-input'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassInputGroup, GlassInputGroupInput, GlassInputGroupText } from '@/components/liquid-glass/glass-input-group'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassButtonGroup, GlassButtonGroupItem } from '@/components/liquid-glass/glass-button-group'
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassVoiceInput } from '@/components/liquid-glass/glass-voice-input'
import { GlassToolbar, GlassToolbarButton, GlassToolbarToggle } from '@/components/liquid-glass/glass-toolbar'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassMenubar, GlassMenubarMenu, GlassMenubarTrigger, GlassMenubarContent } from '@/components/liquid-glass/glass-menubar'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassSidebar, GlassSidebarProvider, GlassSidebarContent, GlassSidebarGroup, GlassSidebarMenu, GlassSidebarMenuItem, GlassSidebarMenuButton, GlassSidebarGroupLabel, GlassSidebarGroupContent, GlassSidebarFooter } from '@/components/liquid-glass/glass-sidebar'
import { GlassItem, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassEmptyState } from '@/components/liquid-glass/glass-empty-state'
import { PinIcon, SentIcon, StarIcon, InboxIcon, Mail01Icon, PlusSignIcon } from '@hugeicons/core-free-icons'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassStepper, GlassStepperPanel, GlassStepperNext, GlassStepperPrevious } from '@/components/liquid-glass/glass-stepper'
import { GlassPopover, GlassPopoverTrigger, GlassPopoverContent, GlassPopoverTitle, GlassPopoverClose } from '@/components/liquid-glass/glass-popover'
import { GlassDialog, GlassDialogTrigger, GlassDialogContent, GlassDialogTitle, GlassDialogClose, GlassDialogFooter } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetTrigger, GlassSheetContent, GlassSheetTitle, GlassSheetClose, GlassSheetBody } from '@/components/liquid-glass/glass-sheet'
import { GlassHoverCard, GlassHoverCardTrigger, GlassHoverCardContent } from '@/components/liquid-glass/glass-hover-card'
import { GlassTooltip, GlassTooltipTrigger, GlassTooltipContent } from '@/components/liquid-glass/glass-tooltip'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassMenu, GlassMenuTrigger, GlassMenuContent, GlassMenuItem } from '@/components/liquid-glass/glass-menu'
import { GlassDropdownMenu, GlassDropdownMenuTrigger, GlassDropdownMenuContent, GlassDropdownMenuItem } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassContextMenu, GlassContextMenuTrigger, GlassContextMenuContent } from '@/components/liquid-glass/glass-context-menu'
import { createToaster, GlassToaster } from '@/components/liquid-glass/glass-toast'
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'
import { GlassTable, GlassTableHeader, GlassTableBody, GlassTableRow, GlassTableHead, GlassTableCell } from '@/components/liquid-glass/glass-table'
import { GlassDescriptionList, GlassDescriptionItem } from '@/components/liquid-glass/glass-description-list'
import { GlassStat } from '@/components/liquid-glass/glass-stat'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassProse } from '@/components/liquid-glass/glass-typography'
import { GlassAccordion, GlassAccordionList, GlassAccordionItem, GlassAccordionTrigger, GlassAccordionContent } from '@/components/liquid-glass/glass-accordion'
import { GlassCollapsible, GlassCollapsibleTrigger, GlassCollapsibleContent } from '@/components/liquid-glass/glass-collapsible'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassResizablePanels, GlassResizablePanel, GlassResizableHandle } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassMarker, GlassMarkerAction } from '@/components/liquid-glass/glass-marker'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
import { GlassAlertAction } from '@/components/liquid-glass/glass-alert'
import { GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassNavbar, GlassNavbarBrand, GlassNavbarActions, GlassNavbarLinks, GlassNavbarLink } from '@/components/liquid-glass/glass-navbar'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassCarousel, GlassCarouselSlides, GlassCarouselItem, GlassCarouselControls, GlassCarouselIndicators, GlassCarouselNext, GlassCarouselPrevious } from '@/components/liquid-glass/glass-carousel'
import { GlassQrCode } from '@/components/liquid-glass/glass-qr-code'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassTopLoadingBar } from '@/components/liquid-glass/glass-top-loading-bar'
import DNavigationMenu from '../../src/docs/demos/glass-navigation-menu-basic'
import DTableOfContents from '../../src/docs/demos/glass-table-of-contents-basic'
import DCommand from '../../src/docs/demos/glass-command-basic'
import DImageCropper from '../../src/docs/demos/glass-image-cropper-basic'
import DEmojiPicker from '../../src/docs/demos/glass-emoji-picker-basic'
import DDateReel from '../../src/docs/demos/glass-date-reel-basic'
import DEventCalendar from '../../src/docs/demos/glass-event-calendar-basic'
import DLightbox from '../../src/docs/demos/glass-lightbox-basic'
import DTour from '../../src/docs/demos/glass-tour-basic'
import DDataTable from '../../src/docs/demos/glass-data-table-basic'
import DFilters from '../../src/docs/demos/glass-filters-basic'
import DTimeline from '../../src/docs/demos/glass-timeline-basic'
import DSortableList from '../../src/docs/demos/glass-sortable-list-basic'
import DKanban from '../../src/docs/demos/glass-kanban-basic'
import DChart from '../../src/docs/demos/glass-chart-basic'
import DCodeBlock from '../../src/docs/demos/glass-code-block-basic'
import DMarquee from '../../src/docs/demos/glass-marquee-basic'
import DAspectRatio from '../../src/docs/demos/glass-aspect-ratio-basic'
import DCompareSlider from '../../src/docs/demos/glass-compare-slider-basic'
import DSweep from '../../src/docs/demos/glass-sweep-basic'
import DVideoPlayer from '../../src/docs/demos/glass-video-player-basic'
import DMessageScroller from '../../src/docs/demos/glass-message-scroller-basic'
import DQuestionnaire from '../../src/docs/demos/glass-questionnaire-basic'
import DTrace from '../../src/docs/demos/glass-trace-basic'
import DCarousel from '../../src/docs/demos/glass-carousel-basic'
import DTabBar from '../../src/docs/demos/glass-tab-bar-basic'
import DActionBar from '../../src/docs/demos/glass-action-bar-basic'
import DTopLoadingBar from '../../src/docs/demos/glass-top-loading-bar-basic'
import DQrCode from '../../src/docs/demos/glass-qr-code-basic'
const I = (i, p) => <HugeiconsIcon icon={i} {...p} />
const O = ['Lisbon', 'Porto', 'Tbilisi', 'Kobe'].map((x) => ({ value: x.toLowerCase(), label: x }))
const wf = 'w-full'
// mode: full | empty
const FIELDS = (full, x = {}) => [
  ['Input', <GlassInput {...x} placeholder="Placeholder" defaultValue={full ? 'Lisbon' : undefined} className={wf} />],
  ['InputGroup', <GlassInputGroup className={wf} {...x}><GlassInputGroupText>https</GlassInputGroupText><GlassInputGroupInput placeholder="Placeholder" defaultValue={full ? 'Lisbon' : undefined} /></GlassInputGroup>],
  ['Textarea', <GlassTextarea {...x} rows={1} placeholder="Placeholder" defaultValue={full ? 'Lisbon' : undefined} className={wf} />],
  ['Select', <GlassSelect {...x} label="Town" placeholder="Placeholder" options={O} defaultValue={full ? 'lisbon' : undefined} className={wf} />],
  ['NativeSelect', <GlassNativeSelect {...x} placeholder="Placeholder" options={O} defaultValue={full ? 'lisbon' : undefined} className={wf} />],
  ['Combobox', <GlassCombobox {...x} options={O} placeholder="Placeholder" defaultValue={full ? 'lisbon' : undefined} className={wf} />],
  ['MultiSelect', <GlassMultiSelect {...x} options={O} placeholder="Placeholder" defaultValue={full ? ['lisbon', 'porto'] : []} className={wf} />],
  ['TagsInput', <GlassTagsInput {...x} placeholder="Placeholder" defaultValue={full ? ['lisbon', 'porto'] : []} className={wf} />],
  ['NumberInput', <GlassNumberInput {...x} defaultValue={full ? 12 : undefined} placeholder="0" className={wf} />],
  ['PasswordInput', <GlassPasswordInput {...x} placeholder="Placeholder" defaultValue={full ? 'Lisbon' : undefined} className={wf} />],
  ['PhoneInput', <GlassPhoneInput {...x} defaultCountry="GE" defaultValue={full ? '+995555123456' : undefined} className={wf} />],
  ['OTP', <GlassOtpInput {...x} length={5} defaultValue={full ? '48219' : undefined} />],
  ['DatePicker', <GlassDatePicker {...x} defaultValue={full ? '2026-10-12' : undefined} className={wf} />],
  ['DateRange', <GlassDateRangePicker {...x} defaultValue={full ? ['2026-10-06', '2026-10-12'] : undefined} className={wf} />],
  ['TimePicker', <GlassTimePicker {...x} defaultValue={full ? '14:30' : undefined} className={wf} />],
  ['ColorPicker', <GlassColorPicker {...x} defaultValue="#6155f5" className={wf} />],
  ['Search', <GlassSearch label="Search" placeholder="Placeholder" layers={[]} className={wf} />],
  ['SignaturePad', <GlassSignaturePad {...x} aria-label="Sig" className="w-full h-28" />],
  ['FileUpload', <GlassFileUpload {...x} hint="PDF up to 2 MB" className={wf} />],
  ['RichText', <GlassRichTextEditor {...x} aria-label="Plan" placeholder="Placeholder" />],
  ['Prompt', <GlassPromptInput {...x} placeholder="Placeholder" defaultValue={full ? 'Lisbon' : undefined} />],
]
const BLUE = 'bg-[#0088ff] text-white dark:bg-[#0091ff]'
const never = () => new Promise(() => {})
const Tabs = ({ size, disabled }) => { const [v, s] = React.useState('a'); return <GlassTabs size={size} aria-label="t" value={v} onValueChange={s} options={[{ value: 'a', label: 'Continue', disabled }, { value: 'b', label: 'Back', disabled }]} /> }
const opts = [{ value: 'a', label: 'Inbox', icon: I(InboxIcon) }, { value: 'b', label: 'Mail', icon: I(Mail01Icon) }, { value: 'c', label: 'Off', icon: I(SentIcon), disabled: true }]
const rows3 = [{ value: 'a', label: 'Inbox', icon: I(InboxIcon), trailing: 3 }, { value: 'b', label: 'Mail', icon: I(Mail01Icon) }, { value: 'c', label: 'Off', icon: I(SentIcon), disabled: true }]
const SB = () => <GlassSidebar aria-label="s" className="w-full"><GlassSidebarContent><GlassSidebarGroup><GlassSidebarMenu>{rows3.map((r, i) => <GlassSidebarMenuItem key={r.value}><GlassSidebarMenuButton current={!i}>{r.icon}{r.label}</GlassSidebarMenuButton></GlassSidebarMenuItem>)}</GlassSidebarMenu></GlassSidebarGroup></GlassSidebarContent></GlassSidebar>
const WAV = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassTrace } from '@/components/liquid-glass/glass-trace'
const toaster = createToaster()
const P3 = ['Ana Beridze', 'Kofi Mensah', 'Yuki Tanaka', 'Mateo Silva']
const MI = () => [<GlassMenuItem key="a">Rename</GlassMenuItem>, <GlassMenuItem key="b">Share</GlassMenuItem>]
const TBL = () => <GlassTable aria-label="Bookings"><GlassTableHeader><GlassTableRow><GlassTableHead>Guest</GlassTableHead><GlassTableHead numeric>Nights</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody><GlassTableRow><GlassTableCell>Ana Beridze</GlassTableCell><GlassTableCell numeric>3</GlassTableCell></GlassTableRow><GlassTableRow><GlassTableCell>Kofi Mensah</GlassTableCell><GlassTableCell numeric>5</GlassTableCell></GlassTableRow></GlassTableBody></GlassTable>
const STEP = ['Cart', 'Address', 'Pay'].map((x) => ({ value: x, label: x }))
const F = Object.fromEntries(FIELDS(true, { 'aria-label': 'Name' }))
/** Every page of kinds.ts, in its order: [slug, element, kind of size: s fits in a row, m a block of a column, l is large] */
export const THINGS = [
  ['button', <span className="flex flex-wrap gap-2"><GlassButton size="sm">Continue</GlassButton><GlassButton size="sm" material="tinted" className={BLUE}>Save</GlassButton><GlassSoftButton>Soft</GlassSoftButton></span>, 's'],
  ['action-button', <GlassActionButton size="sm" onAction={never} pendingLabel="Sending">Send</GlassActionButton>, 's'],
  ['slide-to-confirm', <GlassSlideToConfirm>Slide to pay</GlassSlideToConfirm>, 'm'],
  ['button-group', <GlassButtonGroup size="sm" aria-label="a"><GlassButtonGroupItem>Day</GlassButtonGroupItem><GlassButtonGroupItem>Week</GlassButtonGroupItem></GlassButtonGroup>, 's'],
  ['toggle', <span className="flex gap-2"><GlassToggle size="sm" defaultPressed icon={I(PinIcon)}>Pin</GlassToggle><GlassToggle size="sm" icon={I(StarIcon)}>Star</GlassToggle></span>, 's'],
  ['toggle-group', <GlassToggleGroup size="sm" aria-label="t" defaultValue="a"><GlassToggleGroupItem value="a">List</GlassToggleGroupItem><GlassToggleGroupItem value="b">Board</GlassToggleGroupItem></GlassToggleGroup>, 's'],
  ['split-button', <GlassSplitButton size="sm" aria-label="s" onAction={() => {}} actions={[{ value: 'a', label: 'Publish' }, { value: 'b', label: 'Schedule' }]} />, 's'],
  ['copy-button', <span className="flex gap-2"><GlassCopyButton size="sm" value="x" label="Copy link" /><GlassCopyButton variant="soft" size="sm" iconOnly value="x" label="Copy" /></span>, 's'],
  ['floating-action-button', <GlassFloatingActionButton label="New" icon={I(PlusSignIcon)} className="static!" />, 's'],
  ['toolbar', <GlassToolbar size="sm" aria-label="tb"><GlassToolbarButton label="Pin" icon={I(PinIcon)} /><GlassToolbarToggle label="Star" defaultPressed icon={I(StarIcon)} /></GlassToolbar>, 's'],
  ['action-bar', <DActionBar />, 'l'],
  ['navbar', <GlassNavbar skipTo="#x"><GlassNavbarBrand href="#x">Wayfare</GlassNavbarBrand><GlassNavbarLinks aria-label="W"><GlassNavbarLink href="#x" current>Trips</GlassNavbarLink></GlassNavbarLinks></GlassNavbar>, 'l'],
  ['navigation-menu', <DNavigationMenu />, 'l'],
  ['sidebar', <GlassSidebarProvider storageKey="a"><SB /></GlassSidebarProvider>, 'm'],
  ['tab-bar', <GlassTabBar aria-label="Music" items={opts.slice(0, 2)} />, 'l'],
  ['tabs', <Tabs size="md" />, 's'],
  ['breadcrumb', <GlassBreadcrumb><GlassBreadcrumbItem href="#a">Trips</GlassBreadcrumbItem><GlassBreadcrumbItem href="#b">Kazbegi</GlassBreadcrumbItem><GlassBreadcrumbItem>Gergeti</GlassBreadcrumbItem></GlassBreadcrumb>, 's'],
  ['table-of-contents', <DTableOfContents />, 'l'],
  ['pagination', <GlassPagination size="sm" pages={5} defaultPage={2} />, 's'],
  ['stepper', <GlassStepper aria-label="Checkout" steps={STEP} defaultValue="Address" />, 'm'],
  ['command', <DCommand />, 'l'],
  ['search', F.Search, 'm'],
  ['form', <GlassForm onSubmit={never}><GlassField><GlassFieldLabel>Name</GlassFieldLabel><GlassInput className="w-full" placeholder="Ana" required /></GlassField><GlassFormSubmit>Join</GlassFormSubmit></GlassForm>, 'm'],
  ['field', <GlassField invalid><GlassFieldLabel>Name</GlassFieldLabel><GlassInput className="w-full" defaultValue="Ana" /><GlassFieldError match>Not this one.</GlassFieldError></GlassField>, 'm'],
  ['input', F.Input, 'm'], ['input-group', F.InputGroup, 'm'], ['textarea', F.Textarea, 'm'], ['number-input', F.NumberInput, 'm'], ['password-input', F.PasswordInput, 'm'], ['phone-input', F.PhoneInput, 'm'],
  ['otp-input', F.OTP, 'm'], ['tags-input', F.TagsInput, 'm'], ['editable-text', <GlassEditableText label="Name" defaultValue="Yuki Tanaka" />, 's'], ['rich-text-editor', F.RichText, 'm'], ['file-upload', F.FileUpload, 'm'],
  ['image-cropper', <DImageCropper />, 'l'], ['signature-pad', F.SignaturePad, 'm'],
  ['switch', <Switch label="Notify" checked />, 's'], ['checkbox', <Checkbox label="Remember" checked />, 's'],
  ['radio-group', <RadioGroup label="Plan" value="a" options={[{ value: 'a', label: 'Free' }, { value: 'b', label: 'Pro' }]} />, 's'],
  ['choice-card', <GlassChoiceCardGroup aria-label="c" defaultValue="a"><GlassChoiceCard value="a" title="Standard" description="Friday" /><GlassChoiceCard value="b" title="Express" description="Today" /></GlassChoiceCardGroup>, 'm'],
  ['select', F.Select, 'm'], ['native-select', F.NativeSelect, 'm'], ['combobox', F.Combobox, 'm'], ['multi-select', F.MultiSelect, 'm'],
  ['listbox', <GlassListbox aria-label="l" options={opts} defaultValue="a" className="w-full" />, 'm'], ['tree-view', <GlassTreeView aria-label="t" items={opts} defaultValue="a" className="w-full" />, 'm'],
  ['slider', <RangeSlider label="Bright" value={40} />, 'm'], ['knob', <GlassKnob aria-label="k" defaultValue={40} />, 's'], ['color-picker', F.ColorPicker, 'm'], ['rating', <GlassRating aria-label="r" defaultValue={3} />, 's'], ['emoji-picker', <DEmojiPicker />, 'l'],
  ['calendar', <GlassCalendar defaultValue="2026-10-12" today="2026-10-14" />, 'l'], ['date-picker', F.DatePicker, 'm'], ['date-range-picker', F.DateRange, 'm'], ['time-picker', F.TimePicker, 'm'], ['date-reel', <DDateReel />, 'l'], ['event-calendar', <DEventCalendar />, 'l'],
  ['dropdown-menu', <GlassDropdownMenu><GlassDropdownMenuTrigger>Options</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem>Rename</GlassDropdownMenuItem><GlassDropdownMenuItem>Share</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>, 's'],
  ['menu', <GlassMenu><GlassMenuTrigger>More</GlassMenuTrigger><GlassMenuContent>{MI()}</GlassMenuContent></GlassMenu>, 's'],
  ['context-menu', <GlassContextMenu><GlassContextMenuTrigger role="group" tabIndex={0} aria-label="Pic" className="h-16 w-full rounded-[14px] bg-sky-300">x</GlassContextMenuTrigger><GlassContextMenuContent>{MI()}</GlassContextMenuContent></GlassContextMenu>, 'm'],
  ['menubar', <GlassMenubar size="sm" aria-label="mb"><GlassMenubarMenu><GlassMenubarTrigger>File</GlassMenubarTrigger><GlassMenubarContent>{MI()}</GlassMenubarContent></GlassMenubarMenu><GlassMenubarMenu><GlassMenubarTrigger>Edit</GlassMenubarTrigger><GlassMenubarContent>{MI()}</GlassMenubarContent></GlassMenubarMenu></GlassMenubar>, 's'],
  ['popover', <GlassPopover><GlassPopoverTrigger>Remind me</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Remind me</GlassPopoverTitle><GlassPopoverClose>Tomorrow</GlassPopoverClose></GlassPopoverContent></GlassPopover>, 's'],
  ['tooltip', <GlassTooltip><GlassTooltipTrigger size="sm">Hover</GlassTooltipTrigger><GlassTooltipContent>A tip</GlassTooltipContent></GlassTooltip>, 's'],
  ['hover-card', <GlassHoverCard><p>With <GlassHoverCardTrigger href="#ana">Ana</GlassHoverCardTrigger>.</p><GlassHoverCardContent><p>Guide in Kazbegi</p></GlassHoverCardContent></GlassHoverCard>, 's'],
  ['popconfirm', <GlassPopconfirm size="sm" title="Send it?" description="At once." confirmLabel="Send" onConfirm={() => {}}>Send all</GlassPopconfirm>, 's'],
  ['dialog', <GlassDialog><GlassDialogTrigger size="sm">Rename</GlassDialogTrigger><GlassDialogContent><GlassDialogTitle>Rename Board</GlassDialogTitle><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>, 's'],
  ['sheet', <GlassSheet><GlassSheetTrigger size="sm">Share</GlassSheetTrigger><GlassSheetContent><GlassSheetTitle>Share Board</GlassSheetTitle><GlassSheetClose>Cancel</GlassSheetClose></GlassSheetContent></GlassSheet>, 's'],
  ['floating-window', <div className="relative h-44 w-full"><GlassFloatingWindow inline title="Shape" corner="top-end" width={220}><RangeSlider label="Size" value={40} size="sm" /></GlassFloatingWindow></div>, 'm'],
  ['lightbox', <DLightbox />, 'm'], ['tour', <DTour />, 'l'],
  ['toast', <><GlassButton size="sm" onClick={() => toaster('Moved', { description: 'To the archive', action: { label: 'Undo' } })}>Notify</GlassButton></>, 's'],
  ['alert', <GlassAlert tone="orange" title="Cancelled" actions={<GlassAlertAction>Move</GlassAlertAction>}>Snow on the pass.</GlassAlert>, 'm'],
  ['banner', <GlassBanner action={<GlassBannerAction>Timetable</GlassBannerAction>} dismissible>Night trains are back</GlassBanner>, 'm'],
  ['empty-state', <GlassEmptyState title="No trips yet" actions={<GlassEmptyStateAction>Plan a trip</GlassEmptyStateAction>}>The ones you plan stand here.</GlassEmptyState>, 'm'],
  ['progress', <Progress label="Uploading" value={40} />, 'm'], ['progress-circle', <GlassProgressCircle value={40} aria-label="p" />, 's'], ['top-loading-bar', <DTopLoadingBar />, 'l'], ['spinner', <GlassSpinner />, 's'], ['skeleton', <GlassSkeleton className="h-10 w-full" />, 'm'],
  ['status-dot', <GlassStatusDot tone="green" label="Online" pulse />, 's'], ['badge', <GlassBadge className="bg-orange-600">New</GlassBadge>, 's'],
  ['table', <TBL />, 'm'], ['data-table', <DDataTable />, 'l'], ['filters', <DFilters />, 'l'],
  ['item', <GlassItemGroup aria-label="Files">{rows3.map((r, i) => <GlassItem key={r.value} media={r.icon} title={r.label} description="Kept here" meta="3" selected={!i} onClick={() => {}} />)}</GlassItemGroup>, 'm'],
  ['description-list', <GlassDescriptionList><GlassDescriptionItem label="Booking" copy>NX-4821</GlassDescriptionItem><GlassDescriptionItem label="Nights">3</GlassDescriptionItem></GlassDescriptionList>, 'm'],
  ['timeline', <DTimeline />, 'l'], ['sortable-list', <GlassSortableList aria-label="s" defaultItems={opts.map(({ disabled, ...o }) => o)} className="w-full" />, 'm'], ['kanban', <DKanban />, 'l'], ['chart', <DChart />, 'l'],
  ['stat', <GlassStat label="Nights booked" value={128} change={0.12} note="from last month" />, 's'], ['number-ticker', <GlassNumberTicker value={12480} />, 's'],
  ['card', <GlassCard className="w-full rounded-[20px] p-4"><p className="font-semibold">Istanbul</p><p className="opacity-70">16°</p></GlassCard>, 'm'],
  ['avatar', <span className="flex gap-2"><GlassAvatar name="Ana Beridze" status="online" /><GlassAvatar name="Mateo Silva" status="busy" /></span>, 's'],
  ['avatar-group', <GlassAvatarGroup aria-label="On this trip" total={12}>{P3.map((n) => <GlassAvatar key={n} name={n} />)}</GlassAvatarGroup>, 's'],
  ['chip', <span className="flex flex-wrap gap-2"><GlassChip size="sm" tone="green" dot>Paid</GlassChip><GlassChip size="sm" defaultPressed>Mine</GlassChip><GlassChip size="sm" onClick={() => {}}>All</GlassChip><GlassChip size="sm" tone="orange">Late</GlassChip></span>, 's'],
  ['kbd', <GlassKbd keys="mod+k" />, 's'], ['separator', <div className="w-full"><p>Above</p><GlassSeparator className="my-2" /><p>Below</p></div>, 'm'],
  ['typography', <GlassProse><p>The road ends in <strong>Mestia</strong>, see <a href="#x">the map</a> and <code>a.gpx</code>.</p><blockquote><p>A guest.</p></blockquote></GlassProse>, 'm'],
  ['code-block', <DCodeBlock />, 'l'], ['qr-code', <GlassQrCode value="https://tide.app" label="QR" className="w-28" />, 's'], ['marquee', <DMarquee />, 'm'],
  ['accordion', <GlassAccordion className="w-full"><GlassAccordionList aria-label="Q">{['One', 'Two'].map((x) => <GlassAccordionItem key={x} value={x}><GlassAccordionTrigger>{x}</GlassAccordionTrigger><GlassAccordionContent><p>Words here</p></GlassAccordionContent></GlassAccordionItem>)}</GlassAccordionList></GlassAccordion>, 'm'],
  ['collapsible', <GlassCollapsible defaultOpen className="w-full"><GlassCollapsibleTrigger>Costs</GlassCollapsibleTrigger><GlassCollapsibleContent>Room and boat</GlassCollapsibleContent></GlassCollapsible>, 'm'],
  ['scroll-area', <GlassScrollArea aria-label="Words" className="h-24 w-full">{P3.concat(P3).map((x, i) => <p key={i} className="py-1">{x}</p>)}</GlassScrollArea>, 'm'],
  ['resizable-panels', <GlassPanel className="h-28 w-full"><GlassResizablePanels><GlassResizablePanel defaultSize={40}><p className="p-3">Left</p></GlassResizablePanel><GlassResizableHandle /><GlassResizablePanel><p className="p-3">Right</p></GlassResizablePanel></GlassResizablePanels></GlassPanel>, 'm'],
  ['aspect-ratio', <DAspectRatio />, 'm'], ['compare-slider', <DCompareSlider />, 'm'], ['sweep', <DSweep />, 'm'],
  ['video-player', <DVideoPlayer />, 'm'], ['audio-player', <GlassAudioPlayer src={WAV} label="Voice note" />, 'm'], ['voice-input', <GlassVoiceInput size="sm" />, 's'], ['message-scroller', <DMessageScroller />, 'l'],
  ['message', <div className="w-full"><GlassMessage name="Mei Chen" time="9:12" avatar={<GlassAvatar name="Mei Chen" aria-hidden />} reactions={[{ emoji: '👍', count: 2, mine: true }]} onReact={() => {}}>Is the boat free?</GlassMessage><GlassMessage from="me" status="read">Take it, please.</GlassMessage></div>, 'm'],
  ['marker', <div className="w-full"><GlassMarker>Today</GlassMarker><GlassMarker tone="blue">2 new messages</GlassMarker><GlassMarker variant="plain" action={<GlassMarkerAction>Say hello</GlassMarkerAction>}>Aylin joined</GlassMarker></div>, 'm'],
  ['attachment', <GlassAttachmentGroup aria-label="Files"><GlassAttachment file={{ name: 'route.pdf', size: 20480, type: 'application/pdf' }} onRemove={() => {}} /><GlassAttachment file={{ name: 'hut.png', size: 90000, type: 'image/png' }} onRemove={() => {}} /></GlassAttachmentGroup>, 'm'],
  ['prompt-input', F.Prompt, 'm'], ['questionnaire', <DQuestionnaire />, 'l'], ['trace', <DTrace />, 'm'],
]

export { GlassTimeline, GlassTrace, GlassSidebarGroupLabel, GlassSidebarGroupContent, GlassSidebarFooter, GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionList, GlassAccordionTrigger, GlassActionButton, GlassAlert, GlassAlertAction, GlassAttachment, GlassAttachmentGroup, GlassAudioPlayer, GlassAvatar, GlassAvatarGroup, GlassBadge, GlassBanner, GlassBannerAction, GlassBreadcrumb, GlassBreadcrumbItem, GlassButton, GlassButtonGroup, GlassButtonGroupItem, GlassCalendar, GlassCard, GlassCarousel, GlassCarouselControls, GlassCarouselIndicators, GlassCarouselItem, GlassCarouselNext, GlassCarouselPrevious, GlassCarouselSlides, GlassChip, GlassChoiceCard, GlassChoiceCardGroup, GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger, GlassColorPicker, GlassCombobox, GlassContextMenu, GlassContextMenuContent, GlassContextMenuTrigger, GlassCopyButton, GlassDatePicker, GlassDateRangePicker, GlassDescriptionItem, GlassDescriptionList, GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger, GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuTrigger, GlassEditableText, GlassEmptyState, GlassEmptyStateAction, GlassEventCalendar, GlassField, GlassFieldError, GlassFieldLabel, GlassFileUpload, GlassFloatingActionButton, GlassFloatingWindow, GlassForm, GlassFormSubmit, GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger, GlassInput, GlassInputGroup, GlassInputGroupInput, GlassInputGroupText, GlassItem, GlassItemGroup, GlassKanban, GlassKbd, GlassKnob, GlassListbox, GlassMarker, GlassMarkerAction, GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger, GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger, GlassMessage, GlassMultiSelect, GlassNativeSelect, GlassNavbar, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks, GlassNumberInput, GlassNumberTicker, GlassOtpInput, GlassPagination, GlassPanel, GlassPasswordInput, GlassPhoneInput, GlassPopconfirm, GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger, GlassProgressCircle, GlassPromptInput, GlassProse, GlassQrCode, GlassRating, GlassResizableHandle, GlassResizablePanel, GlassResizablePanels, GlassRichTextEditor, GlassScrollArea, GlassSearch, GlassSelect, GlassSeparator, GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetTitle, GlassSheetTrigger, GlassSidebar, GlassSidebarContent, GlassSidebarGroup, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider, GlassSignaturePad, GlassSkeleton, GlassSlideToConfirm, GlassSoftButton, GlassSortableList, GlassSpinner, GlassSplitButton, GlassStat, GlassStatusDot, GlassStepper, GlassStepperNext, GlassStepperPanel, GlassStepperPrevious, GlassTabBar, GlassTable, GlassTableBody, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow, GlassTabs, GlassTagsInput, GlassTextarea, GlassTimePicker, GlassToaster, GlassToggle, GlassToggleGroup, GlassToggleGroupItem, GlassToolbar, GlassToolbarButton, GlassToolbarToggle, GlassTooltip, GlassTooltipContent, GlassTooltipTrigger, GlassTopLoadingBar, GlassTreeView, GlassVoiceInput, Switch, Checkbox, toaster, I, PinIcon }
export { DCompareSlider }
export { RangeSlider }
