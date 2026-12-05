// The pages the kit's measurements visit, and each one's main motion as a finger does it.
//
// A step is one of:
//   ['tap', target]                         a touch down and up on the target's centre
//   ['drag', target, from, to, steps, ms]   a touch dragged across the target; `from` and `to` are
//                                           [x, y] as fractions of its box (may lie outside 0..1)
//   ['type', 'text']                        typed into what has focus, a key at a time
//   ['key', 'Escape']                       one key
//   ['fling', dy]                           the page scrolled by a flick of `dy` CSS px
//   ['wait', ms]
// `frameSteps` (with ['focus', target] and ['scroll', dy] besides) take their place in frames.mjs,
// where the clock stands still: a finger's timed drag is not taken whole there, so a slide is
// ended with the End key, and a flick's momentum, which the browser runs in real time, is a jump.
// A target is { sel, text?, nth?, page? }: the nth element matching `sel` inside the page's first
// stage (the hero demo), or anywhere in the document with `page: true` (what a popup portals out),
// whose label or text starts with `text`.
//
// `settle` is how long the page is left alone after it has loaded, `after` how long the motion is
// watched once the last step is done (both in ms, before the processor is slowed: the scripts wait
// in real time and the page is six times slower, so they are generous).

const tap = (sel, extra = {}) => ['tap', { sel, ...extra }]

