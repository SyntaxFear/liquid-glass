'use client'

// GlassKanban — cards in columns: what is to do, what is on its way, what is done. Take a card and it
// comes off the board as a pane of glass that leans as it goes; carry it to another column, which makes
// room for it, and let go.
//
//   | To do        4  ‹ + |  | Doing      3/2  ‹ + |  | 5 |
//   | ┌─────────────────┐ |  | ┌─────────────────┐ |  | › |
//   | │ Book the ferry  │ |  | │ Menu for Friday │ |  | D |      a column that is folded
//   | └─────────────────┘ |  | └─────────────────┘ |  | o |
//   | ┌─────────────────┐ |  | ░░░░░░░░░░░░░░░░░░░ |  | n |      the room a card would land in
//
//   const [cards, setCards] = useState([{ value: 'ferry', label: 'Book the ferry', column: 'todo' }, …])
//   <GlassKanban
//     aria-label="Trip"
//     columns={[{ value: 'todo', label: 'To do' }, { value: 'doing', label: 'Doing', limit: 2 }]}
//     cards={cards}
//     onCardsChange={setCards}
//     onMove={(card, to) => save(card, to)}
//   />
//
// A card says which column it is in, and the order of the cards is the order in each column. `onCardsChange`
// gives them back in their new order, `onMove` the one move, for a server. `renderCard` draws a card of
// your own. With `onAdd` every column has a button for a new card, and with `defaultColumns` or
// `onColumnsChange` the columns themselves can be taken by their headers. A `limit` is only a sign: the
// count turns orange past it. A folded column opens if a card is held over it.
//
// The board has a height (30rem unless you give it one) and each column scrolls in it; the board scrolls
// sideways, and in a place as narrow as a phone it goes column by column. The hand, the keys, the glass
// and the words for a screen reader are GlassSortableList's; the columns are quiet wells in the page and
// the cards plates on them, so a board of hundreds has no canvas but the one in the hand.
// No packages: React alone. Without WebGL2 the lifted card is a plain frosted one.
// COPY VERBATIM. MIT, see LICENSE.

import { createContext, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState, type HTMLAttributes, type ReactNode, type RefObject } from 'react'

import { GlassChip } from './glass-chip'
import { GlassCounter } from './glass-counter'
import { boardHeight, EASE, Glyph, INK, fills, PLATE, QUIET, ROW_CORNERS, useValue } from './glass-parts'
import { useSideFade } from './glass-side-fade'
import { GlassSoftButton } from './glass-soft-button'
import { GlassSortableGroup, GlassSortableHandle, GlassSortableList, type GlassSortableAnnounce, type GlassSortableGroupProps, type GlassSortableItem } from './glass-sortable-list'

export type GlassKanbanColumn = {
  value: string
  /** Its name, over its cards. */
  label: string
  /** How many cards it is meant to hold: the count says so, and turns orange past it. */
  limit?: number
}

/** A card: what a row of GlassSortableList has, and the column it is in. */
export type GlassKanbanCard = GlassSortableItem & { column: string }

/** A place on the board: the column, and how many cards are over it there. */
export type GlassKanbanPlace = { column: string; index: number }

export type GlassKanbanProps<T extends GlassKanbanCard = GlassKanbanCard> = {
  /** The columns, in order, when they are yours to keep. */
  columns?: GlassKanbanColumn[]
  /** The columns at first, when the board keeps their order itself: they can be moved then. */
  defaultColumns?: GlassKanbanColumn[]
  /** Lets the columns be moved, and runs with them in their new order. */
  onColumnsChange?: (columns: GlassKanbanColumn[]) => void
  /** The cards, when they are yours to keep. In each column they stand in this order. */
  cards?: T[]
  /** The cards at first, when the board keeps them itself. */
  defaultCards?: T[]
  /** Runs with the cards after a move. */
  onCardsChange?: (cards: T[]) => void
  /** Runs with the one card that moved, where it is now and where it was: for your server. */
  onMove?: (value: string, to: GlassKanbanPlace, from: GlassKanbanPlace) => void
  /** What is on a card, in place of its icon, name and second line. The room round it is yours too. */
  renderCard?: (card: T) => ReactNode
  /** Gives every column a button for a new card, and runs with the column's value. */
  onAdd?: (column: string) => void
  /** The columns that are folded, when that is yours to keep. */
  collapsed?: string[]
  /** The columns that are folded at first. */
  defaultCollapsed?: string[]
  /** Runs with the columns that are folded. */
  onCollapsedChange?: (collapsed: string[]) => void
  /** Shown in a column with no cards. Default `No cards`. */
  empty?: ReactNode
  /** Nothing can be moved. Default false. */
  disabled?: boolean
  /** What a screen reader says for what is moved, before its name. Default `Move`. */
  handleLabel?: string
  /** The same for the button that adds a card, before the column's name. Default `Add a card to`. */
  addLabel?: string
  /** The same for the button that folds a column. Default `Fold`. */
  foldLabel?: string
  /** The same for the one that opens it again. Default `Unfold`. */
  unfoldLabel?: string
  /** What a screen reader says for a column's count. Default `3 cards`, or `3 of 2 cards` with a limit. */
  countLabel?: (count: number, limit?: number) => string
  /** What a screen reader is told while something is moved, where English is not the page's language (GlassSortableList's). */
  announce?: Partial<GlassSortableAnnounce>
  /** On the board: its height (`h-[30rem]` by default), its width. */
  className?: string
  /** On the row of columns in it: the room at its two ends (`px-6`), which scrolls along, and its gaps (`gap-*`). */
  listClassName?: string
} & Omit<HTMLAttributes<HTMLUListElement>, 'children' | 'className' | 'defaultValue'>

