import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { M as PLATE, Q as fills, R as ROW_CORNERS, Vt as useValue, X as boardHeight, a as EASE, g as Glyph, y as INK } from "./glass-parts-DyUxHPok.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { t as GlassCounter } from "./glass-counter-Cap6y9NZ.js";
import { t as GlassChip } from "./glass-chip-D4VuKj53.js";
import { t as useSideFade } from "./glass-side-fade-Dm5ktdGt.js";
import { i as GlassSortableList, n as GlassSortableGroup, r as GlassSortableHandle } from "./glass-sortable-list-CjEZJ4-I.js";
//#region src/components/liquid-glass/glass-kanban.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-kanban.tsx";
/** A card leans this far with its speed (degrees). */
var TILT = 2;
/** Over a folded column this long (ms), and it opens, as a folder of GlassTreeView does. */
var OPENS = 600;
/** In a place this narrow the board goes column by column. */
var SNAPS = "@max-[480px]/kanban:snap-x @max-[480px]/kanban:snap-mandatory";
/** 280 px, or what a narrow place has with a little of the next one in sight; folded, 48. */
var WIDTH = "w-[min(280px,calc(100cqw-3rem))]";
var COLUMN = "rounded-[20px] bg-current/5";
/** The column's corners less the room around the cards. */
var CARD = `${ROW_CORNERS} ${PLATE} ${INK} hover:bg-white/80 dark:hover:bg-white/15 [[data-glass-tone=light]_&]:hover:bg-white/80 [[data-glass-tone=dark]_&]:hover:bg-white/15`;
/** Which column the card in the hand comes from, and which it is over. */
var Over = (0, import_react.createContext)(null);
/** The cards with one of them somewhere else. The others keep their order. */
function moveCard(cards, value, { column, index }) {
	const card = cards.find((one) => one.value === value);
	if (!card) return cards;
	const rest = cards.filter((one) => one !== card);
	const there = rest.filter((one) => one.column === column);
	const next = there[index];
	const last = there.at(-1);
	const at = next ? rest.indexOf(next) : last ? rest.indexOf(last) + 1 : rest.length;
	return [
		...rest.slice(0, at),
		{
			...card,
			column
		},
		...rest.slice(at)
	];
}
/** How many cards a column has, with the one that is held over it: it rolls as the card comes in. */
function KanbanCount({ column: { value, limit }, cards, label }) {
	const over = (0, import_react.useContext)(Over);
	const count = cards + (over && over.from !== over.to ? Number(over.to === value) - Number(over.from === value) : 0);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChip, {
		size: "sm",
		tone: limit !== void 0 && count > limit ? "orange" : "neutral",
		className: "tabular-nums",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": true,
			className: "flex items-center",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCounter, {
				value: count,
				follow: true
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 141,
				columnNumber: 9
			}, this), limit !== void 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: ["/", limit] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 142,
				columnNumber: 33
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 140,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "sr-only",
			children: label(count, limit)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 144,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 139,
		columnNumber: 5
	}, this);
}
function KanbanColumn({ column, index, cards, folded, movable, onFold, renderCard, onAdd, empty, disabled, handleLabel, addLabel, foldLabel, unfoldLabel, countLabel }) {
	const id = (0, import_react.useId)();
	const whole = (0, import_react.useRef)(null);
	const scrolled = (0, import_react.useRef)(0);
	(0, import_react.useLayoutEffect)(() => {
		const list = whole.current?.querySelector("ul");
		if (list && list.scrollTop !== scrolled.current) list.scrollTop = scrolled.current;
	}, [index]);
	(0, import_react.useLayoutEffect)(() => {
		const at = document.activeElement;
		if (at?.closest("[inert]") && whole.current?.contains(at)) whole.current.querySelector(":scope > :not([inert]) button[aria-expanded]")?.focus({ preventScroll: true });
	}, [folded]);
	const count = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(KanbanCount, {
		column,
		cards,
		label: countLabel
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 166,
		columnNumber: 17
	}, this);
	const grip = movable && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSortableHandle, {
		className: "pointer-events-none absolute! inset-0 w-auto!",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 170,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 169,
		columnNumber: 5
	}, this);
	const taken = movable ? {
		"data-sortable-handle": "",
		className: "cursor-grab select-none in-data-lifted:cursor-grabbing [-webkit-touch-callout:none]"
	} : { className: "select-none" };
	const face = `absolute inset-y-0 start-0 flex flex-col rounded-[inherit] transition-opacity duration-150`;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
		ref: whole,
		role: "group",
		"aria-labelledby": id,
		"data-sortable-zone": "",
		"data-kanban-folded": folded ? column.value : void 0,
		className: `relative h-full snap-center overflow-clip rounded-[inherit] transition-[width] ${folded ? "w-12 duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none" : `${EASE} ${WIDTH}`}`,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			inert: folded,
			className: `${face} ${WIDTH} ${folded ? "opacity-0" : ""}`,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("header", {
				...taken,
				className: `relative flex h-12 shrink-0 items-center gap-2 rounded-t-[inherit] ps-4 pe-2 ${taken.className}`,
				children: [
					!folded && grip,
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
						id,
						className: "min-w-0 truncate text-[15px] leading-5 font-semibold",
						children: column.label
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 187,
						columnNumber: 11
					}, this),
					count,
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "ms-auto flex shrink-0 gap-1",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
							variant: "bare",
							iconOnly: true,
							"aria-label": `${foldLabel} ${column.label}`,
							"aria-expanded": true,
							onClick: () => onFold(column.value, true),
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "chevron-left" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 193,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 192,
							columnNumber: 13
						}, this), onAdd && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
							variant: "bare",
							iconOnly: true,
							"aria-label": `${addLabel} ${column.label}`,
							onClick: () => onAdd(column.value),
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "plus" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 197,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 196,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 191,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 185,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSortableList, {
				name: column.value,
				"aria-label": column.label,
				variant: "bare",
				handle: false,
				disabled: disabled || folded,
				handleLabel,
				empty,
				renderItem: (card) => renderCard ? renderCard(card) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex items-start gap-2.5 px-3.5 py-3 text-sm leading-5 [&_svg]:mt-0.5 [&_svg]:size-4 [&_svg]:shrink-0",
					children: [
						card.icon,
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "min-w-0 flex-1",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "font-medium wrap-anywhere",
								children: card.label
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 217,
								columnNumber: 19
							}, this), card.description && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: `mt-0.5 text-[13px] leading-[18px] wrap-anywhere text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`,
								children: card.description
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 218,
								columnNumber: 40
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 216,
							columnNumber: 17
						}, this),
						card.trailing !== void 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: `shrink-0 text-[13px] tabular-nums text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`,
							children: card.trailing
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 220,
							columnNumber: 49
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 214,
					columnNumber: 15
				}, this),
				onScroll: (event) => scrolled.current = event.currentTarget.scrollTop,
				className: "min-h-0 flex-1",
				listClassName: "scroll-p-1.5 px-1.5 pt-px pb-1.5",
				itemClassName: CARD
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 202,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 184,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			inert: !folded,
			className: `${face} w-full ${folded ? "" : "opacity-0"}`,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				...taken,
				className: `relative flex min-h-0 flex-1 flex-col items-center gap-2 rounded-[inherit] py-2 ${taken.className}`,
				children: [
					folded && grip,
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
						variant: "bare",
						iconOnly: true,
						"aria-label": `${unfoldLabel} ${column.label}`,
						"aria-expanded": false,
						onClick: () => onFold(column.value, false),
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "chevron-right" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 234,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 233,
						columnNumber: 11
					}, this),
					count,
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "min-h-0 truncate text-[15px] leading-5 font-semibold [writing-mode:vertical-rl]",
						children: column.label
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 237,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 231,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 230,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 176,
		columnNumber: 5
	}, this);
}
/** What goes on while a card is in the hand. The state is its own: no card renders on the way. */
function KanbanHand({ root, onUnfold, children, ...group }) {
	const [over, setOver] = (0, import_react.useState)(null);
	const held = over !== null;
	const latest = (0, import_react.useRef)(onUnfold);
	latest.current = onUnfold;
	(0, import_react.useEffect)(() => {
		const whole = root.current;
		if (!held || !whole) return;
		let at;
		let opening = 0;
		const look = ({ clientX: x, clientY: y }) => {
			const strip = [...whole.querySelectorAll("[data-kanban-folded]")].find((el) => {
				const r = el.getBoundingClientRect();
				return x > r.left && x < r.right && y > r.top && y < r.bottom;
			});
			if (strip === at) return;
			at = strip;
			clearTimeout(opening);
			if (strip) opening = window.setTimeout(() => latest.current(strip.dataset.kanbanFolded), OPENS);
		};
		addEventListener("pointermove", look, { passive: true });
		return () => {
			removeEventListener("pointermove", look);
			clearTimeout(opening);
		};
	}, [held, root]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSortableGroup, {
		...group,
		tilt: TILT,
		onOverChange: (at) => setOver((was) => at && was?.to === at.to.list ? was : at && {
			from: at.from.list,
			to: at.to.list
		}),
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Over.Provider, {
			value: over,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 274,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 273,
		columnNumber: 5
	}, this);
}
function GlassKanban({ columns: givenColumns, defaultColumns, onColumnsChange, cards: givenCards, defaultCards, onCardsChange, onMove, renderCard, onAdd, collapsed, defaultCollapsed, onCollapsedChange, empty = "No cards", disabled = false, handleLabel = "Move", addLabel = "Add a card to", foldLabel = "Fold", unfoldLabel = "Unfold", countLabel = (count, limit) => limit === void 0 ? `${count} ${count === 1 ? "card" : "cards"}` : `${count} of ${limit} cards`, announce, className = "", listClassName = "", ...rest }) {
	const root = (0, import_react.useRef)(null);
	const row = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		row.current = root.current.querySelector("ul");
	}, []);
	useSideFade(row);
	const [columns, setColumns] = useValue(givenColumns, defaultColumns ?? [], onColumnsChange);
	const [cards, setCards] = useValue(givenCards, defaultCards ?? [], onCardsChange);
	const [folded, setFolded] = useValue(collapsed, defaultCollapsed ?? [], onCollapsedChange);
	const lists = (0, import_react.useMemo)(() => Object.fromEntries(columns.map(({ value }) => [value, cards.filter((card) => card.column === value)])), [columns, cards]);
	const fold = (value, folds) => setFolded(folds ? [...folded.filter((one) => one !== value), value] : folded.filter((one) => one !== value));
	const movable = !disabled && (givenColumns === void 0 || !!onColumnsChange);
	const board = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSortableList, {
		...rest,
		items: columns,
		onItemsChange: setColumns,
		layout: "horizontal",
		handle: "own",
		variant: "bare",
		handleLabel,
		announce,
		empty: "",
		className: "h-full",
		listClassName: `${SNAPS} ${/(^|\s)!?gap-/.test(listClassName) ? "" : "gap-3"} ${/(^|\s)!?(p|py|pb)-/.test(listClassName) ? "" : "pb-4"} ${listClassName}`,
		itemClassName: COLUMN,
		renderItem: (column, index) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(KanbanColumn, {
			column,
			index,
			movable,
			disabled,
			renderCard,
			onAdd,
			empty,
			handleLabel,
			addLabel,
			foldLabel,
			unfoldLabel,
			countLabel,
			cards: lists[column.value].length,
			folded: folded.includes(column.value),
			onFold: fold
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 334,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 319,
		columnNumber: 5
	}, this);
	const height = boardHeight(className, "h-[30rem]", "[contain-intrinsic-height:30rem]");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: root,
		className: `not-prose @container/kanban min-w-0 ${fills(className)} ${INK} ${height} ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(KanbanHand, {
			root,
			lists,
			onListsChange: (_, { value, from, to }) => {
				const place = ({ list, index }) => ({
					column: list,
					index
				});
				setCards(moveCard(cards, value, place(to)));
				onMove?.(value, place(to), place(from));
			},
			onUnfold: (value) => fold(value, false),
			announce,
			children: board
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 346,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 345,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassKanban as t };
