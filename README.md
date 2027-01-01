<div align="center">

<a href="https://liquidglasskit.vercel.app"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/images/hero-dark.webp"><img src=".github/images/hero-light.webp" alt="The Liquid Glass home page: one large drop of coloured liquid glass under the words Glass, alive" width="100%"></picture></a>

# Liquid Glass

**Buttons, menus, calendars, charts, maps and more for your website, made of real liquid glass.**

[**See it live**](https://liquidglasskit.vercel.app) · [All components](https://liquidglasskit.vercel.app/docs/components) · [Docs](https://liquidglasskit.vercel.app/docs)

</div>

## What is this?

A free set of 220 ready-made parts for building websites and apps. Each part looks and moves like a piece of clear glass: it bends what is behind it, swells when you press it and melts into the piece next to it.

- **It is real glass, not a blur.** Light bends through every piece, live, on your screen.
- **It just works.** Mouse, touch, keyboard and screen readers. Light and dark. Phones and big screens.
- **It is light on phones.** The glass rests when nothing moves and when it is out of sight.
- **It is yours.** The files are copied into your project. Change what you like. Free for any use.

<picture><source media="(prefers-color-scheme: dark)" srcset=".github/images/parts-dark.webp"><img src=".github/images/parts-light.webp" alt="Four of the components: a button that does its work, a knob, tabs and a date reel" width="100%"></picture>

## Try every piece in one place

The [home page](https://liquidglasskit.vercel.app/#components) has all of them, live. Say what you need, or pick one from the list. Pull the drop, turn its colour, and watch the glass pour one piece over the next.

<a href="https://liquidglasskit.vercel.app/#components"><picture><source media="(prefers-color-scheme: dark)" srcset=".github/images/switch-dark.webp"><img src=".github/images/switch-light.webp" alt="Choosing a map, then the weather, then a date wheel: a ring of coloured liquid glass carries each new piece in" width="100%"></picture></a>

## Start with your AI assistant

You do not have to write code. Tell your assistant about Liquid Glass once:

```sh
npx skills add SyntaxFear/liquid-glass
```

Then ask in your own words: *"Add a glass calendar to my page."*

It works with Claude Code, Codex, OpenCode, Cursor, GitHub Copilot, Antigravity and others. [Set up yours](https://liquidglasskit.vercel.app/docs/ai) · [Prompts to copy](https://liquidglasskit.vercel.app/docs/prompts)

<details>
<summary>There is an MCP server too</summary>

<br>

It lets your assistant look up a component, install it and check its own work:

```sh
npx -y https://liquidglasskit.vercel.app/mcp.tgz
```

You do not run this yourself: your assistant starts it. [How to add it](https://liquidglasskit.vercel.app/docs/mcp). For any other tool there is [`llms.txt`](https://liquidglasskit.vercel.app/llms.txt).

</details>

## Or start by hand

You need a project with React 19 and Tailwind CSS 4.1 or newer.

```sh
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/button.json
```

```tsx
import { GlassButton } from '@/components/liquid-glass/glass-button'

<GlassButton>Get started</GlassButton>
```

Every component has its own page with a live example, the code and the command.

<details>
<summary>Everything at once, or without a tool</summary>

<br>

All components in one go:

```sh
npx shadcn@4.24.1 add https://liquidglasskit.vercel.app/r/liquid-glass.json
```

Or copy the folder `src/components/liquid-glass/` into your project as `components/liquid-glass/` and add the two packages it stands on:

```sh
npm install --save-exact @ui-sdk/core@0.1.0-beta.13 @ui-sdk/react@0.1.0-beta.13
```

[Installation](https://liquidglasskit.vercel.app/docs/installation) has the details.

</details>

## What is in it

| | |
| --- | --- |
| **Buttons and tools** | [Button](https://liquidglasskit.vercel.app/docs/button) · [Action Button](https://liquidglasskit.vercel.app/docs/action-button) · [Sign-in Buttons](https://liquidglasskit.vercel.app/docs/sign-in-buttons) · [Slide to Confirm](https://liquidglasskit.vercel.app/docs/slide-to-confirm) · [Hold Button](https://liquidglasskit.vercel.app/docs/hold-button) · [Button Group](https://liquidglasskit.vercel.app/docs/button-group) · [Toggle](https://liquidglasskit.vercel.app/docs/toggle) · [Like Button](https://liquidglasskit.vercel.app/docs/like-button) · [Follow Button](https://liquidglasskit.vercel.app/docs/follow-button) · [Toggle Group](https://liquidglasskit.vercel.app/docs/toggle-group) · [Split Button](https://liquidglasskit.vercel.app/docs/split-button) · [Copy Button](https://liquidglasskit.vercel.app/docs/copy-button) · [Download Button](https://liquidglasskit.vercel.app/docs/download-button) · [Floating Action Button](https://liquidglasskit.vercel.app/docs/floating-action-button) · [Radial Menu](https://liquidglasskit.vercel.app/docs/radial-menu) · [Back to Top](https://liquidglasskit.vercel.app/docs/back-to-top) · [Toolbar](https://liquidglasskit.vercel.app/docs/toolbar) · [Action Bar](https://liquidglasskit.vercel.app/docs/action-bar) |
| **Finding one's way** | [Navbar](https://liquidglasskit.vercel.app/docs/navbar) · [Page Header](https://liquidglasskit.vercel.app/docs/page-header) · [Footer](https://liquidglasskit.vercel.app/docs/footer) · [Navigation Menu](https://liquidglasskit.vercel.app/docs/navigation-menu) · [App Switcher](https://liquidglasskit.vercel.app/docs/app-switcher) · [Workspace Switcher](https://liquidglasskit.vercel.app/docs/workspace-switcher) · [Sidebar](https://liquidglasskit.vercel.app/docs/sidebar) · [User Menu](https://liquidglasskit.vercel.app/docs/user-menu) · [Tab Bar](https://liquidglasskit.vercel.app/docs/tab-bar) · [Dock](https://liquidglasskit.vercel.app/docs/dock) · [Tabs](https://liquidglasskit.vercel.app/docs/tabs) · [Browser Tabs](https://liquidglasskit.vercel.app/docs/browser-tabs) · [Breadcrumb](https://liquidglasskit.vercel.app/docs/breadcrumb) · [Table of Contents](https://liquidglasskit.vercel.app/docs/table-of-contents) · [Scroll Progress](https://liquidglasskit.vercel.app/docs/scroll-progress) · [Pagination](https://liquidglasskit.vercel.app/docs/pagination) · [Stepper](https://liquidglasskit.vercel.app/docs/stepper) · [Command](https://liquidglasskit.vercel.app/docs/command) · [Search](https://liquidglasskit.vercel.app/docs/search) |
| **Forms and fields** | [Form](https://liquidglasskit.vercel.app/docs/form) · [Field](https://liquidglasskit.vercel.app/docs/field) · [Input](https://liquidglasskit.vercel.app/docs/input) · [Input Group](https://liquidglasskit.vercel.app/docs/input-group) · [Textarea](https://liquidglasskit.vercel.app/docs/textarea) · [Code Editor](https://liquidglasskit.vercel.app/docs/code-editor) · [Number Input](https://liquidglasskit.vercel.app/docs/number-input) · [Password Input](https://liquidglasskit.vercel.app/docs/password-input) · [Phone Input](https://liquidglasskit.vercel.app/docs/phone-input) · [Address Input](https://liquidglasskit.vercel.app/docs/address-input) · [Masked Input](https://liquidglasskit.vercel.app/docs/masked-input) · [Credit Card Input](https://liquidglasskit.vercel.app/docs/card-input) · [OTP Input](https://liquidglasskit.vercel.app/docs/otp-input) · [Number Keypad](https://liquidglasskit.vercel.app/docs/number-keypad) · [Virtual Keyboard](https://liquidglasskit.vercel.app/docs/virtual-keyboard) · [Calculator](https://liquidglasskit.vercel.app/docs/calculator) · [Shortcut Recorder](https://liquidglasskit.vercel.app/docs/shortcut-recorder) · [Tags Input](https://liquidglasskit.vercel.app/docs/tags-input) · [Editable Text](https://liquidglasskit.vercel.app/docs/editable-text) · [Rich Text Editor](https://liquidglasskit.vercel.app/docs/rich-text-editor) · [File Upload](https://liquidglasskit.vercel.app/docs/file-upload) · [Barcode Scanner](https://liquidglasskit.vercel.app/docs/barcode-scanner) · [Image Cropper](https://liquidglasskit.vercel.app/docs/image-cropper) · [Signature Pad](https://liquidglasskit.vercel.app/docs/signature-pad) · [Drawing Canvas](https://liquidglasskit.vercel.app/docs/drawing-canvas) |
| **Choosing** | [Switch](https://liquidglasskit.vercel.app/docs/switch) · [Theme Switcher](https://liquidglasskit.vercel.app/docs/theme-switcher) · [Checkbox](https://liquidglasskit.vercel.app/docs/checkbox) · [Radio Group](https://liquidglasskit.vercel.app/docs/radio-group) · [Choice Card](https://liquidglasskit.vercel.app/docs/choice-card) · [Select](https://liquidglasskit.vercel.app/docs/select) · [Native Select](https://liquidglasskit.vercel.app/docs/native-select) · [Combobox](https://liquidglasskit.vercel.app/docs/combobox) · [Multi Select](https://liquidglasskit.vercel.app/docs/multi-select) · [Country Picker](https://liquidglasskit.vercel.app/docs/country-picker) · [Listbox](https://liquidglasskit.vercel.app/docs/listbox) · [Transfer List](https://liquidglasskit.vercel.app/docs/transfer-list) · [Cascader](https://liquidglasskit.vercel.app/docs/cascader) · [Wheel Picker](https://liquidglasskit.vercel.app/docs/wheel-picker) · [Tree View](https://liquidglasskit.vercel.app/docs/tree-view) · [Slider](https://liquidglasskit.vercel.app/docs/slider) · [Knob](https://liquidglasskit.vercel.app/docs/knob) · [Joystick](https://liquidglasskit.vercel.app/docs/joystick) · [XY Pad](https://liquidglasskit.vercel.app/docs/xy-pad) · [Color Picker](https://liquidglasskit.vercel.app/docs/color-picker) · [Gradient Picker](https://liquidglasskit.vercel.app/docs/gradient-picker) · [Seat Picker](https://liquidglasskit.vercel.app/docs/seat-picker) · [Font Picker](https://liquidglasskit.vercel.app/docs/font-picker) · [Rating](https://liquidglasskit.vercel.app/docs/rating) · [Poll](https://liquidglasskit.vercel.app/docs/poll) · [Emoji Picker](https://liquidglasskit.vercel.app/docs/emoji-picker) · [Icon Picker](https://liquidglasskit.vercel.app/docs/icon-picker) |
| **Dates and times** | [Calendar](https://liquidglasskit.vercel.app/docs/calendar) · [Date Picker](https://liquidglasskit.vercel.app/docs/date-picker) · [Date Range Picker](https://liquidglasskit.vercel.app/docs/date-range-picker) · [Month Picker](https://liquidglasskit.vercel.app/docs/month-picker) · [Booking Slots](https://liquidglasskit.vercel.app/docs/booking-slots) · [Time Picker](https://liquidglasskit.vercel.app/docs/time-picker) · [Time Zone Picker](https://liquidglasskit.vercel.app/docs/time-zone-picker) · [Date Reel](https://liquidglasskit.vercel.app/docs/date-reel) · [Duration Picker](https://liquidglasskit.vercel.app/docs/duration-picker) · [Event Calendar](https://liquidglasskit.vercel.app/docs/event-calendar) |
| **What opens** | [Dropdown Menu](https://liquidglasskit.vercel.app/docs/dropdown-menu) · [Menu](https://liquidglasskit.vercel.app/docs/menu) · [Language Switcher](https://liquidglasskit.vercel.app/docs/language-switcher) · [Context Menu](https://liquidglasskit.vercel.app/docs/context-menu) · [Menubar](https://liquidglasskit.vercel.app/docs/menubar) · [Popover](https://liquidglasskit.vercel.app/docs/popover) · [Dynamic Island](https://liquidglasskit.vercel.app/docs/dynamic-island) · [Control Center](https://liquidglasskit.vercel.app/docs/control-center) · [Tooltip](https://liquidglasskit.vercel.app/docs/tooltip) · [Hover Card](https://liquidglasskit.vercel.app/docs/hover-card) · [Hotspot](https://liquidglasskit.vercel.app/docs/hotspot) · [Popconfirm](https://liquidglasskit.vercel.app/docs/popconfirm) · [Dialog](https://liquidglasskit.vercel.app/docs/dialog) · [Sheet](https://liquidglasskit.vercel.app/docs/sheet) · [Share Sheet](https://liquidglasskit.vercel.app/docs/share-sheet) · [Floating Window](https://liquidglasskit.vercel.app/docs/floating-window) · [Lightbox](https://liquidglasskit.vercel.app/docs/lightbox) · [Quick Look](https://liquidglasskit.vercel.app/docs/quick-look) · [Lock Screen](https://liquidglasskit.vercel.app/docs/lock-screen) · [Tour](https://liquidglasskit.vercel.app/docs/tour) |
| **News and waiting** | [Toast](https://liquidglasskit.vercel.app/docs/toast) · [Confetti](https://liquidglasskit.vercel.app/docs/confetti) · [Notification Center](https://liquidglasskit.vercel.app/docs/notification-center) · [Alert](https://liquidglasskit.vercel.app/docs/alert) · [Banner](https://liquidglasskit.vercel.app/docs/banner) · [Cookie Consent](https://liquidglasskit.vercel.app/docs/cookie-consent) · [Empty State](https://liquidglasskit.vercel.app/docs/empty-state) · [Result Page](https://liquidglasskit.vercel.app/docs/result-page) · [Onboarding Checklist](https://liquidglasskit.vercel.app/docs/onboarding-checklist) · [Progress](https://liquidglasskit.vercel.app/docs/progress) · [Progress Circle](https://liquidglasskit.vercel.app/docs/progress-circle) · [Battery](https://liquidglasskit.vercel.app/docs/battery) · [Storage Meter](https://liquidglasskit.vercel.app/docs/storage-meter) · [Top Loading Bar](https://liquidglasskit.vercel.app/docs/top-loading-bar) · [Spinner](https://liquidglasskit.vercel.app/docs/spinner) · [Skeleton](https://liquidglasskit.vercel.app/docs/skeleton) · [Status Dot](https://liquidglasskit.vercel.app/docs/status-dot) · [Badge](https://liquidglasskit.vercel.app/docs/badge) |
| **Lists and figures** | [Table](https://liquidglasskit.vercel.app/docs/table) · [Data Table](https://liquidglasskit.vercel.app/docs/data-table) · [Tree Table](https://liquidglasskit.vercel.app/docs/tree-table) · [Filters](https://liquidglasskit.vercel.app/docs/filters) · [Item](https://liquidglasskit.vercel.app/docs/item) · [Virtual List](https://liquidglasskit.vercel.app/docs/virtual-list) · [Description List](https://liquidglasskit.vercel.app/docs/description-list) · [Timeline](https://liquidglasskit.vercel.app/docs/timeline) · [Activity Feed](https://liquidglasskit.vercel.app/docs/activity-feed) · [Comment Thread](https://liquidglasskit.vercel.app/docs/comment-thread) · [Sortable List](https://liquidglasskit.vercel.app/docs/sortable-list) · [Kanban](https://liquidglasskit.vercel.app/docs/kanban) · [Chart](https://liquidglasskit.vercel.app/docs/chart) · [Sankey Chart](https://liquidglasskit.vercel.app/docs/sankey-chart) · [Flow Diagram](https://liquidglasskit.vercel.app/docs/flow-diagram) · [Org Chart](https://liquidglasskit.vercel.app/docs/org-chart) · [Gantt Chart](https://liquidglasskit.vercel.app/docs/gantt-chart) · [Word Cloud](https://liquidglasskit.vercel.app/docs/word-cloud) · [Treemap](https://liquidglasskit.vercel.app/docs/treemap) · [Scatter Plot](https://liquidglasskit.vercel.app/docs/scatter-plot) · [Radar Chart](https://liquidglasskit.vercel.app/docs/radar-chart) · [Funnel Chart](https://liquidglasskit.vercel.app/docs/funnel-chart) · [Candlestick Chart](https://liquidglasskit.vercel.app/docs/candlestick-chart) · [Heatmap](https://liquidglasskit.vercel.app/docs/heatmap) · [Stat](https://liquidglasskit.vercel.app/docs/stat) · [Leaderboard](https://liquidglasskit.vercel.app/docs/leaderboard) · [Gauge](https://liquidglasskit.vercel.app/docs/gauge) · [Number Ticker](https://liquidglasskit.vercel.app/docs/number-ticker) · [Stopwatch](https://liquidglasskit.vercel.app/docs/stopwatch) · [World Clock](https://liquidglasskit.vercel.app/docs/world-clock) · [Analog Clock](https://liquidglasskit.vercel.app/docs/analog-clock) · [Flip Clock](https://liquidglasskit.vercel.app/docs/flip-clock) |
| **Content and layout** | [Card](https://liquidglasskit.vercel.app/docs/card) · [Weather Card](https://liquidglasskit.vercel.app/docs/weather-card) · [Testimonial](https://liquidglasskit.vercel.app/docs/testimonial) · [Product Card](https://liquidglasskit.vercel.app/docs/product-card) · [Shopping Cart](https://liquidglasskit.vercel.app/docs/shopping-cart) · [Coupon](https://liquidglasskit.vercel.app/docs/coupon) · [Receipt](https://liquidglasskit.vercel.app/docs/receipt) · [Ticket](https://liquidglasskit.vercel.app/docs/ticket) · [Pricing Table](https://liquidglasskit.vercel.app/docs/pricing-table) · [Flip Card](https://liquidglasskit.vercel.app/docs/flip-card) · [Tilt Card](https://liquidglasskit.vercel.app/docs/tilt-card) · [Spotlight Card](https://liquidglasskit.vercel.app/docs/spotlight-card) · [Bento Grid](https://liquidglasskit.vercel.app/docs/bento-grid) · [Masonry Grid](https://liquidglasskit.vercel.app/docs/masonry-grid) · [Card Stack](https://liquidglasskit.vercel.app/docs/card-stack) · [Avatar](https://liquidglasskit.vercel.app/docs/avatar) · [Avatar Group](https://liquidglasskit.vercel.app/docs/avatar-group) · [Chip](https://liquidglasskit.vercel.app/docs/chip) · [Kbd](https://liquidglasskit.vercel.app/docs/kbd) · [Separator](https://liquidglasskit.vercel.app/docs/separator) · [Typography](https://liquidglasskit.vercel.app/docs/typography) · [Code Block](https://liquidglasskit.vercel.app/docs/code-block) · [JSON Viewer](https://liquidglasskit.vercel.app/docs/json-viewer) · [QR Code](https://liquidglasskit.vercel.app/docs/qr-code) · [Map](https://liquidglasskit.vercel.app/docs/map) · [PDF Viewer](https://liquidglasskit.vercel.app/docs/pdf-viewer) · [Marquee](https://liquidglasskit.vercel.app/docs/marquee) · [Accordion](https://liquidglasskit.vercel.app/docs/accordion) · [Collapsible](https://liquidglasskit.vercel.app/docs/collapsible) · [Scroll Area](https://liquidglasskit.vercel.app/docs/scroll-area) · [Resizable Panels](https://liquidglasskit.vercel.app/docs/resizable-panels) · [Aspect Ratio](https://liquidglasskit.vercel.app/docs/aspect-ratio) · [Compare Slider](https://liquidglasskit.vercel.app/docs/compare-slider) · [360 Viewer](https://liquidglasskit.vercel.app/docs/viewer-360) · [Magnifier](https://liquidglasskit.vercel.app/docs/magnifier) · [Sweep](https://liquidglasskit.vercel.app/docs/sweep) |
| **Media and conversation** | [Video Player](https://liquidglasskit.vercel.app/docs/video-player) · [Story Viewer](https://liquidglasskit.vercel.app/docs/story-viewer) · [Audio Player](https://liquidglasskit.vercel.app/docs/audio-player) · [Playlist](https://liquidglasskit.vercel.app/docs/playlist) · [Lyrics](https://liquidglasskit.vercel.app/docs/lyrics) · [Equalizer](https://liquidglasskit.vercel.app/docs/equalizer) · [Voice Input](https://liquidglasskit.vercel.app/docs/voice-input) · [Call Controls](https://liquidglasskit.vercel.app/docs/call-controls) · [Message Scroller](https://liquidglasskit.vercel.app/docs/message-scroller) · [Message](https://liquidglasskit.vercel.app/docs/message) · [Marker](https://liquidglasskit.vercel.app/docs/marker) · [Attachment](https://liquidglasskit.vercel.app/docs/attachment) · [Prompt Input](https://liquidglasskit.vercel.app/docs/prompt-input) · [Questionnaire](https://liquidglasskit.vercel.app/docs/questionnaire) · [Trace](https://liquidglasskit.vercel.app/docs/trace) |

## Work on it

```sh
pnpm install
pnpm dev      # the site on your computer
pnpm build    # the finished site, in .output/public
```

[`AGENTS.md`](AGENTS.md) explains how the project is built, for people and for AI assistants. [What's new](https://liquidglasskit.vercel.app/changelog)

## Licence

[MIT](LICENSE): free to use, also in things you sell. The behaviour under the glass is [UI SDK](https://www.npmjs.com/package/@ui-sdk/react).

<sub>Inspired by Liquid Glass (liquidglass.onemorethink.dev).</sub>
