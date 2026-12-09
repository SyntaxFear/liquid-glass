import sys; sys.argv=['']
def ed(f,*prs):
    s=open(f).read()
    for a,b in prs:
        assert s.count(a)==1,(f,s.count(a),a[:90])
        s=s.replace(a,b)
    open(f,'w').write(s)
req="""  /** The form around it is not sent until it is %s; it says so and shakes. Default false. */
  required?: boolean
"""
ed('controls/Checkbox.tsx',
 ("import { focusRing,","import { INK, QUIET, useInputShake } from '../glass-parts'\nimport { focusRing,"),
 ("  name?: string\n","  name?: string\n"+req%'checked'),
 ("  name,\n  swell = 1.18,","  name,\n  required,\n  swell = 1.18,"),
 ("useSyncedState(checked, onChange)","useSyncedState(checked, onChange, root)"),
 ("  const id = useId()\n  const [on","  const id = useId()\n  const root = useRef<HTMLDivElement>(null)\n  const [on"),
 ("  const box = boxSizes[size]\n","  useInputShake(root, true)\n  const box = boxSizes[size]\n"),
 ('<div data-theme={theme} className="inline-flex','<div ref={root} data-theme={theme} className="inline-flex'),
 ("        name={name}\n","        name={name}\n        required={required}\n"),
 ("className={`relative shrink-0 cursor-pointer disabled","className={`peer/box relative shrink-0 cursor-pointer disabled"),
 ("group-data-[disabled]/field:cursor-not-allowed group-data-[disabled]/field:opacity-40","peer-aria-disabled/box:cursor-not-allowed peer-aria-disabled/box:opacity-40"),
 ('className="text-[13px] leading-5 font-medium text-neutral-900 dark:text-white"','className={`text-[13px] leading-5 font-medium ${INK}`}'),
 ('className="text-[12px] text-neutral-500"','className={`text-[12px] ${QUIET}`}'))
ed('controls/Switch.tsx',
 ("import { focusRing,","import { INK, QUIET, useInputShake } from '../glass-parts'\nimport { focusRing,"),
 ("  name?: string\n","  name?: string\n"+req%'on'),
 ("  name,\n  lensScale","  name,\n  required,\n  lensScale"),
 ("useSyncedState(checked, onChange)","useSyncedState(checked, onChange, root)"),
 ("  const id = useId()\n  const [on","  const id = useId()\n  const root = useRef<HTMLDivElement>(null)\n  const [on"),
 ("  const unit = heights[size] / TRACK.h\n","  useInputShake(root, true)\n  const unit = heights[size] / TRACK.h\n"),
 ('<span data-theme={theme} className="inline-flex">','<span ref={root} data-theme={theme} className="inline-flex">'),
 ('<div data-theme={theme} className={`inline-flex','<div ref={root} data-theme={theme} className={`inline-flex'),
 ("      name={name}\n","      name={name}\n      required={required}\n"),
 ("className={`relative shrink-0 cursor-pointer touch","className={`peer/box relative shrink-0 cursor-pointer touch"),
 ("group-data-[disabled]/field:cursor-not-allowed group-data-[disabled]/field:opacity-40","peer-aria-disabled/box:cursor-not-allowed peer-aria-disabled/box:opacity-40"),
 ('className="text-[13px] font-medium text-neutral-900 dark:text-white"','className={`text-[13px] font-medium ${INK}`}'),
 ('className="text-[12px] text-neutral-500"','className={`text-[12px] ${QUIET}`}'))
ed('controls/RadioGroup.tsx',
 ("import { INK, LABEL, QUIET } from","import { INK, LABEL, QUIET, useInputShake } from"),
 ("  /** The value of the chosen option. Default: the first option's. */","  /** The value of the chosen option. Default: the first option's; one that no option has (`\"\"`) chooses none. */"),
 ("  name?: string\n","  name?: string\n  /** The form around it is not sent until an option is chosen (begin with `value=\"\"`); it says so and shakes. Default false. */\n  required?: boolean\n"),
 ("  name,\n  swell","  name,\n  required,\n  swell"),
 ("  const [selected, setSelected] = useSyncedState(value ?? options[0]?.value ?? '', onChange)\n","  const root = useRef<HTMLDivElement>(null)\n  const [selected, setSelected] = useSyncedState(value ?? options[0]?.value ?? '', onChange, root)\n  useInputShake(root, true)\n"),
 ("<FieldLabel className={LABEL}>","<FieldLabel className={`${LABEL} ${disabled ? 'opacity-40' : ''}`}>"),
 ("        value={selected}\n","        ref={root}\n        // (With none chosen, Tab still finds the first.)\n        value={options.some((option) => option.value === selected) ? selected : null}\n"),
 ("        name={name}\n        aria-label","        name={name}\n        required={required}\n        aria-label"),
 ("className={`relative shrink-0 cursor-pointer rounded-full aria","className={`peer/box relative shrink-0 cursor-pointer rounded-full aria"),
 ("className={`relative flex flex-col justify-center select-none ${disabled ? 'cursor-not-allowed opacity-40' : 'cursor-pointer group-data-[disabled]/field:cursor-not-allowed group-data-[disabled]/field:opacity-40'}`}","className=\"relative flex cursor-pointer flex-col justify-center select-none peer-aria-disabled/box:cursor-not-allowed peer-aria-disabled/box:opacity-40\""))
ed('controls/RangeSlider.tsx',
 ("  const [current, setCurrent] = useSyncedState(value, onChange)\n","  const root = useRef<HTMLDivElement>(null)\n  const [current, setCurrent] = useSyncedState(value, onChange, root)\n"),
 ("      <Slider\n        value","      <Slider\n        ref={root}\n        value"),
 (" ${label === null ? 'text-neutral-600 dark:text-neutral-400' : 'text-neutral-500'}`}"," text-neutral-600 dark:text-neutral-400`}"))
ed('glass-select.tsx',
 ("  name?: string\n  /** `quick`","  name?: string\n  /** The form around it is not sent until something is chosen; it says so. Default false. */\n  required?: boolean\n  /** `quick`"),
 ("disabled, name, tempo, surface, className = '' }: GlassSelectProps) {\n","disabled, name, required, tempo, surface, className = '' }: GlassSelectProps) {\n"),
 ("      name={name}\n","      name={name}\n      required={required}\n"),
 ('<SelectLabel className="text-sm font-medium text-neutral-900 dark:text-white">','<SelectLabel className={`${LABEL} ${disabled ? \'opacity-40\' : \'group-data-[disabled]/field:opacity-40\'}`}>'),
 ("import type { GlassSurface }","import { LABEL } from './glass-parts'\nimport type { GlassSurface }"))
ed('glass-knob.tsx',
 ("leading-none font-semibold ${INK} ${text}`}","leading-none font-semibold text-neutral-900 dark:text-white ${text}`}"),
 ("            // (The slider itself is what","            // (Its colour is the page's and not the glass's around it: it stands on the disc, which is white or dark as the page is.)\n            // (The slider itself is what"),
 ("    <Field className={`inline-flex shrink-0 flex-col items-center","    <Field disabled={disabled} className={`inline-flex shrink-0 flex-col items-center"))
ed('glass-rating.tsx',("  const s = SIZE[size]\n  const gap","  useInputShake(row, !readOnly)\n  const s = SIZE[size]\n  const gap"))
ed('glass-choice-card.tsx',("  useEdge(group, edge)\n","  useEdge(group, edge)\n  useInputShake(group, true)\n"))