export const PAGES = [
  { slug: 'landing', path: '/', settle: 4200, steps: [['drag', { sel: ':is([data-glass-value],[role=slider])', page: true }, [0.12, 0.5], [1.05, 0.5], 28, 22]], after: 3500, frameSteps: [['focus', { sel: ':is([data-glass-value] input,[role=slider])', page: true }], ['key', 'End']] },
  { slug: 'docs', path: '/docs/components', settle: 3500, steps: [['fling', 600]], after: 2500 },
  { slug: 'button', steps: [tap('button')] },
  { slug: 'action-button', steps: [tap('button')], after: 3500 },
  { slug: 'tabs', steps: [tap('[role=radio]', { text: 'Month' }), ['wait', 900], tap('[role=radio]', { text: 'Day' })] },
  { slug: 'badge', steps: [['wait', 1500]] },
  { slug: 'slide-to-confirm', steps: [['drag', { sel: ':is([data-glass-value],[role=slider])' }, [0.15, 0.5], [1.02, 0.5], 28, 22]], after: 2500, frameSteps: [['focus', { sel: ':is([data-glass-value] input,[role=slider])' }], ['key', 'End']] },
  { slug: 'card', steps: [['wait', 1500]] },
  { slug: 'slider', steps: [['drag', { sel: '[role=group]' }, [0.42, 0.5], [0.85, 0.5], 24, 22]] },
  { slug: 'switch', steps: [tap('[role=switch]'), ['wait', 900], tap('[role=switch]')] },
  { slug: 'checkbox', steps: [tap('[role=checkbox]'), ['wait', 900], tap('[role=checkbox]')] },
  { slug: 'radio-group', steps: [tap('[role=radio]'), ['wait', 900], tap('[role=radio]', { nth: 1 })] },
  { slug: 'progress', steps: [tap('button', { text: 'Upload' }), ['wait', 3500]] },
  { slug: 'select', steps: [tap('[role=combobox]'), ['wait', 1200], tap('[role=option]', { page: true, nth: 1 })] },
  { slug: 'button-group', steps: [tap('button', { text: 'Archive' }), ['wait', 700], tap('button', { text: 'More' })] },
  { slug: 'dropdown-menu', steps: [tap('button'), ['wait', 1200], tap('[role=menuitem]', { page: true })] },
  { slug: 'popover', steps: [tap('button'), ['wait', 1400], ['key', 'Escape']] },
  { slug: 'menu', steps: [tap('button'), ['wait', 1400], ['key', 'Escape']] },
  { slug: 'search', steps: [tap('input'), ['wait', 500], ['type', 'gla']], after: 2500 },
  { slug: 'input', steps: [tap('input'), ['wait', 400], ['type', 'me@']] },
  { slug: 'textarea', steps: [tap('textarea'), ['wait', 400], ['type', 'Ring twice, the bell is quiet and the door is at the back.']] },
  { slug: 'dialog', steps: [tap('button'), ['wait', 1600], ['key', 'Escape']] },
  { slug: 'sheet', steps: [tap('button'), ['wait', 1600], ['key', 'Escape']] },
  { slug: 'trace', steps: [['wait', 9500], tap('button', { text: 'Worked' }), ['wait', 700], tap('button', { text: 'Thought' })] },
  { slug: 'questionnaire', steps: [tap('label', { text: 'Two of us' }), ['wait', 1200], tap('button', { text: 'Back' }), ['wait', 700]] },
  { slug: 'prompt-input', steps: [tap('button', { text: 'Fast' }), ['wait', 1200], ['key', 'Escape'], ['wait', 900], ['focus', { sel: 'textarea' }], ['key', 'Shift+Enter'], ['wait', 500], ['key', 'Shift+Enter'], ['wait', 700]] },
  { slug: 'attachment', steps: [tap('[aria-haspopup=dialog]'), ['wait', 1400], ['key', 'Escape'], ['wait', 1000], tap('button[aria-label^=Remove]')] },
  { slug: 'marker', steps: [['wait', 1200]] },
  { slug: 'message-scroller', steps: [['drag', { sel: '[role=log]' }, [0.5, 0.5], [0.5, 1.2], 24, 16], ['wait', 900], tap('button[aria-label="Go to the newest"]'), ['wait', 900], tap('textarea'), ['type', 'On my way'], ['key', 'Enter']], after: 3000 },
  { slug: 'message', steps: [['wait', 600], tap('[data-glass-message]', { nth: 3 }), ['wait', 500], tap('[aria-label=React]'), ['wait', 1200], ['key', 'Escape']] },
  { slug: 'audio-player', steps: [['drag', { sel: '[data-slot=slider-track]' }, [0.1, 0.5], [0.8, 0.5], 24, 22], ['wait', 500]] },
  { slug: 'video-player', steps: [tap('[data-video-stage]'), ['wait', 1200], ['drag', { sel: '[data-video-timeline]' }, [0.2, 0.5], [0.7, 0.5], 20, 22], ['wait', 600]] },
  { slug: 'marquee', steps: [['wait', 2500]] },
  { slug: 'qr-code', steps: [['wait', 1500]] },
  { slug: 'event-calendar', steps: [tap('[data-event-value]')] },
  { slug: 'code-block', steps: [tap('button'), ['wait', 1200]] },
  { slug: 'timeline', steps: [['wait', 1500]] },
  { slug: 'item', steps: [['drag', { sel: 'li' }, [0.85, 0.5], [0.35, 0.5], 24, 16], ['wait', 700], ['key', 'Escape']] },
  { slug: 'resizable-panels', steps: [['drag', { sel: '[role=separator]' }, [0.5, 0.5], [90, 0.5], 24, 22], ['wait', 500], ['drag', { sel: '[role=separator]' }, [0.5, 0.5], [-160, 0.5], 24, 22]] },
  { slug: 'scroll-area', steps: [['drag', { sel: '[role=region]' }, [0.5, 0.8], [0.5, 0.1], 20, 16], ['wait', 900]] },
  { slug: 'collapsible', steps: [tap('button[aria-expanded]'), ['wait', 700], tap('button[aria-expanded]')] },
  { slug: 'number-ticker', steps: [tap('button', { text: 'Count again' }), ['wait', 2200]] },
  { slug: 'stat', steps: [tap('[role=radio]', { text: 'Year' }), ['wait', 1800], tap('[role=radio]', { text: 'Week' })], after: 1800 },
  { slug: 'top-loading-bar', steps: [tap('button', { text: 'Guides' }), ['wait', 4000]] },
  { slug: 'progress-circle', steps: [tap('button', { text: 'Upload' }), ['wait', 4500]] },
  { slug: 'action-bar', steps: [tap('[aria-label="Clear the selection"]'), ['wait', 700], tap('input[type=checkbox]')], after: 1500 },
  { slug: 'toolbar', steps: [tap('[aria-haspopup=menu]'), ['wait', 1200], tap('[role^=menuitem]', { page: true })], after: 1500 },
  { slug: 'navigation-menu', steps: [tap('button[aria-expanded]', { text: 'Travel' }), ['wait', 1200], tap('button[aria-expanded]', { text: 'Learn' }), ['wait', 900]] },
  { slug: 'sidebar', steps: [tap('button[aria-label="Toggle sidebar"]'), ['wait', 1400], ['key', 'Escape']], after: 900 },
  { slug: 'navbar', steps: [tap('button[aria-label=Menu]'), ['wait', 1400], ['key', 'Escape']], after: 900 },
  { slug: 'compare-slider', steps: [['drag', { sel: '[role=group]' }, [0.5, 0.5], [0.85, 0.5], 24, 22], ['wait', 500], ['drag', { sel: '[role=group]' }, [0.85, 0.5], [0.2, 0.5], 24, 22]] },
  { slug: 'floating-window', steps: [['drag', { sel: '[role=dialog] button' }, [0.3, 0.5], [0.3, 4], 20, 16], ['wait', 900], tap('button[aria-expanded=false]')], after: 1200 },
  { slug: 'lightbox', steps: [tap('button'), ['wait', 1400], ['key', 'ArrowRight'], ['wait', 1000], ['key', 'Escape']], after: 1200 },
  { slug: 'tour', steps: [tap('button', { text: 'Show me around' }), ['wait', 1200], ['key', 'ArrowRight'], ['wait', 1000], ['key', 'ArrowRight'], ['wait', 1000], ['key', 'Escape']] },
  { slug: 'popconfirm', steps: [tap('button'), ['wait', 1400], ['key', 'Escape']] },
  { slug: 'signature-pad', steps: [['drag', { sel: '[data-glass-signature] canvas[role=img]' }, [0.2, 0.55], [0.8, 0.3], 24, 16], ['wait', 300], tap('button', { text: 'Undo' }), ['wait', 700]] },
  { slug: 'editable-text', steps: [tap('h2'), ['wait', 900], ['key', 'Escape'], ['wait', 500], tap('h2'), ['wait', 900], ['key', 'Enter']] },
  { slug: 'filters', steps: [tap('button', { text: 'Filter' }), ['wait', 900], tap('[role=menuitem]', { text: 'Total' }), ['wait', 1200], ['key', 'Escape']] },
  { slug: 'time-picker', steps: [tap('button', { text: 'Choose a time' }), ['wait', 1400], ['key', 'Escape']] },
  { slug: 'tags-input', steps: [tap('[data-input-group-lines] > input'), ['type', 'sea,'], ['wait', 500], ['type', 'fishing boats at night,'], ['wait', 700], ['type', 'sea,']], after: 900 },
  { slug: 'otp-input', steps: [tap('[data-slot=otp-input] input'), ['type', '482196'], ['wait', 900]], after: 900 },
  { slug: 'phone-input', steps: [tap('button[role=combobox]'), ['wait', 1400], ['type', 'ge'], ['wait', 500], ['key', 'Enter']], after: 900 },
  { slug: 'password-input', steps: [tap('button[aria-pressed]'), ['wait', 600], tap('button[aria-pressed]')] },
  { slug: 'emoji-picker', steps: [tap('button[aria-haspopup]'), ['wait', 1200], ['type', 'cat'], ['wait', 500], ['key', 'Escape'], ['wait', 300], ['key', 'Escape']], after: 900 },
  { slug: 'rich-text-editor', steps: [tap('[role=textbox] h2'), ['type', 'We '], ['key', 'Enter'], ['wait', 500], ['key', 'Backspace'], ['wait', 500]] },
  { slug: 'copy-button', steps: [tap('button')], after: 2600 },
  { slug: 'floating-action-button', steps: [tap('button[aria-haspopup]'), ['wait', 1200], tap('button[aria-haspopup]')], after: 2000 },
  { slug: 'split-button', steps: [tap('button[aria-haspopup]'), ['wait', 1200], ['key', 'Escape']], after: 2000 },
  { slug: 'toggle-group', steps: [tap('button[aria-label=Italic]'), ['wait', 600], tap('button[aria-label=Underline]')] },
  { slug: 'toggle', steps: [tap('button', { text: 'Mute' }), ['wait', 700], tap('button', { text: 'Mute' })] },
  { slug: 'kanban', steps: [tap('button[aria-label="Fold To do"]'), ['wait', 700], tap('button[aria-label="Unfold To do"]')], after: 700 },
  { slug: 'menubar', steps: [tap('[role=menuitem]'), ['wait', 1200], tap('[role=menuitem]', { text: 'View' }), ['wait', 900]] },
  { slug: 'command', steps: [tap('input[role=combobox]'), ['type', 'ex'], ['wait', 600], ['key', 'Escape'], ['wait', 600]] },
  { slug: 'chart', steps: [['drag', { sel: '[role=slider]' }, [0.15, 0.5], [0.92, 0.5], 24, 22]] },
  { slug: 'image-cropper', steps: [['drag', { sel: '[data-slot=image-cropper-viewport]' }, [0.5, 0.4], [0.9, 0.5], 24, 16], ['wait', 900], tap('button[aria-label="Rotate"]'), ['wait', 1300], tap('button[aria-label="Flip"]')], after: 1500 },
  { slug: 'file-upload', steps: [['wait', 3200], tap('button', { text: 'Retry' }), ['wait', 900], tap('button', { text: 'Cancel Budget' })], after: 1500 },
  { slug: 'data-table', steps: [tap('th button', { text: 'Total' }), ['wait', 700], tap('th button', { text: 'Customer' }), ['wait', 700]] },
  { slug: 'date-range-picker', steps: [tap('button', { text: 'Choose the dates' }), ['wait', 1400], ['key', 'Escape']] },
  { slug: 'date-picker', steps: [tap('button', { text: 'Choose a date' }), ['wait', 1400], ['key', 'Escape']] },
  { slug: 'calendar', steps: [tap('button', { text: 'Next' }), ['wait', 700], tap('td[data-slot=calendar-day]:not([data-outside])')] },
  { slug: 'multi-select', steps: [tap('input[role=combobox]'), ['wait', 1200], ['type', 'kit'], ['key', 'Enter'], ['wait', 500], ['type', 'sup'], ['key', 'Enter'], ['wait', 700], ['key', 'Escape']], after: 900 },
  { slug: 'combobox', steps: [tap('input[role=combobox]'), ['wait', 1200], ['type', 'lis'], ['wait', 700], ['key', 'Enter'], ['wait', 900]] },
  { slug: 'empty-state', steps: [tap('button', { text: 'Plan a trip' }), ['wait', 1200]] },
  { slug: 'banner', steps: [tap('button[aria-label="Close"]'), ['wait', 500], tap('button', { text: 'Show the banner again' }), ['wait', 500]] },
  { slug: 'alert', steps: [tap('button', { text: 'Move to 9:55' }), ['wait', 400], tap('button[aria-label="Close"]'), ['wait', 500]] },
  { slug: 'skeleton', steps: [['wait', 3400], tap('button', { text: 'Load again' }), ['wait', 1500]] },
  { slug: 'number-input', steps: [tap('[data-step=up]'), ['wait', 900], tap('[data-step=up]')] },
  { slug: 'input-group', steps: [tap('button', { text: 'Copy' }), ['wait', 700], tap('input'), ['type', 'x']] },
  { slug: 'form', steps: [tap('button', { text: 'Join' })], after: 2500 },
  { slug: 'field', steps: [tap('button', { text: 'Continue' })], after: 2500 },
  { slug: 'chip', steps: [tap('button', { text: 'Dogs' }), ['wait', 600], tap('button', { text: 'Dogs' })] },
  { slug: 'avatar-group', steps: [tap('[role=listitem] [role=img]', { nth: 1 }), ['wait', 1200], ['key', 'Escape']] },
  { slug: 'spinner', steps: [tap('button', { text: 'Send again' }), ['wait', 1500]] },
  { slug: 'stepper', steps: [tap('button', { text: 'Next' }), ['wait', 1200], tap('button', { text: 'Back' })] },
  { slug: 'pagination', steps: [tap('button', { text: 'Next page' }), ['wait', 900], tap('button', { text: 'Previous page' })] },
  { slug: 'breadcrumb', steps: [tap('button', { text: 'Show more' }), ['wait', 1400], ['key', 'Escape']] },
  { slug: 'accordion', steps: [tap('[role=listitem] button', { text: 'Salah' }), ['wait', 1400], tap('[role=listitem] button', { text: 'Shahada' })] },
  { slug: 'toast', steps: [tap('button', { text: 'Notify' }), ['wait', 900], tap('button', { text: 'Notify' })], after: 2500 },
  { slug: 'date-reel', steps: [['drag', { sel: 'input[role=spinbutton]', nth: 1 }, [0.5, 0.6], [0.5, 0.15], 12, 16]], after: 2500 },
  { slug: 'carousel', steps: [['drag', { sel: '[role=region]' }, [0.75, 0.4], [0.2, 0.4], 14, 16]], after: 2500, frameSteps: [['tap', { sel: '[role=tab]', nth: 2 }]] },
  { slug: 'sweep', steps: [tap('button')], after: 4500 },
].map((p) => ({ path: `/docs/${p.slug}`, settle: 2800, after: 1800, ...p }))

