module.exports = [
  ['controls/shared.ts', 'root: RefObject<HTMLElement | null>) {\n  const [state', 'root: RefObject<HTMLElement | null>, given = true) {\n  const [state'],
  ['controls/shared.ts', '    setState(next)\n    onChange?.(next)', '    // (With a value and a handler of yours the value is yours: one your code refuses is not shown.)\n    if (!given || !onChange) setState(next)\n    onChange?.(next)'],
  ['controls/Checkbox.tsx', '  checked = true,\n  onChange,', '  checked: own,\n  onChange,'],
  ['controls/Checkbox.tsx', 'useSyncedState(checked, onChange, root)', 'useSyncedState(own ?? true, onChange, root, own !== undefined)'],
  ['controls/Switch.tsx', '  checked = false,\n  onChange,', '  checked: own,\n  onChange,'],
  ['controls/Switch.tsx', 'useSyncedState(checked, onChange, root)', 'useSyncedState(own ?? false, onChange, root, own !== undefined)'],
  ['controls/RadioGroup.tsx', "?? '', onChange, root)", "?? '', onChange, root, value !== undefined)"],
  ['controls/RangeSlider.tsx', '  value = 50,', '  value: given,'],
  ['controls/RangeSlider.tsx', "  const root = useRef<HTMLDivElement>(null)\n", "  const value = given ?? 50\n  const root = useRef<HTMLDivElement>(null)\n"],
  ['controls/RangeSlider.tsx', 'min : value, onChange, root)', 'min : value, onChange, root, given !== undefined)'],
  // B: Toggle Group in a GlassField that is off; Tabs in a field or a fieldset that is off
  ['glass-toggle-group.tsx', "import { GlassLayer, GlassSwap", "import { useFieldControl } from '@ui-sdk/react/field'\nimport { GlassLayer, GlassSwap"],
  ['glass-toggle-group.tsx', "  className = '',\n  ...rest\n}: GlassToggleGroupProps<V, Multiple>) {", "  className = '',\n  disabled,\n  ...rest\n}: GlassToggleGroupProps<V, Multiple>) {\n  const off = !!useFieldControl()?.disabled || disabled"],
  ['glass-toggle-group.tsx', "      orientation={orientation}\n      data-glass-host={bare", "      orientation={orientation}\n      disabled={off}\n      data-glass-host={bare"],
  ['glass-tabs.tsx', "className={`relative isolate inline-flex ${vertical", "className={`relative isolate inline-flex ${OFF_AS_ONE} ${vertical"],
  ['glass-tabs.tsx', "className={`relative inline-flex cursor-pointer", "className={`relative inline-flex cursor-pointer aria-disabled:cursor-not-allowed"],
  ['glass-tabs.tsx', "import { GlassLayer", "import { OFF_AS_ONE, GlassLayer"],
  // B: a Select with no options opens a pane of 14 px; a GlassItemGroup with no rows is a strip of 12 px
  ['glass-select.tsx', "        ) : (\n          list\n        )}", "        ) : options.length ? (\n          list\n        ) : (\n          <div data-glass-list=\"\">\n            <SelectEmpty data-glass-item=\"\" className=\"px-4 py-6 text-center text-sm opacity-60\">{empty}</SelectEmpty>\n          </div>\n        )}"],
  ['glass-item.tsx', "<GlassPanel slack={SLACK} style={style} className={`min-w-0 ", "<GlassPanel slack={SLACK} style={style} className={`min-w-0 not-has-[li]:hidden "],
  // B: a soft button that is off holds still under the pointer; a read-only Listbox offers no hand
  ['glass-parts.tsx', "  quiet: 'bg-current/10 hover:bg-current/15',", "  quiet: 'bg-current/10 not-disabled:not-aria-disabled:hover:bg-current/15',"],
  ['glass-listbox.tsx', "className={`relative flex cursor-pointer items-center font-medium whitespace-nowrap", "className={`relative flex cursor-pointer in-aria-readonly:cursor-default! in-aria-readonly:not-data-[selected]:hover:bg-transparent! items-center font-medium whitespace-nowrap"],
  // B: a reset is told, as by every other field
  ['glass-phone-input.tsx', "reset.current = () => value === undefined && setOwn(read(defaultValue))", "reset.current = () => {\n    if (value !== undefined) return\n    const back = read(defaultValue)\n    setOwn(back)\n    if (back.value !== own.value) onValueChange?.(back.value, { country: back.country.code, complete: complete(back) })\n  }"],
  ['glass-rich-text-editor.tsx', "if (latest.current.value === undefined) editor.load(latest.current.defaultValue)\n        follow()", "const was = editor.html()\n        if (latest.current.value === undefined) editor.load(latest.current.defaultValue)\n        follow()\n        if (latest.current.value === undefined && editor.html() !== was) latest.current.onValueChange?.(editor.html())"],
]