/** A card leans this far with its speed (degrees). */
const TILT = 2
/** Over a folded column this long (ms), and it opens, as a folder of GlassTreeView does. */
const OPENS = 600

/** In a place this narrow the board goes column by column. */
const SNAPS = '@max-[480px]/kanban:snap-x @max-[480px]/kanban:snap-mandatory'
/** 280 px, or what a narrow place has with a little of the next one in sight; folded, 48. */
const WIDTH = 'w-[min(280px,calc(100cqw-3rem))]'
const COLUMN = 'rounded-[20px] bg-current/5'
/** The column's corners less the room around the cards. */
// A plate is no fill of the text's colour: under the pointer it has more of its own cover
const CARD = `${ROW_CORNERS} ${PLATE} ${INK} hover:bg-white/80 dark:hover:bg-white/15 [[data-glass-tone=light]_&]:hover:bg-white/80 [[data-glass-tone=dark]_&]:hover:bg-white/15`

/** Which column the card in the hand comes from, and which it is over. */
const Over = createContext<{ from: string; to: string } | null>(null)

/** The cards with one of them somewhere else. The others keep their order. */
function moveCard<T extends GlassKanbanCard>(cards: T[], value: string, { column, index }: GlassKanbanPlace): T[] {
  const card = cards.find((one) => one.value === value)
  if (!card) return cards
  const rest = cards.filter((one) => one !== card)
  const there = rest.filter((one) => one.column === column)
  const next = there[index]
  const last = there.at(-1)
  const at = next ? rest.indexOf(next) : last ? rest.indexOf(last) + 1 : rest.length
  return [...rest.slice(0, at), { ...card, column }, ...rest.slice(at)]
}

/** How many cards a column has, with the one that is held over it: it rolls as the card comes in. */
function KanbanCount({ column: { value, limit }, cards, label }: { column: GlassKanbanColumn; cards: number; label: NonNullable<GlassKanbanProps['countLabel']> }) {
  const over = useContext(Over)
  const count = cards + (over && over.from !== over.to ? Number(over.to === value) - Number(over.from === value) : 0)
  return (
    <GlassChip size="sm" tone={limit !== undefined && count > limit ? 'orange' : 'neutral'} className="tabular-nums">
      <span aria-hidden className="flex items-center">
        <GlassCounter value={count} follow />
        {limit !== undefined && <span>/{limit}</span>}
      </span>
      <span className="sr-only">{label(count, limit)}</span>
    </GlassChip>
  )
}

type ColumnProps<T extends GlassKanbanCard> = Required<Pick<GlassKanbanProps<T>, 'handleLabel' | 'addLabel' | 'foldLabel' | 'unfoldLabel' | 'countLabel' | 'disabled'>> &
  Pick<GlassKanbanProps<T>, 'renderCard' | 'onAdd' | 'empty'> & { column: GlassKanbanColumn; index: number; cards: number; folded: boolean; movable: boolean; onFold: (value: string, folds: boolean) => void }

