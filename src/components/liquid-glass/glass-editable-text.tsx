'use client'

// GlassEditableText — text on the page that becomes a field where it stands: the name of a board, a
// heading, a note.
//
//   Weekend in Lisbon            read: it is your heading, in your letters
//   Weekend in Lisbon ✎          pointed at: a faint wash, and a pencil at its end
//   ( Weekend in Lisbon|   )     pressed: Input's glass comes in round the very same letters
//   Week in Lisbon ◌             Enter saves; a Promise shows that it is being saved
//
//   <GlassEditableText as="h1" label="Board name" className="text-3xl font-semibold" value={name} onSave={rename} />
//   <GlassEditableText multiline label="Note" placeholder="Add a note" defaultValue={note} onSave={save} />
//
// No letter moves by a pixel: the field has the text's own font and stands exactly over it, line for
// line, and the caret is where you pressed. Enter saves, Escape puts back what there was, and going
// somewhere else saves too (`submitOnBlur`). With `multiline` Enter is a new line, and ⌘ or Ctrl with
// Enter saves.
//
// Return a Promise from `onSave` and the new text shows at once, with a small spinner until it is kept.
// If it fails, the old text comes back with a shake and a message, and what was written is in the field
// when it is pressed again. `editing` opens it from somewhere else, such as Rename in a menu.
//
// It looks like nothing but your text: the font, the size and the colour are your classes, on the
// element you name with `as`. At its end it keeps 28 px for the pencil, which is always there on a touch
// screen. The glass is there only while something is written, so a page may hold hundreds.
// Where a form asks for something, use GlassInput. Needs @ui-sdk/core and @ui-sdk/react, which Input is
// built on. Under reduced motion nothing shakes or grows. Without WebGL2 the field is a plain frosted one.
// COPY VERBATIM. MIT, see LICENSE.

import { isComposing } from '@ui-sdk/core'
import { useEffect, useId, useLayoutEffect, useRef, useState, type ComponentProps, type KeyboardEvent, type MouseEvent } from 'react'

import { ErrorPill, INPUT_ERROR, INPUT_GLASS, INPUT_SHAKE } from './glass-input'
import { GlassLayer } from './glass-layer'
import { Glyph, QUIET, useValue } from './glass-parts'
import { GlassSoftButton } from './glass-soft-button'
import { GlassSpinner } from './glass-spinner'
import { DEFAULT_SURFACE, useGlassSurface } from './glass-surface'

export type GlassEditableTextProps = {
  /** The text, when it is yours to keep: change it in `onSave` or `onValueChange`. */
  value?: string
  /** The text at first, when it keeps it itself. */
  defaultValue?: string
  /** Runs with the new text once it is saved. */
  onValueChange?: (value: string) => void
  /** Saves the new text; not called when nothing has changed. Return a Promise and a spinner shows until it settles; one that fails brings the old text back. */
  onSave?: (value: string) => unknown
  /** The element the text is: `h1` to `h6`, `p`, `div` or `span`. Default `span`. */
  as?: 'span' | 'div' | 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6'
  /** Room for more than one line: Enter is a new line, ⌘ or Ctrl with Enter saves. Default false. */
  multiline?: boolean
  /** Whether going somewhere else saves. `false` puts the old text back. Default true. */
  submitOnBlur?: boolean
  /** An empty text is not taken: the field shakes and stays. Default false. */
  required?: boolean
  /** The most letters it takes. */
  maxLength?: number
  /** Stands there while there is no text, quietly. Default `Add text`. */
  placeholder?: string
  /** Whether it is being written, when that is yours to say. */
  editing?: boolean
  /** Whether it is at first. Default false. */
  defaultEditing?: boolean
  /** Runs when writing begins and when it ends. */
  onEditingChange?: (editing: boolean) => void
  /** It is text and nothing more: no pencil, and a press does nothing. Default false. */
  disabled?: boolean
  /** What the text is, for a screen reader in the field: `Board name`. Default `Text`. */
  label?: string
  /** The pencil's name, read out before the text. Default `Edit`. */
  editLabel?: string
  /** What a screen reader says while it is being saved. Default `Saving`. */
  pendingLabel?: string
  /** The message when saving fails, or a function that makes one from what `onSave` threw. Default `Could not save`. */
  errorLabel?: string | ((error: unknown) => string)
  /** On the element: its font, its size, its colour, its width. */
  className?: string
} & Omit<ComponentProps<'span'>, 'children' | 'className' | 'defaultValue' | 'onChange'>

