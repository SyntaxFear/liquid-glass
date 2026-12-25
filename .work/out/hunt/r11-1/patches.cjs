const P = 'glass-parts.tsx'
const label = [
  [P, "'min-w-0 wrap-anywhere text-sm", "'min-w-0 wrap-break-word text-sm"],
  ['controls/Checkbox.tsx', 'flex-col wrap-anywhere', 'flex-col wrap-break-word'], ['controls/RadioGroup.tsx', 'flex-col wrap-anywhere', 'flex-col wrap-break-word'], ['controls/Switch.tsx', 'min-w-0 wrap-anywhere', 'min-w-0 wrap-break-word'],
  ['glass-field.tsx', '<span>{children}</span>', '<span className="min-w-0">{children}</span>'], ['glass-field.tsx', 'text-pretty wrap-anywhere', 'text-pretty wrap-break-word'],
]
const nul = [['controls/Checkbox.tsx', 'own ?? true', 'own === undefined ? true : own'], ['controls/RangeSlider.tsx', 'const value = given ?? 50', 'const value = given === undefined ? 50 : given']]
const foot = [['glass-dialog.tsx', '[&>:is(a,button)]:min-h-12', '[&>:is(a,button)[data-glass-pick],&>:is(a,button)[data-glass-host]]:min-h-12']]
module.exports = [...label, ...nul, ...foot]
const HOV = '[@media(hover:hover)]:[&:where(:hover:not(:disabled,[aria-disabled=true]))]:'
module.exports.push([P, "quiet: 'bg-current/10 not-disabled:not-aria-disabled:hover:", `quiet: 'bg-current/10 ${HOV}`], ...Array(4).fill([P, 'not-disabled:not-aria-disabled:hover:', HOV]))
module.exports.push(['glass-field.tsx', "data-[disabled]:opacity-40 ${horizontal ? '' : INSET} ${className}`} {...rest}>\n      <span", "data-[disabled]:opacity-40 ${horizontal ? '' : `${INSET} pe-0!`} ${className}`} {...rest}>\n      <span"])
