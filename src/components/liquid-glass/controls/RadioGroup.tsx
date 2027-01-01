'use client'

// Behaviour (roles, one tab stop, the arrow keys, the hidden radios a form reads, the label)
// comes from UI SDK's radio. Needs @ui-sdk/core and @ui-sdk/react.

import { Field, FieldLabel, useFieldControl } from '@ui-sdk/react/field'
import { Radio, RadioGroup as RadioGroupControl } from '@ui-sdk/react/radio'
import { useId, useRef } from 'react'

import { useGlassCap } from './Checkbox'
import { INK, LABEL, OFF_AROUND, QUIET, useInputShake } from '../glass-parts'
import { focusRing, tellForm, useSyncedState, type Theme } from './shared'

export type RadioOption = { value: string; label: string; description?: string; disabled?: boolean }

export type RadioGroupProps = {
  options: RadioOption[]
  /** The value of the chosen option. Default: the first option's; one that no option has (`""`) chooses none. */
  value?: string
  onChange?: (value: string) => void
  /** Names the group, over the options. Without one the GlassField around it names it, or `ariaLabel`. */
  label?: string | null
  ariaLabel?: string
  theme?: Theme
  /** Colour of the chosen option's well: a hex, rgb() or named colour, not a CSS variable. Defaults to the kit's blue. */
  color?: string
  direction?: 'vertical' | 'horizontal'
  size?: 'sm' | 'md' | 'lg'
  disabled?: boolean
  /** Submits the chosen value with the form around it under this name. */
  name?: string
  /** The form around it is not sent until an option is chosen (begin with `value=""`); it says so and shakes. Default false. */
  required?: boolean
  /** Lens swell while pressed. */
  swell?: number
}

// Checkbox's sizes, so the two line up in one form.
const wellSizes = { sm: 18, md: 22, lg: 28 }
/** The dot's radius (× the well). */
const DOT = 0.19

/** A radio's well under its cap of glass, with the dot that grows in: what goes in the button (GlassChoiceCard's too). */
export function useRadioCap(cap: { box: number; on: boolean; pressed: () => boolean; swell: number; color?: string }) {
  return useGlassCap({
    ...cap,
    radius: 50,
    drawMark(ctx, progress, cx, cy, b) {
      if (progress <= 0.02) return
      ctx.beginPath()
      ctx.arc(cx, cy, b * DOT * progress, 0, Math.PI * 2)
      ctx.fillStyle = '#ffffff'
      ctx.fill()
    },
    mark: (
      <svg viewBox="0 0 100 100" fill="#ffffff" className="absolute -inset-px forced-colors:fill-[HighlightText]">
        <circle cx="50" cy="50" r={100 * DOT} />
      </svg>
    ),
  })
}

type ItemProps = { option: RadioOption; selected: boolean; disabled: boolean; well: number; color?: string; swell: number }

/** One option: Checkbox's cap of glass over a round well, with a dot that grows in as it is chosen. */
function RadioItem({ option, selected, disabled, well, color, swell }: ItemProps) {
  const id = useId()
  const pressedRef = useRef(false)
  const canvas = useRadioCap({ box: well, on: selected, pressed: () => pressedRef.current, swell, color })

  return (
    <div className="inline-flex max-w-full items-start gap-3">
      <Radio
        id={id}
        value={option.value}
        disabled={disabled}
        aria-describedby={option.description ? `${id}-description` : undefined}
        onPointerDown={() => (pressedRef.current = true)}
        onPointerUp={() => (pressedRef.current = false)}
        onPointerLeave={() => (pressedRef.current = false)}
        onPointerCancel={() => (pressedRef.current = false)}
        className={`peer/box relative shrink-0 cursor-pointer rounded-full aria-disabled:cursor-not-allowed aria-disabled:opacity-40 ${focusRing}`}
        style={{ width: well, height: well }}
      >
        {canvas}
      </Radio>
      <label htmlFor={id} className="relative flex min-w-0 cursor-pointer flex-col wrap-break-word justify-center select-none peer-aria-disabled/box:cursor-not-allowed peer-aria-disabled/box:opacity-40" style={{ minHeight: well }}>
        <span className={`text-[13px] leading-5 font-medium ${INK}`}>{option.label}</span>
        {option.description && (
          <span id={`${id}-description`} className={`text-xs ${QUIET}`}>
            {option.description}
          </span>
        )}
      </label>
    </div>
  )
}

export function RadioGroup({
  options,
  value,
  onChange,
  label = null,
  ariaLabel,
  theme,
  color,
  direction = 'vertical',
  size = 'md',
  disabled: ownOff = false,
  name,
  required,
  swell = 1.18,
}: RadioGroupProps) {
  // (Asked out here: a field of its own, which a `label` brings, keeps the one around it from it.)
  const around = useFieldControl()
  const disabled = ownOff || !!around?.disabled
  const root = useRef<HTMLDivElement>(null)
  const [selected, setSelected] = useSyncedState(value ?? options[0]?.value ?? '', onChange, root, value !== undefined)
  useInputShake(root, true)
  // (In a field of yours it has none of its own, which would keep that one's name from it.)
  const Frame = label === null ? 'div' : Field
  return (
    <Frame data-theme={theme} className="flex flex-col gap-3 text-start">
      {label && <FieldLabel className={`${LABEL} ${disabled ? 'opacity-40' : OFF_AROUND}`}>{label}</FieldLabel>}
      <RadioGroupControl
        ref={root}
        // (With none chosen, Tab still finds the first.)
        value={options.some((option) => option.value === selected) ? selected : null}
        onValueChange={(next) => {
          if (next === null) return
          setSelected(next)
          // (UI SDK tells the form through the radio that was chosen before, and from none there is none.)
          if (!options.some((option) => option.value === selected)) tellForm(root.current?.querySelector('input'), 'input', 'change')
        }}
        disabled={disabled}
        name={name}
        required={required}
        aria-label={label ? undefined : ariaLabel}
        className={`flex ${direction === 'horizontal' ? 'flex-row flex-wrap gap-x-6 gap-y-3.5' : 'flex-col items-start gap-3.5'}`}
      >
        {options.map((option) => (
          <RadioItem key={option.value} option={option} selected={option.value === selected} disabled={disabled || !!option.disabled} well={wellSizes[size]} color={color} swell={swell} />
        ))}
      </RadioGroupControl>
    </Frame>
  )
}

export default RadioGroup
