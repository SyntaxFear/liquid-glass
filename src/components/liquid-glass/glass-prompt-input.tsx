'use client'

// GlassPromptInput — the box one talks to an assistant from.
//
//   ( Plan a weekend  )( Read a contract )                      what one might ask (GlassPromptSuggestions)
//   ( [▦] [ (PDF) Lease.pdf ✕ ]                              )   one body of glass, which grows with the lines
//   ( What does it say about pets?|                          )   and with the files that go with them
//   ( [+] [⊕ Search] [Think]        Fast ⌄   [mic]   [ ↑ ]   )
//
//   <GlassPromptInput
//     aria-label="Message"
//     onSend={({ text, files, mentions }) => ask(text, files)}
//     running={answering}
//     onStop={stop}
//     accept="image/*,.pdf"
//     upload={send}                 // as GlassFileUpload's: (file, { signal, onProgress }) => Promise
//     commands={commands}           // the list that opens at / and at @
//     mentions={people}
//     storageKey="draft:home"       // what is not sent yet is still there tomorrow
//     voice
//   >
//     <GlassPromptTool icon={<Globe />} pressed={search} onPressedChange={setSearch}>Search</GlassPromptTool>
//     <GlassPromptModel models={models} value={model} onValueChange={setModel} />
//   </GlassPromptInput>
//
// Enter sends and Shift+Enter begins a line (a touch keyboard has no Shift+Enter: there Enter is a line, and the
// button sends). While `running`, or while a Promise from `onSend` is on its way, the button is Stop. What was
// written goes at once when it is sent, and comes back if that Promise fails.
// `accept` says which files may go with it: chosen, dropped on the box or pasted into it, they stand over the
// text as GlassAttachments. With `upload` they are on their way as soon as they are there, and nothing is sent
// before they have arrived. `commands` open at a slash at the very start, `mentions` at an @; `onSend` is told who was
// mentioned. `voice` writes what is said where the browser can hear words; where it cannot, give it a function
// that turns a recording into them.
//
// The glass is GlassInputGroup's, so the box and a field are one material, and what is in it is soft. UI SDK's
// Textarea, File Input, Trigger Menu and Menu own the behaviour of the parts. Needs @ui-sdk/core and
// @ui-sdk/react. Under reduced motion the box takes its new size at once. Without WebGL2 it is a plain frosted
// one. COPY VERBATIM. MIT — https://github.com/bilalgursen/liquid-glass

import { isComposing } from '@ui-sdk/core'
import { FileInput, FileInputDropzone, FileInputTrigger, createFileInputController } from '@ui-sdk/react/file-input'
import { createInputController, type InputController } from '@ui-sdk/react/input'
import { matchRanges } from '@ui-sdk/react/text-match'
import { TriggerMenu, TriggerMenuContent, TriggerMenuGroup, TriggerMenuGroupLabel, TriggerMenuInput, TriggerMenuItem, TriggerMenuList, TriggerMenuStatus, createTriggerMenuController, type TriggerDefinition, type TriggerMenuData } from '@ui-sdk/react/trigger-menu'
import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, useState, type ComponentProps, type HTMLAttributes, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react'

import { FOLD, useFold } from './glass-alert'
import { GlassAttachment, GlassAttachmentGroup } from './glass-attachment'
import { GlassChip, GlassChipGroup, type GlassChipSize } from './glass-chip'
import { GlassFieldList, toItems, type GlassFieldListParts, type GlassFieldOption, type GlassLoadOptions } from './glass-field-list'
import { cutFileName } from './glass-file'
import { useSending } from './glass-file-upload'
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupTextarea, type GlassInputGroupButtonProps } from './glass-input-group'
import { GlassSwap } from './glass-layer'
import { GlassMenu, GlassMenuContent, GlassMenuRadioGroup, GlassMenuRadioItem, GlassMenuTrigger } from './glass-menu'
import { Glyph, TONE, useValue } from './glass-parts'
import { GlassPopupAnchor, GlassPopupContext } from './glass-popup'
import { useSideFade } from './glass-side-fade'
import { GlassSoftButton } from './glass-soft-button'
import { GlassSpinner } from './glass-spinner'
import type { GlassSurface } from './glass-surface'
import { GlassVoiceInput, type GlassRecording, type GlassVoiceInputLabels } from './glass-voice-input'

export { createInputController } from '@ui-sdk/react/input'

/** A command: its `value` is written after the slash, or it does something at once. */
export type GlassPromptCommand = GlassFieldOption & {
  /** What is written in place of the slash and its name. Default: `/value`. */
  text?: string
  /** Runs when it is chosen, and nothing is written. */
  onSelect?: () => void
}

