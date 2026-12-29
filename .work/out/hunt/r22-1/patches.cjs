module.exports = [
  // A: language-switcher
  ['glass-language-switcher.tsx', "import { useLayoutEffect, useRef,", "import { useLayoutEffect, useRef, useState,"],
  ['glass-language-switcher.tsx', "giveWay, Glyph, QUIET_ON_GLASS, useValue }", "giveWay, Glyph, QUIET_ON_GLASS }"],
  ['glass-language-switcher.tsx', "  const [value, setValue] = useValue<string | undefined>(given, defaultValue, (next) => next && onValueChange?.(next))\n", `  const lang = usePageLocale()
  const [own, setOwn] = useState(defaultValue)
  // (What was chosen stands until the page says another language: it follows that. One with a \`defaultValue\` keeps its own.)
  const [said, setSaid] = useState(lang)
  if (said !== lang) {
    setSaid(lang)
    if (defaultValue === undefined) setOwn(undefined)
  }
  const value = given === undefined ? own : given
  const setValue = (next: string) => {
    setOwn(next)
    onValueChange?.(next)
  }
`],
  ['glass-language-switcher.tsx', "nearest(list.map((one) => one.value), value ?? page)", "nearest(list.map((one) => one.value), value ?? lang)"],
  // B: cascader's chevron and placeholder, where Select and Combobox have them
  ['glass-cascader.tsx', '<span className="truncate font-normal opacity-60">{placeholder}</span>', '<span className="truncate font-normal text-current/50">{placeholder}</span>'],
  ['glass-cascader.tsx', '`-me-1 size-4! ${readOnly', '`size-4! ${readOnly'],
  // B: gradient-picker, 'Linear' cut
  ['glass-gradient-picker.tsx', 'h-full w-0 min-w-9! tracking-tight', 'h-full w-0 min-w-7! tracking-tight'],
]
