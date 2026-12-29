// A hold-button (2), A browser-tabs (1), B notification-center (4)
module.exports = [
  [
    "glass-hold-button.tsx",
    "export function GlassHoldButton({",
    "/** The key that has held it to the end is still down: whatever has the focus now (a dialog that shut gave it back) is not pressed by it. */\nfunction spend(el: HTMLElement, code: string) {\n  const on = (event: KeyboardEvent) => {\n    if (event.type === 'keydown' && !event.repeat) return done()\n    if (event.target !== el) {\n      event.preventDefault()\n      event.stopImmediatePropagation()\n    }\n    if (event.type === 'keyup' && event.code === code) done()\n  }\n  const done = () => {\n    removeEventListener('keydown', on, true)\n    removeEventListener('keyup', on, true)\n    removeEventListener('blur', done)\n  }\n  addEventListener('keydown', on, true)\n  addEventListener('keyup', on, true)\n  addEventListener('blur', done)\n}\n\nexport function GlassHoldButton({"
  ],
  [
    "glass-hold-button.tsx",
    "      onHold: () => {\n        if (spoilt.current) return false\n",
    "      onHold: ({ event }) => {\n        if (spoilt.current) return false\n        if ('code' in event) spend(el, event.code)\n"
  ],
  [
    "glass-browser-tabs.tsx",
    "row.scrollLeft = tab.offsetLeft + tab.offsetWidth / 2 - row.clientWidth / 2\n  }, [])",
    "row.scrollLeft = tab.offsetLeft + tab.offsetWidth / 2 - row.clientWidth / 2\n  }, [])\n  // (Right to left a row scrolls below nought, which UI SDK does not know: it goes to its beginning.)\n  useLayoutEffect(() => {\n    const [row, tab] = [list.current, list.current?.querySelector('[role=tab][aria-selected=true]')]\n    if (!row || !tab || getComputedStyle(row).direction !== 'rtl') return\n    const [all, one] = [row.getBoundingClientRect(), tab.getBoundingClientRect()]\n    row.scrollLeft += Math.min(0, one.left - all.left) || Math.max(0, one.right - all.right)\n  }, [value])"
  ],
  [
    "glass-notification-center.tsx",
    "  Pick<GlassPopoverProps, 'open' | 'defaultOpen' | 'onOpenChange' | 'tempo' | 'surface'>\n\ntype Items",
    "  Pick<GlassPopoverProps, 'open' | 'defaultOpen' | 'onOpenChange' | 'tempo' | 'surface'> &\n  Omit<ComponentProps<'button'>, 'children' | 'className' | 'title' | 'type'>\n\ntype Items"
  ],
  [
    "glass-notification-center.tsx",
    "  onOpenChange,\n  ...popover\n}: GlassNotificationBellProps",
    "  onOpenChange,\n  tempo,\n  surface,\n  ...rest\n}: GlassNotificationBellProps"
  ],
  [
    "glass-notification-center.tsx",
    "      {...popover}\n",
    "      tempo={tempo}\n      surface={surface}\n"
  ],
  [
    "glass-notification-center.tsx",
    "<BellButton plain={variant === 'plain'} size={size} aria-label={said} className",
    "<BellButton plain={variant === 'plain'} size={size} aria-label={said} {...rest} className"
  ]
]