export type GlassPromptFile<Result = unknown> = {
  file: File
  /** What `upload` returned for it. */
  result?: Result
}

/** What is sent. */
export type GlassPrompt<Result = unknown> = {
  text: string
  files: GlassPromptFile<Result>[]
  /** The `value` of everyone who was chosen from the list and is still in the text. */
  mentions: string[]
}

export type GlassPromptSuggestion = {
  /** What the chip says. */
  label: string
  /** What is written, where that is more. Default: the label. */
  text?: string
  icon?: ReactNode
}

/** The words of it. */
export type GlassPromptInputLabels = {
  /** What a screen reader calls the field, where it has no `aria-label` and no placeholder. */
  message: string
  attach: string
  send: string
  stop: string
  /** On the box while files are carried over it. */
  drop: string
  /** On an attachment, for a screen reader or in words. */
  uploading: string
  failed: string
  retry: string
  remove: string
  /** Why a file was left out: `file-type`, `file-too-large` or `too-many-files`. */
  rejected: (file: File, reason: string) => string
  /** In the list while `mentions` are on their way, and in the box when they did not come. */
  loading: string
  loadingFailed: string
  /** What a screen reader hears as a list of `commands` or `mentions` opens and as one types: how many there are, and the keys. */
  suggestions: (count: number) => string
  /** GlassVoiceInput's. */
  voice: Partial<GlassVoiceInputLabels>
}

const LABELS: GlassPromptInputLabels = {
  message: 'Message',
  attach: 'Attach files',
  send: 'Send',
  stop: 'Stop',
  drop: 'Let go to add',
  uploading: 'Uploading',
  failed: 'Could not be uploaded',
  retry: 'Retry',
  remove: 'Remove',
  rejected: (file, reason) => `${cutFileName(file.name)} ${reason === 'file-too-large' ? 'is too large.' : reason === 'too-many-files' ? 'is one file too many.' : 'is not a kind of file that goes here.'}`,
  loading: 'Loading',
  loadingFailed: 'Could not load',
  suggestions: (count) => `${count} ${count === 1 ? 'suggestion' : 'suggestions'}. Up and Down to choose, Enter to insert`,
  voice: {},
}

export type GlassPromptInputProps<Result = unknown> = {
  /** Runs with what is sent. Return a Promise and it is at work until that settles; if it fails, what was written comes back. */
  onSend?: (prompt: GlassPrompt<Result>) => unknown
  /** An answer is on its way: nothing is sent, and the button is Stop. Default: while a Promise from `onSend` is. */
  running?: boolean
  /** Runs when Stop is pressed. Without it the button shows that it is busy. */
  onStop?: () => void
  /** What stands in the row under the text: GlassPromptTools, a GlassPromptModel, a GlassInputGroupButton of yours. */
  children?: ReactNode
  /** The text, when it is yours to keep. */
  value?: string
  /** The text it starts with. */
  defaultValue?: string
  /** Runs with the text each time it changes. */
  onValueChange?: (text: string) => void
  /** From `createInputController()`: reads, writes and focuses the text from anywhere. */
  controller?: InputController
  /** Which files may go with it, as an input's `accept`: `image/*,.pdf`, or `*` for any. Without it there are none. */
  accept?: string
  /** How many of them. Default: any number. */
  maxFiles?: number
  /** How large each may be, in bytes. */
  maxSize?: number
  /** Sends one file as soon as it is there, as GlassFileUpload's: tell `onProgress` how far it is (0 to 1), stop when `signal` aborts, and return a Promise. */
  upload?: (file: File, how: { signal: AbortSignal; onProgress: (share: number) => void }) => Promise<Result>
  /** What a slash at the start of the text offers. */
  commands?: GlassPromptCommand[]
  /** Who or what an @ offers: options, or a function that fetches them as one types. */
  mentions?: GlassFieldOption[] | GlassLoadOptions
  /** A microphone. `true`: the browser's own hearing, and no button where it has none. A function: turns a recording into words, by a service of yours. Default false. */
  voice?: boolean | ((recording: GlassRecording) => string | Promise<string>)
  /** Chips over the box, for as long as nothing is written: a press writes theirs into it. */
  suggestions?: readonly (string | GlassPromptSuggestion)[]
  /** Keeps what is not sent yet in this browser, under this name: one for each conversation. (Files are not kept.) */
  storageKey?: string
  /** The lines it has room for while empty. Default 1. */
  rows?: number
  /** The lines it grows to; past them the text scrolls. Default 8. */
  maxRows?: number
  /** The side the lists of `commands` and `mentions` open on; they go over to the other where there is no room. Default `top`. */
  side?: 'top' | 'bottom'
  /** Nothing can be written or sent, and it is dimmed. Default false. */
  disabled?: boolean
  /** Which glass: `hybrid`, the kit's own `liquid` or the milky `frosted` (see glass-surface.tsx). Default: the nearest GlassSurfaceProvider's, else `hybrid`. */
  surface?: GlassSurface
  /** Its words, in the page's language. */
  labels?: Partial<GlassPromptInputLabels>
  /** On the whole of it: its width, its place. */
  className?: string
  /** On the glass: its corners (`rounded-*`; 26 px by default). */
  boxClassName?: string
} & Omit<ComponentProps<'textarea'>, 'children' | 'className' | 'value' | 'defaultValue' | 'rows' | 'disabled' | 'onSubmit' | 'ref'>

