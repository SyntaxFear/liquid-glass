import { GlassChip, GlassChipGroup } from '@/components/liquid-glass/glass-chip'
import { GlassTableOfContents } from '@/components/liquid-glass/glass-table-of-contents'
import { GlassForm } from '@/components/liquid-glass/glass-form'
import { GlassField, GlassFieldLabel, GlassFieldHint } from '@/components/liquid-glass/glass-field'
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
import { GlassAlert } from '@/components/liquid-glass/glass-alert'
import { GlassAspectRatio, GlassImage } from '@/components/liquid-glass/glass-aspect-ratio'
import { GlassAttachment, GlassAttachmentGroup } from '@/components/liquid-glass/glass-attachment'
import { GlassAudioPlayer } from '@/components/liquid-glass/glass-audio-player'
import { GlassAvatarGroup } from '@/components/liquid-glass/glass-avatar-group'
import { GlassAvatar } from '@/components/liquid-glass/glass-avatar'
import { GlassBadge } from '@/components/liquid-glass/glass-badge'
import { GlassBanner } from '@/components/liquid-glass/glass-banner'
import { GlassBreadcrumb, GlassBreadcrumbItem } from '@/components/liquid-glass/glass-breadcrumb'
import { GlassButtonGroup, GlassButtonGroupItem, GlassButtonGroupSeparator } from '@/components/liquid-glass/glass-button-group'
import { GlassButton } from '@/components/liquid-glass/glass-button'
import { GlassCalendar } from '@/components/liquid-glass/glass-calendar'
import { GlassCard } from '@/components/liquid-glass/glass-card'
import { GlassBarChart, GlassDonutChart, GlassLineChart, GlassSparkline } from '@/components/liquid-glass/glass-chart'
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
import { GlassBlockquote, GlassHeading, GlassProse, GlassText } from '@/components/liquid-glass/glass-typography'
import { GlassVideoPlayer } from '@/components/liquid-glass/glass-video-player'
import { GlassVoiceInput } from '@/components/liquid-glass/glass-voice-input'
const { useState } = React
const I = (p) => <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4 shrink-0" {...p}><path d="M12 3v18M3 12h18" /><circle cx="12" cy="12" r="8" /></svg>
const i = <I />
const O = [{ value: 'a', label: 'Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Lisbon', icon: i }, { value: 'b', label: 'Oslo', icon: i }, { value: 'c', label: 'Tbilisi, by the river', icon: i, disabled: true }]
const Oc = [{ value: 'a', label: 'Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Lisbon', description: 'Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi LIS, Humberto Delgado' }, { value: 'b', label: 'Oslo', description: 'OSL' }, { value: 'c', label: 'Tbilisi' }]
const PIC = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="900" height="600"><rect width="900" height="600" fill="#f6b38b"/><circle cx="620" cy="220" r="110" fill="#e24"/><rect y="420" width="900" height="180" fill="#168"/></svg>')
const PIC2 = PIC.replace('f6b38b', 'b3d8f6')
const Img = (p) => <img src={PIC} alt="Bay" className="size-full object-cover" {...p} />
const data = [{ month: '2026-01-01', lisbon: 212, porto: 148 }, { month: '2026-02-01', lisbon: 268, porto: 120 }, { month: '2026-03-01', lisbon: 241, porto: 190 }]
const rowsD = [{ id: '1', customer: 'Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Ana Beridze', total: 120, status: 'paid' }, { id: '2', customer: 'Kwame Mensah', total: 80, status: 'due' }, { id: '3', customer: 'Yuki Tanaka', total: 310, status: 'paid' }]
const cols = [{ accessor: 'customer', header: 'Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Customer', sortable: true }, { accessor: 'total', header: 'Total', align: 'end', sortable: true }]
const menu = <><GlassMenuItem>Open</GlassMenuItem><GlassMenuItem disabled>Rename</GlassMenuItem><GlassMenuSeparator /><GlassMenuItem destructive>Delete</GlassMenuItem></>
const lorem = 'The ferry leaves at nine from the old pier, and comes back at six. Bring water, a coat and something to read; there is no shop on the island.'
const steps = [{ value: 'address', label: 'Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Address' }, { value: 'payment', label: 'Payment', description: 'Card or cash' }, { value: 'review', label: 'Review' }]
const tree = [{ value: 'trip', label: 'Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Trip to Lisbon', icon: i, children: [{ value: 'p', label: 'Packing list', icon: i }, { value: 'q', label: 'Budget', icon: i, trailing: 3 }] }, { value: 'z', label: 'Notes', icon: i }]
const ev = [{ value: 'd', label: 'Dentist', start: '2026-10-13T10:00', end: '2026-10-13T10:45', tone: 'red' }, { value: 'p', label: 'Mei is in Porto', start: '2026-10-14', end: '2026-10-16', tone: 'green' }]
const file = { size: 2400000, name: 'Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Map of the island.pdf' }
export const R = {
  Button: (p) => <GlassButton icon={i} {...p}>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Get started</GlassButton>,
  SoftButton: (p) => <GlassSoftButton {...p}>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Try again</GlassSoftButton>,
  ActionButton: (p) => <GlassActionButton onAction={() => {}} {...p}>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Deploy</GlassActionButton>,
  SlideToConfirm: (p) => <GlassSlideToConfirm onConfirm={() => {}} {...p}>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Slide to send</GlassSlideToConfirm>,
  ButtonGroup: (p) => <GlassButtonGroup aria-label="M" {...p}><GlassButtonGroupItem>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Archive</GlassButtonGroupItem><GlassButtonGroupItem>Report</GlassButtonGroupItem><GlassButtonGroupSeparator /><GlassButtonGroupItem aria-label="More">{i}</GlassButtonGroupItem></GlassButtonGroup>,
  Toggle: (p) => <GlassToggle defaultPressed icon={i} {...p}>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Pin</GlassToggle>,
  ToggleGroup: (p) => <GlassToggleGroup aria-label="Align" defaultValue="left" {...p}><GlassToggleGroupItem value="left">Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Left</GlassToggleGroupItem><GlassToggleGroupItem value="c">Centre</GlassToggleGroupItem></GlassToggleGroup>,
  SplitButton: (p) => <GlassSplitButton aria-label="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Send" actions={[{ value: 'now', label: 'Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Send', icon: i }, { value: 'm', label: 'Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Send tomorrow', icon: i }]} onAction={() => {}} {...p} />,
  CopyButton: (p) => <GlassCopyButton value="x" label="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Copy link" {...p} />,
  CopyText: (p) => <p>Your booking is <GlassCopyButton variant="text" value="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi NX-4821" {...p} />.</p>,
  Toolbar: (p) => <GlassToolbar aria-label="Text" {...p}><GlassToolbarButton label="Undo" icon={i} /><GlassToolbarToggle label="Bold" icon={i} defaultPressed /><GlassToolbarSelect label="Style" options={O} defaultValue="a" /></GlassToolbar>,
  Navbar: (p) => <div className="relative w-full"><GlassNavbar {...p}><GlassNavbarBrand href="#">{i} Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Wayfare</GlassNavbarBrand><GlassNavbarLinks><GlassNavbarLink href="#a" current>Trips</GlassNavbarLink><GlassNavbarLink href="#b">Guides</GlassNavbarLink></GlassNavbarLinks><GlassNavbarActions><GlassNavbarAction variant="solid">Book</GlassNavbarAction></GlassNavbarActions></GlassNavbar></div>,
  NavigationMenu: (p) => <GlassNavigationMenu aria-label="Main" {...p}><GlassNavigationMenuItem value="t"><GlassNavigationMenuTrigger>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Travel</GlassNavigationMenuTrigger><GlassNavigationMenuContent className="w-72"><GlassNavigationMenuLink href="#" icon={i} description="Every line on one map">Routes</GlassNavigationMenuLink></GlassNavigationMenuContent></GlassNavigationMenuItem><GlassNavigationMenuItem><GlassNavigationMenuLink href="#">Prices</GlassNavigationMenuLink></GlassNavigationMenuItem></GlassNavigationMenu>,
  Sidebar: (p) => <GlassSidebarProvider shortcut={null} storageKey={null} className="h-72 min-h-0"><GlassSidebar {...p}><GlassSidebarContent><GlassSidebarGroup><GlassSidebarGroupLabel>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Office</GlassSidebarGroupLabel><GlassSidebarGroupContent><GlassSidebarMenu><GlassSidebarMenuItem><GlassSidebarMenuButton current>{i} Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Invoices</GlassSidebarMenuButton></GlassSidebarMenuItem><GlassSidebarMenuItem><GlassSidebarMenuButton>{i} Guests</GlassSidebarMenuButton></GlassSidebarMenuItem></GlassSidebarMenu></GlassSidebarGroupContent></GlassSidebarGroup></GlassSidebarContent></GlassSidebar></GlassSidebarProvider>,
  TabBar: (p) => <GlassTabBar aria-label="S" items={O} {...p} />,
  Tabs: (p) => <GlassTabs aria-label="R" value="day" onValueChange={() => {}} options={[{ value: 'day', label: 'Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Day' }, { value: 'week', label: 'Week' }]} {...p} />,
  Breadcrumb: (p) => <GlassBreadcrumb {...p}><GlassBreadcrumbItem href="#" icon={i}>Trips</GlassBreadcrumbItem><GlassBreadcrumbItem href="#">Georgia</GlassBreadcrumbItem><GlassBreadcrumbItem>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Gergeti Church</GlassBreadcrumbItem></GlassBreadcrumb>,
  Pagination: (p) => <GlassPagination total={118} pageSize={10} {...p} />,
  Stepper: (p) => <GlassStepper steps={steps} defaultValue="payment" aria-label="C" {...p} />,
  Command: (p) => <GlassCommand items={[{ value: 'trip', label: 'Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi New trip', group: 'Trips', icon: i }, { value: 'x', label: 'Change theme', group: 'Settings' }]} {...p} />,
  Search: (p) => <GlassSearch label="Search" placeholder="Search" layers={[{ value: 'apps', label: 'Apps', icon: i, items: [{ value: 'n', label: 'Notes' }] }]} {...p} />,
  Input: (p) => <GlassInput aria-label="E" placeholder="you@example.com" {...p} />,
  InputGroup: (p) => <GlassInputGroup {...p}><GlassInputGroupText>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi https://</GlassInputGroupText><GlassInputGroupInput aria-label="L" defaultValue="tide.app" /><GlassInputGroupButton>Copy</GlassInputGroupButton></GlassInputGroup>,
  Textarea: (p) => <GlassTextarea aria-label="T" placeholder="A note" {...p} />,
  NumberInput: (p) => <GlassNumberInput aria-label="N" defaultValue={2} {...p} />,
  PasswordInput: (p) => <GlassPasswordInput aria-label="P" defaultValue="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi secret" {...p} />,
  PhoneInput: (p) => <GlassPhoneInput aria-label="Ph" defaultCountry="GE" {...p} />,
  OtpInput: (p) => <GlassOtpInput aria-label="C" length={4} defaultValue="12" {...p} />,
  TagsInput: (p) => <GlassTagsInput aria-label="Tg" defaultValue={['Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi harbour', 'night']} placeholder="Add a tag" {...p} />,
  EditableText: (p) => <GlassEditableText defaultValue="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Night trains" {...p} />,
  RichTextEditor: (p) => <GlassRichTextEditor aria-label="R" defaultValue="<p>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Hello <b>there</b></p>" {...p} />,
  FileUpload: (p) => <GlassFileUpload hint="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Up to 10 MB" {...p} />,
  FileUploadButton: (p) => <GlassFileUpload variant="button" {...p} />,
  FileUploadAvatar: (p) => <GlassFileUpload variant="avatar" {...p} />,
  ImageCropper: (p) => <GlassImageCropper src={PIC} alt="Bay" {...p} />,
  SignaturePad: (p) => <GlassSignaturePad {...p} />,
  Switch: (p) => <Switch label="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Notifications" description="Banners and sounds" defaultChecked checked onChange={() => {}} {...p} />,
  Checkbox: (p) => <Checkbox label="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Remember" checked onChange={() => {}} {...p} />,
  RadioGroup: (p) => <RadioGroup label="Plan" value="a" onChange={() => {}} options={Oc} {...p} />,
  ChoiceCard: (p) => <GlassChoiceCardGroup aria-label="D" defaultValue="s" {...p}><GlassChoiceCard value="s" title="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Standard" trailing="Free" description="5 to 7 days" /><GlassChoiceCard value="e" title="Express" trailing="$12" description="Tomorrow" /></GlassChoiceCardGroup>,
  Select: (p) => <GlassSelect aria-label="S" placeholder="Choose a city" options={O} {...p} />,
  NativeSelect: (p) => <GlassNativeSelect aria-label="NS" placeholder="Choose a country" options={Oc} {...p} />,
  Combobox: (p) => <GlassCombobox aria-label="Cb" options={Oc} placeholder="City or airport" {...p} />,
  MultiSelect: (p) => <GlassMultiSelect aria-label="Ms" options={Oc} defaultValue={['a']} placeholder="Add" {...p} />,
  Listbox: (p) => <GlassListbox aria-label="Lb" options={O} defaultValue="a" {...p} />,
  TreeView: (p) => <GlassTreeView aria-label="Tv" items={tree} defaultExpanded={['trip']} defaultValue="q" {...p} />,
  RangeSlider: (p) => { const [v, s] = useState(60); return <RangeSlider label="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Volume" value={v} onChange={s} {...p} /> },
  Knob: (p) => <GlassKnob label="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Gain" defaultValue={40} {...p} />,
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
  DropdownMenu: (p) => <GlassDropdownMenu><GlassDropdownMenuTrigger {...p}>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Options</GlassDropdownMenuTrigger><GlassDropdownMenuContent><GlassDropdownMenuItem>Rename</GlassDropdownMenuItem></GlassDropdownMenuContent></GlassDropdownMenu>,
  Menu: (p) => <GlassMenu><GlassMenuTrigger {...p}>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi More</GlassMenuTrigger><GlassMenuContent>{menu}</GlassMenuContent></GlassMenu>,
  Menubar: (p) => <GlassMenubar aria-label="Ed" {...p}><GlassMenubarMenu><GlassMenubarTrigger>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi File</GlassMenubarTrigger><GlassMenubarContent>{menu}</GlassMenubarContent></GlassMenubarMenu><GlassMenubarMenu><GlassMenubarTrigger>Edit</GlassMenubarTrigger><GlassMenubarContent>{menu}</GlassMenubarContent></GlassMenubarMenu></GlassMenubar>,
  Popover: (p) => <GlassPopover><GlassPopoverTrigger {...p}>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Remind me</GlassPopoverTrigger><GlassPopoverContent><GlassPopoverTitle>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Remind me</GlassPopoverTitle><GlassPopoverClose>In an hour</GlassPopoverClose></GlassPopoverContent></GlassPopover>,
  Popconfirm: (p) => <GlassPopconfirm title="Leave?" onConfirm={() => {}} {...p}>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Leave trip</GlassPopconfirm>,
  DialogTrigger: (p) => <GlassDialog><GlassDialogTrigger {...p}>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Archive</GlassDialogTrigger></GlassDialog>,
  SheetTrigger: (p) => <GlassSheet><GlassSheetTrigger {...p}>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Filters</GlassSheetTrigger></GlassSheet>,
  Lightbox: (p) => <GlassLightbox><GlassLightboxImage src={PIC} alt="Bay" width={900} height={600} {...p} /></GlassLightbox>,
  Alert: (p) => <GlassAlert tone="orange" title="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Your passport ends in April" {...p}>Georgia lets you in until then.</GlassAlert>,
  Banner: (p) => <GlassBanner dismissible {...p}>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Night trains are back.</GlassBanner>,
  EmptyState: (p) => <GlassEmptyState title="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi No trips yet" actions={<GlassEmptyStateAction>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Plan a trip</GlassEmptyStateAction>} {...p}>They stand here.</GlassEmptyState>,
  Progress: (p) => <Progress label="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Uploading" value={40} {...p} />,
  ProgressCircle: (p) => <GlassProgressCircle value={40} label="Up" {...p} />,
  Spinner: (p) => <GlassSpinner label="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Looking" showLabel {...p} />,
  Skeleton: (p) => <GlassSkeleton lines={3} {...p} />,
  StatusDot: (p) => <GlassStatusDot tone="green" label="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Operational" {...p} />,
  Badge: (p) => <GlassBadge {...p}>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi New</GlassBadge>,
  Table: (p) => <GlassTable {...p}><GlassTableCaption>Paid</GlassTableCaption><GlassTableHeader><GlassTableRow><GlassTableHead>Guest</GlassTableHead><GlassTableHead numeric>Total</GlassTableHead></GlassTableRow></GlassTableHeader><GlassTableBody>{rowsD.map((r) => <GlassTableRow key={r.id} selected={r.id === '2'}><GlassTableCell>{r.customer}</GlassTableCell><GlassTableCell numeric>{r.total}</GlassTableCell></GlassTableRow>)}</GlassTableBody></GlassTable>,
  DataTable: (p) => <GlassDataTable aria-label="Orders" columns={cols} data={rowsD} filterable selectable {...p} />,
  Filters: (p) => <GlassFilters fields={[{ id: 'customer', label: 'Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Customer' }, { id: 'status', label: 'Status', type: 'options', options: Oc }]} defaultValue={[{ field: 'customer', operator: 'contains', value: 'a' }]} {...p} />,
  Item: (p) => <GlassItem media={i} title="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Offline maps" description="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Lisbon, 40 MB" actions={<GlassItemAction>Get</GlassItemAction>} {...p} />,
  ItemGroup: (p) => <GlassItemGroup aria-label="Ms" {...p}><GlassItem title="Ana" description="At the gate" meta="14:02" /><GlassItem title="Kwame" description="On the way" /></GlassItemGroup>,
  DescriptionList: (p) => <GlassDescriptionList {...p}><GlassDescriptionItem label="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Booking" copy>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi NX-4821</GlassDescriptionItem><GlassDescriptionItem label="Guests">Ana, Kwame</GlassDescriptionItem><GlassDescriptionItem label="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Note">{null}</GlassDescriptionItem></GlassDescriptionList>,
  Timeline: (p) => <GlassTimeline aria-label="O" items={[{ id: 'a', title: 'Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Packed', time: '2026-12-21T09:12', body: 'Two boxes' }, { id: 'b', title: 'On the way', timeLabel: 'Now', active: true }, { id: 'c', title: 'At your door' }]} {...p} />,
  SortableList: (p) => <GlassSortableList aria-label="St" defaultItems={O} {...p} />,
  Kanban: (p) => <GlassKanban aria-label="K" columns={[{ value: 'todo', label: 'Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi To do' }, { value: 'doing', label: 'Doing', limit: 2 }]} defaultCards={[{ value: 'f', label: 'Book the ferry', description: 'Friday', column: 'todo' }]} {...p} />,
  LineChart: (p) => <GlassLineChart aria-label="N" data={data} x="month" series={[{ key: 'lisbon', label: 'Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Lisbon' }, { key: 'porto', label: 'Porto' }]} {...p} />,
  BarChart: (p) => <GlassBarChart aria-label="N" data={data} x="month" series={[{ key: 'lisbon', label: 'Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Lisbon' }]} {...p} />,
  DonutChart: (p) => <GlassDonutChart aria-label="N" data={[{ label: 'Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Direct', value: 412 }, { label: 'Search', value: 174 }]} {...p} />,
  Sparkline: (p) => <GlassSparkline data={[3, 5, 4, 8]} {...p} />,
  Stat: (p) => <GlassStat label="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Nights" value={962} change={0.124} note="from last month" {...p} />,
  StatGroup: (p) => <GlassStatGroup aria-label="M" {...p}><GlassStat label="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Nights" value={962} change={0.124} /><GlassStat label="Income" value={80310} change={-0.08} /></GlassStatGroup>,
  NumberTicker: (p) => <GlassNumberTicker value={12480} suffix=" nights" {...p} />,
  Card: (p) => <GlassCard {...p}><p className="p-4 font-semibold">Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Wednesday</p></GlassCard>,
  Panel: (p) => <GlassPanel {...p}><p className="p-4 font-semibold">Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Wednesday</p></GlassPanel>,
  Avatar: (p) => <GlassAvatar name="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Ana Beridze" status="online" {...p} />,
  AvatarGroup: (p) => <GlassAvatarGroup aria-label="T" max={2} {...p}><GlassAvatar name="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Ana Beridze" /><GlassAvatar name="Kwame M" /><GlassAvatar name="Yuki T" /></GlassAvatarGroup>,
  Chip: (p) => <GlassChip defaultPressed {...p}>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi By the water</GlassChip>,
  ChipRemove: (p) => <GlassChip onRemove={() => {}} {...p}>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Ana</GlassChip>,
  Kbd: (p) => <GlassKbd keys="mod+k" {...p} />,
  Separator: (p) => <div className="flex h-10 w-full items-center justify-center"><GlassSeparator {...p} /></div>,
  Prose: (p) => <GlassProse {...p}><h2>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Three days</h2><p>{lorem}</p></GlassProse>,
  Heading: (p) => <GlassHeading level={2} {...p}>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Three days in Lisbon</GlassHeading>,
  Text: (p) => <GlassText {...p}>{lorem}</GlassText>,
  Blockquote: (p) => <GlassBlockquote by="Lena" {...p}>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Take the last ferry.</GlassBlockquote>,
  CodeBlock: (p) => <GlassCodeBlock title="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi app.ts" lang="ts" code={'const a = 1\nexport function open() {\n  return a + 1\n}'} {...p} />,
  QrCode: (p) => <GlassQrCode value="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi https://tide.app/i/7QK2" label="QR" {...p} />,
  Marquee: (p) => <GlassMarquee aria-label="Pa" {...p}><b>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Nordwind</b><b>Tide</b><b>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Wayfare</b></GlassMarquee>,
  Accordion: (p) => <GlassAccordion defaultValue={['a']} {...p}><GlassAccordionList><GlassAccordionItem value="a"><GlassAccordionTrigger>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Salah</GlassAccordionTrigger><GlassAccordionContent>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Five prayers a day.</GlassAccordionContent></GlassAccordionItem><GlassAccordionItem value="b"><GlassAccordionTrigger>Sawm</GlassAccordionTrigger><GlassAccordionContent>The fast.</GlassAccordionContent></GlassAccordionItem></GlassAccordionList></GlassAccordion>,
  Collapsible: (p) => <GlassCollapsible defaultOpen {...p}><GlassCollapsibleTrigger>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi €420 in all</GlassCollapsibleTrigger><GlassCollapsibleContent>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi 3 nights at €120.</GlassCollapsibleContent></GlassCollapsible>,
  ReadMore: (p) => <GlassReadMore lines={2} {...p}>{lorem + ' ' + lorem}</GlassReadMore>,
  ScrollArea: (p) => <GlassScrollArea aria-label="G" contentClassName="p-4" {...p}><p>{(lorem + ' ').repeat(4)}</p></GlassScrollArea>,
  ResizablePanels: (p) => <GlassResizablePanels {...p}><GlassResizablePanel defaultSize={40}><p className="p-3">Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Left</p></GlassResizablePanel><GlassResizableHandle /><GlassResizablePanel><p className="p-3">Right</p></GlassResizablePanel></GlassResizablePanels>,
  AspectRatio: (p) => <GlassAspectRatio ratio={3 / 2} caption="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi The last evening" {...p}><GlassImage src={PIC} alt="Bay" /></GlassAspectRatio>,
  CompareSlider: (p) => <GlassCompareSlider before={<Img />} after={<Img src={PIC2} />} {...p} />,
  VideoPlayer: (p) => <GlassVideoPlayer poster={PIC} label="Walk" {...p} />,
  AudioPlayer: (p) => <GlassAudioPlayer src="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=" label="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Note" duration={62} peaks={[0.2, 0.6, 0.4, 0.9, 0.3, 0.7, 0.5]} {...p} />,
  AudioCard: (p) => <GlassAudioPlayer variant="card" title="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Night ferry" artist="Lena" src="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=" label="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Note" duration={62} peaks={[0.2, 0.6, 0.4, 0.9, 0.3, 0.7, 0.5]} {...p} />,
  VoiceInput: (p) => <GlassVoiceInput onSend={() => {}} {...p} />,
  Message: (p) => <GlassMessage name="Ana" time="14:02" {...p}>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Are you at the gate?</GlassMessage>,
  MessageScroller: (p) => <GlassMessageScroller aria-label="T" {...p}>{[1, 2, 3, 4, 5, 6].map((n) => <GlassMessage key={n} from={n % 2 ? 'me' : 'them'}>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Message {String(n)}</GlassMessage>)}</GlassMessageScroller>,
  Marker: (p) => <GlassMarker {...p}>Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Yesterday</GlassMarker>,
  Attachment: (p) => <GlassAttachment file={file} onRemove={() => {}} {...p} />,
  AttachmentGroup: (p) => <GlassAttachmentGroup aria-label="A" {...p}><GlassAttachment file={file} onRemove={() => {}} /><GlassAttachment file={{ name: 'notes.txt', size: 1200 }} status="failed" onRetry={() => {}} /></GlassAttachmentGroup>,
  PromptInput: (p) => <GlassPromptInput placeholder="Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Ask anything" accept="image/*" voice onSend={() => {}} {...p}><GlassPromptTool icon={i} defaultPressed>Search</GlassPromptTool></GlassPromptInput>,
  PromptSuggestions: (p) => <GlassPromptSuggestions suggestions={['Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Plan a trip', 'Find a train']} {...p} />,
  Questionnaire: (p) => <GlassQuestionnaire aria-label="Q" questions={[{ id: 'who', title: 'Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Who is coming?', required: true, options: [{ value: 'one', label: 'Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Just me' }, { value: 'two', label: 'Two of us' }] }, { id: 'pace', type: 'scale', title: 'Pace?', minLabel: 'Slow', maxLabel: 'Full' }]} onComplete={() => {}} {...p} />,
  Trace: (p) => <GlassTrace defaultOpen steps={[{ id: 'a', kind: 'think', title: 'Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi Thought about it', duration: 4000 }, { id: 'b', kind: 'read', title: 'Reading 3 files', status: 'running' }]} {...p} />,
}

