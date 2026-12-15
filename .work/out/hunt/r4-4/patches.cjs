module.exports=[
 ['glass-navigation-menu.tsx','`flex w-max max-w-full items-center rounded-full','`flex w-max max-w-full min-w-0 items-center rounded-full'],
 ['runtime.ts',"  if (scoped) return scoped === 'dark' ? 'dark' : 'light'\n  return document.documentElement","  if (scoped === 'dark' || el.closest('.dark')) return 'dark'\n  if (scoped) return 'light'\n  return document.documentElement"],
 ['glass-accordion.tsx',"'flex h-14 w-max origin-left","'flex min-h-14 w-max max-w-[calc(100cqw-2px)] py-3.5 leading-5 origin-left"],
 ['glass-accordion.tsx',"text-left text-base font-medium whitespace-nowrap","text-left text-base font-medium text-pretty"],
]