/** What is typed after an @ now, while the rows are still the answer to the letters before; null once they are not. */
const Typed = createContext<string | null>(null)
/** (One that was fetched for other letters and does not match these is out: see `early`.) */
function Item(props: ComponentProps<typeof TriggerMenuItem>) {
  const typed = useContext(Typed)
  const out = typed !== null && ![props.label, ...(props.keywords ?? [])].some((text) => text && matchRanges(text, typed, 'contains').length)
  return <TriggerMenuItem {...props} data-prompt-row="" data-out={out ? '' : undefined} className={`${props.className} data-out:hidden!`} />
}
/** What a screen reader hears of the list, once the typing pauses. (In its own words, UI SDK's part says it in English.) */
function Heard({ text }: { text: string }) {
  const [said, setSaid] = useState('')
  useEffect(() => {
    const timer = setTimeout(() => setSaid(text), text ? 350 : 0)
    return () => clearTimeout(timer)
  }, [text])
  return said
}
/** UI SDK's list at the caret, in the clothes of a field's. (With nothing that matches it shuts, and Enter sends.) */
const PARTS: GlassFieldListParts = { Content: TriggerMenuContent, List: TriggerMenuList, Item, Group: TriggerMenuGroup, GroupLabel: TriggerMenuGroupLabel, Empty: () => null }

/** A round control in the row: 40 px, 6 px in from the edge of the glass, so its end and the corner (26) run round one centre. */
const ROUND = 'size-10 px-0!'
/** A quiet one is GlassSoftButton's `bare`: no ground, and its words come forward under the pointer. */
const BARE = 'bg-transparent! opacity-70 transition-[background-color,color,scale,opacity]! hover:opacity-100 focus-visible:opacity-100 aria-expanded:opacity-100'

/** One that is on is PICKED, as a Toggle is, over the soft fill the group's button brings. */
const ON = 'bg-[#1e6ef4]! text-white transition-[background-color,color,scale,opacity,filter]! hover:brightness-95 dark:hover:brightness-110'

/** The draft under a name; an empty one is none. */
const draftOf = (key: string) => {
  try {
    return localStorage.getItem(key) ?? ''
  } catch {
    return ''
  }
}
const keepDraft = (key: string, text: string) => {
  try {
    if (text) localStorage.setItem(key, text)
    else localStorage.removeItem(key)
  } catch {}
}

/** How long a parent that keeps the text may take to answer before what was written is taken for refused (ms). */
const LATE = 300

/** Who of those that were chosen is in the text, in its order. (Ana is not in "@Anabel", nor in the "@Ana Maria" that was chosen too: the longest name first.) */
const mentionedIn = (text: string, met: ReadonlyMap<string, string>) => {
  const names = [...met.keys()].sort((a, b) => b.length - a.length)
  const found = new Set<string>()
  for (let at = text.indexOf('@'); at >= 0; at = text.indexOf('@', at + 1)) {
    const name = names.find((one) => text.startsWith(one, at + 1) && !/^[\p{L}\p{N}]/u.test(text.slice(at + 1 + one.length)))
    if (name !== undefined) found.add(met.get(name)!)
  }
  return [...found]
}

const hears = () => 'SpeechRecognition' in window || 'webkitSpeechRecognition' in window
const isTouch = () => matchMedia('(pointer: coarse)').matches

