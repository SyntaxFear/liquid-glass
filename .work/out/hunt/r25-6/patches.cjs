module.exports = [
  // B coupon: a long word of the offer, one part under the other, in a sidebar or two columns on a phone
  ['glass-coupon.tsx', "style={long > 8 ? { '--offer': `${Math.max(14, Math.min(28, Math.floor(232 / long)))}px` } as CSSProperties : undefined} className=\"min-w-0 text-[28px]", "style={long > 8 ? { '--offer': `${Math.max(14, Math.min(28, Math.floor(232 / long)))}px`, '--offer-down': `clamp(14px, (100cqw - 24px) * ${(1.72 / long).toFixed(3)}, 28px)` } as CSSProperties : undefined} className=\"min-w-0 text-[length:var(--offer-down,28px)]"],
  // B coupon, all that ask: done and taken back within two seconds it still says Applied
  ['glass-ask-button.tsx', "  if (asked !== of) {\n    setAsked(of)\n    setSaid('idle')\n  }", "  if (asked !== of) {\n    setAsked(of)\n    setSaid('idle')\n  }\n  // (Done, and taken back by the page: nothing of it is said any more.)\n  const [was, setWas] = useState(done)\n  if (was !== done) {\n    setWas(done)\n    if (!done) setSaid('idle')\n  }"],
  // B poll: two columns on a phone, and a long German word
  ['glass-poll.tsx', 'relative isolate flex min-h-11 items-center gap-3 overflow-clip', 'relative isolate flex min-h-11 flex-wrap items-center gap-x-3 overflow-clip'],
  ['glass-poll.tsx', 'className="flex min-w-0 flex-1 cursor-[inherit] items-center gap-2 text-[15px]', 'className="flex min-w-[min(100%-2.125rem,4.5rem)] flex-1 cursor-[inherit] items-center gap-2 text-[15px]'],
  ['glass-poll.tsx', 'data-poll-label="" className="min-w-0 wrap-anywhere"', 'data-poll-label="" className="min-w-0 wrap-anywhere hyphens-auto"'],
  ['glass-poll.tsx', '<span className="min-w-10 text-end text-[13px]', '<span className="ms-auto min-w-10 text-end text-[13px]'],
  // B org-chart: a long word is parted with a hyphen, as Share Sheet does
  ['glass-org-chart.tsx', 'line-clamp-2 text-[13px] leading-4 font-semibold wrap-break-word"', 'line-clamp-2 text-[13px] leading-4 font-semibold wrap-break-word hyphens-auto"'],
  ['glass-org-chart.tsx', 'mt-0.5 line-clamp-2 text-xs leading-4 wrap-break-word ${QUIET}', 'mt-0.5 line-clamp-2 text-xs leading-4 wrap-break-word hyphens-auto ${QUIET}'],
  // popover: the finger's room of a soft button at its end (6 to 8 px, unseen) is no content that is cut
  ['glass-popover.tsx', 'list.scrollHeight > list.clientHeight + 1)', 'list.scrollHeight > list.clientHeight + 8)'],
  // app-switcher: with org-chart
  ['glass-app-switcher.tsx', 'line-clamp-2 w-full wrap-anywhere"', 'line-clamp-2 w-full wrap-anywhere hyphens-auto"'],
]
