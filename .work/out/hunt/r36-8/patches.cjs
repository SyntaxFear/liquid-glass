const S = '[:where(&)]:text-start'
module.exports = [
  // A1 Accordion: answers under their questions in a centred section (tiles, pills)
  ['glass-accordion.tsx', "${ownWidth(className) ? '' : 'w-full'} flex-col ${className}`} controller={given}", "${ownWidth(className) ? '' : 'w-full'} flex-col " + S + " ${className}`} controller={given}"],
  ['glass-accordion.tsx', '`@container relative isolate ${fills(className)} ${className}`', '`@container relative isolate ${fills(className)} ' + S + ' ${className}`'],
  // A2 Dialog; B1 Toast, Select, RadioGroup, Rich Text Editor, Footer: the same
  ['glass-dialog.tsx', 'overflow-visible! text-[15px] outline-none ${MOTION}', 'overflow-visible! ' + S + ' text-[15px] outline-none ${MOTION}'],
  ['glass-toast.tsx', '${corners} ${FALLBACK} text-sm outline-none', '${corners} ${FALLBACK} ' + S + ' text-sm outline-none'],
  ['glass-select.tsx', "'w-64', 'w-64')} flex-col gap-2 ${className}`", "'w-64', 'w-64')} flex-col gap-2 " + S + " ${className}`"],
  ['RadioGroup.tsx', 'className="flex flex-col gap-3"', 'className="flex flex-col gap-3 text-start"'],
  ['glass-rich-text-editor.tsx', "flex min-w-0 flex-col gap-2 ${ownWidth(className) ? '' : 'w-full'} ${className}", "flex min-w-0 flex-col gap-2 ${ownWidth(className) ? '' : 'w-full'} " + S + " ${className}"],
  ['glass-footer.tsx', "const all = `not-prose @container/footer ${fills(className)}`", "const all = `[:where(&)]:text-start not-prose @container/footer ${fills(className)}`"],
]