export const pageOf = (slug) => {
  const p = PAGES.find((q) => q.slug === slug)
  if (!p) throw new Error(`no page "${slug}" (one of: ${PAGES.map((q) => q.slug).join(', ')})`)
  return p
}

/** `--pages a,b` (or `all`) as pages. */
export const pagesOf = (list) => (!list || list === 'all' ? PAGES : list.split(',').map(pageOf))

const HERO = `(document.querySelector('main .bg-stage') ?? document.querySelector('.bg-stage'))`

/** The hero demo in the middle of the screen (at once: a smooth scroll is a motion of its own). */
export const centre = (tab) => tab.evaluate(`(() => { const st = ${HERO}; if (st) st.scrollIntoView({ block: 'center', behavior: 'instant' }); return scrollY })()`)

const boxOf = (tab, t) =>
  tab.evaluate(`(() => {
    const root = ${t.page ? 'document' : `(${HERO} ?? document)`}
    let els = [...root.querySelectorAll(${JSON.stringify(t.sel)})]
    const text = ${JSON.stringify(t.text ?? null)}
    if (text) els = els.filter((e) => (e.getAttribute('aria-label') || e.textContent || '').trim().startsWith(text))
    els = els.filter((e) => e.getClientRects().length)
    const el = els[${t.nth ?? 0}]
    if (!el) return null
    const r = el.getBoundingClientRect()
    return { x: r.x, y: r.y, w: r.width, h: r.height }
  })()`)

