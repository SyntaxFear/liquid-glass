module.exports = [
  // A margin of yours that pulls it out over its place (`-mx-4 md:mx-0`), one behind a breakpoint (`md:mx-6`), and both sides behind one (`max-md:fixed max-md:inset-x-4`).
  ['glass-parts.tsx', "const aside = (className: string) => /(^|\\s)!?m[xselr]?-(?!auto|0(\\s|$))/.test(className)", "const aside = (className: string) => /(^|[\\s:])!?(-?m[xselr]?-(?!auto|0(\\s|$))|inset-(?!y-|(x-)?auto))/.test(className)"],
  // Equalizer with `w-fit` was 14 px wide.
  ['glass-equalizer.tsx', "upTo(className, 'w-80', 'w-80')} ", "upTo(className, 'w-80', 'w-80')} ${noContent(className, '[--glass-own:20rem]')} "],
  ['glass-equalizer.tsx', "keepsTap, OFF_AROUND", "keepsTap, noContent, OFF_AROUND"],
  // `space-y-4` and `divide-y` on what is round a GlassFieldset or an Address Input: a zero of ours is after them in the sheet. (Tailwind's reset has done all three already.)
  ['glass-field.tsx', "className={`m-0 flex ${fieldWidth(className)} min-w-0 flex-col gap-5 border-0 p-0 ", "className={`flex ${fieldWidth(className)} min-w-0 flex-col gap-5 "],
  // Cookie Consent: `bottom-20` (over a tab bar) did nothing; `w-full` ended at the window's very edge.
  ['glass-cookie-consent.tsx', "fixed inset-auto start-2 end-2 bottom-[max(.5rem,env(safe-area-inset-bottom))] z-50", "fixed [:where(&)]:inset-auto start-2 end-2 [:where(&)]:bottom-[max(.5rem,env(safe-area-inset-bottom))] z-50"],
  ['glass-cookie-consent.tsx', "outline-none sm:bottom-4 ", "outline-none sm:[:where(&)]:bottom-4 "],
  ['glass-cookie-consent.tsx', "'max-w-[calc(100vw-1rem)]' : ", "'max-w-[calc(100vw-1rem)] sm:max-w-[calc(100vw-2rem)]' : "],
]