function KanbanColumn<T extends GlassKanbanCard>({ column, index, cards, folded, movable, onFold, renderCard, onAdd, empty, disabled, handleLabel, addLabel, foldLabel, unfoldLabel, countLabel }: ColumnProps<T>) {
  const id = useId()
  const whole = useRef<HTMLElement>(null)
  const scrolled = useRef(0)
  // A column that changes places is put into the page anew, and has forgotten how far it was scrolled.
  useLayoutEffect(() => {
    const list = whole.current?.querySelector('ul')
    if (list && list.scrollTop !== scrolled.current) list.scrollTop = scrolled.current
  }, [index])
  // What was in the part that is put away hands its focus to the button that brings it back.
  useLayoutEffect(() => {
    const at = document.activeElement
    if (at?.closest('[inert]') && whole.current?.contains(at)) whole.current.querySelector<HTMLElement>(':scope > :not([inert]) button[aria-expanded]')?.focus({ preventScroll: true })
  }, [folded])
  const count = <KanbanCount column={column} cards={cards} label={countLabel} />
  // (Its header is what a column is taken by. The keyboard has a button for that, which shows only its ring.)
  const grip = movable && (
    <GlassSortableHandle className="pointer-events-none absolute! inset-0 w-auto!">
      <span />
    </GlassSortableHandle>
  )
  const taken = movable ? { 'data-sortable-handle': '', className: 'cursor-grab select-none in-data-lifted:cursor-grabbing [-webkit-touch-callout:none]' } : { className: 'select-none' }
  const face = `absolute inset-y-0 start-0 flex flex-col rounded-[inherit] transition-opacity duration-150`
  return (
    <section
      ref={whole}
      role="group"
      aria-labelledby={id}
      data-sortable-zone=""
      data-kanban-folded={folded ? column.value : undefined}
      className={`relative h-full snap-center overflow-clip rounded-[inherit] transition-[width] ${folded ? 'w-12 duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none' : `${EASE} ${WIDTH}`}`}
    >
      <div inert={folded} className={`${face} ${WIDTH} ${folded ? 'opacity-0' : ''}`}>
        <header {...taken} className={`[:where(&)]:relative flex h-12 shrink-0 items-center gap-2 rounded-t-[inherit] ps-4 pe-2 ${taken.className}`}>
          {!folded && grip}
          <h3 id={id} className="min-w-0 truncate text-[15px] leading-5 font-semibold">
            {column.label}
          </h3>
          {count}
          <span className="ms-auto flex shrink-0 gap-1">
            <GlassSoftButton variant="bare" iconOnly aria-label={`${foldLabel} ${column.label}`} aria-expanded onClick={() => onFold(column.value, true)}>
              <Glyph name="chevron-left" />
            </GlassSoftButton>
            {onAdd && (
              <GlassSoftButton variant="bare" iconOnly aria-label={`${addLabel} ${column.label}`} onClick={() => onAdd(column.value)}>
                <Glyph name="plus" />
              </GlassSoftButton>
            )}
          </span>
        </header>
        <GlassSortableList<T>
          name={column.value}
          aria-label={column.label}
          variant="bare"
          handle={false}
          disabled={disabled || folded}
          handleLabel={handleLabel}
          empty={empty}
          renderItem={(card) =>
            renderCard ? (
              renderCard(card)
            ) : (
              <div className="flex items-start gap-2.5 px-3.5 py-3 text-sm leading-5 [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0">
                {card.icon}
                <div className="min-w-0 flex-1">
                  <p className="font-medium wrap-anywhere">{card.label}</p>
                  {card.description && <p className={`mt-0.5 text-[13px] leading-[18px] wrap-anywhere ${QUIET}`}>{card.description}</p>}
                </div>
                {card.trailing !== undefined && <span className={`shrink-0 text-[13px] tabular-nums ${QUIET}`}>{card.trailing}</span>}
              </div>
            )
          }
          onScroll={(event) => (scrolled.current = event.currentTarget.scrollTop)}
          className="min-h-0 flex-1"
          listClassName="scroll-p-1.5 px-1.5 pt-px pb-1.5"
          itemClassName={CARD}
        />
      </div>
      <div inert={!folded} className={`${face} w-full ${folded ? '' : 'opacity-0'}`}>
        <div {...taken} className={`[:where(&)]:relative flex min-h-0 flex-1 flex-col items-center gap-2 rounded-[inherit] py-2 ${taken.className}`}>
          {folded && grip}
          <GlassSoftButton variant="bare" iconOnly aria-label={`${unfoldLabel} ${column.label}`} aria-expanded={false} onClick={() => onFold(column.value, false)}>
            <Glyph name="chevron-right" />
          </GlassSoftButton>
          {count}
          <span className="min-h-0 truncate text-[15px] leading-5 font-semibold [writing-mode:vertical-rl]">{column.label}</span>
        </div>
      </div>
    </section>
  )
}

