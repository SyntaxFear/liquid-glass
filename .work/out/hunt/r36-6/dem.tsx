// text-right italic underline tracking-widest text-3xl leading-loose text-center font-bold whitespace-pre break-all whitespace-nowrap text-justify rotate-1 scale-95 overflow-hidden rounded-3xl select-none cursor-pointer opacity-80 tracking-wide font-mono uppercase
import { useEffect, useState } from 'react'
import BentoGridBasic_ from '@/docs/demos/glass-bento-grid-basic'
import BentoGridGlass_ from '@/docs/demos/glass-bento-grid-glass'
import BrowserTabsBasic_ from '@/docs/demos/glass-browser-tabs-basic'
import BrowserTabsFiles_ from '@/docs/demos/glass-browser-tabs-files'
import ConfettiBasic_ from '@/docs/demos/glass-confetti-basic'
import ConfettiThrow_ from '@/docs/demos/glass-confetti-throw'
import ControlCenterBasic_ from '@/docs/demos/glass-control-center-basic'
import ControlCenterPopover_ from '@/docs/demos/glass-control-center-popover'
import CountryPickerBasic_ from '@/docs/demos/glass-country-picker-basic'
import CountryPickerForm_ from '@/docs/demos/glass-country-picker-form'
import CountryPickerSeveral_ from '@/docs/demos/glass-country-picker-several'
import DockApps_ from '@/docs/demos/glass-dock-apps'
import DockBasic_ from '@/docs/demos/glass-dock-basic'
import DurationPickerBasic_ from '@/docs/demos/glass-duration-picker-basic'
import DurationPickerForm_ from '@/docs/demos/glass-duration-picker-form'
import GanttChartBasic_ from '@/docs/demos/glass-gantt-chart-basic'
import GanttChartYear_ from '@/docs/demos/glass-gantt-chart-year'
import HoldButtonBasic_ from '@/docs/demos/glass-hold-button-basic'
import HoldButtonPanel_ from '@/docs/demos/glass-hold-button-panel'
import HoldButtonTones_ from '@/docs/demos/glass-hold-button-tones'
import MasonryGridBasic_ from '@/docs/demos/glass-masonry-grid-basic'
import MasonryGridPictures_ from '@/docs/demos/glass-masonry-grid-pictures'
import PageHeaderBasic_ from '@/docs/demos/glass-page-header-basic'
import PageHeaderPlain_ from '@/docs/demos/glass-page-header-plain'
import ShoppingCartBasic_ from '@/docs/demos/glass-shopping-cart-basic'
import ShoppingCartCode_ from '@/docs/demos/glass-shopping-cart-code'
import ShoppingCartSheet_ from '@/docs/demos/glass-shopping-cart-sheet'
import ShoppingCartSummary_ from '@/docs/demos/glass-shopping-cart-summary'
import ShortcutRecorderBare_ from '@/docs/demos/glass-shortcut-recorder-bare'
import ShortcutRecorderBasic_ from '@/docs/demos/glass-shortcut-recorder-basic'
import ShortcutRecorderSettings_ from '@/docs/demos/glass-shortcut-recorder-settings'
import SpotlightCardBasic_ from '@/docs/demos/glass-spotlight-card-basic'
import SpotlightCardGlass_ from '@/docs/demos/glass-spotlight-card-glass'
import StopwatchBasic_ from '@/docs/demos/glass-stopwatch-basic'
import StopwatchPlain_ from '@/docs/demos/glass-stopwatch-plain'
const CMS = `@layer base { .cms p{margin:0 0 1.25em} .cms ul{list-style:disc;padding-inline-start:1.6em;margin:1em 0} .cms li{margin:.4em 0} .cms a{color:#c026d3;text-decoration:underline} .cms img{max-width:100%;height:auto} .cms svg{max-width:100%} .cms h2,.cms h3{margin:1.2em 0 .5em;font-size:1.6em;font-weight:800} .cms table{width:100%} }`
const W = ({ children }: any) => { const [c, set] = useState(''); useEffect(() => { (window as any).cls = set }, []); return <main className="p-6"><style>{CMS}</style><div id="w" className={c}>{children}</div></main> }
export const BentoGridBasic = () => <W><BentoGridBasic_ /></W>
export const BentoGridGlass = () => <W><BentoGridGlass_ /></W>
export const BrowserTabsBasic = () => <W><BrowserTabsBasic_ /></W>
export const BrowserTabsFiles = () => <W><BrowserTabsFiles_ /></W>
export const ConfettiBasic = () => <W><ConfettiBasic_ /></W>
export const ConfettiThrow = () => <W><ConfettiThrow_ /></W>
export const ControlCenterBasic = () => <W><ControlCenterBasic_ /></W>
export const ControlCenterPopover = () => <W><ControlCenterPopover_ /></W>
export const CountryPickerBasic = () => <W><CountryPickerBasic_ /></W>
export const CountryPickerForm = () => <W><CountryPickerForm_ /></W>
export const CountryPickerSeveral = () => <W><CountryPickerSeveral_ /></W>
export const DockApps = () => <W><DockApps_ /></W>
export const DockBasic = () => <W><DockBasic_ /></W>
export const DurationPickerBasic = () => <W><DurationPickerBasic_ /></W>
export const DurationPickerForm = () => <W><DurationPickerForm_ /></W>
export const GanttChartBasic = () => <W><GanttChartBasic_ /></W>
export const GanttChartYear = () => <W><GanttChartYear_ /></W>
export const HoldButtonBasic = () => <W><HoldButtonBasic_ /></W>
export const HoldButtonPanel = () => <W><HoldButtonPanel_ /></W>
export const HoldButtonTones = () => <W><HoldButtonTones_ /></W>
export const MasonryGridBasic = () => <W><MasonryGridBasic_ /></W>
export const MasonryGridPictures = () => <W><MasonryGridPictures_ /></W>
export const PageHeaderBasic = () => <W><PageHeaderBasic_ /></W>
export const PageHeaderPlain = () => <W><PageHeaderPlain_ /></W>
export const ShoppingCartBasic = () => <W><ShoppingCartBasic_ /></W>
export const ShoppingCartCode = () => <W><ShoppingCartCode_ /></W>
export const ShoppingCartSheet = () => <W><ShoppingCartSheet_ /></W>
export const ShoppingCartSummary = () => <W><ShoppingCartSummary_ /></W>
export const ShortcutRecorderBare = () => <W><ShortcutRecorderBare_ /></W>
export const ShortcutRecorderBasic = () => <W><ShortcutRecorderBasic_ /></W>
export const ShortcutRecorderSettings = () => <W><ShortcutRecorderSettings_ /></W>
export const SpotlightCardBasic = () => <W><SpotlightCardBasic_ /></W>
export const SpotlightCardGlass = () => <W><SpotlightCardGlass_ /></W>
export const StopwatchBasic = () => <W><StopwatchBasic_ /></W>
export const StopwatchPlain = () => <W><StopwatchPlain_ /></W>