const LONG = 'Donaudampfschifffahrtsgesellschaft Taşımacılığı ve Lojistik Hizmetleri Anonim Şirketi'
Object.assign(R, {
  ChipGroup: (p) => <GlassChipGroup aria-label="C" {...p}><GlassChip onRemove={() => {}}>{LONG}</GlassChip><GlassChip>b</GlassChip></GlassChipGroup>,
  ScrollH: (p) => <GlassScrollArea orientation="horizontal" aria-label="S" contentClassName="gap-2 p-2" {...p}>{'abcdefghij'.split('').map((c) => <GlassSoftButton key={c}>Button {c}</GlassSoftButton>)}</GlassScrollArea>,
  ListGlass: (p) => <GlassListbox variant="glass" aria-label="Lg" options={O} {...p} />,
  TreeGlass: (p) => <GlassTreeView variant="glass" aria-label="Tg" items={tree} {...p} />,
  SortBare: (p) => <GlassSortableList variant="bare" aria-label="Sb" defaultItems={O} {...p} />,
  SortRow: (p) => <GlassSortableList layout="horizontal" aria-label="Sb" defaultItems={O} {...p} />,
  ItemGroupBare: (p) => <GlassItemGroup variant="bare" aria-label="Ib" {...p}><GlassItem title={LONG} description="x" /></GlassItemGroup>,
  EmptySm: (p) => <GlassEmptyState size="sm" title={LONG} {...p}>{LONG}</GlassEmptyState>,
  EmptyShort: (p) => <GlassEmptyState title={LONG} actions={<GlassEmptyStateAction>Go</GlassEmptyStateAction>} {...p}>{LONG}</GlassEmptyState>,
  FieldIn: (p) => <GlassField name="x" {...p}><GlassFieldLabel>{LONG}</GlassFieldLabel><GlassInput className="w-full" /><GlassFieldHint>{LONG}</GlassFieldHint></GlassField>,
  Form: (p) => <GlassForm {...p}><GlassField name="x"><GlassFieldLabel>{LONG}</GlassFieldLabel><GlassInput /></GlassField></GlassForm>,
  StepperUp: (p) => <GlassStepper orientation="vertical" steps={steps} defaultValue="payment" aria-label="C" {...p} />,
  MarqueeUp: (p) => <GlassMarquee orientation="vertical" aria-label="Pu" {...p}><b>{LONG}</b><b>Tide</b></GlassMarquee>,
  TimelineRow: (p) => <GlassTimeline orientation="horizontal" aria-label="O" items={[{ id: 'a', title: LONG, time: '2026-12-21T09:12' }, { id: 'b', title: LONG, active: true }]} {...p} />,
  Image: (p) => <GlassImage src={PIC} alt="Bay" {...p} />,
  Toc: (p) => <GlassTableOfContents items={[{ id: 'a', label: LONG }, { id: 'b', label: 'b' }]} {...p} />,
  NavAlone: (p) => <GlassNavbar {...p}><GlassNavbarBrand href="#">Wayfare</GlassNavbarBrand><GlassNavbarLinks><GlassNavbarLink href="#a" current>{LONG}</GlassNavbarLink></GlassNavbarLinks></GlassNavbar>,
})
class Guard extends React.Component { state = { e: null }; static getDerivedStateFromError(e) { return { e } } render() { return this.state.e ? <pre data-error className="w-60">{String(this.state.e.message)}</pre> : this.props.children } }
export const all = () => { const q = new URLSearchParams(location.search), w = +(q.get('w') || 390), ids = (q.get('ids') || '').split(',').filter(Boolean), modes = (q.get('modes') || 'row,flex1,grid,col,center').split(',')
  return <div className="flex flex-col gap-3">{(ids.length ? ids : Object.keys(R)).map((k) => { const C = R[k]; return <div key={k} data-c={k}>{modes.map((m) => <div key={m} data-k={m} style={{ width: w }} className={({ grid: 'grid grid-cols-[1fr_auto] items-start', col: 'flex flex-col items-start', center: 'grid place-items-center' }[m] ?? 'flex items-start') + ' gap-4 border border-dashed border-current/20 p-2'}><Guard><C {...(m === 'flex1' ? { className: 'flex-1' } : m !== 'cls' ? {} : { className: q.get('cls') })} /></Guard><p className="shrink-0" data-by="">Beside</p></div>)}</div> })}</div> }
// w-60 w-20 w-36 size-24 size-60 max-w-60 h-40 h-64 max-h-40 flex-1 w-auto w-fit h-20
export const sizes = () => { const q = new URLSearchParams(location.search), cls = (q.get('cls') || 'w-60').split(','), ids = (q.get('ids') || '').split(',').filter(Boolean)
  return <div style={{ width: 700 }} className="flex flex-col gap-3">{(ids.length ? ids : Object.keys(R)).map((k) => { const C = R[k]; return <div key={k} data-c={k}>{cls.map((m) => <div key={m} data-k={m} className="block"><Guard><C className={m} data-mine="" /></Guard></div>)}</div> })}</div> }
