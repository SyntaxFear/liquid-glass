const D = 'glass-dialog.tsx', X = "`${/(^|\\s)!?(bottom|inset|inset-y)-/.test(className) ? '' : 'bottom-[var(--keyboard-inset,0px)]!'} max-h-[calc(100dvh-var(--keyboard-inset,0px)-2rem)]`"
exports.old = [[D, X, "'max-h-[calc(100dvh-2rem)]'"]]
exports.fix = [[D, "'bottom-[var(--keyboard-inset,0px)]!'", "'bottom-[var(--keyboard-inset,0px)]'"], ['glass-code-block.tsx', 'was.current = shown\n', 'was.current = shown.trimEnd()\n']]
