import type { ReactNode } from 'react'
import { GlassDialog, GlassDialogContent, GlassDialogTitle } from '@/components/liquid-glass/glass-dialog'
import { GlassSheet, GlassSheetBody, GlassSheetContent, GlassSheetTitle } from '@/components/liquid-glass/glass-sheet'
import { GlassForm, GlassFormSubmit } from '@/components/liquid-glass/glass-form'
const D = ({ children }: { children: ReactNode }) => <GlassDialog defaultOpen><GlassDialogContent><GlassDialogTitle>Title</GlassDialogTitle><div data-part="" className="min-w-0 w-full">{children}</div></GlassDialogContent></GlassDialog>
const S = ({ children }: { children: ReactNode }) => <GlassSheet defaultOpen><GlassSheetContent><GlassSheetTitle>Title</GlassSheetTitle><GlassSheetBody><div data-part="" className="min-w-0 w-full">{children}</div></GlassSheetBody></GlassSheetContent></GlassSheet>
const F = ({ children }: { children: ReactNode }) => <main className="p-4"><GlassForm onSubmit={(v: any) => { (window as any).sent = v }}><div data-part="" className="min-w-0 w-full">{children}</div><GlassFormSubmit>Send</GlassFormSubmit></GlassForm></main>
import GlassActivityFeedBasic from '@/docs/demos/glass-activity-feed-basic'
import GlassActivityFeedHold from '@/docs/demos/glass-activity-feed-hold'
import GlassBatteryBasic from '@/docs/demos/glass-battery-basic'
import GlassBatteryDevices from '@/docs/demos/glass-battery-devices'
import GlassCallControlsBasic from '@/docs/demos/glass-call-controls-basic'
import GlassCallControlsIncoming from '@/docs/demos/glass-call-controls-incoming'
import GlassCandlestickChartBasic from '@/docs/demos/glass-candlestick-chart-basic'
import GlassCandlestickChartRange from '@/docs/demos/glass-candlestick-chart-range'
import GlassCodeEditorBasic from '@/docs/demos/glass-code-editor-basic'
import GlassCodeEditorForm from '@/docs/demos/glass-code-editor-form'
import GlassCodeEditorJson from '@/docs/demos/glass-code-editor-json'
import GlassControlCenterBasic from '@/docs/demos/glass-control-center-basic'
import GlassControlCenterPopover from '@/docs/demos/glass-control-center-popover'
import GlassFooterBasic from '@/docs/demos/glass-footer-basic'
import GlassFooterGlass from '@/docs/demos/glass-footer-glass'
import GlassGaugeBasic from '@/docs/demos/glass-gauge-basic'
import GlassGaugeMany from '@/docs/demos/glass-gauge-many'
import GlassGaugeScales from '@/docs/demos/glass-gauge-scales'
import GlassLyricsBasic from '@/docs/demos/glass-lyrics-basic'
import GlassLyricsTranslation from '@/docs/demos/glass-lyrics-translation'
import GlassMonthPickerBasic from '@/docs/demos/glass-month-picker-basic'
import GlassMonthPickerRange from '@/docs/demos/glass-month-picker-range'
import GlassNumberKeypadAmount from '@/docs/demos/glass-number-keypad-amount'
import GlassNumberKeypadBasic from '@/docs/demos/glass-number-keypad-basic'
import GlassNumberKeypadPhone from '@/docs/demos/glass-number-keypad-phone'
import GlassResultPageBasic from '@/docs/demos/glass-result-page-basic'
import GlassResultPagePanel from '@/docs/demos/glass-result-page-panel'
import GlassTreemapBasic from '@/docs/demos/glass-treemap-basic'
import GlassTreemapFlat from '@/docs/demos/glass-treemap-flat'
import GlassViewer360Basic from '@/docs/demos/glass-viewer-360-basic'
import GlassViewer360Sides from '@/docs/demos/glass-viewer-360-sides'
export const D_GlassActivityFeedBasic = () => <D><GlassActivityFeedBasic /></D>
export const S_GlassActivityFeedBasic = () => <S><GlassActivityFeedBasic /></S>
export const F_GlassActivityFeedBasic = () => <F><GlassActivityFeedBasic /></F>
export const D_GlassActivityFeedHold = () => <D><GlassActivityFeedHold /></D>
export const S_GlassActivityFeedHold = () => <S><GlassActivityFeedHold /></S>
export const F_GlassActivityFeedHold = () => <F><GlassActivityFeedHold /></F>
export const D_GlassBatteryBasic = () => <D><GlassBatteryBasic /></D>
export const S_GlassBatteryBasic = () => <S><GlassBatteryBasic /></S>
export const F_GlassBatteryBasic = () => <F><GlassBatteryBasic /></F>
export const D_GlassBatteryDevices = () => <D><GlassBatteryDevices /></D>
export const S_GlassBatteryDevices = () => <S><GlassBatteryDevices /></S>
export const F_GlassBatteryDevices = () => <F><GlassBatteryDevices /></F>
export const D_GlassCallControlsBasic = () => <D><GlassCallControlsBasic /></D>
export const S_GlassCallControlsBasic = () => <S><GlassCallControlsBasic /></S>
export const F_GlassCallControlsBasic = () => <F><GlassCallControlsBasic /></F>
export const D_GlassCallControlsIncoming = () => <D><GlassCallControlsIncoming /></D>
export const S_GlassCallControlsIncoming = () => <S><GlassCallControlsIncoming /></S>
export const F_GlassCallControlsIncoming = () => <F><GlassCallControlsIncoming /></F>
export const D_GlassCandlestickChartBasic = () => <D><GlassCandlestickChartBasic /></D>
export const S_GlassCandlestickChartBasic = () => <S><GlassCandlestickChartBasic /></S>
export const F_GlassCandlestickChartBasic = () => <F><GlassCandlestickChartBasic /></F>
export const D_GlassCandlestickChartRange = () => <D><GlassCandlestickChartRange /></D>
export const S_GlassCandlestickChartRange = () => <S><GlassCandlestickChartRange /></S>
export const F_GlassCandlestickChartRange = () => <F><GlassCandlestickChartRange /></F>
export const D_GlassCodeEditorBasic = () => <D><GlassCodeEditorBasic /></D>
export const S_GlassCodeEditorBasic = () => <S><GlassCodeEditorBasic /></S>
export const F_GlassCodeEditorBasic = () => <F><GlassCodeEditorBasic /></F>
export const D_GlassCodeEditorForm = () => <D><GlassCodeEditorForm /></D>
export const S_GlassCodeEditorForm = () => <S><GlassCodeEditorForm /></S>
export const F_GlassCodeEditorForm = () => <F><GlassCodeEditorForm /></F>
export const D_GlassCodeEditorJson = () => <D><GlassCodeEditorJson /></D>
export const S_GlassCodeEditorJson = () => <S><GlassCodeEditorJson /></S>
export const F_GlassCodeEditorJson = () => <F><GlassCodeEditorJson /></F>
export const D_GlassControlCenterBasic = () => <D><GlassControlCenterBasic /></D>
export const S_GlassControlCenterBasic = () => <S><GlassControlCenterBasic /></S>
export const F_GlassControlCenterBasic = () => <F><GlassControlCenterBasic /></F>
export const D_GlassControlCenterPopover = () => <D><GlassControlCenterPopover /></D>
export const S_GlassControlCenterPopover = () => <S><GlassControlCenterPopover /></S>
export const F_GlassControlCenterPopover = () => <F><GlassControlCenterPopover /></F>
export const D_GlassFooterBasic = () => <D><GlassFooterBasic /></D>
export const S_GlassFooterBasic = () => <S><GlassFooterBasic /></S>
export const F_GlassFooterBasic = () => <F><GlassFooterBasic /></F>
export const D_GlassFooterGlass = () => <D><GlassFooterGlass /></D>
export const S_GlassFooterGlass = () => <S><GlassFooterGlass /></S>
export const F_GlassFooterGlass = () => <F><GlassFooterGlass /></F>
export const D_GlassGaugeBasic = () => <D><GlassGaugeBasic /></D>
export const S_GlassGaugeBasic = () => <S><GlassGaugeBasic /></S>
export const F_GlassGaugeBasic = () => <F><GlassGaugeBasic /></F>
export const D_GlassGaugeMany = () => <D><GlassGaugeMany /></D>
export const S_GlassGaugeMany = () => <S><GlassGaugeMany /></S>
export const F_GlassGaugeMany = () => <F><GlassGaugeMany /></F>
export const D_GlassGaugeScales = () => <D><GlassGaugeScales /></D>
export const S_GlassGaugeScales = () => <S><GlassGaugeScales /></S>
export const F_GlassGaugeScales = () => <F><GlassGaugeScales /></F>
export const D_GlassLyricsBasic = () => <D><GlassLyricsBasic /></D>
export const S_GlassLyricsBasic = () => <S><GlassLyricsBasic /></S>
export const F_GlassLyricsBasic = () => <F><GlassLyricsBasic /></F>
export const D_GlassLyricsTranslation = () => <D><GlassLyricsTranslation /></D>
export const S_GlassLyricsTranslation = () => <S><GlassLyricsTranslation /></S>
export const F_GlassLyricsTranslation = () => <F><GlassLyricsTranslation /></F>
export const D_GlassMonthPickerBasic = () => <D><GlassMonthPickerBasic /></D>
export const S_GlassMonthPickerBasic = () => <S><GlassMonthPickerBasic /></S>
export const F_GlassMonthPickerBasic = () => <F><GlassMonthPickerBasic /></F>
export const D_GlassMonthPickerRange = () => <D><GlassMonthPickerRange /></D>
export const S_GlassMonthPickerRange = () => <S><GlassMonthPickerRange /></S>
export const F_GlassMonthPickerRange = () => <F><GlassMonthPickerRange /></F>
export const D_GlassNumberKeypadAmount = () => <D><GlassNumberKeypadAmount /></D>
export const S_GlassNumberKeypadAmount = () => <S><GlassNumberKeypadAmount /></S>
export const F_GlassNumberKeypadAmount = () => <F><GlassNumberKeypadAmount /></F>
export const D_GlassNumberKeypadBasic = () => <D><GlassNumberKeypadBasic /></D>
export const S_GlassNumberKeypadBasic = () => <S><GlassNumberKeypadBasic /></S>
export const F_GlassNumberKeypadBasic = () => <F><GlassNumberKeypadBasic /></F>
export const D_GlassNumberKeypadPhone = () => <D><GlassNumberKeypadPhone /></D>
export const S_GlassNumberKeypadPhone = () => <S><GlassNumberKeypadPhone /></S>
export const F_GlassNumberKeypadPhone = () => <F><GlassNumberKeypadPhone /></F>
export const D_GlassResultPageBasic = () => <D><GlassResultPageBasic /></D>
export const S_GlassResultPageBasic = () => <S><GlassResultPageBasic /></S>
export const F_GlassResultPageBasic = () => <F><GlassResultPageBasic /></F>
export const D_GlassResultPagePanel = () => <D><GlassResultPagePanel /></D>
export const S_GlassResultPagePanel = () => <S><GlassResultPagePanel /></S>
export const F_GlassResultPagePanel = () => <F><GlassResultPagePanel /></F>
export const D_GlassTreemapBasic = () => <D><GlassTreemapBasic /></D>
export const S_GlassTreemapBasic = () => <S><GlassTreemapBasic /></S>
export const F_GlassTreemapBasic = () => <F><GlassTreemapBasic /></F>
export const D_GlassTreemapFlat = () => <D><GlassTreemapFlat /></D>
export const S_GlassTreemapFlat = () => <S><GlassTreemapFlat /></S>
export const F_GlassTreemapFlat = () => <F><GlassTreemapFlat /></F>
export const D_GlassViewer360Basic = () => <D><GlassViewer360Basic /></D>
export const S_GlassViewer360Basic = () => <S><GlassViewer360Basic /></S>
export const F_GlassViewer360Basic = () => <F><GlassViewer360Basic /></F>
export const D_GlassViewer360Sides = () => <D><GlassViewer360Sides /></D>
export const S_GlassViewer360Sides = () => <S><GlassViewer360Sides /></S>
export const F_GlassViewer360Sides = () => <F><GlassViewer360Sides /></F>
