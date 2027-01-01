module.exports = [
  // B1 a keyboard that comes with a press writes in the field one was in
  ['glass-virtual-keyboard.tsx', "/** One key into the field, as a keyboard's:", "/** The field that had the focus last, also before there was a keyboard: one that comes with a press on “Keyboard” writes in the field one was in. */\nlet before: HTMLElement | undefined\nif (typeof document !== 'undefined') document.addEventListener('focusin', ({ target }) => isText(target) && (before = target))\n\n/** One key into the field, as a keyboard's:"],
  ['glass-virtual-keyboard.tsx', "    note(document.activeElement)\n", "    // (One in a dialog does not write behind it.)\n    if (before?.closest('[role=dialog]') === root.current?.closest('[role=dialog]')) note(before)\n    note(document.activeElement)\n"],
  // B2 nothing is written in a field that is out of sight
  ['glass-virtual-keyboard.tsx', "const takes = (el: HTMLElement) => el.isConnected && ", "const takes = (el: HTMLElement) => el.getClientRects().length > 0 && !el.closest('[inert]') && "],
  // B3 a row in use does not fold away as news comes in over it
  ['glass-notification-center.tsx', "function Group({ group, leaves, starts }: { group: News; leaves: boolean; starts: boolean }) {", "function Group({ group, used, leaves, starts }: { group: News; used: boolean; leaves: boolean; starts: boolean }) {"],
  ['glass-notification-center.tsx', "  const most = name ? Math.max(1, Math.floor(maxVisible) || 1) : Infinity\n", "  // (While somebody is at them, what shows is not folded away under the hand by what comes in over it.)\n  const [shown, setShown] = useState<readonly string[]>([])\n  const last = used ? items.reduce((at, item, i) => (shown.includes(item.id) ? i : at), -1) : -1\n  const most = name ? Math.max(1, Math.floor(maxVisible) || 1, last + 1) : Infinity\n  const now = items.slice(0, most).map(idOf)\n  if (now.join('\\n') !== shown.join('\\n')) setShown(now)\n"],
  ['glass-notification-center.tsx', "<Group key={", "<Group used={near || within} key={"],
  // A1 a name that was chosen and not typed can be emptied
  ['glass-combobox.tsx', "  const fresh = useRef(false)\n", "  const fresh = useRef(false)\n  // (A name written into a field nobody has typed in yet comes as its default, which React does not note: it then takes the field's emptying for nothing new, and the choice stays. Written once more as its value, it is noted.)\n  useLayoutEffect(() => {\n    const input = list.field.ref.current?.querySelector('input')\n    if (input && list.text === null) input.value = input.value\n  }, [text])\n"],
  ['glass-combobox.tsx', "import { useRef, useState,", "import { useLayoutEffect, useRef, useState,"],
]