export function GlassPromptInput<Result = unknown>({
  onSend,
  running: given,
  onStop,
  children,
  value,
  defaultValue,
  onValueChange,
  controller,
  accept,
  maxFiles,
  maxSize,
  upload,
  commands,
  mentions,
  voice = false,
  suggestions,
  storageKey,
  rows = 1,
  maxRows = 8,
  side = 'top',
  disabled = false,
  surface,
  labels: own,
  className = '',
  boxClassName = '',
  onKeyDown,
  ...rest
}: GlassPromptInputProps<Result>) {
  const labels = { ...LABELS, ...own }
  const [ownField] = useState(createInputController)
  const field = controller ?? ownField
  const [menu] = useState(createTriggerMenuController)
  const [picker] = useState(createFileInputController)

  /** What went wrong, in the box: a file that was left out, a list that did not come. */
  const [note, setNote] = useState('')

  /** What stood there before one spoke, what of the words had been heard by then, and all of them. */
  const spoken = useRef({ before: '', heard: '', all: '', writes: false, over: false })

  // ── The text ──
  // (The field keeps it. Here is only what the rest of the box has to know: whether there is any.)
  const [filled, setFilled] = useState((value ?? defaultValue ?? '').trim() !== '')
  const key = useRef(storageKey)
  const area = useRef<HTMLTextAreaElement>(null)
  /** What has been told and has not come back as `value` yet: a parent may answer late, when more has been written. (`prompt`: this one has answered at once.) */
  const told = useRef({ texts: [] as string[], turn: 0, value, prompt: false, puts: false })
  const [tells, setTells] = useState(0)
  const onText = (text: string) => {
    setFilled(text.trim() !== '')
    setNote('')
    if (key.current) keepDraft(key.current, text)
    // (What is typed while one speaks is kept: what is heard from there on comes after it.)
    if (!spoken.current.writes) Object.assign(spoken.current, { before: text, heard: spoken.current.all })
    if (told.current.puts) return
    if (value !== undefined) {
      told.current.texts.push(text)
      setTells((n) => n + 1)
    }
    onValueChange?.(text)
  }
  useLayoutEffect(() => {
    const t = told.current
    const now = t.turn !== tells
    const moved = t.value !== value
    Object.assign(t, { turn: tells, value })
    if (value === undefined) return
    /** The text is what the parent says. (The caret stays where it was in what is left of the parent's answer.) */
    const put = () => {
      const el = t.texts.length && document.activeElement === area.current ? area.current : null
      const caret = el ? Math.max(0, el.selectionStart - Math.max(0, el.value.length - value.length)) : 0
      Object.assign(t, { texts: [], puts: true })
      field.setValue(value)
      t.puts = false
      el?.setSelectionRange(caret, caret)
    }
    if (moved) {
      const echo = t.texts.indexOf(value)
      // (Not what was said here: it is a text of the parent's own.)
      if (echo < 0 && value !== field.getValue()) put()
      else t.texts.splice(0, echo < 0 ? t.texts.length : echo + 1)
      if (now && !t.texts.length) t.prompt = true
    }
    if (!t.texts.length || value === field.getValue()) return
    // One that answers at once and has not is one that refused; another is given a moment.
    if (t.prompt && now && !moved) return put()
    const timer = setTimeout(put, LATE)
    return () => clearTimeout(timer)
  }, [value, tells, field])
  const [files, setFiles] = useState<File[]>([])
  const [busy, setBusy] = useState(false)
  const [hearing, setHearing] = useState<'on' | 'reading' | null>(null)
  /** Every sending is a turn: one that settles after another has begun, or in another conversation, frees nothing. */
  const turn = useRef(0)
  useLayoutEffect(() => {
    // (Another name is another conversation: what was kept under that one comes, or nothing. At first what it starts with stays, where nothing was kept.)
    const first = key.current === storageKey
    key.current = storageKey
    if (!first) {
      turn.current++
      setBusy(false)
      setFiles([])
      setHearing(null)
    }
    if (!storageKey) return
    const kept = draftOf(storageKey)
    if (kept !== field.getValue() && (kept || !first)) field.setValue(kept)
  }, [storageKey, field])

  // ── The files ──
  const results = useRef(new WeakMap<File, Result>())
  // (One that has arrived and comes back with a sending that failed is not sent up again.)
  const sends = upload && ((file: File, how: { signal: AbortSignal; onProgress: (share: number) => void }) => (results.current.has(file) ? Promise.resolve(results.current.get(file)!) : upload(file, how)))
  const { jobOf, retry } = useSending<Result>(files, sends, (result, file) => results.current.set(file, result), () => {})
  const waits = files.some((file) => (jobOf(file)?.state ?? 'sent') !== 'sent')

  // ── Who is mentioned, and what is commanded ──
  const met = useRef(new Map<string, string>())
  const [typed, setTyped] = useState<string | null>(null)
  const failed = useRef(labels.loadingFailed)
  failed.current = labels.loadingFailed
  const lists = !!commands || !!mentions
  const triggers = useMemo<TriggerDefinition[]>(() => {
    const data = (options: GlassFieldOption[]) => toItems(options) as TriggerMenuData
    return [
      ...(commands ? [{ char: '/', boundary: 'start' as const, items: data(commands), insert: ({ value: name }: { value: string }) => `${commands.find((command) => command.value === name)?.text ?? `/${name}`} ` }] : []),
      ...(mentions
        ? [
            {
              char: '@',
              items:
                typeof mentions === 'function'
                  ? async (query: string, { signal }: { signal: AbortSignal }) => {
                      try {
                        return data(await mentions(query, signal))
                      } catch {
                        // (The next letter tries again.)
                        if (!signal.aborted) setNote(failed.current)
                        return []
                      } finally {
                        setTyped((now) => (now === query ? null : now))
                      }
                    }
                  : data(mentions),
              insert: ({ value: who, label = who }: { value: string; label?: string }) => {
                met.current.set(label, who)
                return `@${label} `
              },
            },
          ]
        : []),
    ]
  }, [commands, mentions])

  // ── Sending ──
  const alive = useRef(true)
  useEffect(() => {
    alive.current = true
    return () => void (alive.current = false)
  }, [])
  const running = given ?? busy
  const can = !disabled && !running && !waits && !hearing && (filled || files.length > 0)
  const send = () => {
    const text = field.getValue()
    if (!can || (!text.trim() && !files.length)) return
    const prompt: GlassPrompt<Result> = {
      text: text.trim(),
      files: files.map((file) => ({ file, result: results.current.get(file) })),
      mentions: mentionedIn(text, met.current),
    }
    const mine = ++turn.current
    const name = key.current
    const back = () => {
      if (!alive.current) return
      // (In another conversation by now: it is there again when they come back.)
      if (key.current !== name) return void (name && !draftOf(name) && keepDraft(name, text))
      if (turn.current === mine) setBusy(false)
      // (Unless something else has been written meanwhile.)
      if (!field.getValue()) field.setValue(text)
      setFiles((now) => (now.length ? now : files))
    }
    field.clear()
    spoken.current.over = true
    setFiles([])
    setNote('')
    if (!isTouch()) field.focus()
    try {
      const work = onSend?.(prompt)
      if (!work || typeof (work as Promise<unknown>).then !== 'function') return
      setBusy(true)
      Promise.resolve(work).then(() => alive.current && turn.current === mine && setBusy(false), back)
    } catch (error) {
      back()
      throw error
    }
  }
  const onKey = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    onKeyDown?.(event)
    // (The Enter that ends a word in Japanese is the word's own, and one in an open list is the list's.)
    if (event.defaultPrevented || event.key !== 'Enter' || event.shiftKey || event.altKey || isComposing(event) || menu.isOpen()) return
    if (isTouch() && !event.metaKey && !event.ctrlKey) return
    event.preventDefault()
    if (!event.repeat) send()
  }

  /** An Enter that comes before the answer to the last letters: it is not to take what stood there for the ones before. */
  const early = (event: KeyboardEvent<HTMLElement>) => {
    if ((event.key !== 'Enter' && event.key !== 'Tab') || typed === null || !menu.isOpen()) return
    const row = document.querySelector('[data-prompt-row][data-highlighted]')
    if (row && !row.hasAttribute('data-out')) return
    event.preventDefault()
    event.stopPropagation()
  }

  // ── Speaking ──
  /** All that is heard comes after what stood there before. */
  const say = (all: string) => {
    const s = spoken.current
    // (The last words come a moment after Done: what they belong to may have been sent by then.)
    if (s.over) return
    const words = (all.startsWith(s.heard) ? all.slice(s.heard.length) : all).trim()
    Object.assign(s, { all, writes: true })
    field.setValue(words ? [s.before.trimEnd(), words].filter(Boolean).join(' ') : s.before)
    s.writes = false
  }
  const beginToSpeak = () => Object.assign(spoken.current, { before: field.getValue(), heard: '', all: '', over: false })
  const read = async (recording: GlassRecording) => {
    // (The last words come a moment later: in another conversation by then, they are not for it.)
    const here = () => alive.current && key.current === storageKey
    if (!here()) return
    if (typeof voice !== 'function') return recording.text ? say(recording.text) : undefined
    setHearing('reading')
    try {
      const words = await voice(recording)
      if (!here()) return
      // (What was typed while it was being read is before it.)
      beginToSpeak()
      say(words)
    } catch {
      // (Your function says what went wrong. The text is as it was.)
    } finally {
      if (here()) setHearing(null)
    }
  }
  // (Found out once it is on the page: the server cannot know.)
  const [mic, setMic] = useState(typeof voice === 'function')
  useEffect(() => setMic(typeof voice === 'function' || (voice && hears())), [voice])

  const text = {
    'aria-label': rest['aria-labelledby'] ? undefined : (rest.placeholder ?? labels.message),
    enterKeyHint: 'send' as const,
    ...rest,
    ref: area,
    controller: field,
    rows,
    maxRows,
    disabled,
    onValueChange: onText,
    onKeyDown: onKey,
    defaultValue: value ?? defaultValue,
  } satisfies ComponentProps<typeof GlassInputGroupTextarea>
  // (While files are carried over it, what is in the box makes way for the words that say what will happen.)
  const row = 'transition-opacity duration-150 group-data-[drops]/prompt:opacity-0'
  const stops = running && !!onStop
  const tools = useRef<HTMLDivElement>(null)
  useSideFade(tools)
  const box = (
    <GlassInputGroup size="lg" surface={surface} disabled={disabled} className={`w-full! ${/(^|\s)!?rounded-/.test(boxClassName) ? '' : 'rounded-[26px]'} ${boxClassName}`}>
      {files.length > 0 && (
        <div className={`w-full min-w-0 shrink-0 px-[9px] pt-3 ${row}`}>
          <GlassAttachmentGroup layout="strip" size="sm" aria-label={labels.attach}>
            {files.map((file, i) => {
              const job = jobOf(file)
              return (
                <GlassAttachment
                  key={`${file.name} ${file.lastModified} ${file.size} ${files.indexOf(file) === i ? '' : i}`}
                  file={file}
                  status={job?.state === 'failed' ? 'failed' : job && job.state !== 'sent' ? 'uploading' : undefined}
                  progress={job?.share ?? undefined}
                  onRemove={disabled ? undefined : () => picker.removeFile(file)}
                  onRetry={() => retry(file)}
                  uploadingLabel={labels.uploading}
                  failedLabel={job?.message ?? labels.failed}
                  retryLabel={labels.retry}
                  removeLabel={labels.remove}
                />
              )
            })}
          </GlassAttachmentGroup>
        </div>
      )}
      {lists ? <TriggerMenuInput render={<GlassInputGroupTextarea {...text} />} /> : <GlassInputGroupTextarea {...text} />}
      {note && (
        <p role="alert" className={`w-full px-[15px] pb-1.5 text-[13px] leading-5 wrap-anywhere ${TONE.red.text}`}>
          {note}
        </p>
      )}
      {/* (The row stands at the foot of the glass, wherever that is on its way to a new line. Its room is kept here.) */}
      <div aria-hidden className="h-[calc(2.5rem+3px)] w-full" />
      <div className={`absolute inset-x-0 bottom-0 flex items-center gap-1 p-1.5 ${row}`}>
        {/* (Off, all of it is dimmed once, with the glass. Under the pill of the voice, which opens over them, they are out of reach.) */}
        <div ref={tools} inert={hearing === 'on'} className={`min-w-0 flex-1 overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] transition-opacity duration-150 ${hearing === 'on' ? 'opacity-0' : ''}`}>
          {/* (More than there is room for, on a small phone, scroll sideways: they never lie under the microphone.) */}
          <div className="flex w-min min-w-full items-center gap-1">
            {accept !== undefined && (
              <FileInputTrigger
                render={
                  <GlassInputGroupButton aria-label={labels.attach} className={`${ROUND} ${BARE}`}>
                    <Glyph name="plus" />
                  </GlassInputGroupButton>
                }
              />
            )}
            {children}
          </div>
        </div>
        {mic && (
          <span className="grid size-10 shrink-0 place-items-center">
            {hearing === 'reading' ? (
              <GlassSpinner size="md" />
            ) : (
              <GlassVoiceInput
                // (Another conversation: what was being said was for the last one.)
                key={storageKey}
                variant="soft"
                transcribe={typeof voice !== 'function'}
                sendIcon={<Glyph name="check" strokeWidth={2.6} />}
                disabled={disabled || running}
                labels={{ record: 'Dictate', send: 'Done', denied: 'No microphone access', unsupported: 'Cannot record here', ...labels.voice }}
                onOpenChange={(open) => {
                  if (open) beginToSpeak()
                  setHearing((now) => (open ? 'on' : now === 'on' ? null : now))
                }}
                onTranscript={say}
                onCancel={() => field.setValue(spoken.current.before)}
                onSend={read}
                // (Around the middle of its place in the row, which grows with the page's letters; it does not.)
                className={`absolute! end-[calc(4.375rem-20px)] bottom-[calc(1.625rem-20px)] w-[calc(100%-4.75rem+20px)] group-has-[textarea:disabled]/glass:opacity-100!`}
              />
            )}
          </span>
        )}
        <GlassSoftButton
          size="lg"
          variant={stops ? 'quiet' : 'solid'}
          iconOnly
          aria-label={stops ? labels.stop : labels.send}
          disabled={disabled}
          aria-disabled={(!can && !stops) || undefined}
          aria-busy={(running && !stops) || undefined}
          // (The second click of a double one on Send is not a press on the Stop that has come in its place.)
          onClick={(event: MouseEvent) => (stops ? event.detail < 2 && onStop?.() : send())}
          // (The blue of a tool that is on: two of them would stand in one row.)
          className={`group-has-[textarea:disabled]/glass:opacity-100! aria-busy:opacity-100! ${stops ? '' : 'bg-[#1e6ef4]!'}`}
        >
          <GlassSwap>
            {stops ? (
              <span key="stop" aria-hidden className="block size-3 rounded-[3px] bg-current" />
            ) : running ? (
              <GlassSpinner key="busy" size="md" label="" />
            ) : (
              <Glyph key="send" name="arrow-up" className="size-5!" strokeWidth={2.2} />
            )}
          </GlassSwap>
        </GlassSoftButton>
      </div>
      <span aria-hidden className={`pointer-events-none absolute inset-1.5 flex items-center justify-center gap-2 rounded-[20px] border-2 border-dashed border-[#0088ff]/60 bg-[#0088ff]/8 font-medium opacity-0 transition-opacity duration-150 group-data-[drops]/prompt:opacity-100 ${TONE.blue.text}`}>
        <Glyph name="plus" strokeWidth={2.4} />
        {labels.drop}
      </span>
    </GlassInputGroup>
  )

  return (
    <FileInput
      controller={picker}
      value={files}
      onValueChange={(next) => {
        setFiles(next)
        setNote('')
      }}
      onReject={([first]) => setNote(labels.rejected(first.file, first.reasons[0]))}
      multiple
      accept={accept === '*' ? undefined : accept}
      maxFiles={maxFiles}
      maxSize={maxSize}
      disabled={disabled || accept === undefined}
      className={`w-full ${className}`}
    >
      <FileInputDropzone className="contents">
        {({ dragAccept }) => (
          <div data-drops={dragAccept ? '' : undefined} onKeyDownCapture={early} className="group/prompt @container/prompt flex flex-col">
            {suggestions && <Starters shown={!filled && !files.length && !running && !disabled} suggestions={suggestions} onSelect={(words) => (field.setValue(words), field.focus())} />}
            {lists ? (
              <TriggerMenu
                controller={menu}
                triggers={triggers}
                onQueryChange={(query, { trigger }) => typeof mentions === 'function' && setTyped(trigger === '@' ? query : null)}
                onSelect={(name, { trigger, insert }) => {
                  const command = trigger === '/' ? commands?.find((one) => one.value === name) : undefined
                  if (!command?.onSelect) return
                  insert('')
                  command.onSelect()
                }}
              >
                <Typed.Provider value={typed}>
                  <GlassFieldList parts={PARTS} side={side} surface={surface} loadingLabel={labels.loading}>
                    {box}
                  </GlassFieldList>
                  {/* (While rows of the letters before are out, how many are left is not known yet.) */}
                  <TriggerMenuStatus className="sr-only">
                    {({ open, loading, count }) => <Heard text={!open ? '' : loading || typed !== null ? labels.loading : count ? labels.suggestions(count) : ''} />}
                  </TriggerMenuStatus>
                </Typed.Provider>
              </TriggerMenu>
            ) : (
              box
            )}
          </div>
        )}
      </FileInputDropzone>
    </FileInput>
  )
}

