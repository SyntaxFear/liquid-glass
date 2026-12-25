const st = `<span role="status" className="sr-only">
        {state === 'pending' ? (pendingLabel ?? '') : state === 'success' ? (successLabel ?? '') : failed ? (errorLabel ?? '') : ''}
      </span>`
module.exports = [
  ['glass-action-button.tsx', "  type = 'button',\n  ...rest\n", "  type = 'button',\n  onClick,\n  ...rest\n"],
  ['glass-action-button.tsx', "    if (state !== 'idle') return event.preventDefault()\n", "    if (state !== 'idle') return event.preventDefault()\n    ;(onClick as any)?.(event)\n    if (event.defaultPrevented) return\n"],
  ['controls/Switch.tsx', '`inline-flex items-center gap-3 align-middle', '`inline-flex max-w-full items-center gap-3 align-middle'],
  ['controls/Checkbox.tsx', '"inline-flex items-start gap-3 align-middle"', '"inline-flex max-w-full items-start gap-3 align-middle"'],
  ['controls/RadioGroup.tsx', 'className="inline-flex items-start gap-3"', 'className="inline-flex max-w-full items-start gap-3"'],
  ['glass-action-button.tsx', st, ''],
  ['glass-action-button.tsx', '    <>\n      <Button\n', '    <>\n      ' + st.replace('sr-only', 'sr-only fixed!') + '\n      <Button\n'],
  ['glass-message.tsx', "`w-fit max-w-full px-3.5 py-2 ${has('w') ? '' : 'has-[>div>.peer>.w-full]:w-80'}", "`max-w-full px-3.5 py-2 ${has('w') ? '' : 'w-fit has-[>div>.peer>.w-full]:before:block has-[>div>.peer>.w-full]:before:h-0 has-[>div>.peer>.w-full]:before:w-80 has-[>div>.peer>.w-full]:before:max-w-full'}"],
  //[>div>.peer>.w-full]:w-80'", "'has-[>div>.peer>.w-full]:before:block has-[>div>.peer>.w-full]:before:h-0 has-[>div>.peer>.w-full]:before:w-80 has-[>div>.peer>.w-full]:before:max-w-full'"],
  ['glass-counter.tsx', '"sr-only">{text}', '"sr-only fixed!">{text}'],
  ['glass-number-ticker.tsx', '<span className="sr-only">\n', '<span className="sr-only fixed!">\n'],
  ['glass-number-ticker.tsx', '<span className="sr-only">{left', '<span className="sr-only fixed!">{left'],
  ['glass-split-button.tsx', 'role="status" className="sr-only"', 'role="status" className="sr-only fixed!"'],
  ['glass-copy-button.tsx', 'role="status" className="sr-only select-none"', 'role="status" className="sr-only fixed! select-none"'],
]
