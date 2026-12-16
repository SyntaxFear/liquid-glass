module.exports = [
  // the message of a field that is written in comes into sight once its room is open
  ['glass-field.tsx', "<div aria-hidden className={`grid transition-[grid-template-rows]", "<div aria-hidden onTransitionEnd={() => shown && room.current?.closest('[data-slot=\"field\"]')?.contains(document.activeElement) && room.current.scrollIntoView({ block: 'nearest', behavior: 'smooth' })} className={`grid transition-[grid-template-rows]"],
  ['glass-sheet.tsx', "max-h-[calc(100dvh-var(--keyboard-inset,0px)-2.5rem)]", "max-h-[calc(100dvh-var(--keyboard-inset,0px)-2rem-max(0.5rem,env(safe-area-inset-top)+env(safe-area-inset-bottom)))]"],
  ['glass-sheet.tsx', "'my-2 w-[min(24rem,calc(100%-3rem))] max-h-[calc(100dvh-1rem)]'", "'mt-[max(0.5rem,env(safe-area-inset-top))] mb-[max(0.5rem,env(safe-area-inset-bottom))] w-[min(24rem,calc(100%-3rem))] max-h-[calc(100dvh-max(0.5rem,env(safe-area-inset-top))-max(0.5rem,env(safe-area-inset-bottom)))]'"],
  ['glass-dialog.tsx', "'bottom-[var(--keyboard-inset,0px)]'} max-h-[calc(100dvh-var(--keyboard-inset,0px)-2rem)]", "'top-[env(safe-area-inset-top,0px)] bottom-[max(var(--keyboard-inset,0px),env(safe-area-inset-bottom,0px))]'} max-h-[calc(100dvh-env(safe-area-inset-top,0px)-max(var(--keyboard-inset,0px),env(safe-area-inset-bottom,0px))-2rem)]"],
]
