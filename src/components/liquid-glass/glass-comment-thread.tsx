'use client'

// GlassCommentThread — what people say under something, and their answers to each other.
//
//   (AB)  Ana Beridze  2 hours ago                     ⋯
//    |    The bridge is closed until May.
//    |    ♡ 4   Reply   ⌄ 2 replies
//    ├─(KM)  Kwame Mensah  1 hour ago
//    |       Then we go round by the lake.
//    ╰─(YO)  Yuki Ono  now                             an answer hangs on a line from the one it answers;
//            ( That is two hours more…      )          one is written where it will stand
//            (                [Cancel] [Send] )
//
//   <GlassCommentThread
//     aria-label="Comments"
//     comments={comments}                               // yours: { id, author, time, body, replies: […] }
//     onSend={(text, to) => save(text, to?.id)}         // return a Promise: the field waits, and keeps the text if it fails
//     onLike={(comment, liked) => like(comment.id, liked)}
//     onEdit={(comment, text) => edit(comment.id, text)}
//     onRemove={(comment) => remove(comment.id)}
//   />
//
// The comments are yours to keep; what it keeps is which answers are folded away, which comment is being
// answered or changed, and what has been written and not yet sent. Edit and Delete are on the comments that
// are `mine`. Answers go two steps in (`maxDepth`); a deeper one stands beside the one it answers and says to whom it is.
//
// It is read, so it stands in the colours of the text around it: on the page, on a GlassPanel, in a GlassCard.
// Only the fields one writes in are glass, and there are two at most: a page may have hundreds of comments.
// The fields are GlassInputGroup, the folding is GlassCollapsible, the menu GlassMenu. Needs @ui-sdk/core and
// @ui-sdk/react. Under reduced motion nothing travels. Without WebGL2 the fields and the menu are plain
// frosted ones. COPY VERBATIM. MIT, see LICENSE.

import { isComposing } from '@ui-sdk/core'
import { flushSync } from 'react-dom'
import { createContext, useContext, useEffect, useId, useLayoutEffect, useRef, useState, type Dispatch, type HTMLAttributes, type KeyboardEvent, type ReactNode, type RefObject, type SetStateAction } from 'react'

import { GlassAgo, type GlassMoment } from './glass-ago'
import { GlassAvatar } from './glass-avatar'
import { GlassCollapsible, GlassCollapsibleContent, GlassCollapsibleTrigger, GlassReadMore } from './glass-collapsible'
import { GlassCounter } from './glass-counter'
import { usePageLocale } from './glass-dates'
import { GlassInputGroup, GlassInputGroupButton, GlassInputGroupTextarea } from './glass-input-group'
import { GlassLoadMore } from './glass-load-more'
import { GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuSeparator, GlassMenuTrigger } from './glass-menu'
import { fills, FOCUS, Glyph, still, TONE, TURNS } from './glass-parts'
import { GlassSoftButton } from './glass-soft-button'
import { AT_WORK, SpinnerOver } from './glass-spinner'
import { GlassTooltipShared, createTooltipController } from './glass-tooltip'

export type GlassComment = {
  /** Its own among all of them. */
  id: string
  /** Who says it: the name over it, and the initials where there is no `avatar`. */
  author: string
  /** Their page: the name is a link. */
  href?: string
  /** Their picture, a GlassAvatar with `aria-hidden`: 32 px, 24 for an answer. Default: their initials. */
  avatar?: ReactNode
  /** A word after the name: a GlassChip `sm` that says Author. */
  badge?: ReactNode
  /** When: an ISO string, milliseconds or a Date. It is said as people say it, and keeps up. */
  time?: GlassMoment
  /** What is said: text, whose line breaks are kept, or anything. */
  body?: ReactNode
  /** It is not as it was first written. */
  edited?: boolean
  /** It is yours: it can be changed and deleted. */
  mine?: boolean
  /** How many like it. */
  likes?: number
  /** Whether you are one of them. */
  liked?: boolean
  /** It was deleted, but has answers: its words and its author are gone, and they stay. */
  removed?: boolean
  /** The answers to it, the oldest first. */
  replies?: readonly GlassComment[]
}

