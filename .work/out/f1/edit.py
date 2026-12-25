import re
def ed(f,*prs):
    s=open(f).read()
    for a,b in prs:
        assert s.count(a)==1,(f,s.count(a),a[:90])
        s=s.replace(a,b)
    open(f,'w').write(s)
# ── shake into glass-parts
s=open('glass-input.tsx').read()
i=s.index("/**\n * The shake of a value that fails its check: these steps"); j=s.index("/**\n * GlassInputError's pill. It comes in")
shake=s[i:j]; s=s[:i]+s[j:]
i=s.index("/**\n * Starts an animation on the frame it was asked for"); j=s.index("const Cross = () => (")
hook=s[i:j]; s=s[:i]+s[j:]
s=s.replace("import { DEFAULT_SURFACE, useGlassSurface, type GlassSurface } from './glass-surface'\n","import { AUTOFILL, startNow, useInputShake } from './glass-parts'\nimport { DEFAULT_SURFACE, useGlassSurface, type GlassSurface } from './glass-surface'\n\n/** (They stand in glass-parts.tsx, for what shakes and is no glass: GlassRating, Checkbox.) */\nexport { INPUT_SHAKE, useInputShake } from './glass-parts'\n",1)
s=s.replace(": now(node.animate(",": startNow(node.animate(")
s=s.replace("placeholder:text-current/50 disabled:cursor-not-allowed ${inputClassName}`}","placeholder:text-current/50 disabled:cursor-not-allowed ${AUTOFILL} ${inputClassName}`}",1)
open('glass-input.tsx','w').write(s)
hook=hook.replace("function now(animation","export function startNow(animation").replace("running = now(","running = startNow(").replace("if (reduced()) return","if (still()) return")
hook=hook.replace("      const now = wrong()\n      if (now && !was) play()\n      was = now\n","      const now = wrong()\n      if (now && !was) play()\n      was = now\n")
p=open('glass-parts.tsx').read()
m="// ── Colours ───"
assert p.count(m)==1
p=p.replace(m,"// ── A value that fails its check ─────────────────────────────────────────────\n\n"+shake+hook+m)
m="/** Toast's white disc:"
p=p.replace(m,"""/**
 * For whatever a browser may fill in (a name, a card, a code). It paints what it has filled: a pale blue ground,
 * a hard box in the round field of glass, and black letters, whatever is behind them. A page cannot say otherwise,
 * but a transition goes over it: this one holds the ground there was, for as long as a page is open. The letters
 * and the caret take the glass's own colour (`--glass-ink`, a registered colour, so the browser's black on the
 * input does not reach it), and go on following it.
 */
export const AUTOFILL = 'autofill:[transition:background-color_999999s_step-end] autofill:caret-(--glass-ink) autofill:[-webkit-text-fill-color:var(--glass-ink)]'

"""+m,1)
p=p.replace("placeholder:text-current/60 sm:text-sm'\n","placeholder:text-current/60 sm:text-sm autofill:[transition:background-color_999999s_step-end] autofill:caret-(--glass-ink) autofill:[-webkit-text-fill-color:var(--glass-ink)]'\n",1)
open('glass-parts.tsx','w').write(p)
ed('glass-layer.tsx',("/* No grey flash on a tap: the glass answers the press itself. */","/* The colour of the words on it, as a colour: a field the browser has filled in has its own `currentcolor` painted black (AUTOFILL in glass-parts.tsx). */\n@property --glass-ink{syntax:'<color>';inherits:true;initial-value:#000}\n:where([data-glass-host],[data-glass-popup]){--glass-ink:currentcolor}\n/* No grey flash on a tap: the glass answers the press itself. */"))
A="autofill:[transition:background-color_999999s_step-end] autofill:caret-(--glass-ink) autofill:[-webkit-text-fill-color:var(--glass-ink)]"
ed('glass-input-group.tsx',("export const INPUT_TEXT = 'min-w-0 bg-transparent font-medium outline-none placeholder:font-normal placeholder:text-current/50 disabled:cursor-not-allowed'","export const INPUT_TEXT = `min-w-0 bg-transparent font-medium outline-none placeholder:font-normal placeholder:text-current/50 disabled:cursor-not-allowed ${AUTOFILL}`"),
 ("import { LINE, softButton }","import { AUTOFILL, LINE, softButton }"),
 ("    <div className={`-mx-[3px] w-[calc(100%+6px)] shrink-0 ${TEXTAREA_SIZES[group.size].room}`}>","    <div className={`-mx-[3px] w-[calc(100%+6px)] shrink-0 ${TEXTAREA_SIZES[group.size].above}`}>"),
 ("`block w-full resize-none ${NO_BARS} ${INPUT_TEXT} ${className}`","`block w-full resize-none ${TEXTAREA_SIZES[group.size].beside} ${NO_BARS} ${INPUT_TEXT} ${className}`"))