/** What goes on while a card is in the hand. The state is its own: no card renders on the way. */
function KanbanHand({ root, onUnfold, children, ...group }: { root: RefObject<HTMLElement | null>; onUnfold: (column: string) => void } & GlassSortableGroupProps) {
  const [over, setOver] = useState<{ from: string; to: string } | null>(null)
  const held = over !== null
  const latest = useRef(onUnfold)
  latest.current = onUnfold
  useEffect(() => {
    const whole = root.current
    if (!held || !whole) return
    // Held over a folded column, it opens it.
    let at: HTMLElement | undefined
    let opening = 0
    const look = ({ clientX: x, clientY: y }: PointerEvent) => {
      const strip = [...whole.querySelectorAll<HTMLElement>('[data-kanban-folded]')].find((el) => {
        const r = el.getBoundingClientRect()
        return x > r.left && x < r.right && y > r.top && y < r.bottom
      })
      if (strip === at) return
      at = strip
      clearTimeout(opening)
      if (strip) opening = window.setTimeout(() => latest.current(strip.dataset.kanbanFolded as string), OPENS)
    }
    addEventListener('pointermove', look, { passive: true })
    return () => {
      removeEventListener('pointermove', look)
      clearTimeout(opening)
    }
  }, [held, root])
  return (
    <GlassSortableGroup {...group} tilt={TILT} onOverChange={(at) => setOver((was) => (at && was?.to === at.to.list ? was : at && { from: at.from.list, to: at.to.list }))}>
      <Over.Provider value={over}>{children}</Over.Provider>
    </GlassSortableGroup>
  )
}

export function GlassKanban<T extends GlassKanbanCard = GlassKanbanCard>({
  columns: givenColumns,
  defaultColumns,
  onColumnsChange,
  cards: givenCards,
  defaultCards,
  onCardsChange,
  onMove,
  renderCard,
  onAdd,
  collapsed,
  defaultCollapsed,
  onCollapsedChange,
  empty = 'No cards',
  disabled = false,
  handleLabel = 'Move',
  addLabel = 'Add a card to',
  foldLabel = 'Fold',
  unfoldLabel = 'Unfold',
  countLabel = (count, limit) => (limit === undefined ? `${count} ${count === 1 ? 'card' : 'cards'}` : `${count} of ${limit} cards`),
  announce,
  className = '',
  listClassName = '',
  ...rest
}: GlassKanbanProps<T>) {
  const root = useRef<HTMLDivElement>(null)
  // The row of columns fades at a side where there are more of them. (A card in the hand lies in the top layer, out of the mask.)
  const row = useRef<HTMLUListElement>(null)
  useLayoutEffect(() => {
    row.current = root.current!.querySelector('ul')
  }, [])
  useSideFade(row)
  const [columns, setColumns] = useValue(givenColumns, defaultColumns ?? [], onColumnsChange)
  const [cards, setCards] = useValue(givenCards, defaultCards ?? [], onCardsChange)
  const [folded, setFolded] = useValue(collapsed, defaultCollapsed ?? [], onCollapsedChange)
  const lists = useMemo(() => Object.fromEntries(columns.map(({ value }) => [value, cards.filter((card) => card.column === value)])), [columns, cards])
  const fold = (value: string, folds: boolean) => setFolded(folds ? [...folded.filter((one) => one !== value), value] : folded.filter((one) => one !== value))

  const movable = !disabled && (givenColumns === undefined || !!onColumnsChange)
  const board = (
    <GlassSortableList<GlassKanbanColumn>
      {...rest}
      items={columns}
      onItemsChange={setColumns}
      layout="horizontal"
      handle="own"
      variant="bare"
      handleLabel={handleLabel}
      announce={announce}
      empty=""
      className="h-full"
      // (Its scroll bar lies under the columns and not on their feet.)
      listClassName={`${SNAPS} ${/(^|\s)!?gap-/.test(listClassName) ? '' : 'gap-3'} ${/(^|\s)!?(p|py|pb)-/.test(listClassName) ? '' : 'pb-4'} ${listClassName}`}
      itemClassName={COLUMN}
      renderItem={(column, index) => (
        <KanbanColumn<T>
          {...{ column, index, movable, disabled, renderCard, onAdd, empty, handleLabel, addLabel, foldLabel, unfoldLabel, countLabel }}
          cards={lists[column.value].length}
          folded={folded.includes(column.value)}
          onFold={fold}
        />
      )}
    />
  )
  const height = boardHeight(className, 'h-[30rem]', '[contain-intrinsic-height:30rem]')
  return (
    <div ref={root} className={`not-prose @container/kanban min-w-0 ${fills(className)} ${INK} ${height} [:where(&)]:text-start ${className}`}>
      <KanbanHand
        root={root}
        lists={lists}
        onListsChange={(_, { value, from, to }) => {
          const place = ({ list, index }: { list: string; index: number }) => ({ column: list, index })
          setCards(moveCard(cards, value, place(to)))
          onMove?.(value, place(to), place(from))
        }}
        onUnfold={(value) => fold(value, false)}
        announce={announce}
      >
        {board}
      </KanbanHand>
    </div>
  )
}

export default GlassKanban