const KEYS = { Escape: 27, Enter: 13, End: 35, Tab: 9, ArrowRight: 39, ArrowDown: 40 }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

/** Does the page's steps with a finger. Throws when a target is not on the page (a scenario that went stale must not pass as a quiet run). */
export async function perform(tab, page) {
  for (const [kind, a, b, c, d, e] of page.steps) {
    if (kind === 'wait') await sleep(a)
    else if (kind === 'tap') {
      const r = await boxOf(tab, a)
      if (!r) throw new Error(`${page.slug}: nothing to tap for ${JSON.stringify(a)}`)
      await tab.touch('touchStart', r.x + r.w / 2, r.y + r.h / 2)
      await sleep(50)
      await tab.touch('touchEnd')
    } else if (kind === 'drag') {
      const r = await boxOf(tab, a)
      if (!r) throw new Error(`${page.slug}: nothing to drag for ${JSON.stringify(a)}`)
      const at = (f) => [r.x + r.w * f[0], r.y + r.h * f[1]]
      const [x0, y0] = at(b)
      const [x1, y1] = at(c)
      await tab.touch('touchStart', x0, y0)
      for (let i = 1; i <= d; i++) {
        await sleep(e)
        const k = i / d
        const ease = 1 - (1 - k) * (1 - k)
        await tab.touch('touchMove', x0 + (x1 - x0) * ease, y0 + (y1 - y0) * ease)
      }
      await sleep(e)
      await tab.touch('touchEnd')
    } else if (kind === 'type') {
      for (const ch of a) {
        await tab.send('Input.dispatchKeyEvent', { type: 'keyDown', text: ch, key: ch, unmodifiedText: ch })
        await tab.send('Input.dispatchKeyEvent', { type: 'keyUp', key: ch })
        await sleep(120)
      }
    } else if (kind === 'key') {
      const code = KEYS[a]
      await tab.send('Input.dispatchKeyEvent', { type: 'rawKeyDown', key: a, code: a, windowsVirtualKeyCode: code, nativeVirtualKeyCode: code })
      await tab.send('Input.dispatchKeyEvent', { type: 'keyUp', key: a, code: a, windowsVirtualKeyCode: code, nativeVirtualKeyCode: code })
    } else if (kind === 'fling') {
      await tab.send('Input.synthesizeScrollGesture', { x: 196, y: 600, yDistance: -a, speed: 3000, gestureSourceType: 'touch' })
    } else throw new Error(`${page.slug}: unknown step "${kind}"`)
  }
}
