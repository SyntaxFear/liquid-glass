import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as require_react_dom } from "./index-D1FPASuO.js";
import { R as ROW_CORNERS, St as placed, Vt as useValue, g as Glyph, pt as lowerThanContent, w as LIST_ROWS } from "./glass-parts-DyUxHPok.js";
import { y as SURFACE_CARD } from "./glass-layer-Cyo_Ij7I.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { n as useGrow } from "./glass-grow-BFu8OtyA.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { a as createSortable, r as SORTABLE_CSS } from "./glass-sortable-DidWyn8f.js";
//#region src/components/liquid-glass/glass-sortable-list.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-sortable-list.tsx";
var place = ({ position, total, list }) => `${position} of ${total}${list ? ` in ${list}` : ""}`;
var ANNOUNCE = {
	help: "Space lifts it, the arrow keys move it, Space again lets it go and Escape puts it back.",
	lift: (at) => `${at.label} lifted, ${place(at)}`,
	move: place,
	drop: (at) => `${at.label} let go, ${place(at)}`,
	cancel: (at) => `${at.label} put back, ${place(at)}`
};
/** The lists with one row somewhere else. */
function moveItem(lists, { value, from, to }) {
	const item = lists[from.list]?.find((one) => one.value === value);
	if (!item) return lists;
	const rest = {
		...lists,
		[from.list]: lists[from.list].filter((one) => one !== item)
	};
	const there = rest[to.list] ?? [];
	return {
		...rest,
		[to.list]: [
			...there.slice(0, to.index),
			item,
			...there.slice(to.index)
		]
	};
}
/** The page stands still under the glass, but for the rows that make way: it takes its picture of it with this much room (px), and a new one while they move. */
var SLACK = {
	x: 80,
	y: 80,
	fixedWidth: true
};
/** A panel that gets taller or lower with its rows, over a page that stands still. */
var ROOM = {
	y: 48,
	fixedWidth: true
};
/** The glass of what opens over the page (`SURFACE_CARD`), but on a dark page it is Card's own grey with its line: black glass on a dark panel is a hole in it, and this has to stand off it. */
var GLASS = {
	...SURFACE_CARD.optics,
	borderAlpha: void 0,
	dark: void 0
};
/** The glass that goes under the row that is lifted, and the words for a screen reader. Their state is their own: no row renders while one is moved. */
function SortableExtras({ ref, help, words }) {
	const [lifted, setLifted] = (0, import_react.useState)(false);
	const [said, setSaid] = (0, import_react.useState)("");
	const pane = (0, import_react.useRef)(null);
	(0, import_react.useImperativeHandle)(ref, () => ({
		lift: (on) => on ? (0, import_react_dom.flushSync)(() => setLifted(true)) : setLifted(false),
		say: setSaid,
		pane: () => pane.current
	}), []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("style", {
			href: "glass-sortable",
			precedence: "default",
			children: SORTABLE_CSS
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 174,
			columnNumber: 7
		}, this),
		lifted && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref: pane,
			"aria-hidden": true,
			"data-glass-skip": "",
			className: "pointer-events-none fixed top-0 left-0 overflow-visible border-0 bg-transparent p-0 opacity-0",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
				...SURFACE_CARD,
				optics: GLASS,
				slack: SLACK,
				className: "size-full rounded-[inherit]",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-0 -z-[3] rounded-[inherit] shadow-[0_12px_32px_rgb(0_0_0/0.18)]" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 181,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 179,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 178,
			columnNumber: 9
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			id: help,
			hidden: true,
			children: words
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 185,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-live": "assertive",
			className: "sr-only",
			children: said
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 188,
			columnNumber: 7
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 173,
		columnNumber: 5
	}, this);
}
/** Tells the rows just before React changes them, and just after: only a class component is asked before. */
var Moves = class extends import_react.Component {
	getSnapshotBeforeUpdate(was) {
		if (was.of !== this.props.of) this.props.sortable.note();
		return null;
	}
	componentDidUpdate(was) {
		if (was.of !== this.props.of) this.props.sortable.settle();
	}
	render() {
		return null;
	}
};
var Group = (0, import_react.createContext)(null);
var nameOf = (el) => el?.getAttribute("aria-label") ?? el?.getAttribute("aria-labelledby")?.split(" ").map((id) => document.getElementById(id)?.textContent).join(" ");
function useShared(lists, change, { announce, tilt, onOverChange }) {
	const help = (0, import_react.useId)();
	const extras = (0, import_react.useRef)(null);
	const does = (0, import_react.useRef)(null);
	const [sortable] = (0, import_react.useState)(() => createSortable(() => does.current));
	const words = {
		...ANNOUNCE,
		...announce
	};
	const say = (what, value, { list, index }) => {
		const item = Object.values(lists).flat().find((one) => one.value === value);
		if (!item) return;
		const others = (lists[list] ?? []).filter((one) => one.value !== value).length;
		extras.current?.say(words[what]({
			label: item.label,
			position: index + 1,
			total: others + 1,
			list: Object.keys(lists).length > 1 ? nameOf(sortable.element(list)) : void 0
		}));
	};
	does.current = {
		tilt,
		pane: () => extras.current?.pane() ?? null,
		onLift: (value, at) => {
			extras.current?.lift(true);
			say("lift", value, at);
			onOverChange?.({
				value,
				from: at,
				to: at
			});
		},
		onOver: (value, to, from) => {
			say("move", value, to);
			onOverChange?.({
				value,
				from,
				to
			});
		},
		onDrop: (value, to, from) => {
			say("drop", value, to);
			onOverChange?.(null);
			if (to.list === from.list && to.index === from.index) return;
			const move = {
				value,
				from,
				to
			};
			change(moveItem(lists, move), move);
		},
		onCancel: (value, at) => {
			say("cancel", value, at);
			onOverChange?.(null);
		},
		onRest: () => extras.current?.lift(false)
	};
	return [(0, import_react.useMemo)(() => ({
		sortable,
		lists,
		help
	}), [
		sortable,
		lists,
		help
	]), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SortableExtras, {
		ref: extras,
		help,
		words: words.help
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 261,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Moves, {
		of: lists,
		sortable
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 262,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 260,
		columnNumber: 5
	}, this)];
}
/** Several lists whose rows can go from one to another: each GlassSortableList in it takes its rows by its `name`. It draws nothing itself. */
function GlassSortableGroup({ lists, defaultLists, onListsChange, children, ...rest }) {
	const [rows, setRows] = useValue(lists, defaultLists ?? {});
	const [shared, extras] = useShared(rows, (next, move) => {
		setRows(next);
		onListsChange?.(next, move);
	}, rest);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Group.Provider, {
		value: shared,
		children: [children, extras]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 280,
		columnNumber: 5
	}, this);
}
var Row = (0, import_react.createContext)({
	name: "",
	help: "",
	disabled: false
});
/** What a row is taken by, and its one tab stop: a grip, 40 px wide and as tall as the row. For a row you draw yourself, with `handle="own"`. */
function GlassSortableHandle({ children, className = "", ...rest }) {
	const { name, help, disabled } = (0, import_react.useContext)(Row);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
		variant: "bare",
		iconOnly: true,
		"data-drawer-no-drag": "",
		"data-carousel-no-drag": "",
		"data-sortable-handle": "",
		"aria-label": name,
		"aria-describedby": help,
		disabled,
		className: `h-auto! min-h-6 w-10! cursor-grab! self-stretch rounded-[inherit]! before:hidden! [-webkit-touch-callout:none] focus-visible:-outline-offset-2! disabled:cursor-not-allowed! disabled:opacity-100! in-data-lifted:cursor-grabbing! in-data-lifted:opacity-100 ${className}`,
		...rest,
		children: children ?? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "grip" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 314,
			columnNumber: 20
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 302,
		columnNumber: 5
	}, this);
}
/** A row whose words may wrap, or that is yours to draw: no lower than the others. */
var LOW = {
	sm: "min-h-8",
	md: "min-h-10",
	lg: "min-h-12"
};
var LAYOUT = {
	vertical: "flex flex-col",
	horizontal: "flex",
	grid: "grid"
};
var COLUMNS = "grid-cols-[repeat(auto-fill,minmax(7rem,1fr))]";
var has = (what, className) => new RegExp(`(^|[\\s:])!?(${what})`).test(className);
function SortableRows({ shared, name = "", items, layout = "vertical", handle = layout === "vertical" ? "end" : false, renderItem, size = "md", variant = "panel", empty = "Nothing here", disabled = false, handleLabel = "Move", className = "", listClassName = "", itemClassName = "", onPointerDown, onClick, children, ...rest }) {
	const { sortable, help } = shared;
	const root = (0, import_react.useRef)(null);
	const list = (0, import_react.useRef)(null);
	const how = (0, import_react.useRef)({ layout });
	(0, import_react.useLayoutEffect)(() => sortable.join(name, list.current, () => how.current), [sortable, name]);
	(0, import_react.useLayoutEffect)(() => {
		if (disabled) sortable.check();
	}, [sortable, disabled]);
	const panel = variant === "panel";
	const tall = lowerThanContent(className);
	const grows = panel && !!name && !tall;
	useGrow(root, list, grows);
	how.current = {
		layout,
		handle: !!handle,
		disabled,
		edge: () => grows ? null : root.current
	};
	const s = LIST_ROWS[size];
	const row = (item, index) => {
		const off = disabled || !!item.disabled;
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
			"data-sortable-row": item.value,
			"data-disabled": item.disabled ? "" : void 0,
			className: `relative min-w-0 shrink-0 data-sortable-room:bg-current/5 ${has("rounded-", itemClassName) ? (itemClassName.match(/(^|\s)!?rounded-\S+/g) ?? []).join(" ") : ROW_CORNERS}`,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Row.Provider, {
				value: {
					name: `${handleLabel} ${item.label}`,
					help,
					disabled: off
				},
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: `relative flex items-center transition-[background-color,border-color,box-shadow] duration-150 data-lifted:border-transparent! data-lifted:bg-transparent! data-lifted:shadow-none! data-lifted:ring-0! ${has("rounded-", itemClassName) ? "" : ROW_CORNERS} ${renderItem ? "h-full" : `font-medium whitespace-nowrap [&_svg]:shrink-0 ${s.row} ${item.description ? s.two : s.one} ${handle === "end" ? "pe-0!" : handle === "start" ? "ps-0!" : ""}`} ${off ? "opacity-40" : "has-[>[data-sortable-handle]:disabled]:opacity-40"} ${handle || off ? "" : "cursor-grab select-none [-webkit-touch-callout:none] data-lifted:cursor-grabbing"} ${handle || off || has("bg-", itemClassName) ? "" : "hover:bg-current/10"} ${itemClassName}`,
					"data-glass-item": handle || off ? void 0 : "",
					children: [
						handle === "start" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSortableHandle, {}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 372,
							columnNumber: 36
						}, this),
						renderItem ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "min-w-0 flex-1 self-stretch rounded-[inherit]",
							children: renderItem(item, index)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 374,
							columnNumber: 15
						}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
							item.icon,
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "min-w-0",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "block truncate",
									children: item.label
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 379,
									columnNumber: 19
								}, this), item.description && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: `block truncate font-normal opacity-70 ${s.second}`,
									children: item.description
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 380,
									columnNumber: 40
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 378,
								columnNumber: 17
							}, this),
							item.trailing !== void 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: `ms-auto flex shrink-0 items-center ps-2 font-normal tabular-nums opacity-70 ${s.second}`,
								children: item.trailing
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 382,
								columnNumber: 49
							}, this)
						] }, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 376,
							columnNumber: 15
						}, this),
						handle === "end" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSortableHandle, { className: renderItem || item.trailing !== void 0 ? "" : "ms-auto" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 385,
							columnNumber: 34
						}, this),
						!handle && !off && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSortableHandle, {
							className: "pointer-events-none absolute! inset-0 w-auto!",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 389,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 388,
							columnNumber: 15
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 368,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 367,
				columnNumber: 9
			}, this)
		}, item.value, false, {
			fileName: _jsxFileName,
			lineNumber: 366,
			columnNumber: 7
		}, this);
	};
	const Ground = panel ? GlassPanel : "div";
	const width = placed(className);
	const gap = panel ? layout === "vertical" ? "" : "gap-1.5" : "gap-2";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Ground, {
		ref: root,
		...panel ? { slack: ROOM } : {},
		"data-disabled": disabled ? "" : void 0,
		className: `not-prose flex min-w-0 flex-col ${width} ${panel ? name && !tall ? "overflow-clip" : "" : "relative"} ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
				ref: list,
				role: "list",
				onPointerDown: (event) => {
					onPointerDown?.(event);
					sortable.press(name, event);
				},
				onClick: (event) => {
					onClick?.(event);
					sortable.click(name, event);
				},
				className: `peer relative ${LAYOUT[layout]} ${has("gap-", listClassName) ? "" : gap} ${layout === "grid" && !has("grid-cols-", listClassName) ? COLUMNS : ""} ${panel ? `box-content rounded-[inherit] scroll-p-1.5 ${has("p-", listClassName) ? "" : "p-1.5"}` : ""} ${LOW[size]} ${layout === "horizontal" ? `overflow-x-auto overscroll-x-contain ${NO_BARS}` : ""} ${tall ? `${items.length ? "min-h-0!" : ""} flex-1 ${layout === "horizontal" ? "" : `overflow-y-auto ${NO_BARS}`}` : "shrink-0"} ${listClassName}`,
				...rest,
				children: items.map(row)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 404,
				columnNumber: 7
			}, this),
			(tall || layout === "horizontal") && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, { axis: layout === "horizontal" ? "x" : "y" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 420,
				columnNumber: 45
			}, this),
			!items.length && !!empty && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: `invisible h-0 overflow-clip px-4 text-sm ${typeof empty === "string" ? "" : "w-40 max-w-full"}`,
				children: typeof empty === "string" ? empty : null
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 423,
				columnNumber: 9
			}, this),
			!items.length && !!empty && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "pointer-events-none absolute inset-0 grid place-items-center text-center text-sm transition-opacity duration-150 peer-has-[>[data-sortable-room]]:opacity-0",
				children: typeof empty === "string" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: `px-4 text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`,
					children: empty
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 430,
					columnNumber: 40
				}, this) : empty
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 429,
				columnNumber: 9
			}, this),
			children
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 403,
		columnNumber: 5
	}, this);
}
/** A list that stands alone: a group of one. */
function SortableAlone({ items, defaultItems, onItemsChange, announce, tilt, name: _, ...rest }) {
	const [rows, setRows] = useValue(items, defaultItems ?? []);
	const [shared, extras] = useShared((0, import_react.useMemo)(() => ({ "": rows }), [rows]), (next, move) => {
		setRows(next[""]);
		onItemsChange?.(next[""], move);
	}, {
		announce,
		tilt
	});
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SortableRows, {
		...rest,
		shared,
		items: rows,
		children: extras
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 451,
		columnNumber: 5
	}, this);
}
function GlassSortableList(props) {
	const group = (0, import_react.useContext)(Group);
	if (!group || props.name === void 0) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SortableAlone, { ...props }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 459,
		columnNumber: 50
	}, this);
	const { items: _, defaultItems, onItemsChange, announce, tilt, ...rest } = props;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SortableRows, {
		...rest,
		shared: group,
		items: group.lists[props.name] ?? []
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 461,
		columnNumber: 10
	}, this);
}
//#endregion
export { SLACK as a, GlassSortableList as i, GlassSortableGroup as n, GlassSortableHandle as r, GLASS as t };