export type GlassCommentLabels = {
  /** The name of the field over the comments, and what it says while it is empty. */
  write: string
  send: string
  cancel: string
  /** Keeps what was changed. */
  save: string
  reply: string
  like: string
  /** The menu of a comment, before its author's name. */
  more: string
  edit: string
  remove: string
  /** Beside the time of one that was changed. */
  edited: string
  /** In the place of one that was deleted. */
  removed: string
  /** Before a name: whom a deep answer is to. */
  to: string
  /** The button that folds the answers away and brings them back. */
  replies: (count: number) => string
  /** When the Promise failed. */
  failed: string
  /** While there are no comments. */
  empty: string
  loadMore: string
  /** Under a text that `lines` cuts. */
  readMore: string
  readLess: string
}

export type GlassCommentThreadProps = {
  /** The comments, in the order they stand in, each with the answers to it. */
  comments: readonly GlassComment[]
  /** Runs with what was written, and with the comment it answers (`null`: none). Add it to `comments`. Return a Promise and the field waits for it; if it fails, the text stays and it says so. Without it there is no field and no Reply. */
  onSend?: (text: string, to: GlassComment | null) => unknown
  /** Runs when one is liked, or not any more. Without it `likes` are only read. */
  onLike?: (comment: GlassComment, liked: boolean) => void
  /** Runs with the new text of one of yours, when its `body` is text. A Promise as with `onSend`. */
  onEdit?: (comment: GlassComment, text: string) => unknown
  /** Runs when Delete is chosen on one of yours. Ask first, if it cannot be undone. */
  onRemove?: (comment: GlassComment) => void
  /** More for the menu of a comment: a few GlassMenuItems (Report, Copy link). */
  menu?: (comment: GlassComment) => ReactNode
  /** Your picture, beside the field over the comments: a GlassAvatar with `aria-hidden`. */
  avatar?: ReactNode
  /** How many steps in an answer may stand. Default 2; 0 is one flat list. */
  maxDepth?: number
  /** Whether the answers show at first. Default true. */
  defaultRepliesOpen?: boolean
  /** Cuts a text after so many lines, with a button for the rest. Default: none is cut. */
  lines?: number
  /** There is more: a button under the comments asks for it. Return a Promise and it waits. Leave it out when there is no more. */
  onLoadMore?: () => unknown
  /** The words it brings itself, in the page's language. Default: English. */
  labels?: Partial<GlassCommentLabels>
  /** The language of the times and the numbers. Default: the page's. */
  locale?: string
  /** On the whole of it: its width, its margins. */
  className?: string
} & Omit<HTMLAttributes<HTMLElement>, 'children' | 'className'>

const LABELS: GlassCommentLabels = {
  write: 'Write a comment',
  send: 'Send',
  cancel: 'Cancel',
  save: 'Save',
  reply: 'Reply',
  like: 'Like',
  more: 'More',
  edit: 'Edit',
  remove: 'Delete',
  edited: 'Edited',
  removed: 'This comment was deleted.',
  to: 'to',
  replies: (count) => (count === 1 ? '1 reply' : `${count} replies`),
  failed: 'Could not send. Try again.',
  empty: 'No comments yet.',
  loadMore: 'More comments',
  readMore: 'Read more',
  readLess: 'Show less',
}

const HEART = 'M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20'

/** The pictures of the first step and of the others, and the room after each (px). */
const FACE = [32, 24]
const ROOM = 12
const faceOf = (depth: number) => FACE[Math.min(depth, 1)]

/** Comments as a server keeps them, one after another, each with the `parentId` of the one it answers, as `comments` takes them. An answer to one that is not there stands by itself. */
export function toCommentTree(list: readonly (Omit<GlassComment, 'replies'> & { parentId?: string | null })[]): GlassComment[] {
  const all = new Map(list.map(({ parentId: _, ...one }) => [one.id, { ...one, replies: [] as GlassComment[] }]))
  const top: GlassComment[] = []
  for (const { id, parentId } of new Map(list.map((one) => [one.id, one])).values()) (all.get(parentId && parentId !== id ? parentId : '')?.replies ?? top).push(all.get(id)!)
  return top
}

