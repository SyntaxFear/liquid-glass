// The repair of finding 1: focus that goes to what has opened from in here has not left it (it may stand in the page's body: React knows whose it is).
module.exports=[
['glass-parts.tsx',`// ── Double clicks ──`,`/**
 * For what shuts when the focus leaves it (a popover, a hover card): a sheet or a dialog opened from in it by a button of
 * yours may stand in the page's \`body\`, where UI SDK cannot tell whose it is and shuts what opened it, and that with it.
 * React can: a focus in there comes through the pane too. \`held\` goes on the pane.
 */
export function useHoldsFocus<D extends { reason: string; event?: Event; cancel: () => void }>(onOpenChange?: (open: boolean, details: D) => void) {
  const last = useRef<Event>(undefined)
  const held = useCallback((event: { nativeEvent: Event }) => void (last.current = event.nativeEvent), [])
  const change = (open: boolean, details: D) =>
    !open && details.reason === 'focus-out' && details.event && details.event === last.current ? details.cancel() : onOpenChange?.(open, details)
  return [change, held] as const
}

// ── Double clicks ──`],
['glass-popover.tsx',`    <Popover {...useGoesAlong(options, createPopoverController)}>
      <GlassPopupContext.Provider value={popup}>{children}</GlassPopupContext.Provider>`,`    <Popover {...useGoesAlong(options, createPopoverController)} onOpenChange={change}>
      <Held.Provider value={held}><GlassPopupContext.Provider value={popup}>{children}</GlassPopupContext.Provider></Held.Provider>`],
['glass-popover.tsx',`  const popup = useGlassPopup({ opening: 'morph', from, tempo, surface })`,`  const popup = useGlassPopup({ opening: 'morph', from, tempo, surface })
  const [change, held] = useHoldsFocus(options.onOpenChange)`],
['glass-popover.tsx',`export function GlassPopover({`,`const Held = createContext<((event: any) => void) | undefined>(undefined)
export function GlassPopover({`],
['glass-popover.tsx',`      data-glass-popup=""
      data-glass-skip=""`,`      data-glass-popup=""
      data-glass-skip=""
      onFocusCapture={useContext(Held)}`],
['glass-popover.tsx',`useGoesAlong }`,`useGoesAlong, useHoldsFocus }`],
['glass-hover-card.tsx',`useGoesAlong, `,`useGoesAlong, useHoldsFocus, `],
['glass-hover-card.tsx',`  const card = options.controller
`,`  const card = options.controller
  const [change, held] = useHoldsFocus(options.onOpenChange)
`],
['glass-hover-card.tsx',`container={container ?? body} {...options}>
      <Card.Provider value={card}>{children}</Card.Provider>`,`container={container ?? body} {...options} onOpenChange={change}>
      <Held.Provider value={held}><Card.Provider value={card}>{children}</Card.Provider></Held.Provider>`],
['glass-hover-card.tsx',`const Card = createContext`,`const Held = createContext<((event: any) => void) | undefined>(undefined)
const Card = createContext`],
['glass-hover-card.tsx',`      data-glass-skip=""
      sideOffset`,`      data-glass-skip=""
      onFocusCapture={useContext(Held)}
      sideOffset`],
['glass-popover.tsx',`import { useContext, type`,`import { createContext, useContext, type`],
['glass-event-calendar.tsx',`    <Popover controller={control} onPayloadChange={(next) => setPayload(String(next ?? ''))} onOpenChange={(open, { reason }) => {
        if (open) setOpens((n) => n + 1)
        else if (reason === 'outside-press') shut.current = performance.now()
      }}>`,`    <Popover controller={control} onPayloadChange={(next) => setPayload(String(next ?? ''))} onOpenChange={change}>`],
['glass-event-calendar.tsx',`        // The glass around it does not picture it.
        data-glass-skip=""
        aria-label={details`,`        // The glass around it does not picture it.
        data-glass-skip=""
        onFocusCapture={heldFocus}
        aria-label={details`],
['glass-event-calendar.tsx',`  // Its event was taken away: they close.
`,`  const [change, heldFocus] = useHoldsFocus((open: boolean, { reason }: { reason: string; event?: Event; cancel: () => void }) => {
    if (open) setOpens((n) => n + 1)
    else if (reason === 'outside-press') shut.current = performance.now()
  })
  // Its event was taken away: they close.
`],
['glass-event-calendar.tsx',`softButton, useValue, type GlassTone } from './glass-parts'`,`softButton, useHoldsFocus, useValue, type GlassTone } from './glass-parts'`],
]
