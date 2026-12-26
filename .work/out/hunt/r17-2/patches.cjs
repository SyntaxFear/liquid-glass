// A menu whose trigger is your own element (`asChild`, no GlassButtonGroup) has no glass to grow out of, and with WebGL2 was never seen:
// it grows out of the point UI SDK places it by, as a GlassContextMenu does
module.exports = [
  ['glass-popup.tsx', "useMemo, useRef, type CSSProperties", "useMemo, useRef, useState, type CSSProperties"],
  ['glass-popup.tsx', 'return { setTrigger, setPanel,', 'return { anchored: () => !!triggerView, setTrigger, setPanel,'],
  ['glass-popup.tsx', '/**\n * The label of a morphing control,', `/** In a popup whose trigger is an element of your own (\`asChild\`), with no glass that could become the surface: the point UI SDK places it by, for the surface to grow out of. */
export function GlassPopupPoint({ popup, beside = false }: { popup: GlassPopup; beside?: boolean }) {
  const [alone, setAlone] = useState(false)
  useEffect(() => setAlone(!popup.anchored()), [popup])
  return (
    alone && (
      <span aria-hidden className={\`pointer-events-none absolute -left-6 size-12 [translate:var(--transform-origin)] \${beside ? '-top-12 group-data-[side=top]/glass:top-0' : '-top-6'}\`}>
        <GlassPopupAnchor popup={popup} bare />
      </span>
    )
  )
}

/**
 * The label of a morphing control,`],
  ['glass-menu.tsx', "import { GlassPopupAnchor, GlassPopupContext, GlassPopupSurface,", "import { GlassPopupAnchor, GlassPopupContext, GlassPopupPoint, GlassPopupSurface,"],
  ['glass-menu.tsx', '      {behind}\n', '      {behind ?? (popup && <GlassPopupPoint popup={popup} />)}\n'],
  ['glass-dropdown-menu.tsx', "GlassPopupSurface,", "GlassPopupPoint, GlassPopupSurface,"],
  ['glass-dropdown-menu.tsx', '{popup && <GlassPopupSurface popup={popup} />}\n', '{popup && <GlassPopupSurface popup={popup} />}\n      {popup && <GlassPopupPoint popup={popup} beside />}\n'],
]
