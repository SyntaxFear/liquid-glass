module.exports = [
  // B1: under a parent with text-center only half of the words went to the middle
  ['glass-page-header.tsx', '`not-prose group/page-header', '`not-prose text-start group/page-header'],
  ['glass-item.tsx', "'min-w-0'} flex-1 rounded-[inherit]", "'min-w-0'} flex-1 rounded-[inherit] text-start"],
  ['glass-parts.tsx', "'px-3.5 pt-2 pb-1 text-xs font-medium opacity-55 select-none'", "'px-3.5 pt-2 pb-1 text-start text-xs font-medium opacity-55 select-none'"],
  ['glass-comment-thread.tsx', '`not-prose flex min-w-0 flex-col gap-6', '`not-prose flex min-w-0 flex-col gap-6 text-start'],
]
