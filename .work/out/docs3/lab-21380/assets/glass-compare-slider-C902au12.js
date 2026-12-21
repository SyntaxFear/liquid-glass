import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { E as surfaceColorOf, S as rgbCss, T as stepSpring, _ as getGlassEngine, h as clamp, p as SPRINGS, y as lerp } from "./engine-BkCMjP0V.js";
import { Ot as still, Q as fills, Vt as useValue, g as Glyph, y as INK } from "./glass-parts-DyUxHPok.js";
import { a as GlassStyles, w as drawDom } from "./glass-layer-Cyo_Ij7I.js";
import { t as FROST_PILL } from "./glass-marker-DSKW7aV5.js";
import { n as SliderThumb, r as SliderTrack, t as Slider } from "./slider-DpTLkOYf.js";
//#region src/components/liquid-glass/glass-compare-slider.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-compare-slider.tsx";
/** The lens's radius at rest and held (px), and the room round it in its canvas, for its shadow. */
var LENS = {
	rest: 22,
	held: 28,
	room: 26
};
/**
* Its glass is a dome: the bend runs from the rim to the middle. How far it bends at the rim and how much
* it magnifies (×), how far it parts the colours, and its line of light.
*/
var GLASS = {
	bend: .62,
	zoom: 1.12,
	split: .14,
	shine: 1,
	blurEdge: .6
};
/** The line between the two (px). */
var LINE = 2;
/** How it goes after the hand and the keys (RangeSlider's), and how it swings when it is first seen: so far (px), after so long (ms). */
var PACE = {
	follow: {
		omega: 30,
		zeta: 1
	},
	swing: {
		omega: 9,
		zeta: .38
	}
};
var SWING = {
	px: 26,
	after: 700
};
/** A label fades out over this many px as the line comes up to it. */
var FADE = 28;
/** The line, the lens on it and what they part: all of it goes after `part`, how much of `before` shows (0–1). */
function createSeam({ root, before, after, line, handle, canvas }, rules) {
	const engine = getGlassEngine();
	const ctx = canvas.getContext("2d");
	const now = {
		x: .5,
		v: 0
	};
	const press = {
		x: 0,
		v: 0
	};
	let goal = .5;
	let held = false;
	let pace = PACE.follow;
	let started = false;
	let size = {
		w: 0,
		h: 0
	};
	let rtl = false;
	let labels = [];
	let release = null;
	let ground = [
		0,
		0,
		0
	];
	/** Where the line is, from the left or from the top (px). */
	const at = () => {
		const { vertical } = rules();
		const part = clamp(now.x);
		return vertical ? part * size.h : (rtl ? 1 - part : part) * size.w;
	};
	const write = (transition = "none") => {
		const { vertical } = rules();
		const from = at();
		const share = from / Math.max(1, vertical ? size.h : size.w) * 100;
		const [first, last] = [`${(100 - share).toFixed(3)}%`, `${share.toFixed(3)}%`];
		const low = vertical ? `inset(0 0 ${first} 0)` : `inset(0 ${first} 0 0)`;
		const high = vertical ? `inset(${last} 0 0 0)` : `inset(0 0 0 ${last})`;
		const [mine, other] = rtl && !vertical ? [high, low] : [low, high];
		before.style.clipPath = mine;
		after.style.clipPath = other;
		line.style.transform = vertical ? `translateY(${from.toFixed(2)}px)` : `translateX(${from.toFixed(2)}px)`;
		handle.style.transform = vertical ? `translate(${(size.w / 2).toFixed(2)}px, ${from.toFixed(2)}px)` : `translate(${from.toFixed(2)}px, ${(size.h / 2).toFixed(2)}px)`;
		handle.style.setProperty("--glass-swell", (radius() / LENS.rest).toFixed(4));
		for (const el of [
			before,
			after,
			line,
			handle
		]) el.style.transition = transition;
		for (const { el, from: start, to } of labels) el.style.opacity = clamp((to > start ? from - start : start - from) / FADE).toFixed(3);
		if (view) view.repaint = true;
	};
	const radius = () => lerp(LENS.rest, LENS.held, clamp(press.x, -.1, 1.2));
	const step = (dt) => {
		const by = Math.min(dt, 1 / 30);
		let moving = stepSpring(press, held ? 1 : 0, SPRINGS.press, by);
		if (stepSpring(now, goal, pace, by)) {
			if (Math.abs(now.x - goal) * Math.max(size.w, size.h) < .1 && Math.abs(now.v) * Math.max(size.w, size.h) < 4) Object.assign(now, {
				x: goal,
				v: 0
			});
			else moving = true;
		}
		write();
		if (!moving) release = null;
		return moving;
	};
	const go = () => {
		if (!size.w) return;
		if (engine && !still()) return void (release ??= engine.drive(step));
		release?.();
		release = null;
		const slides = !engine && started && !held && !still();
		Object.assign(now, {
			x: goal,
			v: 0
		});
		Object.assign(press, {
			x: held ? 1 : 0,
			v: 0
		});
		write(slides ? "clip-path .25s cubic-bezier(0.2,0.8,0.2,1), transform .25s cubic-bezier(0.2,0.8,0.2,1)" : "none");
		engine?.wake();
	};
	const view = engine && ctx && {
		canvas,
		ctx,
		dirty: true,
		visible: false,
		step: () => rules().live && !!view?.visible,
		lens: (refresh) => {
			if (refresh) {
				const [r, g, b] = engine.resolveColor(surfaceColorOf(root));
				ground = [
					r,
					g,
					b
				];
			}
			if (!size.w) return null;
			const r = radius();
			const half = LENS.held * 1.1 + LENS.room;
			const box = root.getBoundingClientRect();
			const { vertical } = rules();
			const from = at();
			const [cx, cy] = vertical ? [size.w / 2, from] : [from, size.h / 2];
			const origin = {
				left: box.left + root.clientLeft + cx - half,
				top: box.top + root.clientTop + cy - half
			};
			return {
				left: -half,
				top: -half,
				width: 2 * half,
				height: 2 * half,
				unit: 2 * r / 120,
				cx: half,
				cy: half,
				hx: r,
				hy: r,
				radius: 999,
				bodyX: 0,
				bevel: 50,
				shadow: .22,
				shadowSoftness: 30,
				shadowOffset: 14,
				strength: 1,
				color: [
					1,
					1,
					1
				],
				surface: ground,
				edgeClear: 0,
				cursorLight: true,
				refraction: {
					paint: (back) => {
						back.fillStyle = rgbCss(ground);
						back.fillRect(0, 0, 2 * half, 2 * half);
						const region = {
							...origin,
							right: origin.left + 2 * half,
							bottom: origin.top + 2 * half
						};
						(rtl && !vertical ? [after, before] : [before, after]).forEach((side, i) => {
							const inner = side.firstElementChild;
							if (!inner) return;
							back.save();
							back.beginPath();
							if (vertical) back.rect(0, i * half, 2 * half, half);
							else back.rect(i * half, 0, half, 2 * half);
							back.clip();
							drawDom(back, inner, {
								origin,
								region,
								onStale: poke
							});
							back.restore();
						});
						back.fillStyle = "#ffffff";
						if (vertical) back.fillRect(0, half - LINE / 2, 2 * half, LINE);
						else back.fillRect(half - LINE / 2, 0, LINE, 2 * half);
					},
					refract: 0,
					magnify: 0,
					dispersion: 0,
					blurCenter: 0,
					blurEdge: GLASS.blurEdge,
					frost: 0,
					bezel: {
						depth: r,
						bend: r * GLASS.bend,
						zoom: GLASS.zoom,
						split: GLASS.split,
						shine: GLASS.shine
					}
				},
				screenX: origin.left + half,
				screenY: origin.top + half
			};
		},
		drawn: () => void (handle.dataset.glassReady = ""),
		lost: () => void delete handle.dataset.glassReady
	};
	const poke = () => {
		if (view) view.dirty = true;
		engine?.wake();
	};
	const measure = () => {
		size = {
			w: root.clientWidth,
			h: root.clientHeight
		};
		if (!size.w || !size.h) return;
		const { vertical } = rules();
		rtl = getComputedStyle(root).direction === "rtl";
		labels = [...root.querySelectorAll("[data-compare-label]")].map((el) => {
			const [low, long] = vertical ? [el.offsetTop, el.offsetHeight] : [el.offsetLeft, el.offsetWidth];
			const high = low + long;
			return el.dataset.compareLabel === "before" !== (rtl && !vertical) ? {
				el,
				from: high + 4,
				to: Infinity
			} : {
				el,
				from: low - 4,
				to: -Infinity
			};
		});
		if (!started) {
			now.x = goal;
			write();
			started = true;
		} else if (!release) write();
		poke();
	};
	const resized = new ResizeObserver(measure);
	resized.observe(root);
	const changed = new MutationObserver(poke);
	for (const side of [before, after]) changed.observe(side.firstElementChild ?? side, {
		subtree: true,
		childList: true,
		characterData: true,
		attributes: true
	});
	root.addEventListener("load", poke, true);
	let swings = 0;
	let touched = false;
	const inSight = new IntersectionObserver((entries) => {
		const entry = entries[entries.length - 1];
		if (view) view.visible = entry.isIntersecting;
		engine?.wake();
		clearTimeout(swings);
		if (touched || !engine || entry.intersectionRatio < .6 || still()) return;
		swings = window.setTimeout(() => {
			touched = true;
			pace = PACE.swing;
			now.v = SWING.px / Math.max(1, rules().vertical ? size.h : size.w) * PACE.swing.omega * 1.65;
			go();
		}, SWING.after);
	}, { threshold: [0, .6] });
	inSight.observe(root);
	if (view) engine?.add(view);
	measure();
	return {
		/** The value is another one now. */
		to: (part) => {
			if (part === goal) return;
			goal = part;
			pace = PACE.follow;
			if (started) go();
			else now.x = part;
		},
		hold: (on) => {
			held = on;
			go();
		},
		/** It has been found: it need not say so any more. */
		found: () => {
			touched = true;
			clearTimeout(swings);
			pace = PACE.follow;
		},
		/** Where the lens is seen (px), for a hand that takes hold of it. */
		at,
		measure,
		destroy: () => {
			release?.();
			release = null;
			clearTimeout(swings);
			resized.disconnect();
			changed.disconnect();
			inSight.disconnect();
			root.removeEventListener("load", poke, true);
			if (view) engine?.remove(view);
			delete handle.dataset.glassReady;
		}
	};
}
/** A picture fills its side; anything else has the whole of it as its box. */
var SIDE = "pointer-events-none col-start-1 row-start-1 grid min-w-0";
var FILL = "min-w-0 [&>img]:block [&>img]:size-full [&>img]:object-cover [&>picture>img]:block [&>picture>img]:size-full [&>picture>img]:object-cover [&>video]:block [&>video]:size-full [&>video]:object-cover";
/**
* The words lie over a picture, so they have a frost of their own: GlassMarker's pill, 4.5:1 over a white
* picture and over a black one. (By CSS and not a glass host: the cut goes by under it, and the glass's
* picture of the page would be a frame behind.)
*/
var WORD = `pointer-events-none absolute z-20 px-3 text-[13px] leading-[26px] font-medium select-none ${INK} ${FROST_PILL}`;
function GlassCompareSlider({ before, after, value, defaultValue = 50, onValueChange, onValueCommit, orientation = "horizontal", follow = false, nudge = true, live = false, beforeLabel = "Before", afterLabel = "After", label = "Compare", disabled = false, className = "", ...rest }) {
	const [current, setCurrent] = useValue(value, defaultValue, onValueChange);
	const shown = clamp(Number.isFinite(current) ? current : 50, 0, 100);
	const vertical = orientation === "vertical";
	const root = (0, import_react.useRef)(null);
	const one = (0, import_react.useRef)(null);
	const two = (0, import_react.useRef)(null);
	const line = (0, import_react.useRef)(null);
	const handle = (0, import_react.useRef)(null);
	const canvas = (0, import_react.useRef)(null);
	const seam = (0, import_react.useRef)(null);
	const rules = (0, import_react.useRef)({
		vertical,
		live
	});
	rules.current = {
		vertical,
		live
	};
	const first = (0, import_react.useRef)({
		part: shown / 100,
		nudge
	});
	(0, import_react.useLayoutEffect)(() => {
		if (!root.current || !one.current || !two.current || !line.current || !handle.current || !canvas.current) return;
		const made = createSeam({
			root: root.current,
			before: one.current,
			after: two.current,
			line: line.current,
			handle: handle.current,
			canvas: canvas.current
		}, () => rules.current);
		made.to(first.current.part);
		if (!first.current.nudge) made.found();
		seam.current = made;
		return () => {
			made.destroy();
			seam.current = null;
		};
	}, []);
	(0, import_react.useLayoutEffect)(() => {
		first.current.part = shown / 100;
		seam.current?.to(shown / 100);
	}, [shown]);
	(0, import_react.useEffect)(() => seam.current?.measure(), [
		vertical,
		beforeLabel,
		afterLabel,
		live
	]);
	const drag = (0, import_react.useRef)(null);
	const latest = (0, import_react.useRef)(shown);
	latest.current = shown;
	const over = (0, import_react.useRef)(null);
	const put = (event, by = 0) => {
		const box = event.currentTarget.getBoundingClientRect();
		const rtl = getComputedStyle(event.currentTarget).direction === "rtl";
		const part = vertical ? (event.clientY - by - box.top) / box.height : (event.clientX - by - box.left) / box.width;
		const next = Math.round(clamp(rtl && !vertical ? 1 - part : part) * 1e3) / 10;
		if (next !== latest.current) setCurrent(next);
	};
	const off = () => !!root.current?.hasAttribute("data-disabled");
	const onPointerDown = (event) => {
		if (off() || event.button !== 0 || drag.current) return;
		event.preventDefault();
		event.currentTarget.setPointerCapture(event.pointerId);
		seam.current?.found();
		const box = event.currentTarget.getBoundingClientRect();
		const from = (vertical ? event.clientY - box.top : event.clientX - box.left) - (seam.current?.at() ?? 0);
		const across = vertical ? event.clientX - box.left - box.width / 2 : event.clientY - box.top - box.height / 2;
		const by = Math.hypot(from, across) <= LENS.held + 4 ? from : 0;
		drag.current = {
			id: event.pointerId,
			by,
			before: shown,
			x: event.clientX,
			y: event.clientY,
			moved: false
		};
		seam.current?.hold(true);
		if (!by && event.pointerType === "mouse") put(event);
	};
	const onPointerMove = (event) => {
		const d = drag.current;
		if (!d) {
			if (!follow || event.pointerType === "touch" || off()) return;
			seam.current?.found();
			over.current ??= shown;
			return put(event);
		}
		if (event.pointerId !== d.id) return;
		if (off()) return onPointerUp(event);
		if (!d.moved) {
			const [dx, dy] = [Math.abs(event.clientX - d.x), Math.abs(event.clientY - d.y)];
			const [along, across] = vertical ? [dy, dx] : [dx, dy];
			if (event.pointerType !== "mouse" ? along < 6 || along < across : along < 2) return;
			d.moved = true;
		}
		put(event, d.by);
	};
	const onPointerUp = (event) => {
		const d = drag.current;
		if (!d || event.pointerId !== d.id) return;
		if (!d.moved && !d.by && event.type === "pointerup" && Math.hypot(event.clientX - d.x, event.clientY - d.y) < 10) put(event);
		if (event.type === "pointerup") {
			root.current?.setAttribute("data-by-hand", "");
			event.currentTarget.querySelector("input")?.focus({ preventScroll: true });
		}
		drag.current = null;
		seam.current?.hold(false);
		if (!follow || event.pointerType === "touch") queueMicrotask(() => latest.current !== d.before && onValueCommit?.(latest.current));
	};
	const onPointerLeave = () => {
		const was = over.current;
		over.current = null;
		if (was !== null && was !== latest.current) onValueCommit?.(latest.current);
	};
	const corners = /(^|\s)!?rounded-/.test(className) ? "" : "rounded-3xl";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Slider, {
		ref: root,
		...rest,
		value: Math.round(vertical ? 100 - shown : shown),
		onValueChange: (next) => {
			seam.current?.found();
			setCurrent(vertical ? 100 - next : next);
		},
		onValueCommit: (next) => onValueCommit?.(vertical ? 100 - next : next),
		largeStep: 10,
		orientation,
		disabled,
		format: (at) => `${vertical ? 100 - at : at}%`,
		className: `not-prose group/compare relative isolate grid ${fills(className)} grid-cols-[minmax(0,1fr)] grid-rows-[minmax(0,1fr)] overflow-hidden ${corners} ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStyles, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 481,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: two,
				className: SIDE,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: FILL,
					children: after
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 483,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 482,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: one,
				className: SIDE,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: FILL,
					children: before
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 486,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 485,
				columnNumber: 7
			}, this),
			beforeLabel !== null && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"data-compare-label": "before",
				className: `${WORD} start-3 ${vertical ? "top-3" : "bottom-3"}`,
				children: beforeLabel
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 489,
				columnNumber: 9
			}, this),
			afterLabel !== null && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"data-compare-label": "after",
				className: `${WORD} bottom-3 ${vertical ? "start-3" : "end-3"}`,
				children: afterLabel
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 494,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				ref: line,
				"aria-hidden": true,
				className: `pointer-events-none absolute top-0 left-0 z-10 bg-white shadow-[0_0_4px_rgb(0_0_0/0.25)] ${vertical ? "-mt-px h-0.5 w-full" : "-ml-px h-full w-0.5"}`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 499,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"data-drawer-no-drag": "",
				"data-carousel-no-drag": "",
				onPointerDown,
				onPointerMove,
				onPointerUp,
				onPointerCancel: onPointerUp,
				onPointerLeave,
				onBlur: () => root.current?.removeAttribute("data-by-hand"),
				onKeyDownCapture: (event) => {
					root.current?.removeAttribute("data-by-hand");
					if (!vertical || off() || event.key !== "Home" && event.key !== "End") return;
					event.preventDefault();
					event.stopPropagation();
					seam.current?.found();
					const next = event.key === "Home" ? 0 : 100;
					setCurrent(next);
					onValueCommit?.(next);
				},
				className: `absolute inset-0 z-30 [-webkit-tap-highlight-color:transparent] group-data-[disabled]/compare:cursor-default ${vertical ? "cursor-ns-resize touch-pan-x" : "cursor-ew-resize touch-pan-y"}`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SliderTrack, {
					className: "h-full",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SliderThumb, {
						"aria-label": label,
						className: "pointer-events-none size-px"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 523,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 522,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 500,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				ref: handle,
				"aria-hidden": true,
				className: "pointer-events-none absolute top-0 left-0 z-20 size-0 group-data-[disabled]/compare:opacity-40",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("canvas", {
					ref: canvas,
					className: "absolute max-w-none",
					style: {
						width: 0,
						height: 0,
						maxWidth: "none"
					}
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 528,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "absolute -inset-[22px] flex scale-(--glass-swell,1) items-center justify-center rounded-full outline-offset-3 outline-[#3291FF] group-not-data-by-hand/compare:group-has-[:focus-visible]/compare:outline-2 group-not-data-by-hand/compare:group-has-[:focus-visible]/compare:outline-solid",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"data-glass-fallback": "",
						className: "absolute inset-0 -z-10 rounded-full border border-white/70 bg-black/25 shadow-[0_1px_2px_rgb(0_0_0/0.05)] backdrop-blur-md"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 531,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						dir: "ltr",
						className: `flex items-center justify-between text-white [filter:drop-shadow(0_0_1px_rgb(0_0_0/1))_drop-shadow(0_0_2px_rgb(0_0_0/0.7))] ${vertical ? "h-[34px] flex-col" : "w-[34px]"}`,
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
							name: vertical ? "chevron-up" : "chevron-left",
							strokeWidth: 3,
							className: "size-3 rtl:scale-x-100!"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 534,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
							name: vertical ? "chevron-down" : "chevron-right",
							strokeWidth: 3,
							className: "size-3 rtl:scale-x-100!"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 535,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 533,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 529,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 527,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 465,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassCompareSlider as t };
