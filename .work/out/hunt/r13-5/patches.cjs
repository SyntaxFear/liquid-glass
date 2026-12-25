module.exports = [
  ['glass-tabs.tsx', "`relative isolate inline-flex ${OFF_AS_ONE}", "`relative isolate inline-flex max-w-full ${OFF_AS_ONE}"],
  ['glass-tabs.tsx', "`relative inline-flex cursor-pointer aria-disabled", "`relative inline-flex min-w-0 cursor-pointer aria-disabled"],
  ['glass-tabs.tsx', '<span className="relative z-20">{o.label}</span>', '<span className="relative z-20 truncate">{o.label}</span>'],
  ['glass-dialog.tsx', "const layout = stacked ? 'flex-col-reverse' : 'flex-wrap-reverse *:grow", "const layout = stacked ? 'flex-col-reverse *:h-auto *:whitespace-normal' : 'flex-wrap-reverse *:h-auto *:min-w-fit *:whitespace-normal *:grow"],
  ['glass-toast.tsx', 'className="flex h-full items-center gap-3 overflow-hidden', 'className="flex h-full flex-wrap items-center gap-3 overflow-hidden'],
  ['glass-toast.tsx', '<div className="flex min-w-0 flex-1 flex-col gap-0.5 py-0.5 wrap-anywhere">', '<div className="flex min-w-0 flex-[1_1_10rem] flex-col gap-0.5 py-0.5 wrap-anywhere">'],
  ['glass-accordion.tsx', 'group/trigger flex flex-1 cursor-pointer select-none', 'group/trigger flex flex-1 cursor-pointer select-none wrap-anywhere'],
  ['glass-avatar.tsx', "letters[0] + letters[letters.length - 1]", "letters[0] + (/\\p{Script=Arabic}/u.test(letters[0]) ? '\\u200c' : '') + letters[letters.length - 1]"],
]
