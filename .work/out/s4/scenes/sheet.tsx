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
import { GlassCommand } from '@/components/liquid-glass/glass-command'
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
class Guard extends React.Component { state = { e: null }; static getDerivedStateFromError(e) { return { e } } render() { return this.state.e ? <pre data-error className="w-60 whitespace-pre-wrap bg-red-600 p-2 text-xs text-white">{String(this.state.e.message).slice(0, 300)}</pre> : this.props.children } }
export default function Main() { return location.search.includes("as=1") ? <As /> : new URLSearchParams(location.search).get("c") ? <Pop /> : new URLSearchParams(location.search).get("many") ? <Many /> : <Sheet /> }
function Sheet() {
  const q = new URLSearchParams(location.search)
  const M = JSON.parse(q.get('m') || 'null'); 
  const ids = (q.get('ids') || '').split(',').filter(Boolean)
  const list = M ? Object.keys(M) : ids.length ? ids : Object.keys(R)
  const vv = JSON.parse(q.get('v') || '[{}]')
  const w = +(q.get('w') || 380), cols = +(q.get('cols') || 1), al = q.get('al') || 'items-start'
  return <div className="bg-stage p-3 text-foreground" style={{ display: 'grid', gridTemplateColumns: `repeat(${cols}, max-content)`, gap: 12 }}>
    {list.map((id) => { const C = R[id.replace(/_.*/, '')], vs = (M?.[id] || vv).map((v) => Object.fromEntries(Object.entries(v).map(([k, x]) => [k, x === '$i' ? i : x === '$fn' ? () => {} : typeof x === 'string' && x.startsWith('$f') ? () => 'ZQ' + x.slice(2) : x])));  return <div key={id} className="flex items-start gap-3">{vs.map((v, k) => <div key={k} data-xcell={id} data-k={k} style={{ width: w }} className="border border-current/10 p-2"><p data-cap="" className="mb-1 font-mono text-[10px]">{id} {JSON.stringify(v).slice(0, 60)}</p><div data-xin="" className={'relative flex flex-col ' + al}><Guard><C {...v} /></Guard></div></div>)}</div> })}
  </div>
}
// safelist w-fit w-[18rem] w-[80%] h-10 h-8 size-72 w-40 w-20 flex-1 rounded-none rounded-lg max-w-3xl w-60 w-72 h-60
// safelist bg-red-500 text-red-500 bg-sky-500 text-white w-60 h-64 ps-8 text-lg bg-emerald-600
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
  FloatingWindow: (r) => <GlassFloatingWindow title="Layer" defaultOpen {...r}><p>{lorem}</p></GlassFloatingWindow>,
  Tour: (r) => <><GlassButton id="tgt">Trigger</GlassButton><GlassTour defaultOpen steps={[{ target: '#tgt', title: 'Find a trip', content: 'By place, guide or date.', ...r }, { title: 'Two' }]} /></>,
}
export function Many() { const q = new URLSearchParams(location.search); const M = JSON.parse(q.get("m")); return <div className="bg-stage p-4" style={{ display: "grid", gap: 8 }}>{Object.entries(M).map(([id, vs]) => vs.map((v, k) => <div key={id + k} data-m={id} style={{ width: 640, ...(id === "Avatar" ? { height: 60 } : {}) }}><Guard>{React.createElement(R[id], { className: v })}</Guard></div>))}</div> }
export function Pop() { const q = new URLSearchParams(location.search); const C = P[q.get('c')]; return <Guard><div className="grid h-screen w-screen place-items-center bg-stage"><div data-trig="">{C(JSON.parse(q.get('r') || '{}'), JSON.parse(q.get('k') || '{}'))}</div></div></Guard> }
// safelist w-60 w-96 w-[25rem] rounded-lg rounded-[30px] p-2 p-10 px-2 gap-10 zz
// safelist w-12 w-72 max-w-xs h-40 w-32
// safelist grid-cols-2
const link = (n) => <a href={'#' + n} className="own-class" data-n={n} onClick={(e) => { e.preventDefault(); (window as any).hits = [...((window as any).hits || []), n] }}>{n}</a>
export function As() { return <Guard><div className="grid gap-3 bg-stage p-4">
 <GlassButton asChild>{link('Button')}</GlassButton><GlassSoftButton asChild>{link('SoftButton')}</GlassSoftButton><GlassSoftButton asChild disabled>{link('SoftDisabled')}</GlassSoftButton><GlassButton asChild disabled>{link('ButtonDisabled')}</GlassButton>
 <GlassButtonGroup aria-label="x"><GlassButtonGroupItem asChild>{link('GroupItem')}</GlassButtonGroupItem><GlassButtonGroupItem asChild disabled>{link('GroupItemDisabled')}</GlassButtonGroupItem></GlassButtonGroup>
 <GlassInputGroup><GlassInputGroupInput aria-label="x" /><GlassInputGroupButton asChild>{link('InputGroupButton')}</GlassInputGroupButton></GlassInputGroup>
 <GlassBreadcrumb><GlassBreadcrumbItem asChild>{link('Crumb')}</GlassBreadcrumbItem><GlassBreadcrumbItem>Here</GlassBreadcrumbItem></GlassBreadcrumb>
 <GlassAlert title="A" actions={<GlassAlertAction asChild>{link('AlertAction')}</GlassAlertAction>}>b</GlassAlert>
 <GlassBanner action={<GlassBannerAction asChild>{link('BannerAction')}</GlassBannerAction>}>b</GlassBanner>
 <GlassEmptyState title="x" actions={<><GlassEmptyStateAction asChild>{link('EmptyAction')}</GlassEmptyStateAction><GlassEmptyStateAction asChild variant="quiet">{link('EmptyQuiet')}</GlassEmptyStateAction></>} />
 <GlassEmptyState size="sm" title="x" actions={<GlassEmptyStateAction asChild>{link('EmptySm')}</GlassEmptyStateAction>} />
 <GlassText><GlassLink asChild>{link('Link')}</GlassLink></GlassText><GlassText asChild><h4 className="own-class" data-n="Text">Text</h4></GlassText>
 <GlassProse asChild><article className="own-class" data-n="Prose"><p>Prose</p></article></GlassProse>
 <GlassTooltip><GlassTooltipTrigger asChild>{link('TooltipTrigger')}</GlassTooltipTrigger><GlassTooltipContent>x</GlassTooltipContent></GlassTooltip>
 <GlassSheet><GlassSheetTrigger asChild><button className="own-class" data-n="SheetTrigger" onClick={() => ((window as any).hits.push('SheetTrigger'))}>sheet</button></GlassSheetTrigger></GlassSheet>
 <GlassDialog><GlassDialogTrigger asChild><button className="own-class" data-n="DialogTrigger" onClick={() => ((window as any).hits.push('DialogTrigger'))}>dialog</button></GlassDialogTrigger></GlassDialog>
 <GlassItem asChild title="Item">{link('Item')}</GlassItem>
 <GlassNavbar><GlassNavbarBrand asChild>{link('Brand')}</GlassNavbarBrand><GlassNavbarLinks><GlassNavbarLink asChild current>{link('NavLink')}</GlassNavbarLink></GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction asChild>{link('NavAction')}</GlassNavbarAction></GlassNavbarActions></GlassNavbar>
 <div className="flex w-80 flex-col items-start" data-sa=""><GlassScrollArea orientation="horizontal" arrows aria-label="Rooms" contentClassName="gap-3">{Array.from({ length: 12 }, (_, k) => <div key={k} className="h-20 w-40 shrink-0 bg-current/10">{k}</div>)}</GlassScrollArea></div>
 <div className="flex w-80" data-sb=""><GlassScrollArea orientation="horizontal" arrows aria-label="Rooms" contentClassName="gap-3">{Array.from({ length: 12 }, (_, k) => <div key={k} className="h-20 w-40 shrink-0 bg-current/10">{k}</div>)}</GlassScrollArea></div>
 <div className="w-80" data-sc=""><GlassScrollArea orientation="horizontal" arrows aria-label="Rooms" contentClassName="gap-3">{Array.from({ length: 12 }, (_, k) => <div key={k} className="h-20 w-40 shrink-0 bg-current/10">{k}</div>)}</GlassScrollArea></div>
</div></Guard> }