/** The field over the text, in the same font and on the same lines. (A pixel wider, or a text as wide as its box could break a word sooner than the box did.) */
const OVER =
  'absolute top-0 block h-full w-[calc(100%+1px)] resize-none overflow-hidden border-0 bg-transparent p-0 [font:inherit] [letter-spacing:inherit] [word-spacing:inherit] [text-align:inherit] [text-indent:inherit] [text-transform:inherit] [text-wrap-style:inherit] text-inherit outline-none placeholder:text-current placeholder:opacity-50'
/** What lies under the text: 12 px before it, 6 over and under it, and after it the pencil's room. */
const GROUND = 'absolute -inset-y-1.5 end-0 -z-1 rounded-[20px]'
/** How the glass comes in round the letters and goes: Tooltip's spring, a shorter way, since this may be as wide as the page. */
const COMES =
  '[transition:opacity_.2s_ease-out,scale_.6s_linear(0,0.094,0.303,0.54,0.752,0.914,1.02,1.076,1.094,1.089,1.07,1.048,1.027,1.011,1,0.993,0.991,0.991,0.993,0.995,1)] starting:scale-x-[0.985] starting:scale-y-[0.8] starting:opacity-0'

/** The glass of a field of one line, however many lines there are: its rim and its shadow do not grow with them. */
const SHADE = 40
/** How long the glass takes to go (ms). */
const LEAVE = 150

/** Which letter of a text lies at a point of the window. */
function letterAt(el: HTMLElement, x: number, y: number) {
  const spot = document.caretPositionFromPoint?.(x, y)
  const range = spot ? null : document.caretRangeFromPoint?.(x, y)
  const node = spot?.offsetNode ?? range?.startContainer
  return node?.nodeType === Node.TEXT_NODE && el.contains(node) ? (spot?.offset ?? range?.startOffset ?? 0) : (el.textContent?.length ?? 0)
}

const isPromise = (value: unknown): value is PromiseLike<unknown> => typeof (value as PromiseLike<unknown> | null)?.then === 'function'

