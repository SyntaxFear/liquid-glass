
/**
 * The components by kind: the one place that says which kinds there are, what they are called,
 * what stands in each and in which order. The docs sidebar, the menu on a phone, the page of all
 * components, previous / next and the skill's index read it, and the build fails when README.md's
 * table (scripts/ai-files.ts) or the pages in content.ts say something else.
 * A new component goes into one of these, beside what one would look at with it.
 */
export const KINDS: { id: string; title: string; pages: string[] }[] = [
  {
    id: 'buttons',
    title: 'Buttons and tools',
    pages: ['button', 'action-button', 'sign-in-buttons', 'slide-to-confirm', 'hold-button', 'button-group', 'toggle', 'like-button', 'follow-button', 'toggle-group', 'split-button', 'copy-button', 'download-button', 'floating-action-button', 'radial-menu', 'back-to-top', 'toolbar', 'action-bar'],
  },
  {
    id: 'navigation',
    title: 'Finding one\'s way',
    pages: ['navbar', 'page-header', 'footer', 'navigation-menu', 'app-switcher', 'workspace-switcher', 'sidebar', 'user-menu', 'tab-bar', 'dock', 'tabs', 'browser-tabs', 'breadcrumb', 'table-of-contents', 'scroll-progress', 'pagination', 'stepper', 'command', 'search'],
  },
  {
    id: 'forms',
    title: 'Forms and fields',
    pages: [
      'form', 'field', 'input', 'input-group', 'textarea', 'code-editor', 'number-input', 'password-input', 'phone-input', 'address-input', 'masked-input', 'card-input', 'otp-input', 'number-keypad', 'virtual-keyboard', 'calculator', 'shortcut-recorder', 'tags-input', 'editable-text', 'rich-text-editor', 'file-upload', 'barcode-scanner',
      'image-cropper', 'signature-pad', 'drawing-canvas',
    ],
  },
  {
    id: 'choosing',
    title: 'Choosing',
    pages: ['switch', 'theme-switcher', 'checkbox', 'radio-group', 'choice-card', 'select', 'native-select', 'combobox', 'multi-select', 'country-picker', 'listbox', 'transfer-list', 'cascader', 'wheel-picker', 'tree-view', 'slider', 'knob', 'joystick', 'xy-pad', 'color-picker', 'gradient-picker', 'seat-picker', 'font-picker', 'rating', 'poll', 'emoji-picker', 'icon-picker'],
  },
  {
    id: 'dates',
    title: 'Dates and times',
    pages: ['calendar', 'date-picker', 'date-range-picker', 'month-picker', 'booking-slots', 'time-picker', 'time-zone-picker', 'date-reel', 'duration-picker', 'event-calendar'],
  },
  {
    id: 'overlays',
    title: 'What opens',
    pages: ['dropdown-menu', 'menu', 'language-switcher', 'context-menu', 'menubar', 'popover', 'dynamic-island', 'control-center', 'tooltip', 'hover-card', 'hotspot', 'popconfirm', 'dialog', 'sheet', 'share-sheet', 'floating-window', 'lightbox', 'quick-look', 'lock-screen', 'tour'],
  },
  {
    id: 'news',
    title: 'News and waiting',
    pages: ['toast', 'confetti', 'notification-center', 'alert', 'banner', 'cookie-consent', 'empty-state', 'result-page', 'onboarding-checklist', 'progress', 'progress-circle', 'battery', 'storage-meter', 'top-loading-bar', 'spinner', 'skeleton', 'status-dot', 'badge'],
  },
  {
    id: 'lists',
    title: 'Lists and figures',
    pages: ['table', 'data-table', 'tree-table', 'filters', 'item', 'virtual-list', 'description-list', 'timeline', 'activity-feed', 'comment-thread', 'sortable-list', 'kanban', 'chart', 'sankey-chart', 'flow-diagram', 'org-chart', 'gantt-chart', 'word-cloud', 'treemap', 'scatter-plot', 'radar-chart', 'funnel-chart', 'candlestick-chart', 'heatmap', 'stat', 'leaderboard', 'gauge', 'number-ticker', 'stopwatch', 'world-clock', 'analog-clock', 'flip-clock'],
  },
  {
    id: 'content',
    title: 'Content and layout',
    pages: [
      'card', 'weather-card', 'testimonial', 'product-card', 'shopping-cart', 'coupon', 'receipt', 'ticket', 'pricing-table', 'flip-card', 'tilt-card', 'spotlight-card', 'bento-grid', 'masonry-grid', 'card-stack', 'avatar', 'avatar-group', 'chip', 'kbd', 'separator', 'typography', 'code-block', 'json-viewer', 'qr-code', 'map', 'pdf-viewer', 'marquee', 'accordion', 'collapsible', 'scroll-area', 'resizable-panels', 'aspect-ratio',
      'compare-slider', 'viewer-360', 'magnifier', 'sweep',
    ],
  },
  {
    id: 'media',
    title: 'Media and conversation',
    pages: ['video-player', 'story-viewer', 'audio-player', 'playlist', 'lyrics', 'equalizer', 'voice-input', 'call-controls', 'message-scroller', 'message', 'marker', 'attachment', 'prompt-input', 'questionnaire', 'trace'],
  },
]

/** The pages in the order of KINDS. Says which page has no kind, or two, or is gone, rather than leaving it out. */
export function byKind<P extends { slug: string }>(pages: P[]): P[] {
  const order = KINDS.flatMap((k) => k.pages)
  const twice = order.filter((slug, i) => order.indexOf(slug) !== i)
  const homeless = pages.filter((p) => !order.includes(p.slug)).map((p) => p.slug)
  const gone = order.filter((slug) => !pages.some((p) => p.slug === slug))
  if (twice.length || homeless.length || gone.length)
    throw new Error(`[docs] src/docs/kinds.ts and content.ts do not agree.${homeless.length ? ` In no kind: ${homeless.join(', ')}.` : ''}${twice.length ? ` Twice: ${twice.join(', ')}.` : ''}${gone.length ? ` No such page: ${gone.join(', ')}.` : ''}`)
  return order.map((slug) => pages.find((p) => p.slug === slug)!)
}