/** The suggestions over the box: they fold away as soon as something is written, and are back when it is empty. */
function Starters({ shown, ...rest }: { shown: boolean } & GlassPromptSuggestionsProps) {
  const inner = useRef<HTMLDivElement>(null)
  const { there, folded } = useFold(inner, shown)
  if (!there) return null
  return (
    <div className={FOLD} data-folded={folded ? '' : undefined} inert={folded}>
      <div ref={inner} className="-m-1 min-h-0 overflow-clip p-1 pb-4">
        <GlassPromptSuggestions {...rest} />
      </div>
    </div>
  )
}

export type GlassPromptSuggestionsProps = {
  /** What one might ask. */
  suggestions: readonly (string | GlassPromptSuggestion)[]
  /** Runs with the text of the one that is pressed. */
  onSelect: (text: string) => void
  /** The chips: 24, 28 or 32 px. Default `lg`. */
  size?: GlassChipSize
  className?: string
} & Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'className' | 'onSelect'>

/** What one might ask, as chips. GlassPromptInput has them over it (`suggestions`); alone they stand in the middle of an empty page. */
export function GlassPromptSuggestions({ suggestions, onSelect, size = 'lg', className = '', ...rest }: GlassPromptSuggestionsProps) {
  return (
    <GlassChipGroup size={size} className={className} {...rest}>
      {suggestions.map((one) => {
        const { label, text = label, icon } = typeof one === 'string' ? { label: one } : one
        return (
          <GlassChip key={label} icon={icon} onClick={() => onSelect(text)}>
            {label}
          </GlassChip>
        )
      })}
    </GlassChipGroup>
  )
}

