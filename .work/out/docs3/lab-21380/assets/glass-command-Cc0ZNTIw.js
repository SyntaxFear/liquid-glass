import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as isComposing } from "./events-CO15QhpM.js";
import { a as CommandInput, c as createCommandController, i as CommandGroupLabel, l as fuzzyScore, n as CommandEmpty, o as CommandItem, r as CommandGroup, s as CommandList, t as Command } from "./command-K-ylY2dr.js";
import { t as useAsyncOptions } from "./async-options-D4sPrNmS.js";
import { c as matchRanges } from "./typeahead-Beddo79X.js";
import { n as shortcuts } from "./shortcuts-CwaLSYDH.js";
import { L as ROW, Rt as useOpenAlong, Vt as useValue, bt as ownWidth, g as Glyph, h as GROUP_LABEL, ht as noWider, it as heedlessClick, rt as heedless, x as KEEPS_FOCUS } from "./glass-parts-DyUxHPok.js";
import { l as followGlass } from "./glass-layer-Cyo_Ij7I.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { n as useGrow } from "./glass-grow-BFu8OtyA.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { t as useShortcut } from "./shortcuts-CptE15JN.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { a as DialogContent, n as Dialog, r as DialogBackdrop } from "./glass-gutter-CabS3MNF.js";
import { f as useOpener, l as PANE_GLASS, p as usePaneGlass, u as PANE_SHADOW } from "./glass-dialog-BFibqQsu.js";
import { n as GlassSpinner } from "./glass-spinner-CrhSBxxL.js";
import { t as matched } from "./glass-matched-CeLy0Zsz.js";
import { t as GlassKbd } from "./glass-kbd-BgZvBAUZ.js";
//#region src/components/liquid-glass/glass-command.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-command.tsx";
var NONE = [];
/** Commands as UI SDK's list takes them, pages and all: those of one group, next to each other, under its name. `found` are the last of the page at the end of `path`. */
function toData(level, path, found) {
	const entries = [];
	const add = (row) => {
		const last = entries.at(-1);
		if (!row.group) entries.push(row);
		else if (last && "type" in last && last.label === row.group) last.items.push(row);
		else entries.push({
			type: "group",
			label: row.group,
			items: [row]
		});
	};
	for (const item of level) {
		const inside = path?.[0] === item.value ? path.slice(1) : null;
		add({
			...item,
			items: item.items || item.loadItems ? toData(item.items ?? NONE, inside, found) : void 0
		});
	}
	if (path?.length === 0) {
		for (const row of found) if (!level.some((item) => item.value === row.value)) add(row);
	}
	return entries;
}
/** The command of a value, on whatever page it is, and the pages on the way to it. */
function find(level, value, path = NONE) {
	for (const item of level) {
		const found = item.value === value ? {
			item,
			path
		} : item.items && find(item.items, value, [...path, item.value]);
		if (found) return found;
	}
	return null;
}
/** Every command that has a shortcut, on every page. */
var withShortcut = (level) => level.flatMap((item) => [...item.shortcut && !item.disabled ? [item] : NONE, ...withShortcut(item.items ?? NONE)]);
/** How well a command answers what is typed. Its name may match by letters with others between them; its other words only as they are written, or a long line would match anything. */
function score({ label, description, group, keywords = NONE, fetched }, query) {
	if (fetched) return .01;
	const others = [
		description,
		group,
		...keywords
	].some((text) => text && matchRanges(text, query, "contains").length);
	return Math.max(fuzzyScore(label, query), others ? .5 : 0);
}
/** Runs a command: its own `onSelect`, then yours. */
function perform(item, onAction) {
	const waits = [item.onSelect?.(), onAction?.(item)].filter((result) => result instanceof Promise);
	if (!waits.length) return void 0;
	const work = Promise.all(waits);
	work.then();
	return work;
}
/** How far a page comes from and goes to (px), and for how long: the kit's 250 ms in, 150 out. */
var SLIDE = {
	px: 32,
	in: 250,
	out: 150,
	ease: "cubic-bezier(0.2,0.8,0.2,1)",
	leave: "cubic-bezier(0.23,1,0.32,1)"
};
/**
* A page that opens slides in from the end as the last one leaves towards the start, and the other way
* round for one that goes back. The list belongs to the page that opens at once: what leaves is a
* picture of it, taken before (`leave`).
*/
function useSlide(pages) {
	const view = (0, import_react.useRef)(null);
	const left = (0, import_react.useRef)(null);
	const leave = () => {
		const el = view.current;
		if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const picture = el.cloneNode(true);
		for (const part of [picture, ...picture.querySelectorAll("*")]) for (const name of [
			"id",
			"role",
			"aria-live"
		]) part.removeAttribute(name);
		picture.inert = true;
		left.current = {
			picture,
			scroll: el.firstElementChild?.scrollTop ?? 0,
			depth: pages.length
		};
	};
	(0, import_react.useLayoutEffect)(() => {
		const from = left.current;
		const el = view.current;
		left.current = null;
		if (!from || !el || from.depth === pages.length) return;
		const way = (pages.length > from.depth ? 1 : -1) * (getComputedStyle(el).direction === "rtl" ? -1 : 1) * SLIDE.px;
		const { picture } = from;
		Object.assign(picture.style, {
			position: "absolute",
			insetInline: "0",
			top: "0"
		});
		el.after(picture);
		if (picture.firstElementChild) picture.firstElementChild.scrollTop = from.scroll;
		const out = picture.animate({
			opacity: [1, 0],
			translate: ["0px", `${-way}px`]
		}, {
			duration: SLIDE.out,
			easing: SLIDE.leave,
			fill: "forwards"
		});
		out.onfinish = out.oncancel = () => picture.remove();
		el.animate({
			opacity: [0, 1],
			translate: [`${way}px`, "0px"]
		}, {
			duration: SLIDE.in,
			easing: SLIDE.ease
		});
		return () => out.cancel();
	}, [pages]);
	return {
		view,
		leave
	};
}
/** A key and what it does, in the line under the list. */
var Hint = ({ keys, children }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
	className: "flex h-10 items-center gap-1.5",
	children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		className: "flex gap-[3px]",
		children: keys.map((key) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassKbd, {
			keys: key,
			size: "sm"
		}, key, false, {
			fileName: _jsxFileName,
			lineNumber: 256,
			columnNumber: 9
		}, void 0))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 254,
		columnNumber: 5
	}, void 0), children]
}, void 0, true, {
	fileName: _jsxFileName,
	lineNumber: 253,
	columnNumber: 3
}, void 0);
/** What stands on the pane, in the page or over it. `onDone`: a command has run, and the pane it stands on may go. */
function Inside({ items = NONE, loadItems, recent = NONE, recentLabel = "Recent", onAction, label = "Commands", placeholder = "Search commands", query: ownQuery, defaultQuery = "", onQueryChange, pages: ownPages, defaultPages = NONE, onPagesChange, empty = "No results", loadingLabel = "Loading", errorLabel = "Could not load", retryLabel = "Retry", footer, keyLabels, controller, onDone, ...rest }) {
	const [own] = (0, import_react.useState)(createCommandController);
	const control = controller ?? own;
	const [query, setQuery] = useValue(ownQuery, defaultQuery, onQueryChange);
	const [pages, setPages] = useValue(ownPages, defaultPages, onPagesChange);
	const { view, leave } = useSlide(pages);
	let page;
	let level = items;
	for (const value of pages) {
		page = level?.find((item) => item.value === value);
		level = page?.items;
	}
	const load = pages.length ? page?.loadItems : loadItems;
	const here = pages.join("\n");
	const asks = !!load && (query.trim() !== "" || !level?.length);
	const asked = `${here}\n\n${query}`;
	const loaded = useAsyncOptions(async (_, { signal }) => load ? (await load(query, signal)).map((item) => ({
		...item,
		items: void 0,
		fetched: true,
		from: here
	})) : []);
	const status = !asks ? "idle" : loaded.query === asked ? loaded.status : "loading";
	const { setQuery: ask, reload } = loaded;
	(0, import_react.useEffect)(() => {
		if (!asks) return;
		ask(asked);
		if (!query) reload();
	}, [
		asks,
		asked,
		query,
		ask,
		reload
	]);
	const found = (0, import_react.useMemo)(() => {
		const answer = asks ? loaded.items.filter((item) => item.from === here) : NONE;
		return status === "idle" ? answer : answer.filter((item) => !query.trim() || score({
			...item,
			fetched: false
		}, query) > 0);
	}, [
		asks,
		loaded.items,
		here,
		status,
		query
	]);
	const data = (0, import_react.useMemo)(() => toData(items, pages, found), [
		items,
		pages,
		found
	]);
	const first = (0, import_react.useMemo)(() => {
		const last = [...new Set(recent)].flatMap((value) => find(items, value)?.item ?? NONE);
		if (!last.length) return void 0;
		return toData([...last.map((item) => ({
			...item,
			group: recentLabel
		})), ...items.filter((item) => !last.includes(item))], null, NONE);
	}, [
		items,
		recent,
		recentLabel
	]);
	const there = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		there.current = true;
		return () => void (there.current = false);
	}, []);
	const act = (value) => {
		const item = find(items, value)?.item ?? found.find((row) => row.value === value);
		if (!item) return;
		const wait = perform(item, onAction);
		if (!wait) return onDone?.();
		return wait.then(() => {
			if (there.current) onDone?.();
		});
	};
	const host = (0, import_react.useRef)(null);
	const inside = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		host.current = inside.current?.closest("[data-glass-host]") ?? null;
	}, []);
	useGrow(host, inside);
	const tall = (0, import_react.useRef)(0);
	(0, import_react.useLayoutEffect)(() => {
		const el = view.current;
		if (!el) return;
		const waits = status === "loading" && !el.querySelector("[role=option]");
		el.style.minHeight = waits ? `${tall.current}px` : "";
		if (!waits) tall.current = el.offsetHeight;
	});
	const row = (item) => {
		const name = matched(item.label, query, "fuzzy");
		const second = item.description && matched(item.description, typeof name === "string" ? query : "");
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CommandItem, {
			value: item.value,
			label: item.label,
			disabled: item.disabled,
			shortcut: item.shortcut,
			"data-glass-item": "",
			className: `${ROW} data-[pending]:cursor-progress ${second ? "h-13!" : ""}`,
			children: ({ pending }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
				item.icon,
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "block truncate leading-5",
						children: name
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 371,
						columnNumber: 15
					}, this), second && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: `block truncate text-[13px] leading-[18px] font-normal ${typeof second === "string" ? "opacity-60" : ""}`,
						children: second
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 372,
						columnNumber: 26
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 370,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "ms-auto flex shrink-0 items-center gap-2 ps-2",
					children: pending ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSpinner, {
						size: "sm",
						label: ""
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 376,
						columnNumber: 17
					}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [item.shortcut && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"aria-hidden": true,
						className: "pointer-coarse:hidden",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassKbd, {
							keys: item.shortcut,
							size: "sm"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 382,
							columnNumber: 23
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 381,
						columnNumber: 21
					}, this), item.items && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
						name: "chevron-right",
						className: "opacity-60"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 385,
						columnNumber: 34
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 378,
						columnNumber: 17
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 374,
					columnNumber: 13
				}, this)
			] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 368,
				columnNumber: 11
			}, this)
		}, item.value, false, {
			fileName: _jsxFileName,
			lineNumber: 366,
			columnNumber: 7
		}, this);
	};
	const { move = "Move", run = "Run", back = "Back", close = "Close" } = keyLabels ?? {};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "h-full w-full overflow-clip rounded-[inherit]",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Command, {
			ref: inside,
			controller: control,
			items: data,
			emptyItems: first,
			filter: score,
			status,
			query,
			onQueryChange: setQuery,
			pages,
			onPagesChange: (next) => {
				leave();
				setPages(next);
			},
			onAction: act,
			className: "relative flex flex-col",
			...rest,
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "relative flex h-14 shrink-0 items-center",
					children: [pages.length ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
						"aria-label": `${back}: ${page?.label ?? pages.at(-1)}`,
						onClick: () => {
							control.pop();
							control.focus();
						},
						className: "ms-3 max-w-1/2 gap-1! ps-2! starting:opacity-0 motion-safe:transition-[background-color,scale,opacity,translate]! motion-safe:starting:-translate-x-2 rtl:motion-safe:starting:translate-x-2",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "chevron-left" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 428,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "truncate",
							children: (page?.label ?? pages.at(-1) ?? "").replace(/…$/, "")
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 429,
							columnNumber: 15
						}, this)]
					}, here, true, {
						fileName: _jsxFileName,
						lineNumber: 419,
						columnNumber: 13
					}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
						name: "search",
						className: "pointer-events-none absolute start-[21px] size-[18px] opacity-60"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 432,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CommandInput, {
						"aria-label": label,
						placeholder: page?.placeholder ?? placeholder,
						autoCorrect: "off",
						enterKeyHint: "go",
						onKeyDown: (event) => {
							if (event.key !== "Enter" || control.getValue() !== null || isComposing(event)) return;
							event.preventDefault();
							if (status === "error") reload();
						},
						className: `h-full min-w-0 flex-1 bg-transparent pe-5 text-base font-medium outline-none placeholder:font-normal placeholder:text-current/60 ${pages.length ? "ps-3" : "ps-12"}`
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 434,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 417,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-hidden": true,
					className: "mx-4 h-px shrink-0 bg-current/10"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 448,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "relative overflow-clip",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						ref: view,
						className: "flex flex-col",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CommandList, {
								tabIndex: -1,
								className: `max-h-[min(22rem,40dvh)] scroll-py-2 overflow-y-auto has-[[role=group]]:scroll-pt-9 outline-none not-empty:p-2 sm:max-h-[min(22rem,calc(67dvh-8rem))] ${onDone ? "overscroll-contain" : ""} ${NO_BARS}`,
								children: (state) => state.items.map((entry) => "type" in entry ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CommandGroup, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CommandGroupLabel, {
									className: GROUP_LABEL,
									children: entry.label
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 458,
									columnNumber: 23
								}, this), entry.items.map(row)] }, `${entry.label} ${entry.items[0].value}`, true, {
									fileName: _jsxFileName,
									lineNumber: 457,
									columnNumber: 21
								}, this) : row(entry))
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 453,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 467,
								columnNumber: 13
							}, this),
							status === "error" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "flex min-h-14 items-center justify-between gap-3 ps-[22px] pe-3",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									role: "alert",
									className: "min-w-0 py-2.5 leading-5",
									children: errorLabel
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 470,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
									onClick: () => {
										reload();
										control.focus();
									},
									children: retryLabel
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 473,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 469,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CommandEmpty, {
								className: "flex flex-1 items-center justify-center gap-2.5 text-center text-sm opacity-60 not-empty:min-h-24 not-empty:p-4",
								children: ({ empty: none }) => !none || status === "error" ? null : status === "loading" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: "flex items-center gap-2.5 transition-opacity delay-150 starting:opacity-0",
									children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSpinner, {
										size: "sm",
										label: ""
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 488,
										columnNumber: 21
									}, this), loadingLabel]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 487,
									columnNumber: 19
								}, this) : empty
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 484,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 451,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 450,
					columnNumber: 9
				}, this),
				footer !== null && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: footer === void 0 ? "pointer-coarse:hidden" : "",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"aria-hidden": true,
						className: `mx-4 block h-px bg-current/15 forced-colors:bg-[CanvasText]`
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 501,
						columnNumber: 13
					}, this), footer ?? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: `flex h-10 flex-wrap content-start gap-x-4 overflow-clip px-[22px] text-xs whitespace-nowrap opacity-70`,
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Hint, {
								keys: ["up", "down"],
								children: move
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 505,
								columnNumber: 17
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Hint, {
								keys: ["enter"],
								children: run
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 506,
								columnNumber: 17
							}, this),
							pages.length > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Hint, {
								keys: ["backspace"],
								children: back
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 507,
								columnNumber: 38
							}, this),
							onDone && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "ms-auto",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Hint, {
									keys: ["esc"],
									children: close
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 510,
									columnNumber: 21
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 509,
								columnNumber: 19
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 504,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 500,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 399,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 398,
		columnNumber: 5
	}, this);
}
/** Its corners: the rows' and the room around them. Yours take their place. */
var corners = (className) => /(^|\s)!?rounded-/.test(className) ? "" : "rounded-3xl";
var PANE = {
	surface: "liquid",
	tint: PANE_GLASS.tint,
	blur: PANE_GLASS.blur
};
/** The palette standing in the page: in a panel of its own, on a start page. */
function GlassCommand({ className = "", ...palette }) {
	const optics = usePaneGlass();
	const width = `${ownWidth(className) ? "" : "w-full"} ${/(^|\s)!?(max-)?w-/.test(className) ? noWider(className) : "max-w-xl"}`;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
		...PANE,
		optics,
		className: `group/glass relative min-w-0 text-[15px] ${corners(className)} ${width} ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Inside, { ...palette }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 532,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 531,
		columnNumber: 5
	}, this);
}
/**
* How the pane comes: it falls 32 px into its place on Dialog's spring (omega 16, zeta 0.6), a little
* past it, then settled, while it fades up; and it goes as a dialog does, in 150 ms.
*/
var FALL = "[transition:opacity_.2s_ease-out,translate_.6s_linear(0,0.094,0.303,0.54,0.752,0.914,1.02,1.076,1.094,1.089,1.07,1.048,1.027,1.011,1,0.993,0.991,0.991,0.993,0.995,1)] data-[starting-style]:-translate-y-8 data-[starting-style]:opacity-0 data-[ending-style]:scale-[0.97] data-[ending-style]:opacity-0 data-[ending-style]:[transition:opacity_.15s_cubic-bezier(0.23,1,0.32,1),scale_.15s_cubic-bezier(0.23,1,0.32,1)] motion-reduce:translate-none! motion-reduce:scale-100!";
/** In the pane while it is open: its glass goes with it as it falls, and the keys that opened it close it. (And its shadow, Dialog's: the pane stands off the page.) */
function Falling({ shortcut, onClose }) {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		if (ref.current?.parentElement) followGlass(ref.current.parentElement);
	}, []);
	useShortcut(shortcut, onClose, { layer: ref });
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		ref,
		"aria-hidden": true,
		className: PANE_SHADOW
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 551,
		columnNumber: 10
	}, this);
}
/** The palette over the page, under `shortcut`. It closes once the command that was run is done. */
function GlassCommandDialog({ children, shortcut = "mod+k", open: given, defaultOpen = false, onOpenChange, dim = PANE_GLASS.dim, className = "", onAction, ...palette }) {
	const { items = NONE, label = "Commands", defaultPages = NONE } = palette;
	const [shown, setShown] = useValue(given, defaultOpen, onOpenChange);
	const [visit, setVisit] = (0, import_react.useState)({
		at: 0,
		pages: defaultPages
	});
	const change = (next, pages = defaultPages) => {
		setVisit({
			at: visit.at + Number(next),
			pages
		});
		setShown(next);
	};
	useShortcut(shortcut, () => change(true));
	const byKey = (item) => {
		if (item.items || item.loadItems) change(true, [...find(items, item.value)?.path ?? NONE, item.value]);
		else perform(item, onAction)?.catch(() => {});
	};
	const latest = (0, import_react.useRef)(byKey);
	(0, import_react.useLayoutEffect)(() => {
		latest.current = byKey;
	});
	(0, import_react.useEffect)(() => {
		const offs = withShortcut(items).map((item) => shortcuts.register(item.shortcut ?? "", () => latest.current(item)));
		return () => offs.forEach((off) => off());
	}, [items]);
	const open = useOpenAlong(shown, () => change(false));
	const optics = usePaneGlass();
	const opener = useOpener();
	const width = ownWidth(className) ? "" : "w-[min(36rem,calc(100%-2rem))]";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Dialog, {
		open,
		onOpenChange: heedless((next) => change(next)),
		children: [
			children,
			dim > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogBackdrop, {
				...KEEPS_FOCUS,
				"data-glass-skip": "",
				className: "fixed inset-0 m-0 size-auto border-0 bg-black/(--glass-dialog-dim) p-0 transition-opacity duration-200 ease-out data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[starting-style]:opacity-0",
				style: { "--glass-dialog-dim": `${Math.min(1, dim) * 100}%` }
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 588,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogContent, {
				"data-glass-skip": "",
				"aria-label": label,
				initialFocus: "[role=combobox]",
				finalFocus: opener.finalFocus,
				onFocus: opener.seen,
				onClickCapture: heedlessClick,
				render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
					...PANE,
					optics,
					slack: { y: 48 },
					className: `group/glass fixed inset-0 mx-auto mt-4 mb-auto h-fit max-h-none sm:mt-[max(1rem,calc(33dvh-3.5rem))] ${corners(className)} ${width} ${noWider(className, "max-w-[calc(100%-2rem)]")} overflow-visible! p-0 text-[15px] outline-none ${FALL} ${className}`
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 604,
					columnNumber: 11
				}, this),
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Falling, {
					shortcut,
					onClose: () => change(false)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 613,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Inside, {
					...palette,
					defaultPages: visit.pages,
					onAction,
					onDone: () => change(false)
				}, visit.at, false, {
					fileName: _jsxFileName,
					lineNumber: 614,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 596,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 585,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassCommandDialog as n, GlassCommand as t };
