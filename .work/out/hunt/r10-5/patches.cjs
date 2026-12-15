module.exports = [
  // A what an input method writes is read once it is done, or every letter of it counts anew
  ['glass-phone-input.tsx', `  const write = (event: FormEvent<HTMLInputElement>) => {`, `  const write = (event: FormEvent<HTMLInputElement>) => {\n    if ((event.nativeEvent as InputEvent).isComposing) return`],
  ['glass-phone-input.tsx', `            onInput={(event) => {`, `            onCompositionEnd={write}\n            onInput={(event) => {`],
  // 1 a slider runs left to right on every page, and so do the marks at its ends and its arrow keys (as Slide to Confirm, Knob and Audio Player)
  ['controls/RangeSlider.tsx', `      <Slider\n        ref={root}`, `      <Slider\n        ref={root}\n        dir="ltr"`],
  ['glass-image-cropper.tsx', `<div className="flex min-w-0 flex-1 items-center gap-3 ps-2 *:last:shrink-0">`, `<div dir="ltr" className="flex min-w-0 flex-1 items-center gap-3 pl-2 *:last:shrink-0 rtl:pr-2 rtl:pl-0">`],
  // 2 a longer instruction takes two lines
  ['glass-slide-to-confirm.tsx', `const centered = 'absolute flex items-center justify-center overflow-hidden px-2'`, `const centered = 'absolute flex items-center justify-center overflow-hidden px-2 text-center leading-[1.2] text-balance whitespace-normal'`],
  // 3 a badge that stands still is as wide as its word
  ['glass-badge.tsx', 'inline-flex h-[22px] w-16 items-center', 'inline-flex h-[22px] w-16 items-center motion-reduce:min-w-fit'],
  ['glass-badge.tsx', 'hidden w-full text-center motion-reduce:block', 'hidden w-full px-2 text-center whitespace-nowrap motion-reduce:block'],
  // 4 a word longer than its column breaks, as in Choice Card, Item, Timeline and Stepper
  ['glass-parts.tsx', "export const LABEL = 'text-sm font-medium", "export const LABEL = 'min-w-0 wrap-anywhere text-sm font-medium"],
  ['glass-field.tsx', 'text-[13px] leading-5 text-pretty data-[disabled]', 'text-[13px] leading-5 text-pretty wrap-anywhere data-[disabled]'],
  ['controls/Checkbox.tsx', '"relative flex cursor-pointer flex-col', '"relative flex min-w-0 cursor-pointer flex-col wrap-anywhere'],
  ['controls/RadioGroup.tsx', '"relative flex cursor-pointer flex-col', '"relative flex min-w-0 cursor-pointer flex-col wrap-anywhere'],
  ['controls/Progress.tsx', '<ProgressLabel className={INK}>', '<ProgressLabel className={`min-w-0 wrap-anywhere ${INK}`}>'],
  ['controls/Switch.tsx', '<label htmlFor={id} className="relative flex ', '<label htmlFor={id} className="relative flex min-w-0 wrap-anywhere '],
  // 5 the arrows stay in the card however long the month's name is
  ['glass-calendar.tsx', 'grid-cols-[2.5rem_1fr_2.5rem]', 'grid-cols-[2.5rem_minmax(0,1fr)_2.5rem]'],
]
