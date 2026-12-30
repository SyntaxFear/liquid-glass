module.exports = [
  // A1 flip card
  ['glass-flip-card.tsx', `[tabindex],[role=button],[role=link],[role=slider]'`, `[tabindex],[role=button],[role=link],[role=slider],[data-drawer-no-drag]'`],
  // B1 ask button (Coupon, Product Card, Shopping Cart, Pricing Table)
  ['glass-ask-button.tsx', `      turn.current++
      running.current = false
      clearTimeout(timer.current)
    },
    [of],`, `      turn.current++
      running.current = false
      clearTimeout(timer.current)
      // (Hidden by React's Activity, and not gone: nobody will say how it went.)
      setSaid('idle')
    },
    [of],`],
  // B2 map
  ['glass-map.tsx', `    now,
    /** Where it looks first, once it has a size. */`, `    now,
    /** Where somebody has moved it to. */
    moved: () => (size.w && !home ? now() : undefined),
    /** Where it looks first, once it has a size. */`],
  ['glass-map.tsx', `    map.begin(() => viewFrom(latest.current.value ?? defaultValue, map.viewOf(latest.current.everything())))
    return () => {
      clearTimeout(answer.current)`, `    // (Kept hidden by React's Activity and shown again, it looks where it was left.)
    map.begin(() => viewFrom(latest.current.value ?? left.current ?? defaultValue, map.viewOf(latest.current.everything())))
    return () => {
      left.current = map.moved() ?? left.current
      clearTimeout(answer.current)`],
  ['glass-map.tsx', `  const live = useRef<Live | null>(null)
  const [selected`, `  const live = useRef<Live | null>(null)
  const left = useRef<GlassMapView>(undefined)
  const [selected`],
  // B3 viewer-360
  ['glass-viewer-360.tsx', `  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    delete root.current!.dataset.byHand`, `  const onBlur = (event: FocusEvent<HTMLDivElement>) => {
    delete root.current?.dataset.byHand`],
  ['glass-viewer-360.tsx', `    if (drag.current) latest.current.letGo()
  }, [disabled])`, `    turn.current.speed = 0
    latest.current.letGo()
  }, [disabled])`],
  // B4 radial menu
  ['glass-radial-menu.tsx', `  useEffect(() => () => clearTimeout(hand.current?.timer), [])`, `  useEffect(() => () => clearTimeout(hand.current?.timer), [])
  // (Turned off while it is held: nothing comes of that press.)
  useEffect(() => {
    const press = hand.current
    if (!disabled || !press) return
    clearTimeout(press.timer)
    hand.current = null
    if (press.by) setOpen(false)
  }, [disabled, setOpen])`],
]
