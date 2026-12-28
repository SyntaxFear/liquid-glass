import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { h as clamp } from "./engine-BkCMjP0V.js";
import { C as LINE, F as QUIET, G as TONE, bt as ownWidth, d as FOCUS_INSIDE, g as Glyph, ht as noWider, pt as lowerThanContent, st as inPlace, y as INK } from "./glass-parts-DyUxHPok.js";
import { o as GlassSwap } from "./glass-layer-Cyo_Ij7I.js";
import { o as GlassPopoverTrigger, r as GlassPopoverContent, t as GlassPopover } from "./glass-popover-DKfIDNEr.js";
import { t as GlassScrollArea } from "./glass-scroll-area-ieZp-h5y.js";
//#region src/components/liquid-glass/glass-table-of-contents.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-table-of-contents.tsx";
var SIZES = {
	sm: {
		row: "py-1 text-[13px] leading-5",
		title: "text-[13px] leading-5",
		pill: "h-8! px-3! text-[13px]!"
	},
	md: {
		row: "py-1.5 text-sm leading-5",
		title: "text-sm leading-5",
		pill: "h-10! px-3.5! text-sm!"
	},
	lg: {
		row: "py-2 text-[15px] leading-5",
		title: "text-[15px] leading-5",
		pill: "h-12! px-4! text-[15px]!"
	}
};
var LEVELS = [2, 3];
var NONE = [];
var textOf = (from) => typeof from === "string" ? document.querySelector(from) : from.current;
var nameOf = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "part";
/** What a heading says, without what is in it for the eye alone (the `#` of a link to itself). */
function wordsOf(heading) {
	let from = heading;
	if (heading.querySelector("[aria-hidden=true]")) {
		from = heading.cloneNode(true);
		for (const el of from.querySelectorAll("[aria-hidden=true]")) el.remove();
	}
	return from.textContent?.trim();
}
/** The headings of the text, found once it is in the page and again when it changes; null before anybody has looked. `items` of yours are taken as they are. */
function useHeadings(items, from, levels) {
	const [found, setFound] = (0, import_react.useState)(null);
	const own = !!items;
	(0, import_react.useEffect)(() => {
		if (own) return;
		let watched = null;
		const find = () => {
			const text = textOf(from);
			const at = text ?? document.body;
			if (at !== watched) {
				watch.disconnect();
				watch.observe(at, {
					childList: true,
					subtree: true,
					characterData: true
				});
				watched = at;
			}
			const next = [...text?.querySelectorAll(levels.map((level) => `h${level}`).join()) ?? []].flatMap((heading) => {
				const label = wordsOf(heading);
				if (!label) return [];
				if (!heading.id) {
					const name = nameOf(label);
					let id = name;
					for (let n = 2; document.getElementById(id); n++) id = `${name}-${n}`;
					heading.id = id;
					if (location.hash === `#${encodeURIComponent(id)}`) heading.scrollIntoView();
				}
				return [{
					id: heading.id,
					label,
					level: +heading.localName[1]
				}];
			});
			setFound((was) => was && was.length === next.length && was.every((one, i) => one.id === next[i].id && one.label === next[i].label && one.level === next[i].level) ? was : next);
		};
		const watch = new MutationObserver(find);
		find();
		return () => watch.disconnect();
	}, [
		own,
		from,
		levels
	]);
	return items ?? found;
}
/** Each heading under the one it belongs to. */
function nest(items) {
	const top = [];
	const above = [];
	const level = (branch) => branch.item.level ?? 2;
	items.forEach((item, index) => {
		const branch = {
			item,
			index,
			under: []
		};
		while (above.length && level(above[above.length - 1]) >= level(branch)) above.pop();
		(above[above.length - 1]?.under ?? top).push(branch);
		above.push(branch);
	});
	return top;
}
/** The box the text scrolls in: the page, or one of its own. */
function scrollerOf(el) {
	for (let box = el.parentElement; box && box !== document.body; box = box.parentElement) if (box.scrollHeight > box.clientHeight && /auto|scroll/.test(getComputedStyle(box).overflowY)) return box;
	return document.scrollingElement;
}
/** What of it the reader sees, under what the heading keeps free (`scroll-margin-top`, and the box's `scroll-padding-top`). */
function viewOf(scroller, heading) {
	const page = scroller === document.scrollingElement;
	const box = scroller.getBoundingClientRect();
	const top = page ? 0 : box.top;
	return {
		top,
		line: top + ((parseFloat(getComputedStyle(heading).scrollMarginTop) || 0) + (parseFloat(getComputedStyle(scroller).scrollPaddingTop) || 0)),
		bottom: page ? innerHeight : Math.min(innerHeight, box.bottom)
	};
}
/** A part whose end is this close to the top (px) has been read. */
var SLIVER = 24;
/** Follows the reading as the page scrolls, and takes the reader to a heading. How far they are (0–1) is `--glass-read` on `root`. */
function useReading(root, items, from, { hash, progress }) {
	const [reading, setReading] = (0, import_react.useState)(null);
	/** Where a press here goes. It is the one being read until the reader scrolls on from it. */
	const chosen = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		let scroller = null;
		const read = () => {
			const all = items.flatMap((item, index) => {
				const heading = document.getElementById(item.id);
				return heading?.getClientRects().length ? [{
					index,
					id: item.id,
					box: heading.getBoundingClientRect(),
					heading
				}] : [];
			});
			if (!all.length) return setReading(null);
			scroller = scrollerOf(all[0].heading);
			const { line, bottom } = viewOf(scroller, all[0].heading);
			const whole = scroller.scrollHeight - scroller.clientHeight;
			const at = clamp(scroller.scrollTop, 0, whole);
			if (progress) {
				const text = textOf(from);
				const length = text ? text.scrollHeight - (bottom - line) : whole;
				root.current?.style.setProperty("--glass-read", String(length > 0 ? clamp((text ? line - text.getBoundingClientRect().top : at) / length) : 1));
			}
			/** The last one that begins, or ends, above a height. */
			const above = (y, edge = "top") => all.reduce((last, { box }, i) => box[edge] <= y ? i : last, -1);
			let first = above(line + 1);
			if (first >= 0 && first < all.length - 1 && all[first + 1].box.top - line < SLIVER) first++;
			const last = Math.max(first, above(bottom, "bottom"));
			if (last < 0) return setReading(null);
			first = Math.max(0, first);
			const end = whole > 0 ? 1 - (whole - at) / Math.min(whole, bottom - line) : 0;
			let now = clamp(above(line + 1 + (bottom - line) * clamp(end)), first, last);
			if (chosen.current) {
				if (Math.abs(at - chosen.current.top) <= 2) chosen.current.there = true;
				else if (chosen.current.there) chosen.current = null;
			}
			const mine = all.findIndex(({ id }) => id === chosen.current?.id);
			if (mine >= 0) now = mine;
			const next = {
				first: all[first].index,
				last: all[last].index,
				now: all[now].index
			};
			setReading((was) => was && was.first === next.first && was.last === next.last && was.now === next.now ? was : next);
		};
		const own = () => {
			chosen.current = null;
		};
		const stop = (event) => {
			if (event.target !== (scroller === document.scrollingElement ? document : scroller)) return;
			if (!chosen.current?.there) own();
			read();
		};
		read();
		const observer = new ResizeObserver(read);
		const text = textOf(from);
		if (text) observer.observe(text);
		window.addEventListener("scroll", read, {
			capture: true,
			passive: true
		});
		window.addEventListener("scrollend", stop, {
			capture: true,
			passive: true
		});
		window.addEventListener("resize", read);
		window.addEventListener("wheel", own, { passive: true });
		window.addEventListener("touchmove", own, { passive: true });
		return () => {
			observer.disconnect();
			window.removeEventListener("scroll", read, { capture: true });
			window.removeEventListener("scrollend", stop, { capture: true });
			window.removeEventListener("resize", read);
			window.removeEventListener("wheel", own);
			window.removeEventListener("touchmove", own);
		};
	}, [
		root,
		items,
		from,
		progress
	]);
	return {
		reading,
		go: (0, import_react.useCallback)((id) => {
			const heading = document.getElementById(id);
			if (!heading) return;
			const scroller = scrollerOf(heading);
			const { line } = viewOf(scroller, heading);
			const top = clamp(Math.round(scroller.scrollTop + heading.getBoundingClientRect().top - line), 0, scroller.scrollHeight - scroller.clientHeight);
			chosen.current = {
				id,
				top,
				there: Math.abs(scroller.scrollTop - top) <= 2
			};
			setReading((was) => ({
				first: was?.first ?? 0,
				last: was?.last ?? 0,
				now: items.findIndex((item) => item.id === id)
			}));
			if (hash && location.hash !== `#${encodeURIComponent(id)}`) history.pushState(history.state, "", `#${encodeURIComponent(id)}`);
			scroller.scrollTo({
				top,
				behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
			});
			return heading;
		}, [items, hash])
	};
}
/** The focus goes to the heading, which is no stop of its own for longer than that. */
function focusOn(heading) {
	if (heading.tabIndex < 0 && !heading.hasAttribute("tabindex")) {
		heading.tabIndex = -1;
		heading.addEventListener("blur", () => heading.removeAttribute("tabindex"), { once: true });
	}
	heading.focus({ preventScroll: true });
}
function List({ items, reading, size, onGo, glass = false }) {
	const list = (0, import_react.useRef)(null);
	const bar = (0, import_react.useRef)(null);
	const { first = -1, last = -1, now = -1 } = reading ?? {};
	(0, import_react.useLayoutEffect)(() => {
		const el = list.current;
		const mark = bar.current;
		if (!el || !mark) return;
		const place = () => {
			const links = el.querySelectorAll("a");
			if (!links[first] || !links[last] || !el.offsetHeight) return void (mark.style.opacity = "0");
			const cut = `inset(${links[first].offsetTop}px 0 ${el.offsetHeight - links[last].offsetTop - links[last].offsetHeight}px round 1px)`;
			if (mark.style.opacity !== "1") {
				mark.style.transitionProperty = "opacity";
				mark.style.clipPath = cut;
				mark.offsetHeight;
				mark.style.transitionProperty = "";
			}
			mark.style.clipPath = cut;
			mark.style.opacity = "1";
		};
		place();
		const observer = new ResizeObserver(place);
		observer.observe(el);
		return () => observer.disconnect();
	}, [
		items,
		first,
		last
	]);
	const shown = (0, import_react.useRef)(false);
	(0, import_react.useLayoutEffect)(() => {
		const link = list.current?.querySelectorAll("a")[now];
		const box = list.current?.closest("[data-slot=scroll-area-viewport],nav");
		if (!link || !box || box.matches("nav") || box.scrollHeight <= box.clientHeight) return;
		const a = link.getBoundingClientRect();
		const b = box.getBoundingClientRect();
		const over = a.bottom + a.height > b.bottom ? a.bottom + a.height - b.bottom : a.top - a.height < b.top ? a.top - a.height - b.top : 0;
		if (over) box.scrollBy({
			top: over,
			behavior: !shown.current || matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
		});
		shown.current = true;
	}, [items, now]);
	const press = (event, id) => {
		if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
		event.preventDefault();
		onGo(id);
	};
	const inks = glass ? {
		now: "",
		words: "transition-[color] duration-150 text-blue-700 dark:text-blue-400 group-data-[glass-tone=dark]/glass:text-blue-400 group-data-[glass-tone=light]/glass:text-blue-700",
		in: "",
		out: "text-current/70 hover:text-inherit"
	} : {
		now: TONE.blue.text,
		words: void 0,
		in: INK,
		out: `${QUIET} hover:text-neutral-900 dark:hover:text-white in-data-[glass-tone]:hover:text-inherit!`
	};
	const branch = (branches, depth) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ol", { children: branches.map(({ item, index, under }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
		href: `#${encodeURIComponent(item.id)}`,
		"aria-current": index === now ? "location" : void 0,
		"data-glass-item": glass ? "" : void 0,
		onClick: (event) => press(event, item.id),
		className: `block wrap-break-word transition-[color,opacity,background-color] duration-150 ${glass ? "ms-1.5 rounded-2xl py-2.5 pe-3.5 text-[15px] leading-5 font-medium hover:bg-current/10" : `rounded-[14px] pe-1 ${SIZES[size].row}`} ${index === now ? inks.now : index >= first && index <= last ? inks.in : inks.out} ${FOCUS_INSIDE}`,
		style: { paddingInlineStart: (glass ? 10 : 14) + depth * 14 },
		children: glass ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: index === now ? inks.words : void 0,
			children: item.label
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 342,
			columnNumber: 22
		}, this) : item.label
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 334,
		columnNumber: 11
	}, this), under.length > 0 && branch(under, depth + 1)] }, item.id, true, {
		fileName: _jsxFileName,
		lineNumber: 333,
		columnNumber: 9
	}, this)) }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 331,
		columnNumber: 5
	}, this);
	const tree = (0, import_react.useMemo)(() => nest(items), [items]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: list,
		className: "relative",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: `absolute inset-y-0 start-0 w-0.5 rounded-full ${LINE}`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 352,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				ref: bar,
				"aria-hidden": true,
				className: "absolute inset-y-0 start-0 w-0.5 bg-[#0088ff] forced-colors:bg-[Highlight]! opacity-0 transition-[clip-path,opacity] duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none dark:bg-[#0091ff]"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 353,
				columnNumber: 7
			}, this),
			branch(tree, 0)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 351,
		columnNumber: 5
	}, this);
}
/** How much of the text has been read. */
function Ring() {
	const circle = {
		cx: 8,
		cy: 8,
		r: 6.5,
		fill: "none",
		strokeWidth: 2.5
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
		"aria-hidden": true,
		viewBox: "0 0 16 16",
		className: "size-4 shrink-0 -rotate-90",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
			...circle,
			className: "stroke-current/15"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 365,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
			...circle,
			pathLength: 1,
			strokeDasharray: "1 1",
			className: "stroke-[#0088ff] dark:stroke-[#0091ff]",
			style: { strokeDashoffset: "calc(1 - var(--glass-read, 0))" }
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 366,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 364,
		columnNumber: 5
	}, this);
}
function GlassTableOfContents({ items: given, from = "article", levels = LEVELS, variant = "rail", label = "On this page", progress = variant === "pill", hash = true, size = "md", surface, className = "", ...rest }) {
	const root = (0, import_react.useRef)(null);
	const found = useHeadings(given, from, levels);
	const items = found ?? NONE;
	const { reading, go } = useReading(root, items, from, {
		hash,
		progress
	});
	const [open, setOpen] = (0, import_react.useState)(false);
	if (open && !items.length) setOpen(false);
	/** The heading a press in the pill's list goes to: the focus is for it, not for the pill. */
	const to = (0, import_react.useRef)(void 0);
	const has = (what) => new RegExp(`(^|\\s)!?${what}-`).test(className);
	const placed = /(^|\s)!?(fixed|absolute|relative|static)(\s|$)/.test(className) ? "" : `sticky ${has("top") || has("bottom") ? "" : variant === "pill" ? "top-[max(0.75rem,env(safe-area-inset-top))]" : "top-6"}`;
	const look = variant === "pill" ? `mx-auto ${noWider(className)} ${[
		"m",
		"mt",
		"mb",
		"my"
	].some(has) ? "" : "my-3"} ${placed} ${has("z") ? "" : "z-30"} ${ownWidth(className) ? "" : "w-64"} ${className}` : `not-prose flex ${inPlace(className)} min-w-0 flex-col gap-2 self-start ${placed} ${className}`;
	if (!items.length) return found ? null : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"aria-hidden": true,
		className: look,
		style: rest.style,
		children: variant === "pill" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: SIZES[size].pill }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 403,
			columnNumber: 32
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 402,
		columnNumber: 7
	}, this);
	if (variant === "pill") {
		const now = items[reading?.now ?? -1];
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("nav", {
			ref: root,
			"aria-label": label,
			className: look,
			...rest,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopover, {
				open,
				onOpenChange: setOpen,
				surface,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopoverTrigger, {
					"aria-label": now ? `${label}: ${now.label}` : label,
					className: `backdrop-blur-lg w-full justify-start! gap-2.5! [&>span]:min-w-0 [&>span]:flex-1 ${SIZES[size].pill}`,
					children: [
						progress && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Ring, {}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 414,
							columnNumber: 26
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "min-w-0 flex-1 truncate text-start",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children: now?.label ?? label }, String(!now), false, {
								fileName: _jsxFileName,
								lineNumber: 417,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 415,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
							name: "chevron-down",
							className: "opacity-60"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 419,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 413,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "absolute",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopoverContent, {
						"aria-label": label,
						over: "edge",
						initialFocus: () => root.current?.querySelector("[aria-current]"),
						finalFocus: () => {
							const heading = to.current;
							to.current = void 0;
							if (heading) focusOn(heading);
							return heading ?? root.current?.querySelector("button");
						},
						className: "w-[max(var(--anchor-width),min(20rem,calc(100vw-1rem)))]! p-3!",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollArea, {
							className: "max-h-[min(24rem,60dvh)] rounded-2xl *:overscroll-contain",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(List, {
								glass: true,
								size,
								items,
								reading,
								onGo: (id) => {
									to.current = go(id);
									setOpen(false);
								}
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 436,
								columnNumber: 17
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 435,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 423,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 422,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 411,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 410,
			columnNumber: 7
		}, this);
	}
	const list = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(List, {
		size,
		items,
		reading,
		onGo: (id) => {
			const heading = go(id);
			if (heading) focusOn(heading);
		}
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 454,
		columnNumber: 5
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("nav", {
		ref: root,
		"aria-label": label,
		className: look,
		...rest,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
			"aria-hidden": true,
			className: `flex items-center gap-2 font-medium ${INK} ${SIZES[size].title}`,
			children: [label, progress && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Ring, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 468,
				columnNumber: 22
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 466,
			columnNumber: 7
		}, this), lowerThanContent(className) ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollArea, {
			className: "min-h-0",
			children: list
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 470,
			columnNumber: 38
		}, this) : list]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 465,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassTableOfContents as t };
