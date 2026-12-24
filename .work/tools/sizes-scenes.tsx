// @ts-nocheck
import * as React from 'react'
import { toast } from '@/components/liquid-glass/glass-toast'
import { Checkbox } from '@/components/liquid-glass/controls/Checkbox'
import { Progress } from '@/components/liquid-glass/controls/Progress'
import { RadioGroup } from '@/components/liquid-glass/controls/RadioGroup'
import { RangeSlider } from '@/components/liquid-glass/controls/RangeSlider'
import { Switch } from '@/components/liquid-glass/controls/Switch'
import { GlassAccordion, GlassAccordionContent, GlassAccordionItem, GlassAccordionList, GlassAccordionTrigger } from '@/components/liquid-glass/glass-accordion'
import { GlassActionButton } from '@/components/liquid-glass/glass-action-button'
import { GlassAlert, GlassAlertAction } from '@/components/liquid-glass/glass-alert'
import { GlassAspectRatio, GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { GlassBanner, GlassBannerAction } from '@/components/liquid-glass/glass-banner'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator } from '@/components/liquid-glass/glass-button-group'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassBarChart, GlassDonutChart, GlassLineChart, GlassSparkline } from '@/components/liquid-glass/glass-chart'
import { GlassChip } from '@/components/liquid-glass/glass-chip'
import { GlassChoiceCard, GlassChoiceCardGroup } from '@/components/liquid-glass/glass-choice-card'
import { GlassCodeBlock } from '@/components/liquid-glass/glass-code-block'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger, GlassReadMore } from '@/components/liquid-glass/glass-collapsible'
import { GlassColorPanel, GlassColorPicker } from '@/components/liquid-glass/glass-color-picker'
import { GlassCombobox } from '@/components/liquid-glass/glass-combobox'
import { GlassCommand, GlassCommandDialog } from '@/components/liquid-glass/glass-command'
import { GlassCompareSlider } from '@/components/liquid-glass/glass-compare-slider'
import { GlassCopyButton } from '@/components/liquid-glass/glass-copy-button'
import { GlassDataTable } from '@/components/liquid-glass/glass-data-table'
import { GlassDatePicker } from '@/components/liquid-glass/glass-date-picker'
import { GlassDateRangePicker } from '@/components/liquid-glass/glass-date-range-picker'
import { GlassDateReel } from '@/components/liquid-glass/glass-date-reel'
import { GlassDescriptionItem, GlassDescriptionList } from '@/components/liquid-glass/glass-description-list'
import { GlassDialog, GlassDialogClose, GlassDialogContent, GlassDialogDescription, GlassDialogFooter, GlassDialogTitle, GlassDialogTrigger } from '@/components/liquid-glass/glass-dialog'
import { GlassDropdownMenu, GlassDropdownMenuContent, GlassDropdownMenuItem, GlassDropdownMenuSeparator, GlassDropdownMenuTrigger } from '@/components/liquid-glass/glass-dropdown-menu'
import { GlassEditableText } from '@/components/liquid-glass/glass-editable-text'
import { GlassEmojiPanel, GlassEmojiPicker, GlassReactionBar } from '@/components/liquid-glass/glass-emoji-picker'
import { GlassEmptyState, GlassEmptyStateAction } from '@/components/liquid-glass/glass-empty-state'
import { GlassEventCalendar } from '@/components/liquid-glass/glass-event-calendar'
import { GlassFileUpload } from '@/components/liquid-glass/glass-file-upload'
import { GlassFilters } from '@/components/liquid-glass/glass-filters'
import { GlassFloatingWindow } from '@/components/liquid-glass/glass-floating-window'
import { GlassHoverCard, GlassHoverCardContent, GlassHoverCardTrigger } from '@/components/liquid-glass/glass-hover-card'
import { GlassImageCropper } from '@/components/liquid-glass/glass-image-cropper'
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupInput, GlassInputGroupText } from '@/components/liquid-glass/glass-input-group'
import { GlassInput } from '@/components/liquid-glass/glass-input'
import { GlassItem, GlassItemAction, GlassItemGroup } from '@/components/liquid-glass/glass-item'
import { GlassKanban } from '@/components/liquid-glass/glass-kanban'
import { GlassKbd } from '@/components/liquid-glass/glass-kbd'
import { GlassKnob } from '@/components/liquid-glass/glass-knob'
import { GlassLightbox, GlassLightboxImage } from '@/components/liquid-glass/glass-lightbox'
import { GlassListbox } from '@/components/liquid-glass/glass-listbox'
import { GlassMarker } from '@/components/liquid-glass/glass-marker'
import { GlassMarquee } from '@/components/liquid-glass/glass-marquee'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuTrigger } from '@/components/liquid-glass/glass-menu'
import { GlassMenubar, GlassMenubarContent, GlassMenubarMenu, GlassMenubarTrigger } from '@/components/liquid-glass/glass-menubar'
import { GlassMessageScroller } from '@/components/liquid-glass/glass-message-scroller'
import { GlassMessage } from '@/components/liquid-glass/glass-message'
import { GlassMultiSelect } from '@/components/liquid-glass/glass-multi-select'
import { GlassNativeSelect } from '@/components/liquid-glass/glass-native-select'
import { GlassNavbar, GlassNavbarAction, GlassNavbarActions, GlassNavbarBrand, GlassNavbarLink, GlassNavbarLinks } from '@/components/liquid-glass/glass-navbar'
import { GlassNavigationMenu, GlassNavigationMenuContent, GlassNavigationMenuItem, GlassNavigationMenuLink, GlassNavigationMenuTrigger } from '@/components/liquid-glass/glass-navigation-menu'
import { GlassNumberInput } from '@/components/liquid-glass/glass-number-input'
import { GlassNumberTicker } from '@/components/liquid-glass/glass-number-ticker'
import { GlassOtpInput } from '@/components/liquid-glass/glass-otp-input'
import { GlassPagination } from '@/components/liquid-glass/glass-pagination'
import { GlassPanel } from '@/components/liquid-glass/glass-panel'
import { GlassPasswordInput } from '@/components/liquid-glass/glass-password-input'
import { GlassPhoneInput } from '@/components/liquid-glass/glass-phone-input'
import { GlassPopconfirm } from '@/components/liquid-glass/glass-popconfirm'
import { GlassPopover, GlassPopoverClose, GlassPopoverContent, GlassPopoverTitle, GlassPopoverTrigger } from '@/components/liquid-glass/glass-popover'
import { GlassProgressCircle } from '@/components/liquid-glass/glass-progress-circle'
import { GlassPromptInput, GlassPromptSuggestions, GlassPromptTool } from '@/components/liquid-glass/glass-prompt-input'
import { GlassQrCode } from '@/components/liquid-glass/glass-qr-code'
import { GlassQuestionnaire } from '@/components/liquid-glass/glass-questionnaire'
import { GlassRating } from '@/components/liquid-glass/glass-rating'
import { GlassResizableHandle, GlassResizablePanel, GlassResizablePanels } from '@/components/liquid-glass/glass-resizable-panels'
import { GlassRichTextEditor } from '@/components/liquid-glass/glass-rich-text-editor'
import { GlassScrollArea } from '@/components/liquid-glass/glass-scroll-area'
import { GlassSearch } from '@/components/liquid-glass/glass-search'
import { GlassSelect } from '@/components/liquid-glass/glass-select'
import { GlassSeparator } from '@/components/liquid-glass/glass-separator'
import { GlassSheet, GlassSheetBody, GlassSheetClose, GlassSheetContent, GlassSheetFooter, GlassSheetTitle, GlassSheetTrigger } from '@/components/liquid-glass/glass-sheet'
import { GlassSidebar, GlassSidebarContent, GlassSidebarGroup, GlassSidebarGroupContent, GlassSidebarGroupLabel, GlassSidebarMenu, GlassSidebarMenuButton, GlassSidebarMenuItem, GlassSidebarProvider } from '@/components/liquid-glass/glass-sidebar'
import { GlassSignaturePad } from '@/components/liquid-glass/glass-signature-pad'
import { GlassSkeleton } from '@/components/liquid-glass/glass-skeleton'
import { GlassSlideToConfirm } from '@/components/liquid-glass/glass-slide-to-confirm'
import { GlassSoftButton } from '@/components/liquid-glass/glass-soft-button'
import { GlassSortableList } from '@/components/liquid-glass/glass-sortable-list'
import { GlassSpinner } from '@/components/liquid-glass/glass-spinner'
import { GlassSplitButton } from '@/components/liquid-glass/glass-split-button'
import { GlassStat, GlassStatGroup } from '@/components/liquid-glass/glass-stat'
import { GlassStatusDot } from '@/components/liquid-glass/glass-status-dot'
import { GlassStepper } from '@/components/liquid-glass/glass-stepper'
import { GlassTabBar } from '@/components/liquid-glass/glass-tab-bar'
import { GlassTable, GlassTableBody, GlassTableCaption, GlassTableCell, GlassTableHead, GlassTableHeader, GlassTableRow } from '@/components/liquid-glass/glass-table'
import { GlassTabs } from '@/components/liquid-glass/glass-tabs'
import { GlassTagsInput } from '@/components/liquid-glass/glass-tags-input'
import { GlassTextarea } from '@/components/liquid-glass/glass-textarea'
import { GlassTimePicker } from '@/components/liquid-glass/glass-time-picker'
import { GlassTimeline } from '@/components/liquid-glass/glass-timeline'
import { GlassToggleGroup, GlassToggleGroupItem } from '@/components/liquid-glass/glass-toggle-group'
import { GlassToggle } from '@/components/liquid-glass/glass-toggle'
import { GlassToolbar, GlassToolbarButton, GlassToolbarSelect, GlassToolbarToggle } from '@/components/liquid-glass/glass-toolbar'
import { GlassTooltip, GlassTooltipContent, GlassTooltipTrigger } from '@/components/liquid-glass/glass-tooltip'
import { GlassTour } from '@/components/liquid-glass/glass-tour'
import { GlassTrace } from '@/components/liquid-glass/glass-trace'
import { GlassTreeView } from '@/components/liquid-glass/glass-tree-view'
import { GlassBlockquote, GlassHeading, GlassLink, GlassProse, GlassText } from '@/components/liquid-glass/glass-typography'
import { GlassVideoPlayer } from '@/components/liquid-glass/glass-video-player'
import { GlassVoiceInput } from '@/components/liquid-glass/glass-voice-input'
import { GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'
import { GlassActionBar } from '@/components/liquid-glass/glass-action-bar'
import { GlassField, GlassFieldLabel, GlassFieldset, GlassFieldsetLegend, GlassFieldHint, GlassFieldRow } from '@/components/liquid-glass/glass-field'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
import { GlassCarousel, GlassCarouselControls, GlassCarouselItem, GlassCarouselSlides } from '@/components/liquid-glass/glass-carousel'
import { GlassFloatingActionButton } from '@/components/liquid-glass/glass-floating-action-button'
import { GlassAreaChart } from '@/components/liquid-glass/glass-chart'
import { GlassMessageAction } from '@/components/liquid-glass/glass-message'
import { GlassInputGroupTextarea } from '@/components/liquid-glass/glass-input-group'
const { useState } = React
const I = (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4 shrink-0" {...p}><path d="M12 3v18M3 12h18" /><circle cx="12" cy="12" r="8" /></svg>
const i = <I />
const O = [{ value: 'a', label: 'Lisbon', icon: i }, { value: 'b', label: 'Oslo', icon: i }, { value: 'c', label: 'Tbilisi, by the river', icon: i, disabled: true }]
const Oc = [{ value: 'a', label: 'Lisbon', description: 'LIS, Humberto Delgado' }, { value: 'b', label: 'Oslo', description: 'OSL' }, { value: 'c', label: 'Tbilisi' }]
const PIC = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><rect width="900" height="600" fill="#f6b38b"/><circle cx="620" cy="220" r="110" fill="#e24"/><rect y="420" width="900" height="180" fill="#168"/></svg>')
const PIC2 = PIC.replace('f6b38b', 'b3d8f6')
const Img = (p) => <img src={PIC} alt="Bay" className="size-full object-cover" {...p} />
const data = [{ month: '2026-01-01', lisbon: 212, porto: 148 }, { month: '2026-02-01', lisbon: 268, porto: 120 }, { month: '2026-03-01', lisbon: 241, porto: 190 }]
const rowsD = [{ id: '1', customer: 'Ana Beridze', total: 120, status: 'paid' }, { id: '2', customer: 'Kwame Mensah', total: 80, status: 'due' }, { id: '3', customer: 'Yuki Tanaka', total: 310, status: 'paid' }]
const cols = [{ accessor: 'customer', header: 'Customer', sortable: true }, { accessor: 'total', header: 'Total', align: 'end', sortable: true }]
const menu = <><GlassMenuItem>Open</GlassMenuItem><GlassMenuItem disabled>Rename</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem destructive>Delete</GlassMenuItem></>
const lorem = 'The ferry leaves at nine from the old pier, and comes back at six. Bring water, a coat and something to read; there is no shop on the island.'
const steps = [{ value: 'address', label: 'Address' }, { value: 'payment', label: 'Payment', description: 'Card or cash' }, { value: 'review', label: 'Review' }]
const tree = [{ value: 'trip', label: 'Trip to Lisbon', icon: i, children: [{ value: 'p', label: 'Packing list', icon: i }, { value: 'q', label: 'Budget', icon: i, trailing: 3 }] }, { value: 'z', label: 'Notes', icon: i }]
const ev = [{ value: 'd', label: 'Dentist', start: '2026-10-13T10:00', end: '2026-10-13T10:45', tone: 'red' }, { value: 'p', label: 'Mei is in Porto', start: '2026-10-14', end: '2026-10-16', tone: 'green' }]
const file = { size: 2400000, name: 'Map of the island.pdf' }

export const R = {
  Button: (p) => <GlassButton icon={i} {...p}>Get started</GlassButton>,
  SoftButton: (p) => <GlassSoftButton {...p}>Try again</GlassSoftButton>,
  ActionButton: (p) => <GlassActionButton onAction={() => {}} {...p}>Deploy</GlassActionButton>,
  SlideToConfirm: (p) => <GlassSlideToConfirm onConfirm={() => {}} {...p}>Slide to send</GlassSlideToConfirm>,
  ButtonGroup: (p) => <GlassButtonGroup aria-label="M" {...p}><GlassButtonGroupItem>Archive</GlassButtonGroupItem><GlassButtonGroupItem>Report</GlassButtonGroupItem><GlassButtonGroupSeparator /><GlassButtonGroupItem aria-label="More">{i}</GlassButtonGroupItem></GlassButtonGroup>,
  Toggle: (p) => <GlassToggle defaultPressed icon={i} {...p}>Pin</GlassToggle>,
  ToggleGroup: (p) => <GlassToggleGroup aria-label="Align" defaultValue="left" {...p}><GlassToggleGroupItem value="left">Left</GlassToggleGroupItem><GlassToggleGroupItem value="c">Centre</GlassToggleGroupItem></GlassToggleGroup>,
  SplitButton: (p) => <GlassSplitButton aria-label="Send" actions={[{ value: 'now', label: 'Send', icon: i }, { value: 'm', label: 'Send tomorrow', icon: i }]} onAction={() => {}} {...p} />,
  CopyButton: (p) => <GlassCopyButton value="x" label="Copy link" {...p} />,
  CopyText: (p) => <p>Your booking is <GlassCopyButton variant="text" value="NX-4821" {...p} />.</p>,
  Toolbar: (p) => <GlassToolbar aria-label="Text" {...p}><GlassToolbarButton label="Undo" icon={i} /><GlassToolbarToggle label="Bold" icon={i} defaultPressed /><GlassToolbarSelect label="Style" options={O} defaultValue="a" /></GlassToolbar>,
  Navbar: (p) => <div className="relative w-full"><GlassNavbar {...p}><GlassNavbarBrand href="#">{i} Wayfare</GlassNavbarBrand><GlassNavbarLinks><GlassNavbarLink href="#a" current>Trips</GlassNavbarLink><GlassNavbarLink href="#b">Guides</GlassNavbarLink></GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction variant="solid">Book</GlassNavbarAction></GlassNavbarActions></GlassNavbar></div>,
  NavigationMenu: (p) => <GlassNavigationMenu aria-label="Main" {...p}><GlassNavigationMenuItem value="t"><GlassNavigationMenuTrigger>Travel</GlassNavigationMenuTrigger><GlassNavigationMenuContent className="w-72"><GlassNavigationMenuLink href="#" icon={i} description="Every line on one map">Routes</GlassNavigationMenuLink></GlassNavigationMenuContent></GlassNavigationMenuItem><GlassNavigationMenuItem><GlassNavigationMenuLink href="#">Prices</GlassNavigationMenuLink></GlassNavigationMenuItem></GlassNavigationMenu>,
  Sidebar: (p) => <GlassSidebarProvider shortcut={null} storageKey={null} className="h-72 min-h-0"><GlassSidebar {...p}><GlassSidebarContent><GlassSidebarGroup><GlassSidebarGroupLabel>Office</GlassSidebarGroupLabel><GlassSidebarGroupContent><GlassSidebarMenu><GlassSidebarMenuItem><GlassSidebarMenuButton current>{i} Invoices</GlassSidebarMenuButton></GlassSidebarMenuItem><GlassSidebarMenuItem><GlassSidebarMenuButton>{i} Guests</GlassSidebarMenuButton></GlassSidebarMenuItem></GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup></GlassSidebarContent></GlassSidebar></GlassSidebarProvider>,
  TabBar: (p) => <GlassTabBar aria-label="S" items={O} {...p} />,
  Tabs: (p) => <GlassTabs aria-label="R" value="day" onValueChange={() => {}} options={[{ value: 'day', label: 'Day' }, { value: 'week', label: 'Week' }]} {...p} />,
  Breadcrumb: (p) => <GlassBreadcrumb {...p}><GlassBreadcrumbItem href="#" icon={i}>Trips</GlassBreadcrumbItem><GlassBreadcrumbItem href="#">Georgia</GlassBreadcrumbItem><GlassBreadcrumbItem>Gergeti Church</GlassBreadcrumbItem></GlassBreadcrumb>,
  Pagination: (p) => <GlassPagination total={118} pageSize={10} {...p} />,
  Stepper: (p) => <GlassStepper steps={steps} defaultValue="payment" aria-label="C" {...p} />,
  Command: (p) => <GlassCommand items={[{ value: 'trip', label: 'New trip', group: 'Trips', icon: i }, { value: 'x', label: 'Change theme', group: 'Settings' }]} {...p} />,
  Search: (p) => <GlassSearch label="Search" placeholder="Search" layers={[{ value: 'apps', label: 'Apps', icon: i, items: [{ value: 'n', label: 'Notes' }] }]} {...p} />,
  Input: (p) => <GlassInput aria-label="E" placeholder="you@example.com" {...p} />,
  InputGroup: (p) => <GlassInputGroup {...p}><GlassInputGroupText>https://</GlassInputGroupText><GlassInputGroupInput aria-label="L" defaultValue="tide.app" /><GlassInputGroupButton>Copy</GlassInputGroupButton></GlassInputGroup>,
  Textarea: (p) => <GlassTextarea aria-label="T" placeholder="A note" {...p} />,
  NumberInput: (p) => <GlassNumberInput aria-label="N" defaultValue={2} {...p} />,
  PasswordInput: (p) => <GlassPasswordInput aria-label="P" defaultValue="secret" {...p} />,
  PhoneInput: (p) => <GlassPhoneInput aria-label="Ph" defaultCountry="GE" {...p} />,
  OtpInput: (p) => <GlassOtpInput aria-label="C" length={4} defaultValue="12" {...p} />,
  TagsInput: (p) => <GlassTagsInput aria-label="Tg" defaultValue={['harbour', 'night']} placeholder="Add a tag" {...p} />,
  EditableText: (p) => <GlassEditableText defaultValue="Night trains" {...p} />,
  RichTextEditor: (p) => <GlassRichTextEditor aria-label="R" defaultValue="<p>Hello <b>there</b></p>" {...p} />,
  FileUpload: (p) => <GlassFileUpload hint="Up to 10 MB" {...p} />,
  FileUploadButton: (p) => <GlassFileUpload variant="button" {...p} />,
  FileUploadAvatar: (p) => <GlassFileUpload variant="avatar" {...p} />,
  ImageCropper: (p) => <GlassImageCropper src={PIC} alt="Bay" {...p} />,
  SignaturePad: (p) => <GlassSignaturePad {...p} />,
  Switch: (p) => <Switch label="Notifications" description="Banners and sounds" defaultChecked checked onChange={() => {}} {...p} />,
  Checkbox: (p) => <Checkbox label="Remember" checked onChange={() => {}} {...p} />,
  RadioGroup: (p) => <RadioGroup label="Plan" value="a" onChange={() => {}} options={Oc} {...p} />,
  ChoiceCard: (p) => <GlassChoiceCardGroup aria-label="D" defaultValue="s" {...p}><GlassChoiceCard value="s" title="Standard" trailing="Free" description="5 to 7 days" /><GlassChoiceCard value="e" title="Express" trailing="$12" description="Tomorrow" /></GlassChoiceCardGroup>,
  Select: (p) => <GlassSelect aria-label="S" placeholder="Choose a city" options={O} {...p} />,
  NativeSelect: (p) => <GlassNativeSelect aria-label="NS" placeholder="Choose a country" options={Oc} {...p} />,
  Combobox: (p) => <GlassCombobox aria-label="Cb" options={Oc} placeholder="City or airport" {...p} />,
  MultiSelect: (p) => <GlassMultiSelect aria-label="Ms" options={Oc} defaultValue={['a']} placeholder="Add" {...p} />,
  Listbox: (p) => <GlassListbox aria-label="Lb" options={O} defaultValue="a" {...p} />,
  TreeView: (p) => <GlassTreeView aria-label="Tv" items={tree} defaultExpanded={['trip']} defaultValue="q" {...p} />,
  RangeSlider: (p) => { const [v, s] = useState(60); return <RangeSlider label="Volume" value={v} onChange={s} {...p} /> },
  Knob: (p) => <GlassKnob label="Gain" defaultValue={40} {...p} />,
  ColorPicker: (p) => <GlassColorPicker aria-label="Cp" defaultValue="#1e6ef4" {...p} />,
  ColorPanel: (p) => <GlassColorPanel aria-label="Cpp" defaultValue="#1e6ef4" {...p} />,
  Rating: (p) => <GlassRating aria-label="Rt" defaultValue={3} {...p} />,
  EmojiPicker: (p) => <GlassEmojiPicker aria-label="Em" {...p} />,
  EmojiPanel: (p) => <GlassEmojiPanel aria-label="Emp" {...p} />,
  ReactionBar: (p) => <GlassReactionBar {...p} />,
  Calendar: (p) => <GlassCalendar aria-label="Cal" defaultValue="2026-10-16" {...p} />,
  DatePicker: (p) => <GlassDatePicker aria-label="Dp" defaultValue="2026-10-16" {...p} />,
  DateRangePicker: (p) => <GlassDateRangePicker aria-label="Dr" defaultValue={['2026-10-16', '2026-10-20']} {...p} />,
  TimePicker: (p) => <GlassTimePicker aria-label="Tp" defaultValue="09:30" {...p} />,
  DateReel: (p) => <GlassDateReel aria-label="Rl" defaultValue="2026-12-10T09:00" {...p} />,
  EventCalendar: (p) => <GlassEventCalendar defaultEvents={ev} defaultDate="2026-10-13" today="2026-10-13" {...p} />,
  DropdownMenu: (p) => <GlassDropdownMenu><GlassDropdownMenuTrigger {...p}>Options</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem>Rename</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>,
  Menu: (p) => <GlassMenu><GlassMenuTrigger {...p}>More</GlassMenuTrigger><GlassMenuContent>{menu}</GlassMenuContent></GlassMenu>,
  Menubar: (p) => <GlassMenubar aria-label="Ed" {...p}><GlassMenubarMenu><GlassMenubarTrigger>File</GlassMenubarTrigger><GlassMenubarContent>{menu}</GlassMenubarContent></GlassMenubarMenu><GlassMenubarMenu><GlassMenubarTrigger>Edit</GlassMenubarTrigger><GlassMenubarContent>{menu}</GlassMenubarContent></GlassMenubarMenu></GlassMenubar>,
  Popover: (p) => <GlassPopover><GlassPopoverTrigger {...p}>Remind me</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Remind me</GlassPopoverTitle><GlassPopoverClose>In an hour</GlassPopoverClose></GlassPopoverContent></GlassPopover>,
  Popconfirm: (p) => <GlassPopconfirm title="Leave?" onConfirm={() => {}} {...p}>Leave trip</GlassPopconfirm>,
  DialogTrigger: (p) => <GlassDialog><GlassDialogTrigger {...p}>Archive</GlassDialogTrigger></GlassDialog>,
  SheetTrigger: (p) => <GlassSheet><GlassSheetTrigger {...p}>Filters</GlassSheetTrigger></GlassSheet>,
  Lightbox: (p) => <GlassLightbox><GlassLightboxImage src={PIC} alt="Bay" width={900} height={600} {...p} /></GlassLightbox>,
  Alert: (p) => <GlassAlert tone="orange" title="Your passport ends in April" {...p}>Georgia lets you in until then.</GlassAlert>,
  Banner: (p) => <GlassBanner dismissible {...p}>Night trains are back.</GlassBanner>,
  EmptyState: (p) => <GlassEmptyState title="No trips yet" actions={<GlassEmptyStateAction>Plan a trip</GlassEmptyStateAction>} {...p}>They stand here.</GlassEmptyState>,
  Progress: (p) => <Progress label="Uploading" value={40} {...p} />,
  ProgressCircle: (p) => <GlassProgressCircle value={40} label="Up" {...p} />,
  Spinner: (p) => <GlassSpinner label="Looking" showLabel {...p} />,
  Skeleton: (p) => <GlassSkeleton lines={3} {...p} />,
  StatusDot: (p) => <GlassStatusDot tone="green" label="Operational" {...p} />,
  Badge: (p) => <GlassBadge {...p}>New</GlassBadge>,
  Table: (p) => <GlassTable {...p}><GlassTableCaption>Paid</GlassTableCaption><GlassTableHeader><GlassTableRow><GlassTableHead>Guest</GlassTableHead><GlassTableHead numeric>Total</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{rowsD.map((r) => <GlassTableRow key={r.id} selected={r.id === '2'}><GlassTableCell>{r.customer}</GlassTableCell><GlassTableCell numeric>{r.total}</GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable>,
  DataTable: (p) => <GlassDataTable aria-label="Orders" columns={cols} data={rowsD} filterable selectable {...p} />,
  Filters: (p) => <GlassFilters fields={[{ id: 'customer', label: 'Customer' }, { id: 'status', label: 'Status', type: 'options', options: Oc }]} defaultValue={[{ field: 'customer', operator: 'contains', value: 'a' }]} {...p} />,
  Item: (p) => <GlassItem media={i} title="Offline maps" description="Lisbon, 40 MB" actions={<GlassItemAction>Get</GlassItemAction>} {...p} />,
  ItemGroup: (p) => <GlassItemGroup aria-label="Ms" {...p}><GlassItem title="Ana" description="At the gate" meta="14:02" /><GlassItem title="Kwame" description="On the way" /></GlassItemGroup>,
  DescriptionList: (p) => <GlassDescriptionList {...p}><GlassDescriptionItem label="Booking" copy>NX-4821</GlassDescriptionItem><GlassDescriptionItem label="Guests">Ana, Kwame</GlassDescriptionItem><GlassDescriptionItem label="Note">{null}</GlassDescriptionItem></GlassDescriptionList>,
  Timeline: (p) => <GlassTimeline aria-label="O" items={[{ id: 'a', title: 'Packed', time: '2026-12-21T09:12', body: 'Two boxes' }, { id: 'b', title: 'On the way', timeLabel: 'Now', active: true }, { id: 'c', title: 'At your door' }]} {...p} />,
  SortableList: (p) => <GlassSortableList aria-label="St" defaultItems={O} {...p} />,
  Kanban: (p) => <GlassKanban aria-label="K" columns={[{ value: 'todo', label: 'To do' }, { value: 'doing', label: 'Doing', limit: 2 }]} defaultCards={[{ value: 'f', label: 'Book the ferry', description: 'Friday', column: 'todo' }]} {...p} />,
  LineChart: (p) => <GlassLineChart aria-label="N" data={data} x="month" series={[{ key: 'lisbon', label: 'Lisbon' }, { key: 'porto', label: 'Porto' }]} {...p} />,
  BarChart: (p) => <GlassBarChart aria-label="N" data={data} x="month" series={[{ key: 'lisbon', label: 'Lisbon' }]} {...p} />,
  DonutChart: (p) => <GlassDonutChart aria-label="N" data={[{ label: 'Direct', value: 412 }, { label: 'Search', value: 174 }]} {...p} />,
  Sparkline: (p) => <GlassSparkline data={[3, 5, 4, 8]} {...p} />,
  Stat: (p) => <GlassStat label="Nights" value={962} change={0.124} note="from last month" {...p} />,
  StatGroup: (p) => <GlassStatGroup aria-label="M" {...p}><GlassStat label="Nights" value={962} change={0.124} /><GlassStat label="Income" value={80310} change={-0.08} /></GlassStatGroup>,
  NumberTicker: (p) => <GlassNumberTicker value={12480} suffix=" nights" {...p} />,
  Card: (p) => <GlassCard {...p}><p className="p-4 font-semibold">Wednesday</p></GlassCard>,
  Panel: (p) => <GlassPanel {...p}><p className="p-4 font-semibold">Wednesday</p></GlassPanel>,
  Avatar: (p) => <GlassAvatar name="Ana Beridze" status="online" {...p} />,
  AvatarGroup: (p) => <GlassAvatarGroup aria-label="T" max={2} {...p}><GlassAvatar name="Ana Beridze" /><GlassAvatar name="Kwame M" /><GlassAvatar name="Yuki T" /></GlassAvatarGroup>,
  Chip: (p) => <GlassChip defaultPressed {...p}>By the water</GlassChip>,
  ChipRemove: (p) => <GlassChip onRemove={() => {}} {...p}>Ana</GlassChip>,
  Kbd: (p) => <GlassKbd keys="mod+k" {...p} />,
  Separator: (p) => <div className="flex h-10 w-full items-center justify-center"><GlassSeparator {...p} /></div>,
  Prose: (p) => <GlassProse {...p}><h2>Three days</h2><p>{lorem}</p></GlassProse>,
  Heading: (p) => <GlassHeading level={2} {...p}>Three days in Lisbon</GlassHeading>,
  Text: (p) => <GlassText {...p}>{lorem}</GlassText>,
  Blockquote: (p) => <GlassBlockquote by="Lena" {...p}>Take the last ferry.</GlassBlockquote>,
  CodeBlock: (p) => <GlassCodeBlock title="app.ts" lang="ts" code={'const a = 1\nexport function open() {\n  return a + 1\n}'} {...p} />,
  QrCode: (p) => <GlassQrCode value="https://tide.app/i/7QK2" label="QR" {...p} />,
  Marquee: (p) => <GlassMarquee aria-label="Pa" {...p}><b>Nordwind</b><b>Tide</b><b>Wayfare</b></GlassMarquee>,
  Accordion: (p) => <GlassAccordion defaultValue={['a']} {...p}><GlassAccordionList><GlassAccordionItem value="a"><GlassAccordionTrigger>Salah</GlassAccordionTrigger><GlassAccordionContent>Five prayers a day.</GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="b"><GlassAccordionTrigger>Sawm</GlassAccordionTrigger><GlassAccordionContent>The fast.</GlassAccordionContent></GlassAccordionItem></GlassAccordionList></GlassAccordion>,
  Collapsible: (p) => <GlassCollapsible defaultOpen {...p}><GlassCollapsibleTrigger>€420 in all</GlassCollapsibleTrigger><GlassCollapsibleContent>3 nights at €120.</GlassCollapsibleContent></GlassCollapsible>,
  ReadMore: (p) => <GlassReadMore lines={2} {...p}>{lorem + ' ' + lorem}</GlassReadMore>,
  ScrollArea: (p) => <GlassScrollArea aria-label="G" contentClassName="p-4" {...p}><p>{(lorem + ' ').repeat(4)}</p></GlassScrollArea>,
  ResizablePanels: (p) => <GlassResizablePanels {...p}><GlassResizablePanel defaultSize={40}><p className="p-3">Left</p></GlassResizablePanel><GlassResizableHandle /><GlassResizablePanel><p className="p-3">Right</p></GlassResizablePanel></GlassResizablePanels>,
  AspectRatio: (p) => <GlassAspectRatio ratio={3 / 2} caption="The last evening" {...p}><GlassImage src={PIC} alt="Bay" /></GlassAspectRatio>,
  CompareSlider: (p) => <GlassCompareSlider before={<Img />} after={<Img src={PIC2} />} {...p} />,
  VideoPlayer: (p) => <GlassVideoPlayer poster={PIC} label="Walk" {...p} />,
  AudioPlayer: (p) => <GlassAudioPlayer src="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=" label="Note" duration={62} peaks={[0.2, 0.6, 0.4, 0.9, 0.3, 0.7, 0.5]} {...p} />,
  AudioCard: (p) => <GlassAudioPlayer variant="card" title="Night ferry" artist="Lena" src="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=" label="Note" duration={62} peaks={[0.2, 0.6, 0.4, 0.9, 0.3, 0.7, 0.5]} {...p} />,
  VoiceInput: (p) => <GlassVoiceInput onSend={() => {}} {...p} />,
  Message: (p) => <GlassMessage name="Ana" time="14:02" {...p}>Are you at the gate?</GlassMessage>,
  MessageScroller: (p) => <GlassMessageScroller aria-label="T" {...p}>{[1, 2, 3, 4, 5, 6].map((n) => <GlassMessage key={n} from={n % 2 ? 'me' : 'them'}>Message {String(n)}</GlassMessage>)}</GlassMessageScroller>,
  Marker: (p) => <GlassMarker {...p}>Yesterday</GlassMarker>,
  Attachment: (p) => <GlassAttachment file={file} onRemove={() => {}} {...p} />,
  AttachmentGroup: (p) => <GlassAttachmentGroup aria-label="A" {...p}><GlassAttachment file={file} onRemove={() => {}} /><GlassAttachment file={{ name: 'notes.txt', size: 1200 }} status="failed" onRetry={() => {}} /></GlassAttachmentGroup>,
  PromptInput: (p) => <GlassPromptInput placeholder="Ask anything" accept="image/*" voice onSend={() => {}} {...p}><GlassPromptTool icon={i} defaultPressed>Search</GlassPromptTool></GlassPromptInput>,
  PromptSuggestions: (p) => <GlassPromptSuggestions suggestions={['Plan a trip', 'Find a train']} {...p} />,
  Questionnaire: (p) => <GlassQuestionnaire aria-label="Q" questions={[{ id: 'who', title: 'Who is coming?', required: true, options: [{ value: 'one', label: 'Just me' }, { value: 'two', label: 'Two of us' }] }, { id: 'pace', type: 'scale', title: 'Pace?', minLabel: 'Slow', maxLabel: 'Full' }]} onComplete={() => {}} {...p} />,
  Trace: (p) => <GlassTrace defaultOpen steps={[{ id: 'a', kind: 'think', title: 'Thought about it', duration: 4000 }, { id: 'b', kind: 'read', title: 'Reading 3 files', status: 'running' }]} {...p} />,
}


const TOC = [{ id: 'a', label: 'Getting there' }, { id: 'b', label: 'Where to sleep', level: 3 }, { id: 'c', label: 'What to eat, by the hour' }] as any
Object.assign(R as any, {
  ChipGroup: (p) => <GlassChipGroup aria-label="Cg" {...p}>{['By the water', 'With a garden', 'Pets welcome', 'Quiet', 'Near a station'].map((x) => <GlassChip key={x} defaultPressed={x === 'Quiet'}>{x}</GlassChip>)}</GlassChipGroup>,
  Toc: (p) => <GlassTableOfContents items={TOC} hash={false} {...p} />,
  TocPill: (p) => <GlassTableOfContents items={TOC} variant="pill" hash={false} {...p} />,
  ActionBar: (p) => <GlassActionBar count={3} onClear={() => {}} {...p}><GlassToolbarButton label="Archive" icon={i} /><GlassToolbarButton label="Delete" icon={i} /></GlassActionBar>,
  Field: (p) => <GlassField {...p}><GlassFieldLabel>Name</GlassFieldLabel><GlassInput /><GlassFieldHint>As in your passport</GlassFieldHint></GlassField>,
  FieldH: (p) => <GlassField orientation="horizontal" {...p}><GlassFieldLabel>Name</GlassFieldLabel><GlassInput /></GlassField>,
  Fieldset: (p) => <GlassFieldset {...p}><GlassFieldsetLegend>Trip</GlassFieldsetLegend><GlassField><GlassFieldLabel>Name</GlassFieldLabel><GlassInput /></GlassField></GlassFieldset>,
  Form: (p) => <GlassForm onSubmit={() => {}} {...p}><GlassField name="n"><GlassFieldLabel>Name</GlassFieldLabel><GlassInput /></GlassField><GlassFormSubmit>Save</GlassFormSubmit></GlassForm>,
  Carousel: (p) => <GlassCarousel aria-label="Ca" {...p}><GlassCarouselSlides>{[1, 2, 3, 4].map((n) => <GlassCarouselItem key={n}><div className="h-32 rounded-2xl bg-sky-500">{n}</div></GlassCarouselItem>)}</GlassCarouselSlides><GlassCarouselControls /></GlassCarousel>,
  Fab: (p) => <GlassFloatingActionButton label="Add" className={'absolute ' + (p.className ?? '')} actions={[{ label: 'Note', icon: i, onSelect: () => {} }]} />,
  AreaChart: (p) => <GlassAreaChart aria-label="N" data={data} x="month" series={[{ key: 'lisbon', label: 'Lisbon' }]} {...p} />,
  StepperV: (p) => <GlassStepper orientation="vertical" steps={steps} defaultValue="payment" aria-label="Cv" {...p} />,
  ToolbarV: (p) => <GlassToolbar orientation="vertical" aria-label="Tv" {...p}><GlassToolbarButton label="Bold" icon={i} /><GlassToolbarButton label="Italic" icon={i} /></GlassToolbar>,
  ListboxGlass: (p) => <GlassListbox variant="glass" aria-label="Lb" options={O} defaultValue="a" {...p} />,
  SortableH: (p) => <GlassSortableList orientation="horizontal" aria-label="St" defaultItems={O} {...p} />,
  EventMonth: (p) => <GlassEventCalendar defaultView="month" defaultEvents={ev} defaultDate="2026-10-13" today="2026-10-13" {...p} />,
  CompareV: (p) => <GlassCompareSlider orientation="vertical" before={<Img />} after={<Img src={PIC2} />} {...p} />,
  AvatarPic: (p) => <GlassAvatar name="Ana" src={PIC} {...p} />,
  ItemPanel: (p) => <GlassItem variant="panel" media={i} title="Offline maps" description="Lisbon, 40 MB" {...p} />,
  DateTime: (p) => <GlassDatePicker withTime aria-label="Dt" defaultValue="2026-10-16T09:30" {...p} />,
  TimeSec: (p) => <GlassTimePicker withSeconds aria-label="Ts" defaultValue="09:30:00" {...p} />,
  InputGroupArea: (p) => <GlassInputGroup {...p}><GlassInputGroupTextarea aria-label="Ga" /></GlassInputGroup>,
  TextareaRows: (p) => <GlassTextarea rows={5} aria-label="T5" {...p} />,
  VoiceSoft: (p) => <GlassVoiceInput variant="soft" onSend={() => {}} {...p} />,
  Image: (p) => <div style={{ height: 150 }}><GlassImage src={PIC} alt="Bay" {...p} /></div>,
  ListboxGroups: (p) => <GlassListbox aria-label="Lg" options={[{ label: 'North', options: O }]} {...p} />,
})
/** Things with a lot in them (parts 2 and 3 of sizes.cjs; not in the list of all). */
const levels = (n) => ['Home', 'A long level name', 'Another long level', 'Quotes from the electricians and the plumber'].slice(0, n).map((x) => <GlassBreadcrumbItem key={x} href="#">{x}</GlassBreadcrumbItem>)
const Tool = (n) => <GlassToolbarButton key={n} label={'Tool ' + n} icon={i} />
const L: any = {
  BreadcrumbLong: (p) => <GlassBreadcrumb {...p}>{levels(4)}</GlassBreadcrumb>,
  BreadcrumbGlass: (p) => <GlassBreadcrumb variant="glass" {...p}>{levels(4)}</GlassBreadcrumb>,
  BreadcrumbTwo: (p) => <GlassBreadcrumb {...p}>{levels(2)}</GlassBreadcrumb>,
  PaginationLong: (p) => <GlassPagination total={4180} defaultPage={200} pageSize={10} {...p} />,
  ToolbarLong: (p) => <GlassToolbar aria-label="Text" {...p}>{[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(Tool)}</GlassToolbar>,
  MenubarLong: (p) => <GlassMenubar aria-label="Ed" {...p}>{['File', 'Edit', 'View', 'Insert', 'Format', 'Window', 'Help'].map((x) => <GlassMenubarMenu key={x}><GlassMenubarTrigger>{x}</GlassMenubarTrigger><GlassMenubarContent>{menu}</GlassMenubarContent></GlassMenubarMenu>)}</GlassMenubar>,
  ChipGroupLong: (p) => <GlassChipGroup aria-label="Places" {...p}>{['By the water', 'In the old town', 'Near the station', 'Quiet at night'].map((x) => <GlassChip key={x}>{x}</GlassChip>)}</GlassChipGroup>,
  ListboxLong: (p) => <GlassListbox aria-label="Lb" options={[{ value: 'a', label: lorem }]} {...p} />,
  SortableLong: (p) => <GlassSortableList aria-label="St" defaultItems={[{ value: 'a', label: lorem }]} {...p} />,
  TreeLong: (p) => <GlassTreeView aria-label="Tv" items={[{ value: 'a', label: lorem }]} {...p} />,
  ItemLong: (p) => <GlassItem media={i} title={lorem} description={lorem} actions={<GlassItemAction>Get</GlassItemAction>} {...p} />,
  CodeLong: (p) => <GlassCodeBlock code={lorem} language="text" {...p} />,
  DescriptionLong: (p) => <GlassDescriptionList {...p}><GlassDescriptionItem label="Note" copy>{lorem}</GlassDescriptionItem></GlassDescriptionList>,
  ChoiceLong: (p) => <GlassChoiceCardGroup aria-label="D" {...p}><GlassChoiceCard value="s" title={lorem} description={lorem} /></GlassChoiceCardGroup>,
  AlertLong: (p) => <GlassAlert title={lorem} {...p}>{lorem}</GlassAlert>,
  TagsLong: (p) => <GlassTagsInput aria-label="Tg" defaultValue={[lorem, 'night', 'harbour']} {...p} />,
  SelectLong: (p) => <GlassSelect label="S" defaultValue="a" options={[{ value: 'a', label: lorem }]} {...p} />,
  NativeLong: (p) => <GlassNativeSelect aria-label="S" defaultValue="a" options={[{ value: 'a', label: lorem }]} {...p} />,
  NativeSoftLong: (p) => <GlassNativeSelect variant="soft" aria-label="S" defaultValue="a" options={[{ value: 'a', label: lorem }]} {...p} />,
  CollapsibleTrigger: (p) => <GlassCollapsible><GlassCollapsibleTrigger {...p}>€420 in all</GlassCollapsibleTrigger><GlassCollapsibleContent>3</GlassCollapsibleContent></GlassCollapsible>,
  ImageAlone: (p) => <GlassImage src={PIC} alt="Bay" {...p} />,
  Send: () => <GlassButton>Send</GlassButton>,
}
const one = (id) => (R as any)[id] ?? L[id]
/** `n` its name, `at` how wide the box, `as` its layout, `ids` what stands in it side by side, `k` the class of each. */
const Cell = ({ n, at, as, ids, k }: any) => <div data-xcell={n} className="mb-3 overflow-clip"><Hold><div data-xbox className={as} style={{ width: at }}>{ids.map((id, j) => id === 'Sib' ? <Sib key={j} /> : id === 'Text' ? <p key={j} data-sib className="text-sm">A line of words beside it, which can wrap where it has to</p> : React.createElement(one(id), { key: j, className: id === 'Send' ? '' : `zz zz${j} ${k}`.trim() }))}</div></Hold></div>
class Hold extends React.Component<any> { state = { e: null as any }; static getDerivedStateFromError(e) { return { e } } render() { return this.state.e ? <pre data-xerr>{String(this.state.e.message).slice(0, 200)}</pre> : this.props.children } }
const Sib = () => <span data-sib className="h-10 w-28 shrink-0 bg-red-500">sib</span>
const C: any = {
  block: (x) => <div data-xbox style={{ width: 600 }}>{x}</div>,
  narrow: (x) => <div data-xbox style={{ width: 220 }}>{x}</div>,
  row: (x) => <div data-xbox className="flex" style={{ width: 480 }}>{x}<Sib /></div>,
  rowTop: (x) => <div data-xbox className="flex items-start gap-3" style={{ width: 480 }}>{x}<Sib /></div>,
  rowNarrow: (x) => <div data-xbox className="flex items-center gap-3" style={{ width: 280 }}>{x}<Sib /></div>,
  rowText: (x) => <div data-xbox className="flex items-center gap-3" style={{ width: 480 }}><p data-sib className="text-sm">A line of words beside it, which can wrap where it has to</p>{x}</div>,
  col: (x) => <div data-xbox className="flex flex-col gap-3" style={{ width: 600 }}>{x}</div>,
  colTop: (x) => <div data-xbox className="flex flex-col items-start gap-3" style={{ width: 600 }}>{x}</div>,
  colMid: (x) => <div data-xbox className="flex flex-col items-center gap-3" style={{ width: 300 }}>{x}</div>,
  colTall: (x) => <div data-xbox className="flex flex-col gap-3" style={{ width: 400, height: 300 }}>{x}<Sib /></div>,
  colEnd: (x) => <div data-xbox className="flex flex-col gap-3" style={{ width: 400 }}>{x}<Sib /></div>,
  grid2: (x) => <div data-xbox className="grid grid-cols-2 gap-3" style={{ width: 600 }}>{x}<Sib /></div>,
  gridMid: (x) => <div data-xbox className="grid place-items-center" style={{ width: 600 }}>{x}</div>,
  gridAuto: (x) => <div data-xbox className="grid grid-cols-[auto_1fr] items-center gap-3" style={{ width: 480 }}><span data-sib>Label</span>{x}</div>,
  fit: (x) => <div style={{ width: 600 }}><div data-xbox className="w-fit">{x}</div></div>,
  abs: (x) => <div className="relative" style={{ width: 600, height: 320 }}><div data-xbox className="absolute top-2 left-2">{x}</div></div>,
  td: (x) => <table data-xbox style={{ width: 600 }}><tbody><tr><td>One</td><td>{x}</td></tr></tbody></table>,
  dlg: (x) => <div data-xbox className="flex max-h-[600px] flex-col gap-3 rounded-[38px] p-5.5" style={{ width: 320 }}>{x}</div>,
  pair358: (x) => <div data-xbox className="flex gap-3" style={{ width: 358 }}>{x}{React.cloneElement(x, { className: '' })}</div>,
  pair600: (x) => <div data-xbox className="flex gap-3" style={{ width: 600 }}>{x}{React.cloneElement(x, { className: '' })}</div>,
  label358: (x) => <div data-xbox className="flex items-center justify-between gap-4" style={{ width: 358 }}><span data-sib className="text-sm">Dates of your stay</span>{x}</div>,
  label560: (x) => <div data-xbox className="flex items-center justify-between gap-4" style={{ width: 560 }}><span data-sib className="text-sm"><b className="block">Dates of your stay</b>The night you come and the one after which you leave</span>{x}</div>,
  gridEnd: (x) => <div data-xbox className="grid grid-cols-[1fr_auto] items-center gap-3" style={{ width: 480 }}><span data-sib>Label</span>{x}</div>,
  gridThree: (x) => <div data-xbox className="grid grid-cols-3 gap-3" style={{ width: 600 }}>{x}<Sib /><Sib /></div>,
  wrap: (x) => <div data-xbox className="flex flex-wrap gap-3" style={{ width: 358 }}>{x}<Sib /></div>,
  inl: (x) => <div data-xbox style={{ width: 600 }}><div className="inline-flex gap-3">{x}<Sib /></div></div>,
  btn: (x) => <div data-xbox className="flex w-full items-end gap-2" style={{ width: 358 }}>{x}<GlassButton>Send</GlassButton></div>,
  mx: (x) => <div data-xbox className="mx-auto max-w-xs p-4">{x}</div>,
}
const RealIn = {
  dialog: (x, k) => <GlassDialog defaultOpen><GlassDialogContent className={k}><GlassDialogTitle>Edit</GlassDialogTitle><div data-xbox className="contents-off flex min-w-0 flex-col gap-3">{x}</div><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>,
  dialogBare: (x, k) => <GlassDialog defaultOpen><GlassDialogContent className={k}><GlassDialogTitle>Edit</GlassDialogTitle>{x}</GlassDialogContent></GlassDialog>,
  sheet: (x, k) => <GlassSheet defaultOpen><GlassSheetContent side="right" className={k}><GlassSheetTitle>Edit</GlassSheetTitle><GlassSheetBody>{x}</GlassSheetBody></GlassSheetContent></GlassSheet>,
  popover: (x, k) => <GlassPopover defaultOpen><GlassPopoverTrigger>T</GlassPopoverTrigger><GlassPopoverContent className={k}>{x}</GlassPopoverContent></GlassPopover>,
} as any
const P = {
  Tooltip: (r, c) => <GlassTooltip defaultOpen {...r}><GlassTooltipTrigger>Trigger</GlassTooltipTrigger><GlassTooltipContent {...c}>Words of help</GlassTooltipContent></GlassTooltip>,
  HoverCard: (r, c) => <GlassHoverCard defaultOpen {...r}><GlassHoverCardTrigger href="#">Trigger</GlassHoverCardTrigger><GlassHoverCardContent {...c}>Ana Beridze, guide in Svaneti since 2014.</GlassHoverCardContent></GlassHoverCard>,
  Popover: (r, c) => <GlassPopover defaultOpen {...r}><GlassPopoverTrigger>Trigger</GlassPopoverTrigger><GlassPopoverContent {...c}><GlassPopoverTitle>Remind me</GlassPopoverTitle><GlassPopoverClose>In an hour</GlassPopoverClose><GlassPopoverClose variant="solid">Tomorrow</GlassPopoverClose></GlassPopoverContent></GlassPopover>,
  DropdownMenu: (r, c) => <GlassDropdownMenu defaultOpen {...r}><GlassDropdownMenuTrigger>Trigger</GlassDropdownMenuTrigger><GlassDropdownMenuContent {...c}><GlassDropdownMenuItem>Rename</GlassDropdownMenuItem><GlassDropdownMenuItem disabled>Move</GlassDropdownMenuItem><GlassDropdownMenuSeparator /><GlassDropdownMenuItem destructive>Delete</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>,
  Menu: (r, c) => <GlassMenu defaultOpen {...r}><GlassMenuTrigger>Trigger</GlassMenuTrigger><GlassMenuContent {...c}>{menu}</GlassMenuContent></GlassMenu>,
  Popconfirm: (r) => <GlassPopconfirm defaultOpen title="Leave this trip?" description="Your seat goes to the next in line." onConfirm={() => {}} {...r}>Trigger</GlassPopconfirm>,
  EmojiPicker: (r) => <GlassEmojiPicker defaultOpen aria-label="E" {...r} />,
  ColorPicker: (r) => <GlassColorPicker defaultOpen aria-label="E" {...r} />,
  DatePicker: (r) => <GlassDatePicker defaultOpen aria-label="E" defaultValue="2026-10-16" {...r} />,
  DateRangePicker: (r) => <GlassDateRangePicker defaultOpen aria-label="E" defaultValue={['2026-10-16', '2026-10-20']} {...r} />,
  TimePicker: (r) => <GlassTimePicker defaultOpen aria-label="E" defaultValue="09:30" {...r} />,
  SplitButton: (r) => <GlassSplitButton aria-label="Send" actions={[{ value: 'now', label: 'Send', icon: i }, { value: 'm', label: 'Send tomorrow at nine', icon: i }]} onAction={() => {}} {...r} />,
  Dialog: (r, c) => <GlassDialog defaultOpen {...r}><GlassDialogTrigger>Trigger</GlassDialogTrigger><GlassDialogContent {...c}><GlassDialogTitle>Archive this board?</GlassDialogTitle><GlassDialogDescription>It leaves the sidebar.</GlassDialogDescription><GlassDialogFooter stack={c.stack}><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid">Archive</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>,
  Sheet: (r, c) => <GlassSheet defaultOpen {...r}><GlassSheetTrigger>Trigger</GlassSheetTrigger><GlassSheetContent {...c}><GlassSheetTitle>Filters</GlassSheetTitle><GlassSheetBody>{lorem}</GlassSheetBody><GlassSheetFooter><GlassSheetClose>Clear</GlassSheetClose><GlassSheetClose variant="solid">Apply</GlassSheetClose></GlassSheetFooter></GlassSheetContent></GlassSheet>,
  CommandDialog: (r, c) => <GlassCommandDialog defaultOpen items={[{ value: 'trip', label: 'New trip', icon: i }]} {...r} {...c} />,
  FloatingWindow: (r) => <GlassFloatingWindow title="Layer" defaultOpen {...r}><p>{lorem}</p></GlassFloatingWindow>,
  Tour: (r) => <><GlassButton id="tgt">Trigger</GlassButton><GlassTour defaultOpen steps={[{ target: '#tgt', title: 'Find a trip', content: 'By place, guide or date.', ...r }, { title: 'Two' }]} /></>,
}
const PC: any = { ...P, Alert: (r, c) => <GlassDialog defaultOpen alert {...r}><GlassDialogContent {...c}><GlassDialogTitle>Archive this board?</GlassDialogTitle><GlassDialogDescription>It leaves the sidebar.</GlassDialogDescription><GlassDialogFooter><GlassDialogClose>Cancel</GlassDialogClose><GlassDialogClose variant="solid">Archive</GlassDialogClose></GlassDialogFooter></GlassDialogContent></GlassDialog>,
  SheetRight: (r, c) => P.Sheet({ side: 'right' }, c), SheetLeftC: (r, c) => P.Sheet({}, { ...c, side: 'left' }), SheetRightC: (r, c) => P.Sheet({}, { ...c, side: 'right' }), SheetTop: (r, c) => P.Sheet({ side: 'top' }, c) }
class PopC extends React.Component<any> { render() { return PC[this.props.id]({}, { className: this.props.k }) } }
export default function Root() { return <React.StrictMode><Main /></React.StrictMode> }
function Main() {
  const [st, set] = React.useState<any>({ c: 'block', k: '', ids: [] })
  ;(window as any).show = (s) => set(s); (window as any).ids = Object.keys(R)
  if (st.cells) return <div key={st.key} className="bg-stage p-3">{st.cells.map((cell) => <Cell key={cell.n} {...cell} />)}</div>
  if (st.real) { const X = (R as any)[st.id]; return <div key={st.real + st.id} className="grid h-screen place-items-center bg-stage"><Hold>{RealIn[st.real](<X className="zz" />, st.k)}</Hold></div> }
  if (st.pop) return <div key={st.pop + st.k} className="grid h-screen place-items-center bg-stage"><Hold><PopC id={st.pop} k={('zz ' + st.k).trim()} /></Hold></div>
  return <div className="bg-stage p-3">{st.ids.map((id) => <div key={st.c + st.k + id} data-xcell={id} className="mb-3 overflow-clip"><Hold>{C[st.c](React.createElement((R as any)[id], { className: ('zz ' + st.k).trim() }))}</Hold></div>)}</div>
}
// safelist w-60 w-60! !w-60 w-[13rem] w-1/2 w-full w-fit w-auto max-w-40 max-w-[15rem] max-w-full max-w-none w-full max-w-60 w-96 max-w-full min-w-[26rem] min-w-0 min-w-0 flex-1 flex-1 grow shrink-0 flex-none basis-60 sm:w-60 w-full sm:w-60 max-w-60 flex-1 max-w-60 sm:max-w-80 sm:max-w-60 mx-auto max-w-60 mx-auto self-start h-60 h-24 h-full max-h-32 max-h-32 w-60 size-40 h-[70%] min-h-60 h-48 w-60 min-w-0 flex-1 min-h-0 md:h-60 max-sm:w-40 w-60 shrink w-60 w-96 w-[40rem] w-full w-fit w-auto max-w-xs max-w-60 max-w-2xl max-w-full max-w-none sm:max-w-lg sm:max-w-[425px] sm:w-96 min-w-60 min-w-80 h-60 h-full h-[80vh] max-h-40 max-h-[50vh] size-60 p-0 px-0 p-2 pt-10 rounded-none rounded-lg w-[min(90vw,30rem)] p-0 w-1/2 
// w-max w-min max-w-40 max-w-xs sm:w-60 w-auto max-w-none
// gap-2 h-24 h-32 flex gap-3 grid grid-cols-2 grid-cols-3 flex-col items-start items-center w-1/2 grow flex-1 min-w-0 w-80 sm:w-80 sm:w-auto sm:w-fit sm:max-w-xs max-sm:w-full max-w-xs mx-auto w-160 size-24 h-60 p-0 basis-60 sm:w-96
