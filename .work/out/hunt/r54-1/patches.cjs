module.exports = [
  ['glass-code-editor.tsx', "      const done = edit.insert ? document.execCommand('insertText', false, edit.insert) : document.execCommand('delete')\n      if (!done ||", "      let told = false\n      const hears = () => void (told = true)\n      el.addEventListener('input', hears)\n      const done = edit.insert ? document.execCommand('insertText', false, edit.insert) : document.execCommand('delete')\n      el.removeEventListener('input', hears)\n      // (What a phone's keyboard hands over is still being put in, and `input` waits for that: React would draw the old text over it first.)\n      if (!told || !done ||"],
  // Words that scroll in a Sheet or a Dialog are reached with the keys.
  ['glass-dialog.tsx', "return { ref, className: cut ?", "return { ref, tabIndex: cut ? 0 : undefined, className: cut ?"],
  ['glass-dialog.tsx', "<DialogDescription ref={words.ref} className", "<DialogDescription ref={words.ref} tabIndex={words.tabIndex} className"],
  ['glass-dialog.tsx', "overscroll-contain px-[22px] ${NO_BARS}` : ''", "overscroll-contain px-[22px] focus-visible:-outline-offset-2 ${NO_BARS}` : ''"],
  ['glass-sheet.tsx', "<DrawerDescription ref={words.ref} className", "<DrawerDescription ref={words.ref} tabIndex={words.tabIndex} className"],
  ['glass-sheet.tsx', "import { GlassScrollBar, NO_BARS } from", "import { GlassScrollBar, NO_BARS, useCut } from"],
  ['glass-sheet.tsx', "import { createContext, useContext, useLayoutEffect,", "import { createContext, useContext, useEffect, useImperativeHandle, useLayoutEffect, useState,"],
  ['glass-sheet.tsx', "export function GlassSheetBody({ className = '', ...rest }: { className?: string } & Omit<HTMLAttributes<HTMLDivElement>, 'className'>) {", `export function GlassSheetBody({ className = '', ref, ...rest }: { className?: string } & Omit<ComponentProps<'div'>, 'className'>) {
  const own = useRef<HTMLDivElement>(null)
  const { ref: box, cut } = useCut(own)
  useImperativeHandle(ref, () => own.current!)
  // (Words alone, once they scroll, are a stop of their own: the pane keeps Tab to itself, and passes over what a browser would stop at.)
  const [words, setWords] = useState(false)
  useEffect(() => {
    // (Not before the pane has given the focus away: that stays as it was.)
    const later = setTimeout(() => setWords(cut && !own.current!.querySelector('a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]')), 50)
    return () => clearTimeout(later)
  })
  // (UI SDK's Drawer scrolls the field that gets the focus into sight, and would take the box itself for one.)
  useEffect(() => {
    const el = own.current!, still = (event: Event) => void (event.target === el && event.stopPropagation())
    el.addEventListener('focusin', still)
    return () => el.removeEventListener('focusin', still)
  }, [])`],
  ['glass-sheet.tsx', "      <div className={`-mx-[22px] -my-1.5 min-h-0 flex-1", "      <div ref={box} tabIndex={words ? 0 : undefined} className={`-mx-[22px] -my-1.5 min-h-0 flex-1 focus-visible:-outline-offset-2"],
]