export type GlassPromptToolProps = {
  /** What it is called. On a box under 30rem only its icon shows, and this is read out. */
  children: ReactNode
  icon: ReactNode
  /** Whether it is on, when that is yours to keep. */
  pressed?: boolean
  /** Whether it is on at first. Default false. */
  defaultPressed?: boolean
  /** Runs with the new state. Any of these three makes it a button that stays down. */
  onPressedChange?: (pressed: boolean) => void
  className?: string
} & Omit<GlassInputGroupButtonProps, 'children' | 'className' | 'asChild'>

/** A tool in the row under the text: one that is on or off (search, think), or a press of your own (`onClick`). */
export function GlassPromptTool({ children, icon, pressed, defaultPressed, onPressedChange, className = '', onClick, ...rest }: GlassPromptToolProps) {
  const [on, setOn] = useValue(pressed, defaultPressed ?? false, onPressedChange)
  const turns = pressed !== undefined || defaultPressed !== undefined || !!onPressedChange
  return (
    <GlassInputGroupButton
      aria-pressed={turns ? on : undefined}
      onClick={(event) => {
        onClick?.(event)
        if (turns && !event.defaultPrevented) setOn(!on)
      }}
      className={`text-sm! @max-[30rem]/prompt:size-10 @max-[30rem]/prompt:px-0 px-3.5 ${turns && on ? ON : BARE} ${className}`}
      {...rest}
    >
      {icon}
      <span className="@max-[30rem]/prompt:sr-only">{children}</span>
    </GlassInputGroupButton>
  )
}

