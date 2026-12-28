// Finds the component for a need said in words: plain word matching over what the docs say of each one,
// rare words counting more, and a list of the names other kits and people use for the same thing.
import type { Component } from './data.ts'

/** What others call it, by slug. Phrases count as a whole. */
const ALSO: Record<string, string> = {
  button: 'cta|call to action|link button|press',
  'action-button': 'async button|loading button|submit button|deploy|publish|save button|pending',
  'sign-in-buttons': 'social login|social sign in|oauth buttons|login buttons|single sign-on|sso|passkey button|auth buttons',
  'slide-to-confirm': 'swipe to pay|slide to pay|slide to unlock|swipe to confirm|slider button|confirm payment',
  'hold-button': 'hold to confirm|long press button|press and hold|hold to delete|hold to submit|confirm button',
  'button-group': 'segmented buttons|icon buttons|actions row|map controls',
  toggle: 'mute|toggle button|favourite|favorite|bookmark|like button|star button',
  'like-button': 'heart button|favorite button|favourite|upvote|star button|bookmark button|helpful button|reaction count',
  'follow-button': 'subscribe button|join button|connect button|unfollow|following|add friend',
  'toggle-group': 'bold italic underline|text alignment|formatting buttons',
  'split-button': 'button with dropdown|send later|merge options',
  'copy-button': 'clipboard|copy to clipboard|copy link',
  'download-button': 'save file|export button|file download|download progress|fetch button',
  'floating-action-button': 'fab|speed dial|plus button',
  'radial-menu': 'pie menu|marking menu|circular menu|circle menu|radial|action ring|tool wheel',
  'back-to-top': 'scroll to top|go to top|jump to top|return to top|up button',
  toolbar: 'editor tools|overflow tools|ribbon',
  'action-bar': 'selected rows|ticked rows|items are selected|rows are selected|bulk delete|bulk actions|selection bar|unsaved changes|batch',
  navbar: 'header|top bar|site header|app bar|navigation bar|hamburger',
  'page-header': 'page header|large title|title bar|app bar|top app bar|page title|collapsing header|sticky header',
  footer: 'footer|site footer|sitemap|legal links|copyright line|bottom of the page',
  'navigation-menu': 'mega menu|flyout menu',
  'app-switcher': 'waffle menu|app launcher|nine dots|apps grid|product switcher|app menu|suite navigation',
  'workspace-switcher': 'team switcher|organization switcher|org switcher|project switcher|tenant switcher|company switcher|change team',
  sidebar: 'admin navigation|navigation for an app|side navigation|side nav|drawer navigation|rail',
  'user-menu': 'account menu|profile menu|avatar menu|account switcher|profile dropdown|user button',
  'tab-bar': 'bottom navigation|bottom nav|bottom tabs|mobile navigation|dock',
  dock: 'launcher|app bar|taskbar|macos dock|magnify icons|app launcher|quick launch',
  tabs: 'switch between|day week month|segmented control|switch between views|view switcher',
  'browser-tabs': 'closable tabs|document tabs|editor tabs|file tabs|draggable tabs|open pages|chrome tabs|dynamic tabs|tab strip',
  breadcrumb: 'breadcrumbs|path|folder path',
  'table-of-contents': 'toc|on this page|scrollspy|outline of an article',
  'scroll-progress': 'reading progress|reading bar|scroll indicator|page progress|read progress|article progress',
  pagination: 'page through|pager|page numbers|next page|previous page',
  stepper: 'wizard|steps|multi-step|multi step form|checkout steps|onboarding steps',
  command: 'command palette|cmdk|cmd k|spotlight|quick actions|launcher',
  search: 'search bar|search field|global search|site search|autosuggest',
  form: 'validation|server errors|submit|contact form|sign up form|signup',
  field: 'label|hint|helper text|error message|fieldset|form control',
  input: 'text field|textfield|email field|text box|textbox',
  'input-group': 'input with button|prefix|suffix|addon|input with icon',
  textarea: 'multiline|message field|comment box|autosize|auto-grow',
  'code-editor': 'editor|syntax highlighting|json editor|sql editor|code input|code field|source|ide|monospace input',
  'number-input': 'quantity|spinbutton|increment|counter input|plus minus|guests',
  'password-input': 'show password|password strength|new password',
  'phone-input': 'telephone|country code|mobile number',
  'address-input': 'address form|address autocomplete|shipping address|billing address|postal address|street field|places autocomplete',
  'masked-input': 'mask|input mask|pattern input|formatted input|plate|serial number|tax number|zip code|postcode|iban',
  'card-input': 'payment|credit card|debit card|checkout|cvv|cvc|expiry',
  'otp-input': 'verification code|one-time code|2fa|pin code|two-factor|sms code',
  'number-keypad': 'pin pad|numpad|numeric keypad|dial pad|dialer|passcode|keypad|pin entry|amount entry',
  'virtual-keyboard': 'on-screen keyboard|onscreen keyboard|osk|soft keyboard|touch keyboard|kiosk keyboard',
  calculator: 'calc|sum|arithmetic|math pad|adding machine|percentage calculator',
  'shortcut-recorder': 'hotkey|keybinding|key binding|key recorder|hotkey input|keyboard shortcut input|rebind',
  'tags-input': 'token input|keywords|add tags|email recipients',
  'editable-text': 'inline edit|edit in place|rename title|click to edit',
  'rich-text-editor': 'wysiwyg|text editor|tiptap|markdown editor|format text',
  'file-upload': 'dropzone|drag and drop files|upload|attach file|file picker',
  'barcode-scanner': 'qr scanner|qr reader|barcode reader|scan|camera|ean|upc|ticket scanner|code reader',
  'image-cropper': 'crop|crop photo|crop avatar|zoom and rotate photo',
  'signature-pad': 'signature|draw signature|sign document',
  'drawing-canvas': 'sketch|sketchpad|paint|whiteboard|annotate|annotation|freehand|draw on image|doodle|ink',
  switch: 'toggle setting|on off|enable|disable setting|dark mode switch',
  'theme-switcher': 'dark mode|dark mode toggle|theme toggle|color scheme|light and dark|night mode|mode toggle|appearance',
  checkbox: 'yes or no|tick box|accept terms|consent|check',
  'radio-group': 'radio buttons|one of several|single choice in a form',
  'choice-card': 'plan picker|pricing plans|radio cards|selectable cards|delivery options',
  select: 'dropdown|dropdown select|picker|listbox button',
  'native-select': 'system select|mobile select|country select',
  combobox: 'searchable dropdown|autocomplete|typeahead|searchable select|async select|autosuggest',
  'multi-select': 'pick several|choose several|multiple select|select several|assign people',
  'country-picker': 'country select|country dropdown|country list|nationality|flag picker|region picker',
  listbox: 'selectable list|two-pane picker|folders list',
  'transfer-list': 'dual listbox|dual list|shuttle|pick list|two lists|assign|move between lists',
  cascader: 'cascading select|nested select|dependent dropdowns|category picker|location picker|miller columns|multi-level select',
  'wheel-picker': 'wheel|spinner|drum picker|scroll picker|roller|slot',
  'tree-view': 'file tree|file explorer|folder tree|hierarchy|nested list',
  slider: 'range|volume|brightness|range slider|price range',
  knob: 'dial|rotary|gain|potentiometer',
  joystick: 'thumbstick|analog stick|d-pad|direction pad|virtual stick|game controller|gamepad',
  'xy-pad': 'xy controller|2d slider|two-axis slider|touchpad|kaoss pad|position picker',
  'color-picker': 'colour picker|hex|swatches|eyedropper|palette',
  'gradient-picker': 'gradient editor|gradient generator|color stops|background picker|css gradient',
  'seat-picker': 'seat map|seating chart|seat selector|cinema seats|seatmap|seating plan|table picker',
  'font-picker': 'typeface|font family|font select|google fonts|typography picker',
  rating: 'stars|star rating|review score|feedback score',
  poll: 'vote|voting|survey|ballot',
  'emoji-picker': 'emoji|reactions|emoticon',
  'icon-picker': 'icon select|symbol picker|glyph picker|folder icon|icon chooser',
  calendar: 'month view|pick days|availability|days off',
  'date-picker': 'due date|date field|birthday|date input|deadline',
  'date-range-picker': 'date range|check-in check-out|booking dates|from to dates|report period|trip dates',
  'month-picker': 'month|month field|billing month|year and month|period',
  'booking-slots': 'appointment|booking|scheduler|time slots|reservation|availability',
  'time-picker': 'time field|opening hours|appointment time|time slot',
  'time-zone-picker': 'timezone|time zone select|utc offset|gmt|iana|world time',
  'date-reel': 'wheel picker|scroll wheel date|ios date picker|drum picker|reminder time',
  'duration-picker': 'timer|time span|length of time|hours and minutes|countdown setter',
  'event-calendar': 'scheduler|week view|agenda|appointments|bookings calendar|google calendar',
  'dropdown-menu': 'three dots|kebab menu|more actions|overflow menu|ellipsis|actions menu',
  menu: 'submenu|checkable menu|view options|menu with checkboxes',
  'language-switcher': 'locale switcher|language picker|language menu|i18n|translation menu',
  'context-menu': 'right click|right-click|long press menu',
  menubar: 'main menu|file edit view|desktop menu|application menu',
  popover: 'notification bell|popup|small panel|bubble|popout',
  'dynamic-island': 'live activity|live activities|now playing pill|status pill|ongoing call|notch',
  'control-center': 'quick settings|settings panel|smart home|device controls|brightness|volume tile|control panel',
  tooltip: 'hint on hover|icon name|title on hover',
  'hover-card': 'profile preview|link preview|preview on hover',
  hotspot: 'hotspots|image hotspot|image map|annotation|annotations|shoppable image|point of interest|marker on a picture|pin',
  popconfirm: 'are you sure|confirm delete|delete confirmation|inline confirmation',
  dialog: 'modal|alert dialog|lightbox form|modal window|confirm dialog|popup window|overlay',
  sheet: 'drawer|bottom sheet|side panel|slide over|slideover|off-canvas|cart panel|filter panel',
  'share-sheet': 'share|share menu|share dialog|social share|send to|native share|web share|activity sheet',
  'floating-window': 'draggable window|picture in picture|pip|inspector window|movable panel',
  lightbox: 'zoom a picture|zoom picture|image gallery|photo viewer|zoom image|fullscreen image|enlarge photo',
  'quick-look': 'file preview|preview|file viewer|document preview|attachment preview|space bar preview|pdf preview',
  'lock-screen': 'lockscreen|lock|unlock|slide to unlock|passcode|pin code|idle screen|screen saver|screensaver',
  tour: 'product tour|walkthrough|coach marks|spotlight tour|feature guide|intro',
  toast: 'snackbar|notification|undo message|saved message|sonner',
  confetti: 'celebration|party|fireworks|success animation|particles',
  'notification-center': 'inbox|notification bell|alerts list|unread count|activity inbox|notification drawer|notification list',
  alert: 'payment failed|went wrong|callout|inline message|warning box|error box|info box|notice',
  banner: 'announcement|cookie banner|site-wide message|maintenance notice',
  'cookie-consent': 'cookie banner|cookie notice|cookies|consent|gdpr|privacy banner|tracking consent|cookie preferences|cookie settings',
  'empty-state': 'no results|nothing here|zero state|blank slate|empty list',
  'result-page': 'success page|confirmation page|order confirmation|thank you page|payment failed|receipt|status page|outcome',
  'onboarding-checklist': 'getting started|setup guide|first steps|setup checklist|activation|welcome|to do list|tasks',
  progress: 'progress bar|loading bar|upload progress|percent done',
  'progress-circle': 'progress ring|circular progress|activity rings|radial|donut progress',
  battery: 'charge|battery level|power|charging|battery indicator|low battery',
  'storage-meter': 'disk usage|disk space|quota|stacked bar|segmented progress|usage meter',
  'top-loading-bar': 'nprogress|route change|page loading|navigation loading',
  spinner: 'loader|loading indicator|loading spinner|activity indicator',
  skeleton: 'placeholder|while it loads|placeholder loading|shimmer|loading placeholder|content loader',
  'status-dot': 'online indicator|presence|health status|service status|uptime',
  badge: 'new label|beta label|pill',
  table: 'invoice table|simple table|rows and columns|pricing table|comparison table',
  'data-table': 'sorted and searched|searchable table|table of|data grid|datagrid|sortable table|filterable table|admin table|crud|row selection|tanstack table|sort and filter',
  'tree-table': 'treegrid|tree grid|nested table|expandable rows|hierarchical table|outline table',
  filters: 'filter by|filter builder|query builder|conditions|filter chips|advanced filter',
  item: 'list row|settings row|swipe to delete|list item|inbox|notification list|list of',
  'virtual-list': 'infinite scroll|infinite list|windowing|virtualized list|long list|feed|log',
  'description-list': 'key value|details list|metadata|definition list|order details|specs',
  timeline: 'activity feed|order tracking|history|changelog|audit log|tracking',
  'activity-feed': 'activity log|audit log|news feed|recent activity|event feed|changelog feed',
  'comment-thread': 'comments|comment section|replies|nested comments|discussion|threaded comments',
  'sortable-list': 'drag to reorder|reorder|drag and drop list|dnd|rearrange|put in order',
  kanban: 'board|trello|columns of cards|task board|pipeline',
  chart: 'line chart|bar chart|area chart|pie chart|donut chart|sparkline|graph|plot|recharts',
  'sankey-chart': 'sankey diagram|flow chart of amounts|money flow|energy flow|alluvial',
  'flow-diagram': 'flowchart|flow chart|process diagram|decision tree|workflow',
  'org-chart': 'organization chart|organigram|company chart|team tree|hierarchy',
  'gantt-chart': 'project plan|roadmap|project timeline|schedule chart|milestones',
  'word-cloud': 'tag cloud|wordle|text cloud|most used words',
  treemap: 'tree map|area chart of parts|disk usage|heat tiles|hierarchy chart|mosaic',
  'scatter-plot': 'bubble chart|xy chart|point chart|correlation|dot plot',
  'radar-chart': 'spider chart|web chart|star chart|polar chart|skills chart|radar',
  'funnel-chart': 'conversion funnel|sales funnel|pipeline chart|drop-off|steps chart',
  'candlestick-chart': 'ohlc|candles|stock chart|trading chart|price chart|kline',
  heatmap: 'heat map|contribution graph|activity calendar|calendar heatmap|matrix|correlation',
  stat: 'kpi|metric|metrics|dashboard numbers|figures|statistic|revenue',
  leaderboard: 'ranking|high scores|scoreboard|podium|standings|top players',
  gauge: 'meter|dial|speedometer|thermometer|radial gauge|battery level',
  'number-ticker': 'countdown|count up|animated number|counter animation|odometer',
  stopwatch: 'timer|chronometer|laps|time tracker|elapsed time',
  'world-clock': 'time zones|city clock|clocks|local time|meeting planner',
  'analog-clock': 'clock face|clock widget|watch face|wall clock|hands',
  'flip-clock': 'split flap|digital clock|desk clock|flap display|big clock',
  card: 'widget|weather card|now playing|glass panel over image|tile|container',
  'weather-card': 'forecast|temperature|weather widget|climate',
  testimonial: 'review|customer quote|social proof|recommendation',
  'product-card': 'shop card|store item|product tile|ecommerce card|item for sale|add to cart|product grid',
  'shopping-cart': 'cart|basket|bag|checkout summary|order summary|minicart|line items',
  coupon: 'voucher|promo code|discount code|promotion|gift voucher|offer',
  receipt: 'bill|invoice|order confirmation|proof of purchase|sales slip',
  ticket: 'boarding pass|event ticket|admission|pass|entry pass|seat ticket',
  'pricing-table': 'pricing|plans|subscription|tiers|price list|monthly yearly toggle|compare plans|billing plans',
  'flip-card': 'flip cards|flashcard|flash card|two-sided card|double-sided card|card flip|turn over card',
  'tilt-card': '3d card|tilting card|parallax card|hover tilt|perspective card|holographic card',
  'spotlight-card': 'glow card|hover glow|cursor light|mouse follow card|magic card|feature cards',
  'bento-grid': 'bento|bento box|bento layout|feature grid|tile grid|widget board',
  'masonry-grid': 'masonry|masonry layout|pinterest grid|waterfall layout|photo wall|staggered grid',
  'card-stack': 'swipe cards|swipeable cards|card deck|pile of cards|stacked cards|flashcards',
  avatar: 'profile picture|user photo|initials|user image',
  'avatar-group': 'facepile|stacked avatars|members|collaborators',
  chip: 'tag|pill|filter chip|label|token',
  kbd: 'keyboard shortcut|hotkey|key hint|keycap',
  separator: 'divider|hr|line between|or divider',
  typography: 'prose|markdown|article|blog post|blockquote|headings|cms content',
  'code-block': 'syntax highlighting|code snippet|terminal command|diff|source code',
  'json-viewer': 'json tree|object inspector|data inspector|json explorer|payload viewer|response viewer|json formatter',
  'qr-code': 'qr|barcode|scan code|wifi code',
  map: 'maps|places|locations|markers|pins|slippy map|store finder|geo|route|directions',
  'pdf-viewer': 'pdf|document viewer|document reader|pdf reader|pdf.js|preview|contract|invoice',
  marquee: 'logos|scroll by|logo cloud|ticker|scrolling logos|infinite scroll of logos|testimonials row',
  accordion: 'faq|questions and answers|expandable list|collapse group',
  collapsible: 'show more|read more|expandable|advanced settings|disclosure|collapse',
  'scroll-area': 'scrollable list|scrollable area|custom scrollbar|scroll container|horizontal scroll|overflow list',
  'resizable-panels': 'split view|split pane|resizer|master detail|draggable divider',
  'aspect-ratio': 'image placeholder|16:9|16 by 9|responsive image|cover image|picture',
  'compare-slider': 'before after|before and after|image comparison',
  'viewer-360': '360 degree viewer|product spin|spin viewer|turntable|3d viewer|rotate product|360 image',
  magnifier: 'magnifying glass|loupe|image zoom|zoom lens|product zoom|hover zoom',
  sweep: 'page transition|view transition|theme transition|full-screen transition',
  'video-player': 'video|movie|youtube|captions|fullscreen video',
  'story-viewer': 'stories|status|reels|story ring|instagram stories|whatsapp status|what\'s new|highlights|story bar',
  'audio-player': 'audio|podcast|music player|voice note playback|waveform|song',
  playlist: 'music player|album|queue|track list|tracklist|songs|up next|podcast episodes',
  lyrics: 'karaoke|synced lyrics|transcript|lrc|song text|captions list|follow along',
  equalizer: 'eq|graphic equalizer|audio equalizer|band sliders|vertical sliders|mixer|tone control',
  'voice-input': 'record voice|microphone|dictation|voice message|speech to text',
  'call-controls': 'video call|mute button|hang up|end call|meeting controls|answer call|decline|phone call|call bar',
  'message-scroller': 'chatbot|chat window|chat history|auto scroll|conversation view|stick to bottom',
  message: 'chat bubble|chat message|streaming answer|ai answer|comment|typing indicator',
  marker: 'date divider|unread line|day separator|new messages line',
  attachment: 'attached file|file chip|image attachment|file preview',
  'prompt-input': 'chatbot|chat input|composer|ai prompt box|message composer|ask ai|chatgpt input',
  questionnaire: 'onboarding survey|survey|quiz|poll|onboarding questions|one question at a time',
  trace: 'chain of thought|reasoning|tool calls|thinking steps|citations|sources|agent steps',
}

