module.exports = [
  // A: a trigger that is off by what is around it (an Input Group, a Field, a fieldset) keeps its menu shut
  ['glass-menu.tsx', "return <MenuTrigger render={child} {...rest} disabled={rest.disabled ?? child.props.disabled} />", "return <MenuTrigger render={child} {...rest} disabled={rest.disabled ?? child.props.disabled} onPointerDown={(event) => { rest.onPointerDown?.(event); if (event.currentTarget.matches(':disabled')) event.preventDefault() }} />"],
  ['glass-menu.tsx', "    <MenuTrigger\n      data-glass-host=\"\"", "    <MenuTrigger\n      onPointerDown={(event) => { if (event.currentTarget.matches(':disabled')) event.preventDefault() }}\n      data-glass-host=\"\""],
  ['glass-dropdown-menu.tsx', "      rest.onPointerDown?.(event)\n      if (over) keepPress(event)", "      rest.onPointerDown?.(event)\n      if (event.currentTarget.matches(':disabled')) event.preventDefault()\n      else if (over) keepPress(event)"],
  // B
  ['glass-field.tsx', "vertical: 'content-start ", "vertical: '[:where(&)]:content-start "],
  ['glass-sheet.tsx', "horizontal: 'mt-[max(0.5rem,env(safe-area-inset-top))] mb-[max(0.5rem,env(safe-area-inset-bottom))] ", "horizontal: 'my-2 "],
  ['glass-sheet.tsx', "${noWider(className, MOST[axis])} ${EDGE[side]}", "${noWider(className, MOST[axis])} ${axis === 'horizontal' && !/(^|\\s)!?m[tby]-/.test(className) ? 'mt-[max(0.5rem,env(safe-area-inset-top))] mb-[max(0.5rem,env(safe-area-inset-bottom))]' : ''} ${EDGE[side]}"],
  ['glass-dialog.tsx', "(^|\\\\s)!?(${sides}|inset|inset-y)-", "(^|\\\\s)!?-?(${sides}|inset|inset-y)-"],
  ['glass-field.tsx', "    if (around) followGlass(around)\n  }, [shown])", "    if (around) followGlass(around)\n    if (still()) seen()\n  }, [shown])"],
  ['glass-field.tsx', "  const was = useRef(shown)\n", "  const was = useRef(shown)\n  const seen = () => shown && room.current?.closest('[data-slot=\"field\"]')?.contains(document.activeElement) && room.current.scrollIntoView({ block: 'nearest', behavior: still() ? 'auto' : 'smooth' })\n"],
  ['glass-field.tsx', "onTransitionEnd={() => shown && room.current?.closest('[data-slot=\"field\"]')?.contains(document.activeElement) && room.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' })}", "onTransitionEnd={seen}"],
  ['glass-field.tsx', "} from './glass-parts'", ", still } from './glass-parts'"],
]
