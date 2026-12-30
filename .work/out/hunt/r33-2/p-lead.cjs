module.exports=[
 [
  "glass-flip-card.tsx",
  "[tabindex],[role=button],[role=link],[role=slider]'",
  "[tabindex],[role=button],[role=link],[role=slider],[data-drawer-no-drag]'"
 ],
 [
  "glass-map.tsx",
  "    now,\n    /** Where it looks first, once it has a size. */",
  "    now,\n    /** Where somebody has moved it to. */\n    moved: () => (size.w && !home ? now() : undefined),\n    /** Where it looks first, once it has a size. */"
 ],
 [
  "glass-map.tsx",
  "    map.begin(() => viewFrom(latest.current.value ?? defaultValue, map.viewOf(latest.current.everything())))\n    return () => {\n      clearTimeout(answer.current)",
  "    // (Kept hidden by React's Activity and shown again, it looks where it was left.)\n    map.begin(() => viewFrom(latest.current.value ?? left.current ?? defaultValue, map.viewOf(latest.current.everything())))\n    return () => {\n      left.current = map.moved() ?? left.current\n      clearTimeout(answer.current)"
 ],
 [
  "glass-map.tsx",
  "  const live = useRef<Live | null>(null)\n  const [selected",
  "  const live = useRef<Live | null>(null)\n  const left = useRef<GlassMapView>(undefined)\n  const [selected"
 ],
 [
  "glass-viewer-360.tsx",
  "  const onBlur = (event: FocusEvent<HTMLDivElement>) => {\n    delete root.current!.dataset.byHand",
  "  const onBlur = (event: FocusEvent<HTMLDivElement>) => {\n    delete root.current?.dataset.byHand"
 ],
 [
  "glass-viewer-360.tsx",
  "    if (drag.current) latest.current.letGo()\n  }, [disabled])",
  "    turn.current.speed = 0\n    latest.current.letGo()\n  }, [disabled])"
 ],
 [
  "glass-radial-menu.tsx",
  "  useEffect(() => () => clearTimeout(hand.current?.timer), [])",
  "  useEffect(() => () => clearTimeout(hand.current?.timer), [])\n  // (Turned off while it is held: nothing comes of that press.)\n  useEffect(() => {\n    const press = hand.current\n    if (!disabled || !press) return\n    clearTimeout(press.timer)\n    hand.current = null\n    if (press.by) setOpen(false)\n  }, [disabled, setOpen])"
 ]
]