const STOP = new Set('a an and are as at be but by can do for from has have how i if in into is it its let lets like me my need needs of on one or our people person show shows so some something that the their them then there they thing this to up use used user users want wants we what when where which who will with would you your component components glass liquid add build make create app page screen ui react'.split(' '))

const stem = (w: string) =>
  w
    .replace(/(?<=\w{3})ies$/, 'y')
    .replace(/(?<=\w{2}(?:ch|sh|ss|x))es$/, '')
    .replace(/(?<=\w{2}[^s])s$/, '')
    .replace(/(?<=\w{4})(?:ing|ed)$/, '')
    .replace(/(?<=\w{3}[^aeiou])e$/, '')
const plain = (text: string) => text.toLowerCase().replace(/`|\*\*/g, '').replace(/colour/g, 'color')
const words = (text: string) =>
  plain(text)
    .split(/[^a-z0-9]+/)
    .filter((w) => w && !STOP.has(w))
    .map(stem)

/** Words in their order, without the little ones: what a phrase is looked up in. */
const line = (text: string) => ` ${words(text).join(' ')} `

export type Found = { component: Component; score: number }

export function finder(components: Component[]) {
  const docs = components.map((c) => {
    const fields: [text: string, weight: number][] = [
      [`${c.title} ${c.slug}`, 7],
      [(ALSO[c.slug] ?? '').replaceAll('|', ' '), 5],
      [c.verb, 2],
      [c.signature, 2],
      [c.use.join(' '), 2],
      [c.description, 1.5],
    ]
    const weights = new Map<string, number>()
    for (const [text, weight] of fields) for (const w of new Set(words(text))) weights.set(w, Math.max(weights.get(w) ?? 0, weight) + (weights.has(w) ? 0.5 : 0))
    // The names it goes by, as phrases: the more words of one are said together, the surer it is.
    const names = [...new Set([c.title, ...(ALSO[c.slug] ?? '').split('|')].map(line).filter((n) => n.trim()))]
    return { component: c, weights, names }
  })
  const seen = new Map<string, number>()
  for (const d of docs) for (const w of d.weights.keys()) seen.set(w, (seen.get(w) ?? 0) + 1)
  const rare = (w: string) => Math.log(1 + docs.length / (seen.get(w) ?? docs.length))

  return (need: string, limit = 5): Found[] => {
    const asked = [...new Set(words(need))]
    const said = line(need)
    const exact = plain(need).replace(/[^a-z0-9]/g, '')
    return docs
      .map(({ component, weights, names }) => {
        let score = asked.reduce((sum, w) => sum + (weights.get(w) ?? 0) * rare(w), 0)
        const best = Math.max(0, ...names.filter((n) => said.includes(n)).map((n) => n.trim().split(' ').length))
        if (best) score += 14 + best * 10
        if ([component.name, component.slug, component.title].some((n) => plain(n).replace(/[^a-z0-9]/g, '') === exact)) score += 1000
        return { component, score }
      })
      .filter((f) => f.score > 4)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
  }
}

export const KNOWN_AS = ALSO