ed('glass-password-input.tsx',(" autofill:[transition:background-color_999999s_step-end,color_999999s_step-end]",""))
ed('glass-textarea.tsx',("disabled:cursor-not-allowed ${inputClassName}`}","disabled:cursor-not-allowed ${AUTOFILL} ${inputClassName}`}"),
 ("import { GlassLayer, type GlassMaterial, type GlassOptics } from './glass-layer'\n","import { GlassLayer, type GlassMaterial, type GlassOptics } from './glass-layer'\nimport { AUTOFILL } from './glass-parts'\n"),
 ("<div ref={inside} className={s.room}>","<div ref={inside} className={s.above}>"),
 ("`block w-full min-w-0 resize-none ${NO_BARS} bg-transparent","`block w-full min-w-0 resize-none ${s.beside} ${NO_BARS} bg-transparent"),
 ("its line is taller there, and the room smaller.)\n","its line is taller there, and the room smaller.) The side room is the textarea's own: the\n// box that scrolls reaches the glass's edge, and its bar lies in that room and not on the last letters.\n"),
 ("text: string; room: string }","text: string; above: string; beside: string }"),
 ("room: 'px-3 py-[3px] sm:py-[5px]'","above: 'py-[3px] sm:py-[5px]', beside: 'px-3'"),
 ("room: 'px-4 py-[7px] sm:py-[9px]'","above: 'py-[7px] sm:py-[9px]', beside: 'px-4'"),
 ("room: 'px-[18px] py-[11px]'","above: 'py-[11px]', beside: 'px-[18px]'"))
ed('glass-number-input.tsx',("disabled:cursor-not-allowed ${split","disabled:cursor-not-allowed ${AUTOFILL} ${split"),
 ("[-webkit-text-fill-color:transparent] selection:bg-transparent ${mode === 'keys' ? '' : 'caret-transparent'}","[-webkit-text-fill-color:transparent]! selection:bg-transparent ${mode === 'keys' ? '' : 'caret-transparent!'}"),
 ("import { Glyph, type GlyphName }","import { AUTOFILL, Glyph, type GlyphName }"))
ed('glass-native-select.tsx',("import { Glyph } from './glass-parts'","import { AUTOFILL, Glyph } from './glass-parts'"),
 ("disabled:opacity-100 [&_:is","disabled:opacity-100 ${AUTOFILL} [&_:is"),
 ("sm: { room: 'pe-8', chevron: 'end-2.5 size-3.5' }","sm: { room: 'pe-9', chevron: 'end-3 size-4' }"),
 ("md: { room: 'pe-9', chevron: 'end-3 size-4' }","md: { room: 'pe-10', chevron: 'end-4 size-4' }"),
 ("lg: { room: 'pe-10', chevron: 'end-3.5 size-4' }","lg: { room: 'pe-11', chevron: 'end-4.5 size-4' }"))
ed('glass-otp-input.tsx',("className={`group/otp inline-flex max-w-full items-center","className={`group/otp inline-flex max-w-full items-center [&_input]:autofill:[transition:background-color_999999s_step-end]"),)
ed('glass-search.tsx',("placeholder:text-transparent\"\n","placeholder:text-transparent autofill:[transition:background-color_999999s_step-end] autofill:caret-(--glass-ink) autofill:[-webkit-text-fill-color:var(--glass-ink)]\"\n"))
ed('glass-signature-pad.tsx',('className="absolute inset-x-11 h-[1.7em] w-auto min-w-0 bg-transparent text-center outline-none placeholder:text-current/50 disabled:cursor-not-allowed"','className={`absolute inset-x-11 h-[1.7em] w-auto min-w-0 bg-transparent text-center outline-none placeholder:text-current/50 disabled:cursor-not-allowed ${AUTOFILL}`}'),
 ("import { Glyph, LINE, useValue }","import { AUTOFILL, Glyph, LINE, useValue }"))
ed('glass-questionnaire.tsx',("import { FOCUS_INSIDE, Glyph","import { AUTOFILL, FOCUS_INSIDE, Glyph"),
 ("duration-150 outline-none placeholder:text-current/60 focus:bg-current/10 sm:text-[15px]`}","duration-150 outline-none font-medium placeholder:font-normal placeholder:text-current/60 focus:bg-current/10 sm:text-[15px] ${AUTOFILL}`}"),
 ('className="-my-[11px] min-w-0 flex-1 cursor-text bg-transparent text-[16px] font-medium outline-none placeholder:text-current/70 sm:text-[15px]"','className={`-my-[11px] min-w-0 flex-1 cursor-text bg-transparent text-[16px] font-medium outline-none placeholder:font-normal placeholder:text-current/60 sm:text-[15px] ${AUTOFILL}`}'))
