module.exports = [
  // A1 sign-in-buttons: a failure is said also when your `error` was cleared as the button was pressed
  ['glass-sign-in-buttons.tsx', "  const run = useRef<object | null>(null)\n", "  const run = useRef<object | null>(null)\n  const given = useRef(error)\n  given.current = error\n"],
  ['glass-sign-in-buttons.tsx', "calledOff(failed.error) ? null : errorLabel, over: error })", "calledOff(failed.error) ? null : errorLabel, over: says(given.current) ? error : given.current })"],
  // B1 comment-thread: a query that runs only once it is awaited (Supabase's), as Sign-in Buttons and Like Button take it
  ['glass-comment-thread.tsx', "if (answer instanceof Promise) {", "if (typeof (answer as PromiseLike<unknown> | undefined)?.then === 'function') {"],
  // B2 comment-thread: one that comes twice (two pages of a list that overlap) stands once
  ['glass-comment-thread.tsx', "for (const { id, parentId } of list) (all", "for (const { id, parentId } of new Map(list.map((one) => [one.id, one])).values()) (all"],
  // B3 gantt-chart: a parent that draws anew while it saves, with the list made in place, has not refused
  ['glass-gantt-chart.tsx', "useHeld<T[]>(given, defaultTasks", "useHeld<T[]>(useSame(given), defaultTasks"],
  // A2 funnel-chart, gantt-chart: measured at 12 px, so written at 12 px, as Chart's words are
  ['glass-funnel-chart.tsx', '<div aria-hidden className="absolute inset-0 text-xs leading-4 whitespace-nowrap">', '<div aria-hidden className="absolute inset-0 text-[12px] leading-[16px] whitespace-nowrap">'],
  ['glass-gantt-chart.tsx', 'className="absolute inset-0 text-xs leading-4 whitespace-nowrap tabular-nums"', 'className="absolute inset-0 text-[12px] leading-[16px] whitespace-nowrap tabular-nums"'],
  ['glass-gantt-chart.tsx', '<div ref={names} aria-hidden className="absolute inset-0 text-xs leading-4">', '<div ref={names} aria-hidden className="absolute inset-0 text-[12px] leading-[16px]">'],
]
