import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { T as stepSpring, _ as getGlassEngine, h as clamp, p as SPRINGS } from "./engine-BkCMjP0V.js";
import { Mt as useAsOpen, N as POP, Rt as useOpenAlong, Vt as useValue, _ as Going, bt as ownWidth, dt as keep, ht as noWider, lt as isKept, rt as heedless, x as KEEPS_FOCUS } from "./glass-parts-DyUxHPok.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { n as useGrow } from "./glass-grow-BFu8OtyA.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { a as DialogContent, n as Dialog, o as DialogDescription, r as DialogBackdrop, s as DialogTitle } from "./glass-gutter-CabS3MNF.js";
import { f as useOpener, l as PANE_GLASS, p as usePaneGlass, u as PANE_SHADOW } from "./glass-dialog-BFibqQsu.js";
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/CompassIcon.js
var CompassIcon = [
	["circle", {
		cx: "12",
		cy: "13",
		r: "9",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeWidth: "1.5",
		key: "0"
	}],
	["path", {
		d: "M12 3.5V2",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "1"
	}],
	["path", {
		d: "M10 2H14",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeLinejoin: "round",
		strokeWidth: "1.5",
		key: "2"
	}],
	["path", {
		d: "M14.7728 10.2571C15.5061 10.9837 14.3328 16.8933 13.1289 16.9974C12.1189 17.0848 11.8041 15.0928 11.5914 14.4614C11.3815 13.8383 11.1478 13.6139 10.5298 13.4095C8.95989 12.8901 8.17492 12.6304 8.0195 12.2192C7.60796 11.1304 13.8362 9.32902 14.7728 10.2571Z",
		stroke: "currentColor",
		strokeWidth: "1.5",
		key: "3"
	}]
];
//#endregion
//#region src/components/liquid-glass/glass-tour.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-tour.tsx";
/** Between the window and the card, and between the card and the edges of the screen (px). */
var GAP = 12;
var EDGE = 12;
var PADDING = 8;
/** The window's corners are the target's, grown by that room, and never tighter than this (px). */
var CORNER = 16;
/** A target nearer than this to the top or the bottom of the screen (px) is brought to the middle: a header may lie over it, and the card needs room. */
var NEAR = 72;
/** The page scrolls at the pace the window travels at (a lens on its way to an option), without its swing. */
var SCROLL = {
	...SPRINGS.slide,
	zeta: 1
};
/** Room in the card's picture of the page, so that it takes no new one on most of its ways. */
var SLACK = {
	x: 256,
	y: 256,
	fixedWidth: true
};
var OPPOSITE = {
	top: "bottom",
	bottom: "top",
	left: "right",
	right: "left"
};
var SIDES = [
	"bottom",
	"top",
	"right",
	"left"
];
/** Up to this many steps are dots. */
var DOTS = 5;
var isShown = (el) => el.getClientRects().length > 0;
/** (Of several, the first that is to be seen: a page may have one for the phone and one for the desk.) */
var find = (target) => {
	return (typeof target === "string" ? [...document.querySelectorAll(target)] : [typeof target === "function" ? target() : target.current]).find((el) => !!el && isShown(el)) ?? null;
};
var isThere = ({ target }) => !target || !!find(target);
var STOPS = ":is(a[href],button,input,select,textarea,summary,[tabindex],[contenteditable=true])";
/** What Tab reaches in it, itself included. */
var stopsIn = (el) => [el, ...el.querySelectorAll(STOPS)].filter((stop) => stop.matches(STOPS) && stop.tabIndex >= 0 && !stop.matches(":disabled") && isShown(stop));
/**
* What has to scroll, and how far, for the target to be seen. The browser is asked: it scrolls there
* and back before anything is drawn, whatever the target lies in.
*/
function reach(el, before) {
	const boxes = [];
	let pinned = false;
	for (let box = el; box; box = box.parentElement) {
		boxes.push({
			box,
			left: box.scrollLeft,
			top: box.scrollTop,
			around: pinned
		});
		pinned ||= /fixed|sticky/.test(getComputedStyle(box).position);
	}
	el.scrollIntoView({
		block: "nearest",
		inline: "nearest",
		behavior: "instant"
	});
	const { top, bottom, height } = el.getBoundingClientRect();
	if (!pinned && (top < NEAR || bottom > innerHeight - NEAR)) el.scrollIntoView({
		block: height > innerHeight - 144 ? "start" : "center",
		inline: "nearest",
		behavior: "instant"
	});
	return boxes.flatMap(({ box, left, top, around }) => {
		const to = {
			left: box.scrollLeft,
			top: box.scrollTop
		};
		if (to.left === left && to.top === top) return [];
		box.scrollTo({
			left,
			top,
			behavior: "instant"
		});
		if (around) return [];
		const was = before.find((scroll) => scroll.box === box);
		return [{
			box,
			x: {
				x: left,
				v: was?.x.v ?? 0
			},
			y: {
				x: top,
				v: was?.y.v ?? 0
			},
			...to
		}];
	});
}
/** The target's own corners (px), so that the window's run along them. */
var cornerOf = (el, { width, height }) => {
	const radius = getComputedStyle(el).borderTopLeftRadius;
	const px = radius.endsWith("%") ? parseFloat(radius) / 100 * Math.min(width, height) : parseFloat(radius) || 0;
	return Math.min(px, width / 2, height / 2);
};
var KEYS = [
	"x",
	"y",
	"w",
	"h",
	"r",
	"left",
	"top"
];
/**
* The window in the dim and the card beside it. On the way to a step both are on a spring; once
* there they are fixed to the target, wherever a scroll or a new size of the page takes it.
*/
function createWalk(card, inside, dim, onGone) {
	const at = Object.fromEntries(KEYS.map((key) => [key, {
		x: 0,
		v: 0
	}]));
	let step = { title: "" };
	let el = null;
	let scrolls = [];
	let side = null;
	/** Which of the two are on their way. */
	let travels = {
		window: false,
		card: false
	};
	let placed = false;
	let told = false;
	/** Where the window closes when a step has no target. */
	let middle = {
		x: 0,
		y: 0
	};
	let release = null;
	let drawn = "";
	let still = 0;
	const goals = () => {
		const width = document.documentElement.clientWidth;
		const height = innerHeight;
		const w = card.offsetWidth;
		const h = inside.offsetHeight + card.offsetHeight - card.clientHeight;
		if (step.target && !(el && isShown(el))) {
			el = find(step.target);
			if (el) watch.observe(el);
			else if (!told) {
				told = true;
				onGone();
			}
		}
		const box = el?.getBoundingClientRect();
		if (!el || !box) return {
			...middle,
			w: 0,
			h: 0,
			r: 0,
			left: (width - w) / 2,
			top: (height - h) / 2
		};
		const pad = step.padding ?? PADDING;
		const hole = {
			x: box.left - pad,
			y: box.top - pad,
			w: box.width + 2 * pad,
			h: box.height + 2 * pad,
			r: Math.max(cornerOf(el, box) + pad, CORNER)
		};
		for (const scroll of scrolls) {
			hole.x -= scroll.left - scroll.box.scrollLeft;
			hole.y -= scroll.top - scroll.box.scrollTop;
		}
		const room = {
			top: hole.y,
			bottom: height - hole.y - hole.h,
			left: hole.x,
			right: width - hole.x - hole.w
		};
		const fits = (at) => room[at] >= (at === "top" || at === "bottom" ? h : w) + GAP + EDGE;
		const first = step.side ?? "bottom";
		const next = [
			side ?? first,
			first,
			OPPOSITE[first],
			...SIDES
		].find(fits) ?? (Math.max(0, room.top) > Math.max(0, room.bottom) ? "top" : "bottom");
		if (side && next !== side) travels.card = true;
		side = next;
		const align = step.align ?? "center";
		const rtl = getComputedStyle(card).direction === "rtl";
		const along = (from, length, own, turned) => align === "center" ? from + (length - own) / 2 : align === "start" !== turned ? from : from + length - own;
		const upright = side === "top" || side === "bottom";
		const left = upright ? along(hole.x, hole.w, w, rtl) : side === "right" ? hole.x + hole.w + GAP : hole.x - GAP - w;
		const top = upright ? side === "bottom" ? hole.y + hole.h + GAP : hole.y - GAP - h : along(hole.y, hole.h, h, false);
		return {
			...hole,
			left: clamp(left, EDGE, Math.max(EDGE, width - w - EDGE)),
			top: clamp(top, EDGE, Math.max(EDGE, height - h - EDGE))
		};
	};
	const write = () => {
		const px = (key) => Math.round(at[key].x * 100) / 100;
		const [x, y, w, h] = [
			px("x"),
			px("y"),
			Math.max(0, px("w")),
			Math.max(0, px("h"))
		];
		const r = clamp(px("r"), 0, Math.min(w, h) / 2);
		const next = [
			x,
			y,
			w,
			h,
			r,
			px("left"),
			px("top")
		].join();
		if (next === drawn) return false;
		drawn = next;
		const hole = w && h ? `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}z` : "";
		dim()?.style.setProperty("clip-path", `path(evenodd,"M0 0H99999V99999H0Z${hole}")`);
		card.style.translate = `${px("left")}px ${px("top")}px`;
		card.style.setProperty("--transform-origin", `${clamp(x + w / 2 - px("left"), 0, card.offsetWidth)}px ${clamp(y + h / 2 - px("top"), 0, card.offsetHeight)}px`);
		card.dispatchEvent(new Event("glass-measure"));
		return true;
	};
	const land = () => {
		for (const { box, left, top } of scrolls) box.scrollTo({
			left,
			top,
			behavior: "instant"
		});
		scrolls = [];
		travels = {
			window: false,
			card: false
		};
	};
	const frame = (dt) => {
		if (!card.offsetWidth) return card.isConnected;
		const t = Math.min(dt, 1 / 30);
		let moving = false;
		for (const { box, x, y, left, top } of scrolls) {
			moving = [stepSpring(x, left, SCROLL, t), stepSpring(y, top, SCROLL, t)].some(Boolean) || moving;
			box.scrollTo({
				left: x.x,
				top: y.x,
				behavior: "instant"
			});
		}
		const to = goals();
		for (const key of KEYS) {
			const spring = at[key];
			if (key === "left" || key === "top" ? travels.card : travels.window) moving = stepSpring(spring, to[key], SPRINGS.slide, t) || moving;
			else {
				spring.x = to[key];
				spring.v = 0;
			}
		}
		placed = true;
		still = write() || moving ? 0 : still + dt;
		if (!moving) land();
		if (still < .25) return true;
		release = null;
		return false;
	};
	const stir = () => {
		still = 0;
		const engine = getGlassEngine();
		if (engine && !matchMedia("(prefers-reduced-motion: reduce)").matches) return void (release ??= engine.drive(frame));
		land();
		frame(0);
	};
	const yours = () => {
		scrolls = [];
	};
	const watch = new ResizeObserver(stir);
	const quiet = {
		capture: true,
		passive: true
	};
	addEventListener("scroll", stir, quiet);
	let across = innerWidth;
	const turned = () => {
		if (el && innerWidth !== across) scrolls = reach(el, scrolls);
		across = innerWidth;
		stir();
	};
	addEventListener("resize", turned);
	addEventListener("wheel", yours, quiet);
	addEventListener("touchmove", yours, quiet);
	return {
		target: () => el,
		/** The same step, described anew. */
		describe: (next) => {
			step = next;
		},
		go: (next) => {
			step = next;
			el = next.target ? find(next.target) : null;
			side = null;
			told = false;
			scrolls = el ? reach(el, scrolls) : [];
			watch.disconnect();
			for (const part of [
				inside,
				document.body,
				el
			]) if (part) watch.observe(part);
			if (placed) {
				middle = {
					x: at.x.x + at.w.x / 2,
					y: at.y.x + at.h.x / 2
				};
				inside.animate({ opacity: [0, 1] }, {
					duration: 150,
					easing: "ease-out"
				});
			} else {
				at.w.x = document.documentElement.clientWidth;
				at.h.x = innerHeight;
				middle = {
					x: at.w.x / 2,
					y: at.h.x / 2
				};
			}
			travels = {
				window: true,
				card: placed
			};
			stir();
		},
		stop: () => {
			release?.();
			watch.disconnect();
			removeEventListener("scroll", stir, quiet);
			removeEventListener("resize", turned);
			removeEventListener("wheel", yours, quiet);
			removeEventListener("touchmove", yours, quiet);
		}
	};
}
var never = () => () => {};
function GlassTour({ steps, open: given, defaultOpen = false, onOpenChange, step: givenStep, defaultStep = 0, onStepChange, storageKey, onFinish, dim, nextLabel = "Next", previousLabel = "Back", skipLabel = "Skip", doneLabel = "Done", countLabel = (step, count) => `${step} of ${count}`, className = "" }) {
	const [open, setOpen] = useValue(given, false, onOpenChange);
	const [now, setAt] = useValue(givenStep, defaultStep, onStepChange);
	const shown = useOpenAlong(open, () => setOpen(false));
	const at = useAsOpen(shown, now);
	const here = (0, import_react.useSyncExternalStore)(never, () => true, () => false);
	const backdrop = (0, import_react.useRef)(null);
	const optics = usePaneGlass();
	const opener = useOpener();
	const begun = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const name = storageKey ?? "";
		if (begun.current === name) return;
		begun.current = name;
		if (storageKey ? !isKept(storageKey) : defaultOpen) setOpen(true);
	}, [
		storageKey,
		defaultOpen,
		setOpen
	]);
	const seen = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (open) return;
		if (seen.current && storageKey) keep(storageKey);
		seen.current = false;
	}, [open, storageKey]);
	const step = steps[at];
	const width = ownWidth(className) ? "" : "w-88";
	const corners = /(^|\s)!?rounded-/.test(className) ? "" : "rounded-[38px]";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Dialog, {
		open: shown && here && !!step,
		onOpenChange: heedless((next) => !next && setOpen(false)),
		onOpenChangeComplete: (isOpen) => !isOpen && now !== defaultStep && setAt(defaultStep),
		modal: "trap-focus",
		closeOnOutsidePress: false,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogBackdrop, {
			...KEEPS_FOCUS,
			"data-glass-skip": "",
			className: `fixed inset-0 m-0 size-auto border-0 bg-transparent p-0 transition-opacity duration-200 ease-out data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[starting-style]:opacity-0 ${step?.interactive ? "pointer-events-none" : ""}`,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: backdrop,
				className: "pointer-events-auto absolute inset-0 bg-black/(--glass-tour-dim,40%) dark:bg-black/(--glass-tour-dim,60%)",
				style: dim === void 0 ? void 0 : { "--glass-tour-dim": `${clamp(dim) * 100}%` }
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 400,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 394,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogContent, {
			"data-glass-skip": "",
			"aria-modal": step?.interactive ? void 0 : "true",
			initialFocus: "[data-glass-tour-next]",
			finalFocus: opener.finalFocus,
			onFocus: opener.seen,
			render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
				surface: "liquid",
				tint: PANE_GLASS.tint,
				blur: PANE_GLASS.blur,
				optics,
				slack: SLACK,
				className: `group/glass fixed top-0 left-0 m-0 ${noWider(className, "max-w-[calc(100vw-1.5rem)]")} overflow-visible! text-[15px] outline-none ${width} ${corners} ${POP} ${className}`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 410,
				columnNumber: 11
			}, this),
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Going, {
				open: shown,
				children: step && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Walk, {
					steps,
					step,
					at,
					setAt,
					onFinish,
					nextLabel,
					previousLabel,
					skipLabel,
					doneLabel,
					countLabel,
					backdrop,
					seen,
					onClose: () => setOpen(false)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 421,
					columnNumber: 20
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 420,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 402,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 386,
		columnNumber: 5
	}, this);
}
/** What the card says, and where it and the window are, for as long as the tour is open. */
function Walk({ steps, step, at, setAt, onFinish, nextLabel, previousLabel, skipLabel, doneLabel, countLabel, backdrop, seen, onClose }) {
	const card = (0, import_react.useRef)(null);
	const inside = (0, import_react.useRef)(null);
	const words = (0, import_react.useRef)(null);
	const next = (0, import_react.useRef)(null);
	const said = (0, import_react.useRef)(null);
	const walk = (0, import_react.useRef)(null);
	const [there, setThere] = (0, import_react.useState)(() => steps.map((_, i) => i));
	useGrow(card, inside);
	/** The nearest step that can be shown, from this one on. */
	const nearest = (from, by) => {
		let i = from;
		while (steps[i] && !isThere(steps[i])) i += by;
		return steps[i] ? i : -1;
	};
	const move = (by) => {
		const to = nearest(at + by, by);
		if (to >= 0) return setAt(to);
		if (by < 0) return;
		onFinish?.();
		onClose();
	};
	const pass = () => {
		const after = nearest(at, 1);
		const to = after >= 0 ? after : nearest(at, -1);
		if (to >= 0) setAt(to);
		else onClose();
	};
	const onArrow = (event) => {
		if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || !/^Arrow(Left|Right)$/.test(event.key)) return;
		if (event.target.closest("input,textarea,select,[contenteditable=true],[role=slider]")) return;
		event.preventDefault();
		move(event.key === "ArrowRight" === (getComputedStyle(event.currentTarget).direction === "rtl") ? -1 : 1);
	};
	const latest = (0, import_react.useRef)({
		pass,
		onArrow,
		step
	});
	(0, import_react.useLayoutEffect)(() => {
		latest.current = {
			pass,
			onArrow,
			step
		};
		walk.current?.describe(step);
	});
	(0, import_react.useLayoutEffect)(() => {
		const el = card.current;
		if (!el || !inside.current) return;
		const made = createWalk(el, inside.current, () => backdrop.current, () => queueMicrotask(() => latest.current.pass()));
		walk.current = made;
		const onKey = (event) => latest.current.onArrow(event);
		el.addEventListener("keydown", onKey);
		return () => {
			el.removeEventListener("keydown", onKey);
			made.stop();
			walk.current = null;
		};
	}, [backdrop]);
	const told = (0, import_react.useRef)(at);
	(0, import_react.useLayoutEffect)(() => {
		if (!isThere(steps[at])) return latest.current.pass();
		setThere(steps.flatMap((one, i) => isThere(one) ? [i] : []));
		walk.current?.go(latest.current.step);
		seen.current = true;
	}, [at]);
	const count = there.length;
	const place = Math.max(0, there.indexOf(at));
	const label = countLabel(place + 1, count);
	(0, import_react.useEffect)(() => {
		if (told.current === at) return;
		told.current = at;
		if (said.current) said.current.textContent = [label, ...[...words.current?.children ?? []].map((part) => part.textContent)].filter(Boolean).join(". ");
		const on = document.activeElement;
		if (!on || on === document.body) next.current?.focus({ preventScroll: true });
	}, [at]);
	const interactive = !!step.interactive;
	(0, import_react.useEffect)(() => {
		if (!interactive) return;
		const onTab = (event) => {
			const target = walk.current?.target();
			const on = document.activeElement;
			if (event.key !== "Tab" || !target || !card.current || !(on === document.body || card.current.contains(on) || target.contains(on))) return;
			const theirs = stopsIn(target);
			if (!theirs.length) return;
			const stops = [...stopsIn(card.current).filter((stop) => stop !== card.current), ...theirs];
			const from = stops.indexOf(on);
			event.preventDefault();
			event.stopPropagation();
			stops.at(event.shiftKey ? from < 0 ? -1 : from - 1 : (from + 1) % stops.length)?.focus();
		};
		document.addEventListener("keydown", onTab, true);
		return () => document.removeEventListener("keydown", onTab, true);
	}, [interactive]);
	const last = place === count - 1;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": true,
			className: PANE_SHADOW
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 536,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref: (el) => {
				card.current = el?.parentElement ?? null;
			},
			className: "h-full overflow-clip rounded-[inherit]",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: inside,
				className: "flex flex-col gap-4 px-[22px] pt-[23px] pb-3.5 wrap-break-word",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						ref: words,
						className: `-mx-[22px] flex max-h-[calc(100dvh-13rem)] flex-col gap-1.5 overflow-y-auto overscroll-contain px-[22px] [&>*]:shrink-0 ${NO_BARS}`,
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogTitle, {
							className: "text-[17px] leading-[22px] font-semibold text-pretty",
							children: step.title
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 546,
							columnNumber: 13
						}, this), step.content && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogDescription, {
							render: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 548,
								columnNumber: 42
							}, this),
							className: "text-[15px] leading-5 text-pretty opacity-70",
							children: step.content
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 548,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 545,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 553,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "-mx-2 flex flex-wrap items-center gap-2",
						children: [
							!last && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
								size: "xl",
								variant: "bare",
								onClick: onClose,
								className: "px-2!",
								children: skipLabel
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 556,
								columnNumber: 15
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "flex items-center px-2",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									className: count > DOTS ? "text-[13px] tabular-nums opacity-70" : "sr-only",
									children: label
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 561,
									columnNumber: 15
								}, this), count <= DOTS && count > 1 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									"aria-hidden": true,
									className: "flex gap-1.5",
									children: there.map((i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `size-1.5 rounded-full bg-current transition-opacity duration-150 ${i === at ? "" : "opacity-40"}` }, i, false, {
										fileName: _jsxFileName,
										lineNumber: 565,
										columnNumber: 21
									}, this))
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 563,
									columnNumber: 17
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 560,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: "ms-auto flex gap-2",
								children: [place > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
									size: "xl",
									onClick: () => move(-1),
									children: previousLabel
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 572,
									columnNumber: 17
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
									ref: next,
									size: "xl",
									variant: "solid",
									"data-glass-tour-next": "",
									onClick: () => move(1),
									children: last ? doneLabel : nextLabel
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 576,
									columnNumber: 15
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 570,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 554,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 543,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 537,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			ref: said,
			role: "status",
			className: "sr-only"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 583,
			columnNumber: 7
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 534,
		columnNumber: 5
	}, this);
}
//#endregion
export { CompassIcon as n, GlassTour as t };
