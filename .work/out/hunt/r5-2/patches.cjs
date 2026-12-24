// [file, from, to] tried repairs (PATCH=1 node lab.cjs main <script>)
module.exports = [
 // 1: Enter in a <form method="dialog"> of a popover, less motion or no WebGL2: the pane stays for a frame, so React still hears the submit
 ['glass-popup.tsx', '[data-ending-style]>[data-glass-hold]{animation:none}', '[data-ending-style]>[data-glass-hold]{animation-duration:1ms}'],
 ['glass-popup.tsx', '@media (prefers-reduced-motion:reduce){\n[data-glass-anchor]:not', '[data-glass-popup][data-glass-off][data-ending-style]>[data-glass-hold]{animation:glass-hold 1ms linear forwards}\n@media (prefers-reduced-motion:reduce){\n[data-glass-anchor]:not'],
 // 2: a form's submit closes the innermost pane around it alone
 ['glass-parts.tsx', '/** For the `onOpenChange` of a dialog:', `const submits = new WeakSet<Event>()
/** Whether a pane further in has closed by this submit already. (UI SDK takes the form for the next pane's as soon as that one has shut.) */
const isTaken = (open: unknown, { reason, event }: { reason: string; event?: Event }) => !open && reason === 'close-press' && event?.type === 'submit' && (submits.has(event) || !submits.add(event))
/** For the \`onOpenChange\` of a dialog:`],
 ['glass-parts.tsx', "!open && details.reason === 'outside-press' && details.event && isSecondHalf(details.event) ?", "isTaken(open, details) || (!open && details.reason === 'outside-press' && details.event && isSecondHalf(details.event)) ?"],
 ['glass-parts.tsx', 'if (!open && held) details.cancel()', 'if ((!open && held) || isTaken(open, details)) details.cancel()'],
 // 3: Dropdown Menu over its button: a press that has not moved chooses nothing, however long it is held
 ['glass-dropdown-menu.tsx', '/** Where this menu lies over its control', `let down: { x: number; y: number; target: EventTarget | null } | null = null
const hearDown = () => addEventListener('pointerdown', note, true)
const note = (event: PointerEvent) => { down = { x: event.clientX, y: event.clientY, target: event.target } }
/** Where this menu lies over its control`],
 ['glass-dropdown-menu.tsx', "const popup = useGlassPopup({ opening: over ?", "useEffect(hearDown, [])\n  const popup = useGlassPopup({ opening: over ?"],
 ['glass-dropdown-menu.tsx', "      {...(centered ? { side: 'bottom' as const } : null)}", `      onPointerUp={(event) => {
        rest.onPointerUp?.(event)
        const from = down
        if (!over || !from?.target || event.currentTarget.contains(from.target as Node) || Math.hypot(event.clientX - from.x, event.clientY - from.y) > 4) return
        event.stopPropagation()
        from.target.dispatchEvent(new PointerEvent('pointerup', { bubbles: true, composed: true, pointerId: event.pointerId, pointerType: event.pointerType, clientX: event.clientX, clientY: event.clientY }))
      }}
      {...(centered ? { side: 'bottom' as const } : null)}`],
 ['glass-dropdown-menu.tsx', 'isValidElement, useContext,', 'isValidElement, useContext, useEffect,'],
]
