import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { Q as fills, p as FROST_STUCK } from "./glass-parts-DyUxHPok.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
//#region src/components/liquid-glass/glass-table.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-table.tsx";
/**
* A row's height, and the room over and under what is in it: a control of 28, 32 or 40 px fits
* without making the row taller (the hairline is the last px), and text alone has more (`words`).
*/
var DENSITY = {
	compact: {
		row: "h-9 in-data-[glass-table-wide]:[:last-child>:last-child>&]:h-10",
		room: "py-[3px] in-data-[glass-table-wide]:[:last-child>:last-child>&]:pb-[8px]",
		words: "py-1.5 in-data-[glass-table-wide]:[:last-child>:last-child>&]:pb-[11px]"
	},
	default: {
		row: "h-11",
		room: "py-[5px]",
		words: "py-2.5"
	},
	relaxed: {
		row: "h-13",
		room: "py-[5px]",
		words: "py-3.5"
	}
};
/** The panel's own edge ends the last row. */
var LAST = "[:last-child>:last-child>&]:border-b-0 [:last-child>:last-child>&]:[--glass-table-line:0px] [:last-child>:last-child>&]:[--glass-table-past:0px] [:last-child>:last-child>&]:[--glass-table-start:0px] [:last-child>:last-child>&]:[--glass-table-foot:var(--glass-table-corner)]";
/** How wide the fade is at a side that has more to show (px). It opens with the first px of the scroll. */
var FADE = 32;
/**
* The first cell of a row while it stays. Its frost (FROST_STUCK's, as a class of its `after:`) lies under its
* words and is there only once others are under it. (One for each cell and not one for the column: a row that
* slides or folds takes its own along.) In it is a hairline at the column's edge, for a border would break the
* rows' lines at rest; the row's own hairline (`--glass-table-line`, 0 in the last row) and as much of its wash as
* it covers lie on it again: gradient-ok, flat colours. It reaches 16 px past the cell and is cut back to it,
* because a frost is thin at its own edges and what is under it shows there. In the table's corners (the
* header's cell, `data-glass-table-corner`, and the last row's) it ends with the cell and is round itself, and the
* cell cuts it: Chromium cuts a frost neither by round corners around it nor by the round ones of a `clip-path`.
*/
var PINNED = "first:sticky first:start-0 first:z-2 first:after:pointer-events-none first:after:absolute first:after:-z-1 first:after:invisible first:after:bg-no-repeat first:after:top-[calc(-1*var(--glass-table-top,16px))] first:after:end-[-16px] first:after:start-[calc(-1*var(--glass-table-start,16px))] first:after:bottom-[calc(-1*var(--glass-table-past,16px)-var(--glass-table-line,1px))] first:after:[clip-path:inset(var(--glass-table-top,16px)_16px_var(--glass-table-past,16px)_var(--glass-table-start,16px))] first:after:rounded-ss-[var(--glass-table-head,0px)] first:after:rounded-es-[var(--glass-table-foot,0px)] first:after:[background-image:linear-gradient(0deg,color-mix(in_srgb,currentColor_var(--glass-table-edge,15%),transparent)_0_100%),linear-gradient(0deg,color-mix(in_srgb,currentColor_var(--glass-table-edge,15%),transparent)_0_100%),linear-gradient(0deg,color-mix(in_srgb,var(--glass-table-wash)_var(--cover),transparent)_0_100%)] first:after:[background-size:1px_100%,100%_var(--glass-table-line,1px),auto] first:after:[background-position:calc(100%-16px)_0,0_calc(100%-var(--glass-table-past,16px)),0_0] first:after:[--ground:#f7f7f9] first:after:[--cover:100%] first:after:bg-[color-mix(in_srgb,var(--glass-table-ground,var(--ground))_var(--cover),transparent)] first:after:backdrop-blur-[10.25px] first:in-data-[glass-table-side]:after:visible first:in-data-[glass-ready]:after:[--cover:35%] rtl:first:after:[clip-path:inset(var(--glass-table-top,16px)_var(--glass-table-start,16px)_var(--glass-table-past,16px)_16px)] rtl:first:after:[background-position:16px_0,0_calc(100%-var(--glass-table-past,16px)),0_0] first:in-data-[glass-table-corner]:overflow-clip first:in-data-[glass-table-corner]:after:[clip-path:none]! [:last-child>:last-child>&]:first:overflow-clip [:last-child>:last-child>&]:first:after:[clip-path:none]! dark:first:after:[--ground:#08090a] [[data-glass-tone=light]_&]:first:after:[--ground:#f7f7f9] [[data-glass-tone=dark]_&]:first:after:[--ground:#08090a]";
/**
* A frost that ends at the edge is thin there: in the corners a second one, blur alone, lies under it, and what
* goes by does not show at the edge either. (Only while the column stays, which a row as a card never does: its
* label is a `before:` too.)
*/
var TWICE = "first:in-data-[glass-table-corner]:in-data-[glass-table-side]:before:pointer-events-none first:in-data-[glass-table-corner]:in-data-[glass-table-side]:before:absolute first:in-data-[glass-table-corner]:in-data-[glass-table-side]:before:-z-1 first:in-data-[glass-table-corner]:in-data-[glass-table-side]:before:top-[calc(-1*var(--glass-table-top,16px))] first:in-data-[glass-table-corner]:in-data-[glass-table-side]:before:end-[-16px] first:in-data-[glass-table-corner]:in-data-[glass-table-side]:before:start-0 first:in-data-[glass-table-corner]:in-data-[glass-table-side]:before:bottom-[calc(-1*var(--glass-table-past,16px))] first:in-data-[glass-table-corner]:in-data-[glass-table-side]:before:rounded-ss-[var(--glass-table-head,0px)] first:in-data-[glass-table-corner]:in-data-[glass-table-side]:before:rounded-es-[var(--glass-table-foot,0px)] first:in-data-[glass-table-corner]:in-data-[glass-table-side]:before:backdrop-blur-[10.25px] first:in-data-[glass-table-corner]:in-data-[glass-table-side]:before:content-[''] [:last-child>:last-child>&]:first:in-data-[glass-table-side]:before:pointer-events-none [:last-child>:last-child>&]:first:in-data-[glass-table-side]:before:absolute [:last-child>:last-child>&]:first:in-data-[glass-table-side]:before:-z-1 [:last-child>:last-child>&]:first:in-data-[glass-table-side]:before:top-[calc(-1*var(--glass-table-top,16px))] [:last-child>:last-child>&]:first:in-data-[glass-table-side]:before:end-[-16px] [:last-child>:last-child>&]:first:in-data-[glass-table-side]:before:start-0 [:last-child>:last-child>&]:first:in-data-[glass-table-side]:before:bottom-[calc(-1*var(--glass-table-past,16px))] [:last-child>:last-child>&]:first:in-data-[glass-table-side]:before:rounded-ss-[var(--glass-table-head,0px)] [:last-child>:last-child>&]:first:in-data-[glass-table-side]:before:rounded-es-[var(--glass-table-foot,0px)] [:last-child>:last-child>&]:first:in-data-[glass-table-side]:before:backdrop-blur-[10.25px] [:last-child>:last-child>&]:first:in-data-[glass-table-side]:before:content-['']";
/** The header while it stands in the table's corner. (Its cell cuts the frost above its own hairline.) */
var IN_CORNER = "in-data-[glass-table-corner]:[--glass-table-top:0px] in-data-[glass-table-corner]:[--glass-table-start:0px] in-data-[glass-table-corner]:[--glass-table-line:0px] in-data-[glass-table-corner]:[--glass-table-head:var(--glass-table-corner)]";
/**
* The first column stays only while it leaves the others room to be read in: from more than two thirds of the
* table's box on it goes along with them. Once it goes along it stays again only from a little less, so that a hand
* on an edge does not turn it on and off. (It still sticks, to nothing sideways: a header's cell stays at the top.)
*/
var PINS = {
	until: 2 / 3,
	again: .62
};
var LOOSE = "first:in-data-[glass-table-loose]:start-auto";
/** (Glass near the table does not picture that cell: its picture would show it past the table's edge too, once it has scrolled out there.) */
var unseen = (cell) => {
	if (cell?.cellIndex === 0) cell.setAttribute("data-glass-skip", "");
};
var STACK = {
	room: "@max-[520px]/table:w-full @max-[520px]/table:grid-cols-[minmax(0,1fr)] @max-[520px]/table:p-2",
	block: "@max-[520px]/table:block",
	header: "@max-[520px]/table:sr-only",
	section: "@max-[520px]/table:flex @max-[520px]/table:flex-col @max-[520px]/table:gap-2 @max-[520px]/table:[:is(tbody,tfoot)+&]:mt-2",
	row: "@max-[520px]/table:block @max-[520px]/table:rounded-[12px] @max-[520px]/table:px-3 @max-[520px]/table:py-1.5 @max-[520px]/table:not-data-selected:[--glass-table-wash:color-mix(in_srgb,currentColor_5%,transparent)]",
	cell: "@max-[520px]/table:after:hidden! @max-[520px]/table:static! @max-[520px]/table:flex @max-[520px]/table:h-auto @max-[520px]/table:min-h-9 @max-[520px]/table:items-center @max-[520px]/table:gap-4 @max-[520px]/table:px-0! @max-[520px]/table:py-1.5! @max-[520px]/table:whitespace-normal @max-[520px]/table:wrap-anywhere @max-[520px]/table:first:font-semibold @max-[520px]/table:last:border-b-0 @max-[520px]/table:not-last:border-b!",
	label: "@max-[520px]/table:justify-between @max-[520px]/table:text-end! @max-[520px]/table:before:shrink-0 @max-[520px]/table:before:text-start @max-[520px]/table:before:text-[13px] @max-[520px]/table:before:font-normal @max-[520px]/table:before:whitespace-nowrap @max-[520px]/table:before:text-current/70 @max-[520px]/table:before:content-[attr(data-label)]"
};
/** Words that step back, in a colour and not by an opacity, which would dim a control among them too. */
var QUIET_WORDS = "text-current/70";
/** The frost over a side with more to show, with corners of its own (see PINNED). */
var SIDE = `pointer-events-none absolute inset-y-0 z-7 w-8 opacity-0 ${FROST_STUCK}`;
var Table = (0, import_react.createContext)({
	density: "default",
	stickyHeader: false,
	stickyColumn: false,
	stack: false,
	caption: ""
});
function GlassTable({ density = "default", variant = "panel", stickyHeader = false, stickyColumn = false, stack = false, className = "", children, ...rest }) {
	const fade = (0, import_react.useRef)(null);
	const box = (0, import_react.useRef)(null);
	const frost = (0, import_react.useRef)(null);
	const starts = (0, import_react.useRef)(null);
	const ends = (0, import_react.useRef)(null);
	const caption = (0, import_react.useId)();
	const shape = (0, import_react.useMemo)(() => ({
		density,
		stickyHeader,
		stickyColumn,
		stack,
		caption
	}), [
		density,
		stickyHeader,
		stickyColumn,
		stack,
		caption
	]);
	const [scrolls, setScrolls] = (0, import_react.useState)(false);
	const [named, setNamed] = (0, import_react.useState)("");
	const stays = stickyHeader || stickyColumn;
	(0, import_react.useLayoutEffect)(() => {
		const el = box.current;
		const around = fade.current;
		const table = el?.querySelector("table");
		if (!el || !around || !table) return;
		let far = 0;
		let way = 1;
		let bars = [0, 0];
		let mask = "";
		let side = false;
		let pins = stickyColumn;
		let cornered = false;
		let round = 0;
		/** The pinned cells that are gone under the header, where their own frosts would stick out of its round corner: they begin below that. */
		let gone = [];
		const under = (on) => {
			const next = [];
			if (on) {
				const { rows } = table;
				const from = el.scrollTop;
				let a = table.tHead?.rows.length ?? 0;
				for (let b = rows.length; a < b;) {
					const m = a + b >> 1;
					if (rows[m].offsetTop + rows[m].offsetHeight > from) b = m;
					else a = m + 1;
				}
				for (; a < rows.length && rows[a].offsetTop < from + round; a++) {
					const cell = rows[a].cells[0];
					cell?.style.setProperty("--glass-table-top", `${rows[a].offsetTop - from - round}px`);
					if (cell) next.push(cell);
				}
			}
			for (const cell of gone) if (!next.includes(cell)) cell.style.removeProperty("--glass-table-top");
			gone = next;
		};
		const onScroll = () => {
			const from = Math.min(far, Math.max(0, el.scrollLeft * way));
			const now = pins && from > 0;
			if (now !== side) el.toggleAttribute("data-glass-table-side", side = now);
			const top = table.tHead?.offsetTop ?? 0;
			if (frost.current) frost.current.style.visibility = el.scrollTop > top ? "visible" : "hidden";
			const corner = !top || stickyHeader && el.scrollTop > top;
			if (corner !== cornered) table.tHead?.toggleAttribute("data-glass-table-corner", corner);
			cornered = corner;
			under(now && !!frost.current && el.scrollTop > top);
			const start = pins ? 0 : Math.min(FADE, from);
			const end = Math.min(FADE, far - from);
			if (starts.current) starts.current.style.opacity = `${start / FADE}`;
			if (ends.current) ends.current.style.opacity = `${end / FADE}`;
			const [left, right] = way > 0 ? [start, end] : [end, start];
			const at = el.offsetWidth - bars[1];
			const next = stays || left + right < 1 ? "" : `linear-gradient(to right, #000 ${bars[0]}px, transparent ${bars[0]}px, #000 ${bars[0] + left}px, #000 ${at - right}px, transparent ${at}px, #000 ${at}px)`;
			if (next !== mask) around.style.maskImage = mask = next;
		};
		const measure = () => {
			way = getComputedStyle(el).direction === "rtl" ? -1 : 1;
			far = el.scrollWidth - el.clientWidth;
			if (far < 2) far = 0;
			el.toggleAttribute("data-glass-table-wide", far > 0);
			if (stickyColumn) {
				pins = ([...table.rows].find((row) => row.cells[0]?.colSpan === 1)?.cells[0].offsetWidth ?? 0) <= el.clientWidth * (pins ? PINS.until : PINS.again);
				el.toggleAttribute("data-glass-table-loose", !pins);
			}
			bars = [el.clientLeft, el.offsetWidth - el.clientWidth - el.clientLeft];
			const [before, after] = way > 0 ? bars : [bars[1], bars[0]];
			if (starts.current) starts.current.style.insetInlineStart = `${before}px`;
			if (ends.current) ends.current.style.insetInlineEnd = `${after}px`;
			round = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
			if (stickyColumn) el.style.setProperty("--glass-table-corner", `${round}px`);
			if (frost.current) frost.current.style.height = `${table.tHead?.offsetHeight ?? 0}px`;
			setScrolls(far > 0 || el.scrollHeight > el.clientHeight + 1);
			setNamed(table.caption?.id ?? "");
			onScroll();
		};
		const size = new ResizeObserver(measure);
		for (const part of [
			el,
			table,
			table.tHead
		]) if (part) size.observe(part);
		el.addEventListener("scroll", onScroll, { passive: true });
		return () => {
			size.disconnect();
			el.removeEventListener("scroll", onScroll);
			around.style.maskImage = "";
			el.removeAttribute("data-glass-table-side");
			el.removeAttribute("data-glass-table-wide");
			el.removeAttribute("data-glass-table-loose");
			under(false);
		};
	}, [
		stays,
		stickyHeader,
		stickyColumn,
		variant
	]);
	const has = (what) => new RegExp(`(^|\\s)!?${what}-`).test(className);
	const name = rest["aria-labelledby"] ?? (named || void 0);
	const region = scrolls ? {
		tabIndex: 0,
		...name || rest["aria-label"] ? {
			role: "region",
			"aria-label": rest["aria-label"],
			"aria-labelledby": name
		} : {}
	} : {};
	const inside = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: fade,
		className: `relative flex min-h-0 flex-col overflow-clip rounded-[inherit] ${variant === "panel" ? "border border-transparent" : ""}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: box,
				...region,
				className: `relative isolate min-h-0 overflow-auto overscroll-x-contain rounded-[inherit] outline-none ${NO_BARS}`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: `grid w-fit min-w-full rounded-[inherit] ${stack ? STACK.room : ""}`,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Table.Provider, {
						value: shape,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("table", {
							role: stack ? "table" : void 0,
							...rest,
							className: `w-full border-separate border-spacing-0 text-start text-sm leading-5 whitespace-nowrap outline-none [grid-area:1/1] ${stack ? STACK.block : ""}`,
							children
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 268,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 267,
						columnNumber: 11
					}, this), stickyHeader && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						ref: frost,
						"aria-hidden": true,
						"data-glass-skip": "",
						className: `pointer-events-none invisible sticky start-0 top-0 z-3 ${variant === "panel" ? "w-[calc(100cqi-2px)]" : "w-[100cqi]"} self-start overflow-clip rounded-t-[inherit] [grid-area:1/1] ${stack ? "@max-[520px]/table:hidden" : ""}`,
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-x-0 top-0 -bottom-4 rounded-t-[inherit] backdrop-blur-[10.25px]" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 276,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `absolute inset-x-0 top-0 -bottom-4 rounded-t-[inherit] [--ground:#f7f7f9] dark:[--ground:#08090a] [[data-glass-tone=light]_&]:[--ground:#f7f7f9] [[data-glass-tone=dark]_&]:[--ground:#08090a] [--cover:100%] in-data-[glass-ready]:[--cover:35%] bg-[color-mix(in_srgb,var(--glass-table-ground,var(--ground))_var(--cover),transparent)] backdrop-blur-[10.25px]` }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 277,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 274,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 266,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 264,
				columnNumber: 7
			}, this),
			stays && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				ref: starts,
				"aria-hidden": true,
				"data-glass-skip": "",
				className: `${SIDE} start-0 rounded-s-[inherit] [mask-image:linear-gradient(to_left,transparent,#000)] rtl:[mask-image:linear-gradient(to_right,transparent,#000)]`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 283,
				columnNumber: 17
			}, this),
			stays && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				ref: ends,
				"aria-hidden": true,
				"data-glass-skip": "",
				className: `${SIDE} end-0 rounded-e-[inherit] [mask-image:linear-gradient(to_right,transparent,#000)] rtl:[mask-image:linear-gradient(to_left,transparent,#000)]`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 284,
				columnNumber: 17
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 263,
		columnNumber: 5
	}, this);
	const bars = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {
		of: box,
		className: "z-8!"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 290,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {
		of: box,
		axis: "x",
		className: "z-8!"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 291,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 289,
		columnNumber: 5
	}, this);
	const look = "relative flex min-h-0 flex-1 flex-col rounded-[inherit] has-[>*>:focus-visible]:after:pointer-events-none has-[>*>:focus-visible]:after:absolute has-[>*>:focus-visible]:after:inset-px has-[>*>:focus-visible]:after:z-8 has-[>*>:focus-visible]:after:rounded-[inherit] has-[>*>:focus-visible]:after:outline-2 has-[>*>:focus-visible]:after:-outline-offset-2 has-[>*>:focus-visible]:after:outline-solid has-[>*>:focus-visible]:after:outline-[#3291FF] has-[>*>:focus-visible]:after:content-['']";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `@container/table flex min-w-0 flex-col ${fills(className)} ${has("rounded") ? "" : variant === "panel" ? "rounded-[20px]" : "rounded-[inherit]"} ${className}`,
		children: variant === "panel" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
			className: look,
			children: [inside, bars]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 298,
			columnNumber: 30
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: look,
			children: [inside, bars]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 298,
			columnNumber: 89
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 297,
		columnNumber: 5
	}, this);
}
/** What the table shows, in a line over it; it is the table's name too. (`caption-bottom` puts it under.) */
function GlassTableCaption({ children, className = "", ...rest }) {
	const { stack, caption } = (0, import_react.useContext)(Table);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("caption", {
		id: caption,
		className: `text-start whitespace-normal ${QUIET_WORDS} ${stack ? STACK.block : ""} ${className}`,
		...rest,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"data-glass-skip": "",
			className: `sticky start-0 block w-fit max-w-[100cqi] px-4 pt-3.5 pb-2.5 text-pretty ${stack ? "@max-[520px]/table:px-3 @max-[520px]/table:pt-1.5" : ""}`,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 309,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 307,
		columnNumber: 5
	}, this);
}
/** The names of the columns: one GlassTableRow of GlassTableHead. */
function GlassTableHeader({ className = "", ...rest }) {
	const { stack } = (0, import_react.useContext)(Table);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("thead", {
		role: stack ? "rowgroup" : void 0,
		className: `${stack ? STACK.header : ""} ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 317,
		columnNumber: 10
	}, this);
}
/** The rows. */
function GlassTableBody({ className = "", ...rest }) {
	const { stack } = (0, import_react.useContext)(Table);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("tbody", {
		role: stack ? "rowgroup" : void 0,
		className: `${stack ? STACK.section : ""} ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 323,
		columnNumber: 10
	}, this);
}
/** Totals: the last row, a little heavier. */
function GlassTableFooter({ className = "", ...rest }) {
	const { stack } = (0, import_react.useContext)(Table);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("tfoot", {
		role: stack ? "rowgroup" : void 0,
		className: `font-semibold ${stack ? STACK.section : ""} ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 329,
		columnNumber: 10
	}, this);
}
function GlassTableRow({ selected, className = "", ...rest }) {
	const { stack } = (0, import_react.useContext)(Table);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("tr", {
		role: stack ? "row" : void 0,
		"aria-selected": selected,
		"data-selected": selected ? "" : void 0,
		className: `bg-(--glass-table-wash) data-selected:forced-colors:outline-2 data-selected:forced-colors:outline-solid data-selected:forced-colors:-outline-offset-2 data-selected:forced-colors:outline-[Highlight] hover:transition-[background-color] hover:duration-150 [--glass-table-wash:transparent] data-selected:[--glass-table-wash:color-mix(in_srgb,currentColor_10%,transparent)] ${stack ? STACK.row : ""} [tbody>&]:not-data-selected:hover:[--glass-table-wash:color-mix(in_srgb,currentColor_10%,transparent)] [tbody>&]:data-selected:hover:[--glass-table-wash:color-mix(in_srgb,currentColor_15%,transparent)] ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 335,
		columnNumber: 5
	}, this);
}
/** The name of a column. (`scope="row"` in a row of the body, where the first cell names the row.) */
function GlassTableHead({ numeric = false, scope = "col", className = "", ...rest }) {
	const { density, stickyHeader, stickyColumn, stack } = (0, import_react.useContext)(Table);
	const column = scope === "col";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("th", {
		ref: stickyColumn && !column ? unseen : void 0,
		role: stack ? column ? "columnheader" : "rowheader" : void 0,
		scope,
		className: `border-b px-3 first:ps-4 last:pe-4 ${DENSITY[density].row} ${column ? `border-current/21 [--glass-table-edge:21%] ${stickyColumn ? IN_CORNER : ""} text-[13px] font-medium ${QUIET_WORDS}` : `border-current/15 font-medium ${DENSITY[density].room} ${LAST}`} ${numeric ? "text-end tabular-nums" : "text-start"} ${stickyColumn ? `${PINNED} ${LOOSE} ${TWICE}` : ""} ${column && stickyHeader ? "sticky top-0 z-4 first:z-5" : ""} ${stack && !column ? STACK.cell : ""} ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 352,
		columnNumber: 5
	}, this);
}
function GlassTableCell({ numeric = false, label, className = "", ...rest }) {
	const { density, stickyColumn, stack } = (0, import_react.useContext)(Table);
	const words = typeof rest.children === "string" || typeof rest.children === "number";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("td", {
		ref: stickyColumn ? unseen : void 0,
		role: stack ? "cell" : void 0,
		"data-label": label,
		className: `border-b px-3 first:ps-4 last:pe-4 border-current/15 ${LAST} ${DENSITY[density].row} ${DENSITY[density][words ? "words" : "room"]} ${numeric ? "text-end tabular-nums" : ""} ${stickyColumn ? `${PINNED} ${LOOSE} ${TWICE}` : ""} ${stack ? `${STACK.cell} ${label ? STACK.label : ""}` : ""} ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 366,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassTableFooter as a, GlassTableRow as c, GlassTableCell as i, GlassTableBody as n, GlassTableHead as o, GlassTableCaption as r, GlassTableHeader as s, GlassTable as t };