export type GlassPromptModelOption<V extends string = string> = {
  value: V
  label: string
  /** What it is good for, under its name. */
  description?: string
  disabled?: boolean
}

export type GlassPromptModelProps<V extends string = string> = {
  models: readonly GlassPromptModelOption<V>[]
  /** The one that answers, when it is yours to keep. */
  value?: V
  /** The one it starts with. Default: the first. */
  defaultValue?: V
  /** Runs with the one that is chosen. */
  onValueChange?: (value: V) => void
  /** What a screen reader says before its name. Default `Model`. */
  label?: string
  disabled?: boolean
  className?: string
}

/** (The button lies in the box's glass: the menu grows out of its middle, from nothing.) */
function Anchor() {
  const popup = useContext(GlassPopupContext)
  return popup && <GlassPopupAnchor popup={popup} bare />
}

/** Which model answers: its name at the end of the row, and a menu of the others. */
export function GlassPromptModel<V extends string>({ models, value, defaultValue, onValueChange, label = 'Model', disabled, className = '' }: GlassPromptModelProps<V>) {
  const [chosen, setChosen] = useValue<V | undefined>(value, defaultValue, (next) => next !== undefined && onValueChange?.(next))
  // (The first until one is chosen, also when they come late.)
  const model = models.find((one) => one.value === chosen) ?? (value === undefined ? models[0] : undefined)
  return (
    <GlassMenu>
      <GlassMenuTrigger asChild>
        {/* (As wide as its name, and cut to 5rem where there is no room: in a row that scrolls it would never be cut by itself.) */}
        <GlassInputGroupButton aria-label={`${label}: ${model?.label ?? ''}`} disabled={disabled} className={`text-sm! w-20 max-w-max min-w-0 shrink! grow ps-3.5 pe-3 ${/(^|\s)m[sxe]?-/.test(className) ? '' : 'ms-auto'} ${BARE} ${className}`}>
          <span className="min-w-0 truncate">{model?.label}</span>
          <Glyph name="chevron-down" className="size-4!" />
          <Anchor />
        </GlassInputGroupButton>
      </GlassMenuTrigger>
      <GlassMenuContent side="top" align="end" aria-label={label} className="max-w-[calc(100vw-1rem)]">
        <GlassMenuRadioGroup value={model?.value} onValueChange={(next) => setChosen(next as V)}>
          {models.map((one) => (
            <GlassMenuRadioItem key={one.value} value={one.value} disabled={one.disabled} className={`data-[disabled]:opacity-40 ${one.description ? 'h-13!' : ''}`}>
              <span className="min-w-0">
                <span className="block truncate leading-5">{one.label}</span>
                {one.description && <span className="block truncate text-[13px] leading-[18px] font-normal opacity-60">{one.description}</span>}
              </span>
            </GlassMenuRadioItem>
          ))}
        </GlassMenuRadioGroup>
      </GlassMenuContent>
    </GlassMenu>
  )
}

export default GlassPromptInput