type Said = GlassComment & { /** Whom it answers, where the place does not say so. */ to?: string }
/** All answers to a comment and to those, one after another. */
const flat = ({ replies = [], author, removed }: GlassComment): Said[] => replies.flatMap((one) => [{ ...one, to: removed ? undefined : author }, ...flat(one)])

type Thread = Pick<GlassCommentThreadProps, 'onSend' | 'onLike' | 'onEdit' | 'onRemove' | 'menu' | 'lines'> & {
  locale: string
  words: GlassCommentLabels
  maxDepth: number
  tips: ReturnType<typeof createTooltipController>
  /** Comments that come later fade in. */
  ready: boolean
  folded: ReadonlySet<string>
  fold: (id: string, folded: boolean) => void
  /** What is open under or in a comment: the field for an answer, or for its new text. */
  open: { id: string; what: 'reply' | 'edit' } | null
  setOpen: Dispatch<SetStateAction<Thread['open']>>
  /** What is written and not sent, by the comment it answers. */
  drafts: RefObject<Map<string, string>>
  /** Those of them that are on their way, or did not get there: a field may be shut by then, and opened again. */
  sent: ReadonlyMap<string, Sending>
  tell: (key: string, now: Sending) => void
  remove: (comment: GlassComment, el: HTMLElement | null) => void
}
const Threads = createContext<Thread | null>(null)

type Sending = 'idle' | 'busy' | 'failed'
type ComposerProps = {
  label: string
  placeholder?: string
  /** What it says at first. */
  text?: string
  /** What the button that sends says. */
  send: string
  onSend: (text: string) => unknown
  onText?: (text: string) => void
  /** What it says is on its way, or did not get there. It is the thread's to know: the field may be gone by then. */
  state?: Sending
  onState: (now: Sending) => void
  onCancel?: () => void
  onSent?: () => void
  words: GlassCommentLabels
}

/** The field one writes in. It waits while what is sent is on its way, and gives nothing away that did not get there. */
function Composer({ label, placeholder, text: first = '', send, onSend, onText, state = 'idle', onState, onCancel, onSent, words }: ComposerProps) {
  const [text, setText] = useState(first)
  const box = useRef<HTMLDivElement>(null)
  const area = useRef<HTMLTextAreaElement>(null)
  // One that was asked for has the caret, after what is there.
  const asked = !!onCancel
  useEffect(() => {
    if (!asked) return
    const el = area.current
    el?.focus()
    el?.setSelectionRange(el.value.length, el.value.length)
  }, [asked])
  // (At the foot of a sheet or a page the caret alone would be brought in sight, and not the buttons, nor the words that it was not sent.)
  useEffect(() => {
    if ((asked || state === 'failed') && box.current?.contains(document.activeElement)) box.current.scrollIntoView({ block: 'nearest', behavior: still() ? 'auto' : 'smooth' })
  }, [asked, state])

  const write = (next: string) => {
    setText(next)
    onText?.(next)
  }
  const wanted = text.trim()
  const submit = async () => {
    if (!wanted || state === 'busy') return
    try {
      const answer = onSend(wanted)
      if (typeof (answer as PromiseLike<unknown> | undefined)?.then === 'function') {
        onState('busy')
        await answer
      }
      onState('idle')
      write('')
      // (The button is off now, and would lose the focus.)
      if (!onCancel && box.current?.contains(document.activeElement)) area.current?.focus()
      onSent?.()
    } catch {
      onState('failed')
    }
  }
  const keys = (event: KeyboardEvent) => {
    if (isComposing(event)) return
    if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
      event.preventDefault()
      void submit()
    }
    if (event.key !== 'Escape' || !onCancel) return
    // (It is this field that is left, not the dialog it stands in.)
    event.preventDefault()
    // (What is on its way cannot be called back.)
    if (state !== 'busy') onCancel()
  }
  return (
    <div ref={box} onKeyDown={keys}>
      <GlassInputGroup className="w-full" aria-busy={state === 'busy' || undefined}>
        <GlassInputGroupTextarea
          ref={area}
          aria-label={label}
          placeholder={placeholder}
          rows={onCancel ? 1 : 2}
          value={text}
          onValueChange={(next) => {
            write(next)
            if (state === 'failed') onState('idle')
          }}
          readOnly={state === 'busy'}
        />
        {/* (Side by side, or one under the other at the same end.) */}
        <span className="ms-auto flex flex-wrap justify-end gap-1">
          {onCancel && (
            <GlassInputGroupButton disabled={state === 'busy'} onClick={onCancel}>
              {words.cancel}
            </GlassInputGroupButton>
          )}
          <GlassInputGroupButton className={AT_WORK} disabled={!wanted} aria-busy={state === 'busy' || undefined} onClick={() => void submit()}>
            <SpinnerOver>{send}</SpinnerOver>
          </GlassInputGroupButton>
        </span>
      </GlassInputGroup>
      <p role="alert" className={`px-4 pt-2 text-[13px] leading-5 empty:hidden ${TONE.red.text}`}>
        {state === 'failed' ? words.failed : null}
      </p>
    </div>
  )
}

