import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { T as stepSpring, _ as getGlassEngine } from "./engine-BkCMjP0V.js";
import { Vt as useValue, X as boardHeight, bt as ownWidth, g as Glyph } from "./glass-parts-DyUxHPok.js";
import { l as followGlass } from "./glass-layer-Cyo_Ij7I.js";
import { i as GlassButton, r as BUTTON_SQUARE } from "./glass-button-CZIWlU7M.js";
import { t as GlassScrollArea } from "./glass-scroll-area-ieZp-h5y.js";
//#region src/components/liquid-glass/glass-marquee.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-marquee.tsx";
/** How wide the fade is at each end (px). What has the focus comes to stand clear of it. */
var FADE = 48;
/** How it changes its speed: to a stand and back; after a throw; and on its way to what has the focus (that is useGrow's). It never swings. */
var PACE = {
	hold: {
		omega: 12,
		zeta: 1
	},
	throw: {
		omega: 4,
		zeta: 1
	},
	show: {
		omega: Math.sqrt(545),
		zeta: 1
	}
};
/** A press becomes a drag after this many px. */
var SLOP = {
	touch: 8,
	mouse: 3
};
/** No throw is faster (px a second). */
var FASTEST = 4e3;
/** More repeats than this are never made: something this small is not there yet (a picture that has not come). */
var MOST = 60;
/** What the keyboard stops at. */
var STOPS = "a[href],button,input,select,textarea,summary,iframe,audio,video,[tabindex],[contenteditable]";
var mod = (value, by) => (value % by + by) % by;
/** The run of it. `does` says what it is meant to do now, `onRepeats` how many repeats it needs after the row itself. */
function createStream(view, track, does, onRepeats) {
	/** From one round to the next, and what is seen of it (px). */
	let round = 0;
	let room = 0;
	/** 1, or -1 where the line begins at the right. */
	let sign = 1;
	/** How far it has run (px), how fast it does (px a second), and what it is to come to a stand at. */
	let at = 0;
	const speed = {
		x: 0,
		v: 0
	};
	let pace = PACE.hold;
	let goal = null;
	/** The browser's own animation of one round, over and over, made for this speed (its rate stays 1: at any other, a browser may run it on the page's thread), and whether it has it now. */
	let flow = null;
	let made = 1;
	let runs = false;
	let release = null;
	const held = {
		over: false,
		focus: false
	};
	let hand = null;
	/** The end of a drag is no press on what lies under it. */
	let dragged = false;
	const wanted = () => held.over || held.focus || hand || does().paused ? 0 : does().speed;
	const place = () => {
		if (flow) flow.currentTime = mod(at * Math.sign(made), round) / Math.abs(made) * 1e3;
	};
	/** Takes it from the browser, where it is. */
	const take = () => {
		if (!runs || !flow) return;
		runs = false;
		at = mod(Number(flow.currentTime) / 1e3 * made, round);
		flow.pause();
		place();
	};
	const give = () => {
		if (!flow || !speed.x) return;
		runs = true;
		made = speed.x;
		flow.effect?.updateTiming({
			duration: round / Math.abs(made) * 1e3,
			direction: made < 0 ? "reverse" : "normal"
		});
		place();
		flow.play();
		const now = document.timeline.currentTime;
		if (now !== null) flow.startTime = Number(now) - Number(flow.currentTime);
	};
	const step = (dt) => {
		const time = Math.min(dt, 1 / 30);
		let moving;
		if (goal === null) {
			moving = stepSpring(speed, wanted(), pace, time);
			at += speed.x * time;
		} else {
			const way = {
				x: at,
				v: speed.x
			};
			moving = stepSpring(way, goal, PACE.show, time);
			at = way.x;
			speed.x = way.v;
		}
		place();
		if (moving) return true;
		if (goal !== null) {
			goal = null;
			speed.x = speed.v = 0;
			if (wanted()) return true;
		}
		pace = PACE.hold;
		release = null;
		give();
		return false;
	};
	/** Something has changed: it goes over to that. */
	const wake = () => {
		if (!round || runs && goal === null && speed.x === wanted()) return;
		take();
		if (track.querySelector("[data-glass-host]")) followGlass(track);
		const engine = getGlassEngine();
		if (engine) return void (release ??= engine.drive(step));
		at = goal ?? at;
		goal = null;
		speed.x = wanted();
		place();
		give();
	};
	/** Brings what has the focus into sight, clear of the fade. */
	const show = () => {
		const target = document.activeElement;
		if (!round || !target) return;
		take();
		speed.x = speed.v = 0;
		at = mod(at, round);
		place();
		const { upright } = does();
		const [its, around] = [target.getBoundingClientRect(), view.getBoundingClientRect()];
		const start = upright ? its.top - around.top : sign < 0 ? around.right - its.right : its.left - around.left;
		const end = start + (upright ? its.height : its.width);
		const clear = Math.min(FADE, room / 4);
		const by = start < clear || end - start > room - 2 * clear ? start - clear : Math.max(0, end - (room - clear));
		goal = by && track.children[1].contains(target) ? Math.max(.01, at + by) : null;
		wake();
	};
	let known = "";
	/** The row's own size, to a part of a px: rounded, it would jump by that much in every round. */
	let box;
	const measure = () => {
		const { upright } = does();
		const row = track.children[1];
		const { direction, rowGap, columnGap } = getComputedStyle(track);
		const long = upright ? box?.blockSize ?? row.offsetHeight : box?.inlineSize ?? row.offsetWidth;
		const next = long ? long + (parseFloat(upright ? rowGap : columnGap) || 0) : 0;
		room = upright ? view.clientHeight : view.clientWidth;
		sign = !upright && direction === "rtl" ? -1 : 1;
		onRepeats(next ? Math.ceil(room / next) : 1);
		const now = `${next}|${upright}|${sign}`;
		if (now === known) return held.focus ? show() : void 0;
		take();
		at = round ? mod(at, next || 1) : Math.min(FADE, next);
		known = now;
		round = next;
		flow?.cancel();
		flow = null;
		if (!round) return;
		const from = Math.min(FADE, round) - round;
		flow = track.animate([from, from - round].map((px) => ({ transform: `translate${upright ? "Y" : "X"}(${px * sign}px)` })), {
			duration: round / Math.abs(made) * 1e3,
			direction: made < 0 ? "reverse" : "normal",
			iterations: Infinity
		});
		flow.pause();
		place();
		if (held.focus) show();
		else wake();
	};
	const size = new ResizeObserver((entries) => {
		box = entries.find((entry) => entry.target !== view)?.borderBoxSize?.[0] ?? box;
		measure();
	});
	size.observe(view);
	size.observe(track.children[1]);
	const quiet = () => {
		for (const row of track.children) {
			if (row === track.children[1]) continue;
			for (const el of row.querySelectorAll(STOPS)) if (el.getAttribute("tabindex") !== "-1") el.setAttribute("tabindex", "-1");
			for (const el of row.querySelectorAll("[id]")) el.removeAttribute("id");
		}
	};
	quiet();
	const watch = new MutationObserver(quiet);
	watch.observe(track, {
		subtree: true,
		childList: true,
		attributes: true,
		attributeFilter: [
			"id",
			"tabindex",
			"href"
		]
	});
	const along = (event) => does().upright ? event.clientY : event.clientX * sign;
	const down = (event) => {
		dragged = false;
		if (!does().draggable || hand || event.button !== 0 || !round) return;
		take();
		release?.();
		release = goal = null;
		speed.x = speed.v = 0;
		hand = {
			id: event.pointerId,
			from: along(event),
			at,
			moved: false,
			trail: []
		};
	};
	const move = (event) => {
		if (hand?.id !== event.pointerId) return;
		if (event.pointerType === "mouse" && !event.buttons) return drop(event);
		const now = along(event);
		if (!hand.moved) {
			const slop = SLOP[event.pointerType === "touch" ? "touch" : "mouse"];
			if (Math.abs(now - hand.from) < slop) return;
			hand.from += Math.sign(now - hand.from) * slop;
			hand.moved = true;
			view.setAttribute("data-held", "");
			try {
				view.setPointerCapture(event.pointerId);
			} catch {}
			if (track.querySelector("[data-glass-host]")) followGlass(track);
		}
		hand.trail.push({
			at: now,
			t: event.timeStamp
		});
		if (hand.trail.length > 40) hand.trail.shift();
		at = hand.at - (now - hand.from);
		place();
	};
	/** Let go: as fast as it was in the last tenth of a second. */
	const drop = (event) => {
		if (!hand || event && hand.id !== event.pointerId) return;
		const { moved, trail } = hand;
		hand = null;
		view.removeAttribute("data-held");
		if (moved && event?.type === "pointerup") {
			dragged = true;
			const [first, last] = [trail.find((point) => event.timeStamp - point.t < 100), trail.at(-1)];
			const time = first && last && event.timeStamp - last.t < 80 ? last.t - first.t : 0;
			if (time > 8) speed.x = Math.max(-4e3, Math.min(FASTEST, (first.at - last.at) / time * 1e3));
			pace = PACE.throw;
		}
		wake();
	};
	const listening = new AbortController();
	const on = (type, listener, capture = false) => view.addEventListener(type, listener, {
		capture,
		signal: listening.signal
	});
	on("pointerdown", down);
	on("pointermove", move);
	on("pointerup", drop);
	on("pointercancel", drop);
	on("dragstart", (event) => does().draggable && event.preventDefault());
	on("click", (event) => {
		if (!dragged || !event.detail) return;
		dragged = false;
		event.preventDefault();
		event.stopPropagation();
	}, true);
	on("pointerenter", (event) => {
		if (event.pointerType === "touch") return;
		held.over = true;
		wake();
	});
	on("pointerleave", () => {
		held.over = false;
		wake();
	});
	on("focusin", ({ target }) => {
		if (!(target instanceof Element) || !target.matches(":focus-visible")) return;
		held.focus = true;
		show();
	});
	on("focusout", ({ relatedTarget }) => {
		if (!held.focus || relatedTarget instanceof Node && view.contains(relatedTarget)) return;
		held.focus = false;
		goal = null;
		wake();
	});
	return {
		/** Its props have changed. */
		update() {
			if (!does().draggable) drop();
			measure();
			wake();
		},
		stop() {
			listening.abort();
			size.disconnect();
			watch.disconnect();
			release?.();
			release = null;
			flow?.cancel();
		}
	};
}
var CALM = "(prefers-reduced-motion: reduce)";
var onCalm = (listener) => {
	const media = matchMedia(CALM);
	media.addEventListener("change", listener);
	return () => media.removeEventListener("change", listener);
};
function GlassMarquee({ children, speed = 40, direction = "start", orientation = "horizontal", draggable = false, edges = "fade", paused: given, defaultPaused = false, onPausedChange, pauseLabel = "Pause", playLabel = "Play", className = "", contentClassName = "", "aria-label": label, "aria-labelledby": labelledBy, ...rest }) {
	const [paused, setPaused] = useValue(given, defaultPaused, onPausedChange);
	const calm = (0, import_react.useSyncExternalStore)(onCalm, () => matchMedia(CALM).matches, () => false);
	const upright = orientation === "vertical";
	const pace = Math.max(0, speed || 0) * (direction === "end" ? -1 : 1);
	const view = (0, import_react.useRef)(null);
	const track = (0, import_react.useRef)(null);
	const [repeats, setRepeats] = (0, import_react.useState)(1);
	const way = (0, import_react.useRef)({
		speed: pace,
		upright,
		paused,
		draggable
	});
	way.current = {
		speed: pace,
		upright,
		paused,
		draggable
	};
	const stream = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		if (!view.current || !track.current) return;
		const made = createStream(view.current, track.current, () => way.current, (count) => setRepeats(Math.max(1, Math.min(MOST, count))));
		stream.current = made;
		return () => {
			stream.current = null;
			made.stop();
		};
	}, [calm]);
	(0, import_react.useLayoutEffect)(() => stream.current?.update(), [
		calm,
		pace,
		upright,
		paused,
		draggable,
		contentClassName
	]);
	const has = (what, where) => new RegExp(`(^|\\s)!?(${what})`).test(where);
	const box = `${ownWidth(className) ? "" : "w-full"} ${upright ? boardHeight(className, "h-80", "[contain-intrinsic-height:20rem]") : ""} ${className}`;
	const inside = `${has("gap-", contentClassName) ? "" : "gap-10"} ${has("items-", contentClassName) ? "" : upright ? "items-stretch" : "items-center"} ${contentClassName}`;
	const named = label || labelledBy ? {
		role: "region",
		"aria-label": label,
		"aria-labelledby": labelledBy
	} : {};
	if (calm) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollArea, {
		orientation,
		edges,
		"aria-label": label,
		"aria-labelledby": labelledBy,
		className: box,
		contentClassName: `flex ${upright ? "flex-col" : ""} ${inside}`,
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 410,
		columnNumber: 7
	}, this);
	const mask = edges === "fade" ? `linear-gradient(${upright ? "to bottom" : "to right"},transparent,#000 ${FADE}px,#000 calc(100% - ${FADE}px),transparent)` : void 0;
	const row = `flex shrink-0 self-stretch [align-items:inherit] [gap:inherit] *:shrink-0 ${upright ? "flex-col" : ""}`;
	const repeat = (key) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"aria-hidden": true,
		className: `${row} motion-reduce:hidden`,
		children
	}, key, false, {
		fileName: _jsxFileName,
		lineNumber: 420,
		columnNumber: 5
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		...named,
		className: `flex min-w-0 gap-3 ${upright ? "flex-col items-center" : "items-center"} ${box}`,
		...rest,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref: view,
			className: `relative min-w-0 flex-1 overflow-clip ${upright ? "-mx-1 min-h-0 self-stretch" : "-my-1 py-1 [contain:inline-size]"} ${draggable ? `cursor-grab select-none data-held:cursor-grabbing data-held:*:pointer-events-none ${upright ? "touch-pan-x" : "touch-pan-y"}` : ""}`,
			style: {
				maskImage: mask,
				WebkitMaskImage: mask
			},
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: track,
				className: `flex will-change-transform ${upright ? "absolute inset-x-1 top-0 flex-col" : "w-max"} ${inside}`,
				children: [
					repeat(-1),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: row,
						children
					}, "row", false, {
						fileName: _jsxFileName,
						lineNumber: 434,
						columnNumber: 11
					}, this),
					Array.from({ length: repeats }, (_, i) => repeat(i))
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 432,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 426,
			columnNumber: 7
		}, this), pauseLabel !== null && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			size: "sm",
			"aria-label": paused ? playLabel : pauseLabel,
			className: `${BUTTON_SQUARE.sm} motion-reduce:hidden`,
			onClick: () => setPaused(!paused),
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: paused ? "play" : "pause" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 442,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 441,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 425,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassMarquee as t };
