module.exports = [
  // A1: the finger that held a context menu open lifts: the click of that press shuts it in a Dialog, a Sheet, a Popover (UI SDK judges a touch at its click)
  ['glass-context-menu.tsx', "      className={`${place} ${TARGET} ${FOCUS} ${className}`}\n      {...rest}", "      className={`${place} ${TARGET} ${FOCUS} ${className}`}\n      {...rest}\n      onTouchStart={(event) => {\n        rest.onTouchStart?.(event)\n        was.current = event.currentTarget.hasAttribute('data-open')\n      }}\n      onTouchEnd={(event) => {\n        rest.onTouchEnd?.(event)\n        // (The finger that held it open lifts: that is no press. In a dialog or a sheet its click would count as one beside the menu, and shut it.)\n        if (!was.current && event.currentTarget.hasAttribute('data-open') && event.cancelable) event.preventDefault()\n      }}"],
  ['glass-context-menu.tsx', "  const popup = useContext(GlassPopupContext)\n  const own", "  const popup = useContext(GlassPopupContext)\n  const was = useRef(false)\n  const own"],
  ['glass-context-menu.tsx', "import { useContext, type", "import { useContext, useRef, type"],
  // B1: a key's click is never the finger's
  ['glass-magnifier.tsx', 'if (spent.current) return void', 'if (spent.current && event.detail) return void'],
]