/** The heart and how many gave it. */
function Like({ comment, label, locale, onLike }: { comment: GlassComment; label: string; locale: string; onLike?: Thread['onLike'] }) {
  const { likes = 0, liked = false } = comment
  const face = (
    <>
      <svg aria-hidden viewBox="0 0 24 24" fill={liked ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" strokeLinejoin="round" className="size-4!">
        <path d={HEART} />
      </svg>
      <span className="sr-only fixed!">{label}</span>
      {likes > 0 && <GlassCounter value={likes} locales={locale} follow />}
    </>
  )
  const look = liked ? `opacity-100! ${TONE.red.text}` : ''
  if (onLike)
    return (
      <GlassSoftButton size="sm" variant="bare" aria-pressed={liked} className={look} onClick={() => onLike(comment, !liked)}>
        {face}
      </GlassSoftButton>
    )
  return likes > 0 ? <span className={`inline-flex h-7 items-center gap-1 px-2.5 text-[13px] font-medium opacity-70 ${look}`}>{face}</span> : null
}

function Comment({ comment, depth, last }: { comment: Said; depth: number; last: boolean }) {
  const thread = useContext(Threads)!
  const { words, open, setOpen, onSend, onEdit, onRemove, menu, maxDepth, drafts, sent, tell } = thread
  const id = useId()
  const root = useRef<HTMLElement>(null)
  const reply = useRef<HTMLButtonElement>(null)
  const more = useRef<HTMLButtonElement>(null)
  const { author, body, time, removed, mine, replies = [], to } = comment
  const [asReply, asEdit] = [`reply ${comment.id}`, `edit ${comment.id}`]
  const face = faceOf(depth)

  const mineToo = mine && !removed
  const text = typeof body === 'string' ? body : undefined
  const canEdit = mineToo && !!onEdit && text !== undefined
  const canRemove = mineToo && !!onRemove
  const extra = removed ? null : menu?.(comment)
  const editing = canEdit && open?.id === comment.id && open.what === 'edit'
  const replying = !removed && open?.id === comment.id && open.what === 'reply'
  const kept = (key: string) => ({ state: sent.get(key), onState: (now: Sending) => tell(key, now), onText: (next: string) => void drafts.current.set(key, next) })
  /** It failed while its field was shut: that is said here. */
  const lost = (sent.get(asReply) === 'failed' && !replying) || (sent.get(asEdit) === 'failed' && !editing)
  /** Puts the field away, and the focus back where it came from. (Not while one is writing somewhere else by now.) */
  const close = (to: RefObject<HTMLButtonElement | null>) => {
    const at = document.activeElement
    flushSync(() => setOpen((now) => (now?.id === comment.id ? null : now)))
    if (!at || at === document.body || !at.isConnected || root.current?.contains(at)) to.current?.focus()
  }

  // (At the last step in, the answers to it come after it.)
  const nested = depth < maxDepth && replies.length > 0
  const folded = thread.folded.has(comment.id)
  const shown = nested && !folded
  // kit-ok: the corner of the ring round a word
  const link = comment.href ? <a href={comment.href} className={`rounded-sm py-0.5 hover:underline ${FOCUS}`}>{author}</a> : author

  return (
    <li
      className={`relative ${depth || last ? '' : 'pb-6'} ${depth ? 'pt-4' : ''} ${thread.ready ? 'transition-opacity duration-150 starting:opacity-0' : ''}`}
      style={depth ? { paddingInlineStart: faceOf(depth - 1) + ROOM } : undefined}
    >
      {/* kit-ok: a line that is drawn, not a word. The one it hangs on, from the one it answers. (One layer of 15%: laid over each other the pieces would show.) */}
      {depth > 0 && (
        <span aria-hidden className="pointer-events-none absolute inset-0 opacity-15 forced-colors:opacity-100">
          <span className="absolute top-0 rounded-es-[10px] border-s-2 border-b-2 border-current" style={{ insetInlineStart: faceOf(depth - 1) / 2 - 1, width: faceOf(depth - 1) / 2 + ROOM - 3, height: 16 + face / 2 + 1 }} />
          {!last && <span className="absolute inset-y-0 w-0.5 bg-current" style={{ insetInlineStart: faceOf(depth - 1) / 2 - 1 }} />}
        </span>
      )}
      <GlassCollapsible open={shown} onOpenChange={(next) => thread.fold(comment.id, !next)}>
        <article ref={root} tabIndex={-1} aria-labelledby={removed ? `${id}-body` : `${id}-name`} data-glass-comment={comment.id} className="relative flex outline-none" style={{ gap: ROOM }}>
          <span className="flex shrink-0 flex-col items-center gap-1" style={{ width: face }}>
            {removed ? <span aria-hidden className="rounded-full bg-current/10" style={{ width: face, height: face }} /> : (comment.avatar ?? <GlassAvatar name={author} size={depth ? 'sm' : 'md'} aria-hidden />)}
            {/* kit-ok: the same line */}
            {shown && <span aria-hidden className="w-0.5 grow bg-current opacity-15 forced-colors:opacity-100" />}
          </span>
          <div className="min-w-0 grow">
            {!removed && (
              <div className="flex items-start gap-2" style={{ minHeight: face }}>
                <div className={`flex min-w-0 grow flex-wrap items-center gap-x-2 ${depth ? 'py-0.5' : 'py-1.5'} text-[15px] leading-5`}>
                  <span id={`${id}-name`} className="min-w-0 font-semibold wrap-anywhere">
                    {link}
                  </span>
                  {comment.badge}
                  {to && (
                    <span className="min-w-0 text-[13px] wrap-anywhere opacity-70">
                      {words.to} {to}
                    </span>
                  )}
                  {time !== undefined && <GlassAgo time={time} tips={thread.tips} locale={thread.locale} className="text-[13px] tabular-nums opacity-70" />}
                  {comment.edited && <span className="text-[13px] opacity-70">{words.edited}</span>}
                </div>
                {(canEdit || canRemove || extra) && !editing && (
                  <GlassMenu>
                    <GlassMenuTrigger asChild>
                      <GlassSoftButton ref={more} size="sm" variant="bare" iconOnly id={`${id}-more`} aria-label={words.more} aria-labelledby={`${id}-more ${id}-name`} className={`data-[open]:opacity-100 ${depth ? '-my-0.5' : 'my-0.5'}`}>
                        <Glyph name="more" />
                      </GlassSoftButton>
                    </GlassMenuTrigger>
                    <GlassMenuContent align="end">
                      {canEdit && (
                        <GlassMenuItem onSelect={() => setOpen({ id: comment.id, what: 'edit' })}>
                          <Glyph name="pencil" />
                          {words.edit}
                        </GlassMenuItem>
                      )}
                      {extra}
                      {canRemove && (canEdit || extra) && <GlassMenuSeparator />}
                      {canRemove && (
                        <GlassMenuItem destructive onSelect={() => thread.remove(comment, root.current)}>
                          <Glyph name="trash" />
                          {words.remove}
                        </GlassMenuItem>
                      )}
                    </GlassMenuContent>
                  </GlassMenu>
                )}
              </div>
            )}
            {editing ? (
              <div className="pt-1">
                <Composer
                  label={words.edit}
                  text={drafts.current.get(asEdit) ?? text}
                  send={words.save}
                  words={words}
                  {...kept(asEdit)}
                  onSend={(next) => (next === text ? undefined : onEdit?.(comment, next))}
                  onSent={() => {
                    drafts.current.delete(asEdit)
                    close(more)
                  }}
                  onCancel={() => {
                    // (Given up: there is nothing left that failed.)
                    tell(asEdit, 'idle')
                    drafts.current.delete(asEdit)
                    close(more)
                  }}
                />
              </div>
            ) : (
              <div id={`${id}-body`} dir="auto" className={`text-[15px] leading-[22px] wrap-anywhere ${removed ? (depth ? 'py-px opacity-70' : 'py-[5px] opacity-70') : 'whitespace-pre-line'}`}>
                {removed ? words.removed : thread.lines && body != null ? <GlassReadMore lines={thread.lines} moreLabel={words.readMore} lessLabel={words.readLess}>{body}</GlassReadMore> : body}
              </div>
            )}
            {!editing && (
              // (Out by the buttons' own room, so that the first mark stands under the text.)
              <div className="-ms-2.5 mt-1 flex flex-wrap items-center empty:hidden">
                {!removed && <Like comment={comment} label={words.like} locale={thread.locale} onLike={thread.onLike} />}
                {!removed && onSend && (
                  <GlassSoftButton ref={reply} size="sm" variant="bare" id={`${id}-reply`} aria-labelledby={`${id}-reply ${id}-name`} aria-expanded={replying} onClick={() => setOpen(replying ? null : { id: comment.id, what: 'reply' })}>
                    {words.reply}
                  </GlassSoftButton>
                )}
                {nested && (
                  <GlassCollapsibleTrigger asChild>
                    <GlassSoftButton size="sm" variant="bare">
                      <Glyph name="chevron-down" className={`${TURNS} ${shown ? 'rotate-180' : ''}`} />
                      {words.replies(flat(comment).length)}
                    </GlassSoftButton>
                  </GlassCollapsibleTrigger>
                )}
              </div>
            )}
            {lost && (
              <p role="alert" className={`pt-1 text-[13px] leading-5 ${TONE.red.text}`}>
                {words.failed}
              </p>
            )}
            {replying && onSend && (
              <div className="pt-2">
                <Composer
                  label={`${words.reply}: ${author}`}
                  placeholder={words.reply}
                  text={drafts.current.get(asReply)}
                  send={words.send}
                  words={words}
                  {...kept(asReply)}
                  onSend={(next) => onSend(next, comment)}
                  onSent={() => {
                    // (The answer is seen, also where the others were folded away.)
                    thread.fold(comment.id, false)
                    close(reply)
                  }}
                  onCancel={() => close(reply)}
                />
              </div>
            )}
          </div>
        </article>
        {nested && (
          <GlassCollapsibleContent className="p-0">
            <Comments list={replies} depth={depth + 1} aria-labelledby={removed ? `${id}-body` : `${id}-name`} />
          </GlassCollapsibleContent>
        )}
      </GlassCollapsible>
    </li>
  )
}

function Comments({ list, depth, ...rest }: { list: readonly GlassComment[]; depth: number } & Pick<HTMLAttributes<HTMLUListElement>, 'aria-labelledby' | 'aria-label'>) {
  const { maxDepth } = useContext(Threads)!
  const all: readonly Said[] = depth < maxDepth ? list : list.flatMap((one) => [one, ...flat(one)])
  return (
    <ul role="list" {...rest}>
      {all.map((one, i) => (
        <Comment key={one.id} comment={one} depth={depth} last={i === all.length - 1} />
      ))}
    </ul>
  )
}

export function GlassCommentThread({
  comments,
  onSend,
  onLike,
  onEdit,
  onRemove,
  menu,
  avatar,
  maxDepth = 2,
  defaultRepliesOpen = true,
  lines,
  onLoadMore,
  labels,
  locale: ownLocale,
  className = '',
  onFocus,
  onBlur,
  ...rest
}: GlassCommentThreadProps) {
  const words = { ...LABELS, ...labels }
  const locale = usePageLocale(ownLocale)
  const root = useRef<HTMLElement>(null)
  const [tips] = useState(createTooltipController)
  const [open, setOpen] = useState<Thread['open']>(null)
  // (Those that were pressed: each is then the other way from how all begin.)
  const [turned, setTurned] = useState<ReadonlyMap<string, boolean>>(() => new Map())
  const drafts = useRef(new Map<string, string>())
  const [sent, setSent] = useState<ReadonlyMap<string, Sending>>(() => new Map())
  const tell = (key: string, now: Sending) => setSent((all) => new Map(all).set(key, now))
  const [ready, setReady] = useState(false)
  useEffect(() => setReady(true), [])
  const everyone = comments.flatMap((one) => [one, ...flat(one)])
  const folded = new Set(everyone.map(({ id }) => id).filter((id) => turned.get(id) ?? !defaultRepliesOpen))

  // Somebody else takes away the comment that has the focus: the one after it has it, or the one before.
  const held = useRef<string | null>(null)
  const was = useRef<string[]>([])
  useLayoutEffect(() => {
    const el = root.current
    const at = held.current === null ? -1 : was.current.indexOf(held.current)
    const all = [...(el?.querySelectorAll<HTMLElement>('[data-glass-comment]') ?? [])]
    if (at >= 0 && document.activeElement === document.body && !everyone.some(({ id, removed }) => id === held.current && !removed)) {
      const near = [...was.current.slice(at), ...was.current.slice(0, at).reverse()]
      const found = near.map((id) => all.find(({ dataset }) => dataset.glassComment === id)).find(Boolean)
      ;(found ?? el?.querySelector('textarea'))?.focus()
    }
    was.current = all.map(({ dataset }) => dataset.glassComment ?? '')
  })

  // Where the focus goes when the comment it was in is deleted from its menu, also a while later.
  const next = useRef<{ gone: string; to: string[] } | null>(null)
  useLayoutEffect(() => {
    const { gone, to } = next.current ?? {}
    if (!gone || everyone.some(({ id, removed }) => id === gone && !removed)) return
    next.current = null
    const el = root.current
    if (!el || (document.activeElement && document.activeElement !== document.body)) return
    const all = [...el.querySelectorAll<HTMLElement>('[data-glass-comment]')]
    const found = to?.map((id) => all.find(({ dataset }) => dataset.glassComment === id)).find(Boolean)
    ;(found ?? el.querySelector('textarea'))?.focus()
  })

  return (
    <Threads.Provider
      value={{
        ...{ onSend, onLike, onEdit, onRemove, menu, lines, locale, words, maxDepth, tips, ready, folded, open, setOpen, drafts, sent, tell },
        fold: (id, away) => setTurned((all) => new Map(all).set(id, away)),
        remove: (comment, el) => {
          const all = [...(root.current?.querySelectorAll<HTMLElement>('[data-glass-comment]') ?? [])]
          const at = el ? all.indexOf(el) : -1
          next.current = { gone: comment.id, to: [comment.id, ...all.slice(at + 1), ...all.slice(0, Math.max(0, at)).reverse()].map((one) => (typeof one === 'string' ? one : (one.dataset.glassComment ?? ''))) }
          onRemove?.(comment)
        },
      }}
    >
      <section
        ref={root}
        data-slot="comment-thread"
        className={`not-prose flex min-w-0 flex-col gap-6 [:where(&)]:text-start ${fills(className)} ${className}`}
        onFocus={(event) => {
          held.current = event.target.closest<HTMLElement>('[data-glass-comment]')?.dataset.glassComment ?? null
          onFocus?.(event)
        }}
        onBlur={(event) => {
          held.current = null
          onBlur?.(event)
        }}
        {...rest}
      >
        {onSend && (
          <div className="flex items-start gap-3">
            {avatar && <span className="shrink-0 pt-1">{avatar}</span>}
            <div className="min-w-0 grow">
              <Composer label={words.write} placeholder={words.write} send={words.send} state={sent.get('new')} onState={(now) => tell('new', now)} onSend={(text) => onSend(text, null)} words={words} />
            </div>
          </div>
        )}
        {comments.length ? <Comments list={comments} depth={0} /> : <p className="py-6 text-center text-sm opacity-60">{words.empty}</p>}
        {onLoadMore && (
          <GlassLoadMore list={root} row="[data-glass-comment]" onLoadMore={onLoadMore}>
            {words.loadMore}
          </GlassLoadMore>
        )}
        <GlassTooltipShared controller={tips} />
      </section>
    </Threads.Provider>
  )
}

export default GlassCommentThread