export function GlassEditableText({
  value,
  defaultValue = '',
  onValueChange,
  onSave,
  as = 'span',
  multiline = false,
  submitOnBlur = true,
  required = false,
  maxLength,
  placeholder = 'Add text',
  editing: given,
  defaultEditing = false,
  onEditingChange,
  disabled = false,
  label = 'Text',
  editLabel = 'Edit',
  pendingLabel = 'Saving',
  errorLabel = 'Could not save',
  className = '',
  onClick,
  ...rest
}: GlassEditableTextProps) {
  const id = useId()
  const [saved, setSaved] = useValue(value, defaultValue, onValueChange)
  const [asked, setEditing] = useValue(given, defaultEditing, onEditingChange)
  /** What is written, or what was when it could not be saved; null when that is what is saved. */
  const [draft, setDraft] = useState<string | null>(null)
  /** The new text on its way. */
  const [pending, setPending] = useState<string | null>(null)
  const [wrong, setWrong] = useState<{ words: string; leaving: boolean; key: number } | null>(null)
  const editing = asked && !disabled && pending === null
  const shown = (editing ? draft : pending) ?? saved

  const body = useRef<HTMLSpanElement>(null)
  const words = useRef<HTMLSpanElement>(null)
  const field = useRef<HTMLTextAreaElement>(null)
  const pencil = useRef<HTMLButtonElement>(null)
  /** Where the caret goes; null: the whole text is marked. */
  const caret = useRef<number | null>(null)
  /** Ended from the keyboard: the focus goes to the pencil. */
  const back = useRef(false)
  /** Still on the page: a late answer is not heard once it has gone. */
  const here = useRef(true)
  const surface = useGlassSurface(undefined, DEFAULT_SURFACE)

  useEffect(() => {
    here.current = true
    return () => {
      here.current = false
    }
  }, [])

  useLayoutEffect(() => {
    if (editing) {
      const el = field.current
      const at = caret.current
      caret.current = null
      el?.focus({ preventScroll: true })
      if (at === null) el?.select()
      else el?.setSelectionRange(at, at)
    } else if (back.current) {
      back.current = false
      pencil.current?.focus({ preventScroll: true })
    }
  }, [editing])

  // Turned off while it is written in: it ends there, and does not open by itself when it is on again.
  useEffect(() => {
    if (!disabled || !asked) return
    setDraft(null)
    setEditing(false)
  }, [disabled, asked, setEditing])

  // The glass stays for as long as it takes to go.
  const [glass, setGlass] = useState(editing)
  if (editing && !glass) setGlass(true)
  useEffect(() => {
    if (editing || !glass) return
    const gone = setTimeout(() => setGlass(false), LEAVE)
    return () => clearTimeout(gone)
  }, [editing, glass])
  // It has the text's size on the same frame.
  const ground = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    ground.current?.dispatchEvent(new Event('glass-measure'))
  }, [shown])

  useEffect(() => {
    if (!wrong || wrong.leaving) return
    const late = setTimeout(() => setWrong({ ...wrong, leaving: true }), INPUT_ERROR.hideAfter)
    return () => clearTimeout(late)
  }, [wrong])

  const shake = () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    body.current?.animate(INPUT_SHAKE.x.map((x) => ({ transform: `translateX(${x}px)`, easing: INPUT_SHAKE.ease })), INPUT_SHAKE.ms)
  }
  const putBack = (byKey: boolean) => {
    setDraft(null)
    back.current = byKey
    setEditing(false)
  }
  const fail = (text: string, error: unknown) => {
    if (!here.current) return
    setPending(null)
    setDraft(text)
    setWrong({ words: typeof errorLabel === 'function' ? errorLabel(error) : errorLabel, leaving: false, key: Date.now() })
    shake()
  }
  const save = (byKey: boolean) => {
    const text = shown.trim()
    if (required && !text) {
      if (byKey) return shake()
      return putBack(false)
    }
    putBack(byKey)
    // (Spaces at its ends that were there before are no change.)
    if (text === saved.trim()) return
    try {
      const work = onSave?.(text)
      if (!isPromise(work)) return setSaved(text)
      setPending(text)
      work.then(
        () => {
          if (!here.current) return
          setPending(null)
          setSaved(text)
        },
        (error: unknown) => fail(text, error),
      )
    } catch (error) {
      fail(text, error)
    }
  }

  const keys = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (isComposing(event)) return
    if (event.key === 'Escape') {
      // (It is this field that is left, not the dialog it stands in.)
      event.preventDefault()
      event.stopPropagation()
      putBack(true)
    } else if (event.key === 'Enter' && (!multiline || event.metaKey || event.ctrlKey)) {
      event.preventDefault()
      save(true)
    }
  }
  const press = (event: MouseEvent<HTMLSpanElement>) => {
    onClick?.(event)
    if (event.defaultPrevented || disabled || editing || pending !== null) return
    // (Marked with the pointer, to be copied: it is only text.)
    const marked = getSelection()
    if (marked && !marked.isCollapsed && event.currentTarget.contains(marked.anchorNode)) return
    // (The press is taken: a row it stands in is not opened or ticked by it too.)
    event.preventDefault()
    const onText = words.current?.contains(event.target as Node)
    caret.current = onText && words.current && shown ? letterAt(words.current, event.clientX, event.clientY) : null
    setWrong(null)
    setEditing(true)
  }

  const Tag = as as 'span'
  // (A heading is named by its words alone, not by the pencil in it too.)
  const named = /^h/.test(as) ? `${id}-words` : undefined
  const most = /(^|\s)!?max-w-/.test(className) ? '' : 'max-w-full'
  const centred = /(^|\s)!?text-center/.test(className)
  const start = centred ? 'start-4' : '-start-3'
  return (
    <Tag aria-labelledby={named} {...rest} className={`${as !== 'span' ? 'block' : /(^|\s)!?((max-)?w-|size-)/.test(className) ? '[:where(&)]:inline-block' : ''} ${most} ${className}`} onClick={press} aria-busy={pending !== null || undefined}>
      <span ref={body} className={`group/editable relative isolate inline-block max-w-full ${centred ? 'px-7' : 'pe-7'} ${wrong ? 'z-10' : ''} ${disabled || editing ? '' : 'cursor-text'}`}>
        {glass && (
          <span ref={ground} aria-hidden data-glass-host="" className={`${GROUND} ${start} ${INPUT_GLASS.fallback.clear} ${COMES} ${editing ? '' : 'scale-x-[0.985]! scale-y-90! opacity-0! duration-150!'} motion-reduce:scale-100!`}>
            {/* The glass layer must be the host's first child. Still under the pointer, as a field is. */}
            <GlassLayer surface={surface} tint={INPUT_GLASS.tint} blur={INPUT_GLASS.blur} swell={false} optics={INPUT_GLASS.optics} restHeight={SHADE} />
          </span>
        )}
        {!disabled && !editing && (
          // (It takes the pointer only once the text has it: it reaches over what stands beside.)
          <span
            aria-hidden
            className={`${GROUND} ${start} pointer-events-none bg-current/10 opacity-0 transition-opacity duration-150 group-hover/editable:pointer-events-auto group-hover/editable:opacity-100 group-has-[button:focus-visible]/editable:opacity-100 group-has-[button:focus-visible]/editable:outline-2 group-has-[button:focus-visible]/editable:outline-offset-2 group-has-[button:focus-visible]/editable:outline-[#3291FF] group-has-[button:focus-visible]/editable:outline-solid`}
          />
        )}
        {/* (The glass does not picture the letters that stand on it.) */}
        <span data-glass-skip={glass ? '' : undefined} className="relative block">
          <span ref={words} id={`${id}-words`} className={`block break-words whitespace-pre-wrap ${editing ? 'invisible' : ''} ${shown ? '' : QUIET}`}>
            {shown || placeholder}
            {/* (A last line with nothing on it yet has its height.) */}
            {editing && shown.endsWith('\n') && '\u200b'}
          </span>
          {editing && (
            <textarea
              ref={field}
              aria-label={label}
              aria-required={required || undefined}
              aria-invalid={(required && !shown.trim()) || undefined}
              rows={1}
              value={shown}
              placeholder={placeholder}
              maxLength={maxLength}
              enterKeyHint={multiline ? undefined : 'done'}
              onChange={({ target }) => {
                if (!multiline && target.value.includes('\n')) {
                  // Lines that were pasted are one, and the caret stays behind them.
                  const [line, before] = [target.value, target.value.slice(0, target.selectionStart)].map((text) => text.replace(/\s*\n\s*/g, ' '))
                  target.value = line
                  target.setSelectionRange(before.length, before.length)
                }
                setDraft(target.value)
              }}
              onKeyDown={keys}
              onBlur={(event) => {
                // (The window lost the focus, not the field: it comes back.)
                if (document.activeElement === event.target) return
                if (submitOnBlur) save(false)
                else putBack(false)
              }}
              className={`${OVER} ${centred ? '-start-[0.5px]' : 'start-0'}`}
            />
          )}
        </span>
        {!disabled && (
          <span className={`absolute end-0 top-0 grid h-[1lh] w-7 place-items-center transition-opacity duration-150 ${editing ? 'invisible' : ''} ${pending !== null ? '' : 'opacity-0 group-hover/editable:opacity-100 has-[:focus-visible]:opacity-100 pointer-coarse:opacity-100'}`}>
            {/* (Its words are pressed as well, so it needs no room around it for a finger, and the ring is round both.) */}
            <GlassSoftButton
              ref={pencil}
              size="sm"
              variant="bare"
              iconOnly
              id={`${id}-edit`}
              aria-label={editLabel}
              aria-labelledby={`${id}-edit ${id}-words`}
              aria-disabled={pending !== null || undefined}
              onKeyDown={(event) => {
                if (event.key !== 'F2') return
                event.preventDefault()
                event.currentTarget.click()
              }}
              className="outline-none! aria-disabled:cursor-default! aria-disabled:opacity-100! pointer-coarse:before:hidden [&_svg]:size-4!"
            >
              {pending !== null ? <GlassSpinner size="sm" label={pendingLabel} delay={150} /> : <Glyph name="pencil" />}
            </GlassSoftButton>
          </span>
        )}
        {/* (Its ground is Input's as it looks on the page, and closed: in a list it lies over the next row, whose words begin where its own do.) */}
        {wrong && (
          <span className="absolute -start-3.5 top-full mt-3 w-max max-w-[min(20rem,calc(100vw-4rem))] text-start text-sm font-normal tracking-normal normal-case">
            <span role="alert" className="sr-only">
              {wrong.words}
            </span>
            <span aria-hidden className="block">
              <ErrorPill key={wrong.key} content={wrong.words} leaving={wrong.leaving} className="inline-block rounded-[16px]! bg-[#f9e6e8]! whitespace-normal! dark:bg-[#40272c]!" onGone={() => setWrong(null)} />
            </span>
          </span>
        )}
      </span>
    </Tag>
  )
}

export default GlassEditableText