ed('glass-rich-text-editor.tsx',("bg-transparent px-3 text-[16px] outline-none placeholder:text-current/60 sm:w-60","bg-transparent px-3 text-[16px] font-medium outline-none placeholder:font-normal placeholder:text-current/60 sm:w-60"))
# ── H3.4
ed('glass-date-picker.tsx',("chooseLabel}, ${formatDate(day, locale)}` : chooseLabel} render","chooseLabel}, ${formatDate(day, locale)}` : chooseLabel} disabled={disabled || readOnly} render"),
 ("${hint ? 'placeholder:text-[max(0.75em,12px)]' : ''} placeholder:text-current/60 ${cell}","${hint ? 'placeholder:text-[max(0.75em,12px)]' : ''} placeholder:font-normal placeholder:text-current/50 ${cell}"),
 ("`invisible text-[max(0.75em,12px)] whitespace-pre ${cell}`","`invisible text-[max(0.75em,12px)] font-normal whitespace-pre ${cell}`"),
 ("import { tellForm } from './controls/shared'","import { tellForm, useReset } from './controls/shared'"))
s=open('glass-date-picker.tsx').read()
i=s.index("/** A form that resets puts back what the picker began"); j=s.index("/** The turn a part of it arrives in. */")
reset=s[i:j]; s=s[:i]+s[j:]; open('glass-date-picker.tsx','w').write(s)
ed('glass-date-range-picker.tsx',("turn, useReset, type","turn, type"),("import { DatePresets,","import { useReset } from './controls/shared'\nimport { DatePresets,"),
 ("locale)}` : chooseLabel} render={<GlassInputGroupButton","locale)}` : chooseLabel} disabled={disabled || readOnly} render={<GlassInputGroupButton"),
 ("event.key !== 'ArrowDown' || open || disabled) return","event.key !== 'ArrowDown' || open || disabled || readOnly) return"))
ed('glass-time-picker.tsx',("toNearest, turn, useReset } from","toNearest, turn } from"),("import { DateSegments, PANE","import { useReset } from './controls/shared'\nimport { DateSegments, PANE"))
ed('glass-phone-input.tsx',("disabled={off} render={<GlassInputGroupButton className=\"gap-1!","disabled={off || readOnly} render={<GlassInputGroupButton className=\"gap-1!"),
 ("className={`${size === 'sm' ? 'size-3.5!' : 'size-4!'} opacity-60`}",'className="size-4! opacity-60"'))
ed('glass-combobox.tsx',("export const FieldChevron = () => (\n  <ComboboxTrigger aria-hidden","export const FieldChevron = ({ readOnly }: { readOnly?: boolean }) => (\n  // (Its field dims as a whole when it is off; where it is only read, the mark alone does.)\n  <ComboboxTrigger aria-hidden disabled={readOnly || undefined}"),
 ("place-items-center opacity-60 disabled:cursor-not-allowed\"","place-items-center disabled:cursor-not-allowed ${readOnly ? 'opacity-40' : 'opacity-60'}`}"),
 ('data-glass-pick="" className="-my-px','data-glass-pick="" className={`-my-px'),
 ("<FieldChevron />","<FieldChevron readOnly={readOnly} />"))
ed('glass-multi-select.tsx',("<FieldChevron />","<FieldChevron readOnly={readOnly} />"))
# ── shared
s=open('controls/shared.ts').read()
s=s.replace("import { useEffect, useRef, useState } from 'react'","import { useEffect, useRef, useState, type RefObject } from 'react'")
s=s.replace("""// canvas without a handler, yet still follows the prop when it changes.
export function useSyncedState<T>(value: T, onChange?: (value: T) => void) {""","""// canvas without a handler, yet still follows the prop when it changes. A form
// that resets puts the prop back: what the control began with, or where the
// value is yours, what you say.
export function useSyncedState<T>(value: T, onChange: ((value: T) => void) | undefined, root: RefObject<HTMLElement | null>) {""")
s=s.replace("    onChange?.(next)\n  }\n","    onChange?.(next)\n  }\n  useReset(root, () => Object.is(state, value) || update(value))\n",1)
reset=reset.replace("/** A form that resets puts back what the picker began with (`back`; null where the value is yours alone). UI SDK does it for a value it keeps itself, and here the typed parts and the calendar share one. */","/** A form that resets puts back what a control in `root` began with (`back`; null where the value is yours alone). UI SDK does it for a value it keeps itself, and not for one that is kept here. */")
s=s.replace("/**\n * A pointer that moves",reset+"\n/**\n * A pointer that moves",1)
open('controls/shared.ts','w').write(s)
