import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as CheckboxPlain } from "./Checkbox-Dy3cCi1M.js";
import { c as matchRanges } from "./typeahead-Beddo79X.js";
import { F as QUIET, N as POP, Q as fills, Tt as slideHeight, V as SLIDE, Vt as useValue, at as heightOf, g as Glyph, ut as isShown, y as INK } from "./glass-parts-DyUxHPok.js";
import { l as followGlass } from "./glass-layer-Cyo_Ij7I.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { a as useFold, n as FOLD_QUICK } from "./glass-alert-ZK55O8LC.js";
import { a as GlassButtonGroupText, i as GlassButtonGroupSeparator, n as GlassButtonGroup, r as GlassButtonGroupItem } from "./glass-button-group-BhVl92CJ.js";
import { t as GlassCounter } from "./glass-counter-Cap6y9NZ.js";
import { m as GlassMenuTrigger, n as GlassMenuCheckboxItem, r as GlassMenuContent, t as GlassMenu } from "./glass-menu-B3wY9_5Z.js";
import { n as GlassInput } from "./glass-input-DF8dWODo.js";
import { n as GlassEmptyStateAction, t as GlassEmptyState } from "./glass-empty-state-B4CdT5wv.js";
import { t as GlassSkeleton } from "./glass-skeleton-Ci6N_zrD.js";
import { a as usePageLocale } from "./glass-dates-CewpiWqR.js";
import { c as GlassTableRow, i as GlassTableCell, n as GlassTableBody, o as GlassTableHead, s as GlassTableHeader, t as GlassTable } from "./glass-table-0vjKdus_.js";
import { t as GlassPagination } from "./glass-pagination-QqhsG2RA.js";
//#region src/components/liquid-glass/glass-data-table.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-data-table.tsx";
var LABELS = {
	filter: "Filter",
	clearFilter: "Clear the filter",
	columns: "Columns",
	selectAll: "Select all",
	select: "Select",
	selected: (count) => `${count} selected`,
	clearSelection: "Clear the selection",
	detail: "Details of",
	resize: "Resize",
	loading: "Loading",
	empty: "Nothing here",
	noMatch: (filter) => `Nothing matches “${filter}”`,
	summary: (from, to, total) => to - from + 1 < total ? `${from}–${to} of ${total}` : total === 1 ? "1 row" : `${total} rows`,
	pages: "Pages",
	page: (page) => `Page ${page}`,
	pageOf: (page, pages) => `${page} of ${pages}`,
	previous: "Previous page",
	next: "Next page"
};
var idOf = (column) => column.id ?? (typeof column.accessor === "string" ? column.accessor : column.header);
var valueOf = (column, row) => typeof column.accessor === "function" ? column.accessor(row) : column.accessor && row[column.accessor];
/** A value in words: what a cell shows without a `cell` of its own, and what the filter looks in. */
var textOf = (value) => isNothing(value) ? "" : value instanceof Date ? value.toISOString().slice(0, 10) : String(value);
var isNothing = (value) => value === null || value === void 0 || value === "" || Number.isNaN(value instanceof Date ? value.getTime() : value);
/** The rows by `sort`, those equal in the order they came in. Nothing is last, whichever way it goes. */
function sorted(items, sort, columns, locale) {
	const { compare } = new Intl.Collator(locale, { numeric: true });
	const by = sort.flatMap(({ id, desc }) => {
		const column = columns.find((one) => idOf(one) === id);
		return column ? [{
			column,
			own: typeof column.sortable === "function" ? column.sortable : null,
			way: desc ? -1 : 1
		}] : [];
	});
	if (!by.length) return items;
	return [...items].sort(({ row: a }, { row: b }) => {
		for (const { column, own, way } of by) {
			if (own) {
				const order = own(a, b);
				if (order) return order * way;
				continue;
			}
			const x = valueOf(column, a);
			const y = valueOf(column, b);
			const none = Number(isNothing(x)) - Number(isNothing(y));
			if (none) return none;
			if (isNothing(x)) continue;
			const order = typeof x === "string" || typeof y === "string" ? compare(String(x), String(y)) : Number(x) - Number(y);
			if (order) return order * way;
		}
		return 0;
	});
}
/** At most this many rows slide, and only those in sight. */
var MOST = 60;
/** The box the rows scroll in (GlassTable's). */
var boxOf = (body) => body?.closest("table")?.parentElement?.parentElement;
/**
* Rows that are there before and after a change, in another order, slide from the one place to the
* other. Whoever sorted them: a press, your own `sort`, or rows that came from your server. Those
* under a row that is gone, or was put in, slide too; not under a filter, which is typed on. Only a
* class component is asked just before React changes the page, so this is one: the rows are where they
* are seen then, also in the middle of a slide. Rows that are all others (another page) fade in (`fades`:
* not under a column that stays, whose frost sees nothing inside an opacity), and so do single new ones.
* With a row more or less the pane goes to its new height as they slide, and what stands under it goes along.
*/
var Moves = class extends import_react.Component {
	/** The slides on their way. */
	slides = /* @__PURE__ */ new Map();
	getSnapshotBeforeUpdate({ order, filter }) {
		const next = this.props.order;
		const body = this.props.body.current;
		if (order === next || !body || !isShown(body)) return null;
		return {
			rows: this.sliding(order, next, filter),
			tall: filter === this.props.filter && next.some((id) => order.includes(id)) ? heightOf(boxOf(body)) : void 0
		};
	}
	sliding(order, next, filter) {
		const at = new Map(order.map((id, i) => [id, i]));
		const stays = next.flatMap((id) => at.get(id) ?? []);
		if (filter !== this.props.filter ? stays.every((place, i) => !i || place > stays[i - 1]) : next.every((id, i) => (at.get(id) ?? i) === i)) return null;
		return matchMedia("(prefers-reduced-motion: reduce)").matches ? null : this.places();
	}
	componentDidUpdate({ order }, _, snapshot) {
		const { order: next, fades } = this.props;
		const body = this.props.body.current;
		if (fades && order !== next && order.length && next.length && !next.some((id) => order.includes(id))) body?.animate({ opacity: [0, 1] }, {
			duration: 150,
			easing: "ease-out"
		});
		const box = boxOf(body);
		const before = snapshot?.rows;
		const taller = box && snapshot?.tall !== void 0 ? slideHeight(box, snapshot.tall) : 0;
		if (taller) followGlass(document.body);
		if (!before || !body || !box) return;
		const top = body.closest("table").getBoundingClientRect().top;
		const frame = box.getBoundingClientRect();
		const from = Math.max(frame.top, 0) - top;
		const to = Math.min(frame.bottom + Math.max(0, taller), innerHeight) - top;
		const near = (place, height) => Math.min(to, Math.max(from - height, place));
		const moves = [...body.rows].flatMap((row) => {
			const was = before.get(row.dataset.glassRow ?? "");
			const { offsetTop: is, offsetHeight: height } = row;
			const seen = (place) => place + height > from && place < to;
			return was === void 0 || was === is || !(seen(was) || seen(is)) ? [] : [{
				row,
				by: [near(was, height) - is, near(is, height) - is]
			}];
		});
		const fresh = !fades ? [] : [...body.rows].filter(({ dataset, offsetTop, offsetHeight }) => dataset.glassRow && !before.has(dataset.glassRow) && offsetTop + offsetHeight > from && offsetTop < to);
		for (const row of fresh.slice(0, MOST)) row.animate({ opacity: [0, 1] }, {
			duration: 150,
			easing: "ease-out"
		});
		for (const slide of this.slides.values()) slide.cancel();
		this.slides.clear();
		for (const { row, by } of moves.slice(0, MOST)) {
			const slide = row.animate(by.map((y) => ({ transform: `translateY(${y}px)` })), SLIDE);
			this.slides.set(row, slide);
			slide.onfinish = () => this.slides.delete(row);
		}
	}
	places() {
		return new Map([...this.props.body.current?.rows ?? []].map((row) => {
			const on = this.slides.has(row) ? new DOMMatrix(getComputedStyle(row).transform).m42 : 0;
			return [row.dataset.glassRow ?? "", row.offsetTop + on];
		}));
	}
	render() {
		return this.props.children;
	}
};
/** A cell's content in a column whose width is fixed: cut with three dots. */
var CUT = "overflow-clip text-ellipsis";
/** What a wide table shows in one piece stands in what is seen of it, and stays there while that scrolls sideways. */
var IN_SIGHT = "sticky start-0 w-full max-w-[100cqi] whitespace-normal";
/** A row that has opened and what is under it are one: no line between them. */
var JOINED = "has-[+[data-glass-detail]]:*:border-transparent";
var PLAIN = "[--glass-table-wash:transparent]!";
/** A cell that is the whole row. */
var WHOLE = "static! h-auto! p-0! after:hidden!";
/** The same three where the rows are cards (`stack`): the two are one card, whose lines stay, and what is in the second is no title. */
var CARD = {
	joined: "@min-[520px]/table:has-[+[data-glass-detail]]:*:border-transparent @max-[520px]/table:has-[+[data-glass-detail]]:rounded-b-none",
	detail: "@min-[520px]/table:[--glass-table-wash:transparent]! @max-[520px]/table:-mt-2 @max-[520px]/table:rounded-t-none @max-[520px]/table:p-0!",
	nothing: "@min-[520px]/table:[--glass-table-wash:transparent]!",
	whole: "@max-[520px]/table:min-h-0! @max-[520px]/table:block! @max-[520px]/table:font-normal!"
};
/** (Shift with the pointer would select the text between.) */
var noText = (event) => event.shiftKey && event.preventDefault();
function DataRow({ row, id, columns, selectable, selected, detail, open, cut, stack, labels, act }) {
	const own = (0, import_react.useId)();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableRow, {
		"data-glass-row": id,
		selected: selectable ? selected : void 0,
		className: stack ? CARD.joined : JOINED,
		children: columns.map((column, i) => {
			const written = column.cell ? column.cell(row) : textOf(valueOf(column, row));
			const content = stack && (written == null || written === "") ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: `hidden @max-[520px]/table:inline ${QUIET}`,
				children: "–"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 371,
				columnNumber: 74
			}, this) : written;
			const look = `${column.align === "center" ? "text-center" : ""} ${cut ? CUT : ""}`;
			if (i || !(selectable || detail)) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableCell, {
				numeric: column.align === "end",
				label: i ? column.header : void 0,
				className: look,
				children: content
			}, idOf(column), false, {
				fileName: _jsxFileName,
				lineNumber: 375,
				columnNumber: 15
			}, this);
			return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableCell, {
				className: look,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex items-center gap-3",
					children: [
						selectable && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CheckboxPlain, {
							checked: selected,
							id: `${own}s`,
							"aria-label": labels.select,
							"aria-labelledby": `${own}s ${own}n`,
							onMouseDown: noText,
							onChange: (event) => act.select(id, event.target.checked, event.nativeEvent)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 384,
							columnNumber: 19
						}, this),
						detail && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
							size: "sm",
							variant: "bare",
							iconOnly: true,
							id: `${own}o`,
							"aria-label": labels.detail,
							"aria-labelledby": `${own}o ${own}n`,
							"aria-expanded": open,
							"aria-controls": open ? `${own}d` : void 0,
							onClick: () => act.open(id),
							className: "-mx-1.5 focus-visible:-outline-offset-2!",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
								name: "chevron-down",
								className: `size-3.5 transition-[rotate] duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${open ? "" : "-rotate-90 rtl:rotate-90"}`
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 406,
								columnNumber: 21
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 394,
							columnNumber: 19
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							id: `${own}n`,
							className: `min-w-0 flex-1 ${cut ? "truncate" : ""} ${column.align === "end" ? "text-end tabular-nums" : ""}`,
							children: content
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 409,
							columnNumber: 17
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 382,
					columnNumber: 15
				}, this)
			}, idOf(column), false, {
				fileName: _jsxFileName,
				lineNumber: 381,
				columnNumber: 13
			}, this);
		})
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 367,
		columnNumber: 7
	}, this), detail && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Detail, {
		id: `${own}d`,
		row: id,
		open,
		span: columns.length,
		stack,
		children: () => detail(row)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 418,
		columnNumber: 9
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 366,
		columnNumber: 5
	}, this);
}
var DataRowMemo = (0, import_react.memo)(DataRow);
/** What a row has opened on: a row of its own, which folds. (A function: what is closed is not made.) */
function Detail({ id, row, open, span, stack, children }) {
	const inner = (0, import_react.useRef)(null);
	const { there, folded } = useFold(inner, open);
	if (!there) return null;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableRow, {
		id,
		"data-glass-row": `${row} detail`,
		"data-glass-detail": "",
		className: stack ? CARD.detail : PLAIN,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableCell, {
			colSpan: span,
			className: `${WHOLE} ${stack ? CARD.whole : ""}`,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"data-folded": folded ? "" : void 0,
				inert: folded,
				className: FOLD_QUICK,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					ref: inner,
					className: "min-h-0 overflow-clip",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						"data-glass-skip": "",
						className: `${IN_SIGHT} px-4 pt-1 pb-4`,
						children: children()
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 438,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 436,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 435,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 434,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 433,
		columnNumber: 5
	}, this);
}
/** The narrowest a column goes, what a checkbox and a button that opens the row take of the first one besides, and how far an arrow key moves its edge (px; with Shift, five times that). */
var NARROWEST = 64;
var TAKES = {
	box: 30,
	button: 28
};
var STEP = 10;
/** The handle at the end of a column's name. It moves the column itself while it is held, and React hears of it once. */
function Edge({ label, className, width, least, begin, move, end, reset }) {
	const drag = (0, import_react.useRef)(null);
	const down = (event) => {
		if (event.button) return;
		event.preventDefault();
		event.currentTarget.focus({ preventScroll: true });
		event.currentTarget.setPointerCapture(event.pointerId);
		const from = event.currentTarget.closest("th").getBoundingClientRect().width;
		drag.current = {
			x: event.clientX,
			from,
			to: from,
			way: getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1
		};
	};
	const drop = (keep) => {
		const held = drag.current;
		drag.current = null;
		if (!held || held.to === held.from) return;
		if (keep) end(held.to);
		else move(held.from);
	};
	const key = (event) => {
		if (event.key === "Escape" && drag.current) {
			event.stopPropagation();
			return drop(false);
		}
		if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
		event.preventDefault();
		const way = (event.key === "ArrowRight" ? 1 : -1) * (getComputedStyle(event.currentTarget).direction === "rtl" ? -1 : 1);
		const next = Math.max(least, width + way * STEP * (event.shiftKey ? 5 : 1));
		move(next);
		end(next);
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		role: "separator",
		tabIndex: 0,
		"aria-orientation": "vertical",
		"aria-label": label,
		"aria-valuenow": Math.round(width),
		"aria-valuemin": least,
		"aria-valuemax": 9999,
		onFocus: begin,
		"data-drawer-no-drag": "",
		"data-carousel-no-drag": "",
		onPointerDown: down,
		onPointerMove: (event) => {
			const held = drag.current;
			if (!held) return;
			held.to = Math.max(least, Math.round(held.from + (event.clientX - held.x) * held.way));
			move(held.to);
		},
		onPointerUp: () => drop(true),
		onPointerCancel: () => drop(false),
		onDoubleClick: reset,
		onKeyDown: key,
		className: `absolute inset-y-0 end-0 w-3 cursor-col-resize touch-none outline-none select-none after:absolute after:inset-y-2.5 after:end-0 after:w-px after:rounded-full after:bg-current/15 after:transition-[background-color,width] after:duration-150 hover:after:w-0.5 focus-visible:after:w-0.5 focus-visible:after:bg-[#3291FF] forced-colors:focus-visible:after:bg-[Highlight] active:after:w-0.5 pointer-coarse:w-6 ${className}`
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 486,
		columnNumber: 5
	}, this);
}
/** In a card table (`stack`) the header stays, as a line of what the rows can be sorted by. */
var STRIP = {
	header: "@max-[520px]/table:not-sr-only! @max-[520px]/table:block!",
	row: "@max-[520px]/table:flex! @max-[520px]/table:flex-wrap @max-[520px]/table:items-center @max-[520px]/table:gap-x-3 @max-[520px]/table:border-0! @max-[520px]/table:bg-transparent! @max-[520px]/table:pt-0!",
	head: "@max-[520px]/table:not-data-sortable:hidden @max-[520px]/table:static! @max-[520px]/table:block @max-[520px]/table:h-auto! @max-[520px]/table:border-0! @max-[520px]/table:p-0!"
};
/** The page that shows, or a row per line of skeleton: at most this many. */
var SKELETONS = 10;
function GlassDataTable({ columns, data, rowId, sort: givenSort, defaultSort, onSortChange, filterable = false, filter: givenFilter, defaultFilter = "", onFilterChange, hiddenColumns, defaultHiddenColumns, onHiddenColumnsChange, selectable = false, selected: givenSelected, defaultSelected, onSelectedChange, selectionActions, pageSize, page: givenPage, defaultPage = 1, onPageChange, detail, resizable = false, onColumnResize, loading = false, empty, manual = false, total: givenTotal, toolbar, labels: ownLabels, locale: ownLocale, className = "", ref, ...rest }) {
	const [sort, setSort] = useValue(givenSort, defaultSort ?? NONE_SORTED, onSortChange);
	const [filter, setFilter] = useValue(givenFilter, defaultFilter, onFilterChange);
	const [hidden, setHidden] = useValue(hiddenColumns, defaultHiddenColumns ?? NONE, onHiddenColumnsChange);
	const [selected, setSelected] = useValue(givenSelected, defaultSelected ?? NONE, onSelectedChange);
	const [page, setPage] = useValue(givenPage, defaultPage, onPageChange);
	const [opened, setOpened] = (0, import_react.useState)(NONE);
	const labels = (0, import_react.useMemo)(() => ({
		...LABELS,
		...ownLabels
	}), [ownLabels]);
	const shown = (0, import_react.useMemo)(() => hidden.length ? columns.filter((column) => !hidden.includes(idOf(column))) : columns, [columns, hidden]);
	const nameOf = (0, import_react.useRef)(rowId);
	nameOf.current = rowId;
	const all = (0, import_react.useMemo)(() => data.map((row, i) => ({
		row,
		id: nameOf.current ? nameOf.current(row, i) : String(row.id ?? i)
	})), [data]);
	const asked = (0, import_react.useDeferredValue)(filter).trim();
	const found = (0, import_react.useMemo)(() => {
		const words = manual || !asked ? [] : asked.split(/\s+/);
		if (!words.length) return all;
		return all.filter(({ row }) => {
			const text = shown.map((column) => textOf(valueOf(column, row))).join("\n");
			return words.every((word) => matchRanges(text, word, "contains").length);
		});
	}, [
		all,
		shown,
		asked,
		manual
	]);
	const locale = usePageLocale(ownLocale);
	const inOrder = (0, import_react.useMemo)(() => manual ? found : sorted(found, sort, columns, locale), [
		found,
		sort,
		columns,
		locale,
		manual
	]);
	const total = manual ? givenTotal ?? data.length : inOrder.length;
	const pages = pageSize ? Math.max(1, Math.ceil(total / pageSize)) : 1;
	const at = Math.min(Math.max(1, page), pages);
	const first = pageSize ? (at - 1) * pageSize : 0;
	const rows = (0, import_react.useMemo)(() => manual || !pageSize ? inOrder : inOrder.slice(first, first + pageSize), [
		manual,
		pageSize,
		inOrder,
		first
	]);
	const order = (0, import_react.useMemo)(() => rows.map(({ id }) => id), [rows]);
	const known = (0, import_react.useMemo)(() => new Set(all.map(({ id }) => id)), [all]);
	const chosen = (0, import_react.useMemo)(() => manual ? selected : selected.filter((id) => known.has(id)), [
		manual,
		selected,
		known
	]);
	const isChosen = (0, import_react.useMemo)(() => new Set(chosen), [chosen]);
	const here = order.filter((id) => isChosen.has(id)).length;
	const latest = (0, import_react.useRef)({
		chosen,
		order,
		setSelected
	});
	latest.current = {
		chosen,
		order,
		setSelected
	};
	const last = (0, import_react.useRef)(null);
	const shift = (0, import_react.useRef)(false);
	const withShift = (press) => press instanceof globalThis.MouseEvent && (press.shiftKey || !press.detail && shift.current);
	const [act] = (0, import_react.useState)(() => ({
		select(id, on, press) {
			const { chosen, order, setSelected } = latest.current;
			const [a, b] = [order.indexOf(withShift(press) && last.current !== null ? last.current : id), order.indexOf(id)];
			const taken = a < 0 ? [id] : order.slice(Math.min(a, b), Math.max(a, b) + 1);
			last.current = id;
			setSelected(on ? [.../* @__PURE__ */ new Set([...chosen, ...taken])] : chosen.filter((one) => !taken.includes(one)));
		},
		open(id) {
			setOpened((before) => before.includes(id) ? before.filter((one) => one !== id) : [...before, id]);
		}
	}));
	const selectAll = (on) => {
		last.current = null;
		setSelected(on ? [.../* @__PURE__ */ new Set([...chosen, ...order])] : chosen.filter((id) => !order.includes(id)));
	};
	/** None, up, down, none. With Shift the others stay, and this one comes after them. */
	const sortBy = (id, more) => {
		const now = sort.find((one) => one.id === id);
		const next = !now ? {
			id,
			desc: false
		} : now.desc ? null : {
			id,
			desc: true
		};
		if (more) setSort(now ? sort.flatMap((one) => one.id !== id ? one : next ?? []) : [...sort, {
			id,
			desc: false
		}]);
		else setSort(next ? [next] : []);
		if (at !== 1) setPage(1);
	};
	const look = (text) => {
		setFilter(text);
		if (at !== 1) setPage(1);
	};
	const table = (0, import_react.useRef)(null);
	(0, import_react.useImperativeHandle)(ref, () => table.current, []);
	const [widths, setWidths] = (0, import_react.useState)(null);
	const natural = (0, import_react.useRef)({});
	const widthOf = (column) => widths?.[idOf(column)] ?? column.width ?? 140;
	/** From the first touch of an edge every column has the width it is seen with, and only the last one gives way. */
	const freeze = () => {
		const heads = table.current?.tHead?.rows[0].cells;
		if (!widths && heads) setWidths(natural.current = Object.fromEntries(shown.map((column, i) => [idOf(column), heads[i].getBoundingClientRect().width])));
	};
	const sum = shown.reduce((all, column) => all + widthOf(column), 0);
	const resize = (i, width) => {
		const el = table.current;
		const cols = el?.querySelectorAll("col");
		if (!el || !cols?.[i]) return;
		cols[i].style.width = `${width}px`;
		el.style.setProperty("--glass-table-min", `${sum - widthOf(shown[i]) + width}px`);
	};
	const resized = (column, width) => {
		setWidths((before) => ({
			...before,
			[idOf(column)]: width
		}));
		onColumnResize?.(idOf(column), width);
	};
	const cut = resizable && !!widths;
	const body = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		boxOf(body.current)?.scrollTo({ top: 0 });
	}, [at]);
	const every = (0, import_react.useRef)(null);
	const hideable = columns.filter((column) => column.hideable);
	const paged = !!pageSize && (manual ? total : all.length) > pageSize;
	const waits = loading && !rows.length;
	const field = (0, import_react.useRef)(null);
	const clearFilter = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyStateAction, {
		variant: "quiet",
		onClick: () => {
			look("");
			field.current?.focus();
		},
		children: labels.clearFilter
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 676,
		columnNumber: 5
	}, this);
	const nothing = asked ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyState, {
		size: "sm",
		kind: "search",
		title: labels.noMatch(asked),
		actions: clearFilter
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 686,
		columnNumber: 27
	}, this) : empty ?? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyState, {
		size: "sm",
		title: labels.empty
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 686,
		columnNumber: 135
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `@container/data flex min-w-0 flex-col ${INK} ${fills(className)} ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "grid min-h-0 flex-1 grid-cols-[auto_minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)_auto_auto]",
			children: [
				(filterable || toolbar || hideable.length > 0) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "col-span-full row-start-1 mb-3 flex flex-wrap items-center gap-2",
					children: [
						filterable && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "me-auto min-w-0 flex-[1_1_10rem]",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInput, {
								ref: field,
								value: filter,
								onValueChange: look,
								onKeyDown: (event) => event.key === "Enter" && event.preventDefault(),
								start: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "search" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 702,
									columnNumber: 26
								}, this),
								placeholder: labels.filter,
								"aria-label": labels.filter,
								autoComplete: "off",
								spellCheck: false,
								enterKeyHint: "search",
								clearLabel: labels.clearFilter,
								className: "w-full max-w-72 @max-[520px]/data:max-w-none"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 696,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 695,
							columnNumber: 15
						}, this),
						toolbar,
						hideable.length > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenu, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuTrigger, {
							className: `h-10! px-4! text-sm! ${filterable ? "" : "ms-auto"}`,
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
								"aria-hidden": true,
								viewBox: "0 0 24 24",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: 2,
								strokeLinecap: "round",
								strokeLinejoin: "round",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3zm2.5 0v16m5-16v16" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 718,
									columnNumber: 21
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 717,
								columnNumber: 19
							}, this), labels.columns]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 716,
							columnNumber: 17
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuContent, {
							align: "end",
							children: hideable.map((column) => {
								const id = idOf(column);
								const shows = !hidden.includes(id);
								return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuCheckboxItem, {
									value: id,
									checked: shows,
									disabled: shows && shown.length === 1,
									onCheckedChange: (on) => setHidden(on ? hidden.filter((one) => one !== id) : [...hidden, id]),
									children: column.header
								}, id, false, {
									fileName: _jsxFileName,
									lineNumber: 727,
									columnNumber: 23
								}, this);
							})
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 722,
							columnNumber: 17
						}, this)] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 715,
							columnNumber: 15
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 692,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					onKeyDownCapture: (event) => shift.current = event.shiftKey,
					className: "col-span-full row-start-2 flex min-h-0 min-w-0 flex-col",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTable, {
						ref: table,
						"aria-busy": loading || void 0,
						...rest,
						style: cut ? {
							...rest.style,
							tableLayout: "fixed",
							"--glass-table-min": `${sum}px`
						} : rest.style,
						className: `min-h-0 ${cut ? "@min-[520px]/table:[&>*>*>*>*>table]:min-w-(--glass-table-min)" : ""}`,
						children: [
							(cut || shown.some((column) => column.width)) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("colgroup", { children: shown.map((column, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("col", { style: { width: cut ? i === shown.length - 1 ? void 0 : widthOf(column) : column.width } }, idOf(column), false, {
								fileName: _jsxFileName,
								lineNumber: 749,
								columnNumber: 19
							}, this)) }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 747,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableHeader, {
								className: rest.stack ? STRIP.header : "",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableRow, {
									className: rest.stack ? STRIP.row : "",
									children: shown.map((column, i) => {
										const id = idOf(column);
										const place = sort.findIndex((one) => one.id === id);
										const by = sort[place];
										const end = column.align === "end";
										const sorts = !!column.sortable;
										return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableHead, {
											numeric: end,
											"aria-sort": !place ? by.desc ? "descending" : "ascending" : void 0,
											"aria-label": !i && selectable || resizable ? column.header : void 0,
											"data-sortable": sorts || !i && selectable ? "" : void 0,
											className: `${rest.stickyHeader ? "" : "relative"} ${column.align === "center" ? "text-center" : ""} ${sorts ? "border-current/15! text-inherit!" : ""} ${rest.stack ? STRIP.head : ""}`,
											children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
												className: `flex items-center gap-3 ${end ? "justify-end" : column.align === "center" ? "justify-center" : ""}`,
												children: [
													!i && selectable && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CheckboxPlain, {
														ref: every,
														checked: !!order.length && here === order.length,
														mixed: here > 0 && here < order.length,
														disabled: !order.length,
														"aria-label": labels.selectAll,
														onChange: () => selectAll(here < order.length)
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 774,
														columnNumber: 27
													}, this),
													!i && detail && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `-mx-1.5 w-7 shrink-0 ${rest.stack ? "@max-[520px]/table:hidden" : ""}` }, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 776,
														columnNumber: 42
													}, this),
													sorts ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
														size: "sm",
														variant: "bare",
														onMouseDown: noText,
														onClick: (event) => sortBy(id, withShift(event.nativeEvent)),
														className: `group/sort -mx-2.5 min-w-0 shrink! focus-visible:-outline-offset-2! ${end ? `flex-row-reverse ${rest.stack ? "@max-[520px]/table:flex-row" : ""}` : ""} ${by ? "opacity-100!" : ""}`,
														children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
															className: "truncate",
															children: column.header
														}, void 0, false, {
															fileName: _jsxFileName,
															lineNumber: 786,
															columnNumber: 29
														}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
															"aria-hidden": true,
															className: "relative flex shrink-0 items-center",
															children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
																name: "arrow-up",
																className: `size-3.5 transition-[rotate,opacity] duration-200 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${by ? "" : "opacity-0 group-hover/sort:opacity-40 group-focus-visible/sort:opacity-40"} ${by?.desc ? "rotate-180" : ""}`
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 788,
																columnNumber: 31
															}, this), sort.length > 1 && by && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
																className: `absolute -mx-0.5 text-[10px] leading-3.5 font-semibold tabular-nums ${end ? "end-full" : "start-full"}`,
																children: place + 1
															}, void 0, false, {
																fileName: _jsxFileName,
																lineNumber: 792,
																columnNumber: 57
															}, this)]
														}, void 0, true, {
															fileName: _jsxFileName,
															lineNumber: 787,
															columnNumber: 29
														}, this)]
													}, void 0, true, {
														fileName: _jsxFileName,
														lineNumber: 779,
														columnNumber: 27
													}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
														className: "truncate",
														children: column.header
													}, void 0, false, {
														fileName: _jsxFileName,
														lineNumber: 796,
														columnNumber: 27
													}, this)
												]
											}, void 0, true, {
												fileName: _jsxFileName,
												lineNumber: 772,
												columnNumber: 23
											}, this), resizable && i < shown.length - 1 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Edge, {
												className: rest.stack ? "@max-[520px]/table:hidden" : "",
												label: `${labels.resize} ${column.header}`,
												width: widthOf(column),
												least: NARROWEST + (i ? 0 : (selectable ? TAKES.box : 0) + (detail ? TAKES.button : 0)),
												begin: freeze,
												move: (width) => resize(i, width),
												end: (width) => resized(column, width),
												reset: () => resized(column, column.width ?? natural.current[id] ?? widthOf(column))
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 800,
												columnNumber: 25
											}, this)]
										}, id, true, {
											fileName: _jsxFileName,
											lineNumber: 762,
											columnNumber: 21
										}, this);
									})
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 754,
									columnNumber: 15
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 753,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Moves, {
								body,
								order,
								filter: asked,
								fades: !rest.stickyColumn,
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableBody, {
									ref: body,
									className: `transition-opacity duration-150 ${loading && rows.length ? rest.stickyColumn ? "text-current/60" : "opacity-60" : ""}`,
									children: [waits ? Array.from({ length: Math.min(SKELETONS, pageSize ?? SKELETONS / 2) }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableRow, {
										className: rest.stack ? CARD.nothing : PLAIN,
										children: shown.map((column, k) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableCell, {
											label: k ? column.header : void 0,
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
												style: k ? void 0 : { paddingInlineStart: (selectable ? TAKES.box : 0) + (detail ? TAKES.button : 0) },
												children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSkeleton, {
													label: i || k ? "" : labels.loading,
													className: `${k ? column.align === "end" ? "ms-auto w-12" : "w-20" : [
														"w-32",
														"w-24",
														"w-28"
													][i % 3]} max-w-full`
												}, void 0, false, {
													fileName: _jsxFileName,
													lineNumber: 826,
													columnNumber: 31
												}, this)
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 825,
												columnNumber: 29
											}, this)
										}, idOf(column), false, {
											fileName: _jsxFileName,
											lineNumber: 823,
											columnNumber: 27
										}, this))
									}, i, false, {
										fileName: _jsxFileName,
										lineNumber: 821,
										columnNumber: 23
									}, this)) : rows.map(({ row, id }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DataRowMemo, {
										row,
										id,
										columns: shown,
										selectable,
										selected: isChosen.has(id),
										detail,
										open: opened.includes(id),
										cut,
										stack: !!rest.stack,
										labels,
										act
									}, id, false, {
										fileName: _jsxFileName,
										lineNumber: 833,
										columnNumber: 23
									}, this)), !waits && !rows.length && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableRow, {
										className: rest.stack ? CARD.nothing : PLAIN,
										children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableCell, {
											colSpan: shown.length,
											className: `${WHOLE} ${rest.stack ? CARD.whole : ""}`,
											children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
												className: IN_SIGHT,
												children: nothing
											}, void 0, false, {
												fileName: _jsxFileName,
												lineNumber: 838,
												columnNumber: 23
											}, this)
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 837,
											columnNumber: 21
										}, this)
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 836,
										columnNumber: 19
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 818,
									columnNumber: 15
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 816,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 739,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 738,
					columnNumber: 9
				}, this),
				(paged || selectable || waits && !!pageSize) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: `col-start-1 row-start-3 mt-3 flex min-h-10 items-center ps-1 pe-4 text-sm whitespace-nowrap tabular-nums transition-opacity duration-150 ${selectable ? "@max-[520px]/data:col-span-full @max-[520px]/data:justify-center" : ""} text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70! ${chosen.length && selectable ? "opacity-0" : ""}`,
					children: waits ? "" : labels.summary(total ? first + 1 : 0, manual ? first + rows.length : Math.min(first + (pageSize ?? total), total), total)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 848,
					columnNumber: 11
				}, this),
				selectable && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Bar, {
					on: chosen.length > 0,
					back: every,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroup, {
						"aria-label": labels.selected(chosen.length),
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroupText, {
								className: "tabular-nums",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Chosen, {
									count: chosen.length,
									words: labels.selected(chosen.length)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 856,
									columnNumber: 17
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 855,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroupSeparator, {}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 858,
								columnNumber: 15
							}, this),
							selectionActions?.(chosen, () => setSelected([])),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroupItem, {
								"aria-label": labels.clearSelection,
								className: "w-8 px-0!",
								onClick: () => setSelected([]),
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "close" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 861,
									columnNumber: 17
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 860,
								columnNumber: 15
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 854,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 853,
					columnNumber: 11
				}, this),
				paged && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPagination, {
					total,
					pageSize,
					page: at,
					onPageChange: (next) => setPage(next),
					"aria-label": labels.pages,
					pageLabel: labels.page,
					summary: labels.pageOf,
					previousLabel: labels.previous,
					nextLabel: labels.next,
					className: `col-start-2 row-start-3 mt-3 justify-end ${selectable ? "@max-[520px]/data:col-span-full @max-[520px]/data:col-start-1 @max-[520px]/data:row-start-4 @max-[520px]/data:justify-center" : ""}`
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 867,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					role: "status",
					className: "sr-only fixed!",
					children: chosen.length && selectable ? labels.selected(chosen.length) : asked && !waits ? total ? labels.summary(first + 1, Math.min(first + (pageSize ?? total), total), total) : "" : ""
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 881,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 690,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 689,
		columnNumber: 5
	}, this);
}
var NONE = [];
var NONE_SORTED = [];
/** `3 selected`, its number on GlassCounter's drums, in whatever words of yours it stands. */
function Chosen({ count, words }) {
	const [before, figure, after] = words.split(/(\d+)/);
	if (!figure || +figure !== count) return words;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: [
		before,
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCounter, {
			value: count,
			text: figure,
			follow: true
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 899,
			columnNumber: 7
		}, this),
		after
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 897,
		columnNumber: 5
	}, this);
}
/**
* What can be done with the chosen rows. Its place is under the table, where the count of the rows
* was; as long as that is out of sight below, it stands at the foot of the window, over the rows. It
* comes and goes as a tooltip does, and hands the focus back when it goes with it.
*/
function Bar({ on, back, children }) {
	const el = (0, import_react.useRef)(null);
	const { there, folded } = useFold(el, on);
	const said = (0, import_react.useRef)(children);
	if (on) said.current = children;
	const lent = (0, import_react.useRef)(false);
	(0, import_react.useLayoutEffect)(() => {
		if (on) return;
		const hand = () => {
			const to = back.current?.disabled ? back.current.closest("table") : back.current;
			if (to instanceof HTMLTableElement) to.tabIndex = -1;
			to?.focus({ preventScroll: true });
		};
		if (el.current?.contains(document.activeElement)) return hand();
		const inDialog = () => !!document.activeElement?.closest("[role=\"dialog\"],[role=\"alertdialog\"]");
		if (!lent.current || !inDialog()) return;
		lent.current = false;
		const end = () => {
			clearTimeout(late);
			document.removeEventListener("focusin", given);
			document.removeEventListener("pointerdown", end, true);
		};
		const given = () => {
			if (inDialog()) return;
			end();
			hand();
		};
		const late = setTimeout(() => {
			end();
			if (document.activeElement === document.body) hand();
		}, 1e3);
		document.addEventListener("focusin", given);
		document.addEventListener("pointerdown", end, true);
		return end;
	}, [on, back]);
	if (!there) return null;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "pointer-events-none sticky bottom-4 z-10 col-start-1 row-start-2 row-end-4 mt-3 self-end justify-self-start @max-[520px]/data:col-span-full @max-[520px]/data:justify-self-center",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref: el,
			onFocus: () => void (lent.current = true),
			onBlur: (event) => void (lent.current = !event.relatedTarget?.closest("table")),
			inert: !on,
			"data-starting-style": folded && on ? "" : void 0,
			"data-ending-style": folded && !on ? "" : void 0,
			className: `pointer-events-auto w-max [--transform-origin:50%_100%] ${POP}`,
			children: said.current
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 953,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 952,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassDataTable as t };
