import type { L } from '../site/i18n'

/**
 * The components by kind: the one place that says which kinds there are, what they are called,
 * what stands in each and in which order. The docs sidebar, the menu on a phone, the page of all
 * components, previous / next and the skill's index read it, and the build fails when README.md's
 * tables (scripts/ai-files.ts) or the pages in content.ts say something else.
 * A new component goes into one of these, beside what one would look at with it.
 */
export const KINDS: { id: string; title: L; pages: string[] }[] = [
  {
    id: 'buttons',
    title: { en: 'Buttons and tools', tr: 'Butonlar ve araçlar' },
    pages: ['button', 'action-button', 'slide-to-confirm', 'button-group', 'toggle', 'toggle-group', 'split-button', 'copy-button', 'floating-action-button', 'toolbar', 'action-bar'],
  },
  {
    id: 'navigation',
    title: { en: 'Finding one\'s way', tr: 'Gezinme' },
    pages: ['navbar', 'navigation-menu', 'sidebar', 'tab-bar', 'tabs', 'breadcrumb', 'table-of-contents', 'pagination', 'stepper', 'command', 'search'],
  },
  {
    id: 'forms',
    title: { en: 'Forms and fields', tr: 'Formlar ve alanlar' },
    pages: [
      'form', 'field', 'input', 'input-group', 'textarea', 'number-input', 'password-input', 'phone-input', 'otp-input', 'tags-input', 'editable-text', 'rich-text-editor', 'file-upload',
      'image-cropper', 'signature-pad',
    ],
  },
  {
    id: 'choosing',
    title: { en: 'Choosing', tr: 'Seçim' },
    pages: ['switch', 'checkbox', 'radio-group', 'choice-card', 'select', 'native-select', 'combobox', 'multi-select', 'listbox', 'tree-view', 'slider', 'knob', 'color-picker', 'rating', 'emoji-picker'],
  },
  {
    id: 'dates',
    title: { en: 'Dates and times', tr: 'Tarih ve saat' },
    pages: ['calendar', 'date-picker', 'date-range-picker', 'time-picker', 'date-reel', 'event-calendar'],
  },
  {
    id: 'overlays',
    title: { en: 'What opens', tr: 'Açılanlar' },
    pages: ['dropdown-menu', 'menu', 'context-menu', 'menubar', 'popover', 'tooltip', 'hover-card', 'popconfirm', 'dialog', 'sheet', 'floating-window', 'lightbox', 'tour'],
  },
  {
    id: 'news',
    title: { en: 'News and waiting', tr: 'Bildirim ve bekleme' },
    pages: ['toast', 'alert', 'banner', 'empty-state', 'progress', 'progress-circle', 'top-loading-bar', 'spinner', 'skeleton', 'status-dot', 'badge'],
  },
  {
    id: 'lists',
    title: { en: 'Lists and figures', tr: 'Listeler ve sayılar' },
    pages: ['table', 'data-table', 'filters', 'item', 'description-list', 'timeline', 'sortable-list', 'kanban', 'chart', 'stat', 'number-ticker'],
  },
  {
    id: 'content',
    title: { en: 'Content and layout', tr: 'İçerik ve düzen' },
    pages: [
      'card', 'avatar', 'avatar-group', 'chip', 'kbd', 'separator', 'typography', 'code-block', 'qr-code', 'marquee', 'accordion', 'collapsible', 'scroll-area', 'resizable-panels', 'aspect-ratio',
      'compare-slider', 'sweep',
    ],
  },
  {
    id: 'media',
    title: { en: 'Media and conversation', tr: 'Medya ve sohbet' },
    pages: ['video-player', 'audio-player', 'voice-input', 'message-scroller', 'message', 'marker', 'attachment', 'prompt-input', 'questionnaire', 'trace'],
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
