import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { T as stepSpring, _ as getGlassEngine, h as clamp, p as SPRINGS } from "./engine-BkCMjP0V.js";
import { Ot as still, et as giveWay, g as Glyph, ht as noWider, jt as useAnswers, u as FOCUS, xt as ownsTap } from "./glass-parts-DyUxHPok.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { t as GlassEmptyState } from "./glass-empty-state-B4CdT5wv.js";
import { o as drive } from "./glass-sortable-DidWyn8f.js";
//#region src/components/liquid-glass/glass-card-stack.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-card-stack.tsx";
/** GlassToast's pile: this much lower (px) and smaller for each card in front, and so many are seen. */
var PILE = {
	lower: 10,
	smaller: .05,
	seen: 3
};
/** A card that goes away goes as far as this (× its width), and begins to fade after this share of the way. */
var AWAY = {
	far: 1.1,
	fades: .4
};
/** GlassItem's hand: a finger has gone this far (px) before it is a drag, and let go it would go on for this long (ms). It leaves if it had come past this share of its width. */
var HAND = {
	slop: 8,
	on: 120,
	leaves: .35
};
/** Where there is no card to go to it gives at most this much (px): Sortable's band. */
var BAND = 24;
/** Reduced motion: how long it takes to fade (s). */
var FADE = .15;
/** What keeps the arrow keys for itself, and what keeps the pointer. */
var KEYED = "input,textarea,select,[contenteditable],[role=slider],audio,video";
var FIELDS = `${KEYED},[data-drawer-no-drag]`;
/** Room in the glass's picture of the page: as far as a card may be drawn past its place, for the ones that are only pushed. */
var SLACK = {
	x: 96,
	y: 48,
	fixedWidth: true
};
/** Until the glass has drawn, and without WebGL2: a line round each card, or white ones on each other would be one. */
var PLAIN = "not-data-[glass-tone]:border-black/10 not-data-[glass-tone]:shadow-sm";
function GlassCardStack({ children, value, defaultValue = 0, onValueChange, loop = false, variant = "glass", controls = true, previousLabel = "Previous card", nextLabel = "Next card", countLabel = (card, count) => `${card} of ${count}`, empty = "Nothing here", cardClassName = "", className = "", onKeyDown, ...rest }) {
	const cards = import_react.Children.toArray(children).map((child, i) => ({
		child,
		key: typeof child === "object" && "key" in child && child.key !== null ? String(child.key) : `.${i}`
	}));
	const keys = cards.map(({ key }) => key);
	const count = cards.length;
	const [own, setOwn] = (0, import_react.useState)({
		key: null,
		index: defaultValue,
		by: 1
	});
	const within = (at) => count ? (loop ? (Math.round(at) % count + count) % count : clamp(Math.round(at), 0, count - 1)) || 0 : 0;
	const known = own.key === null ? -1 : keys.indexOf(own.key);
	const given = value == null ? void 0 : within(value);
	const [asks, setAsks] = (0, import_react.useState)({
		given,
		all: []
	});
	let { all } = asks;
	if (asks.given !== given) {
		const echo = given === void 0 ? -1 : all.indexOf(given);
		all = echo < 0 ? [] : all.slice(echo + 1);
		setAsks({
			given,
			all
		});
	}
	const index = within(all.at(-1) ?? given ?? (known < 0 ? own.index : known));
	const top = count ? keys[index] : null;
	if (count && (own.key !== top || own.index !== index)) setOwn({
		...own,
		key: top,
		index
	});
	/** What was on top before, the cards that are on their way out (the last one first), and whether the top one came back in. */
	const [scene, setScene] = (0, import_react.useState)({
		top,
		index,
		out: [],
		back: false,
		missed: 0
	});
	if (scene.top !== top) {
		const was = scene.top === null ? -1 : keys.indexOf(scene.top);
		const on = (index - was + count) % count;
		const ahead = !loop ? index > was : on * 2 === count ? own.by > 0 : on * 2 < count;
		setScene({
			top,
			index,
			out: [...was >= 0 && top !== null && ahead ? [keys[was]] : [], ...scene.out].filter((key) => key !== top && keys.includes(key)),
			back: was >= 0 && !ahead,
			missed: scene.missed + (was < 0 && scene.top !== null ? 1 : 0)
		});
	} else if (scene.out.some((key) => !keys.includes(key))) setScene({
		...scene,
		out: scene.out.filter((key) => keys.includes(key))
	});
	const out = scene.top === top ? scene.out.filter((key) => keys.includes(key)) : [];
	const pile = [];
	for (let i = 0; i < Math.min(PILE.seen, loop ? count : count - index); i++) {
		const key = keys[(index + i) % count];
		if (!out.includes(key)) pile.push(key);
	}
	const can = (by) => count > 1 && (loop || !!cards[index + by]);
	const tell = useAnswers(given, () => index, () => setAsks({
		given,
		all: []
	}));
	const asked = (0, import_react.useRef)(index);
	(0, import_react.useLayoutEffect)(() => {
		asked.current = index;
	});
	const go = (to) => {
		const next = within(to);
		if (next === asked.current) return;
		setOwn({
			key: keys[next],
			index: next,
			by: Math.sign(to - asked.current)
		});
		asked.current = next;
		if (given !== void 0) setAsks((now) => ({
			...now,
			all: [...now.all, next]
		}));
		tell(next);
		onValueChange?.(next);
	};
	const root = (0, import_react.useRef)(null);
	const box = (0, import_react.useRef)(null);
	const els = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	const ways = (0, import_react.useRef)(/* @__PURE__ */ new Map());
	/** The pile is still this many places lower than it should be: a card was taken away from it. */
	const lift = (0, import_react.useRef)({
		x: 0,
		v: 0
	});
	const hold = (0, import_react.useRef)(null);
	const release = (0, import_react.useRef)(null);
	const now = (0, import_react.useRef)({
		pile,
		out,
		variant,
		can
	});
	now.current = {
		pile,
		out,
		variant,
		can
	};
	const wayOf = (key) => {
		let way = ways.current.get(key);
		if (!way) ways.current.set(key, way = {
			gone: {
				x: 0,
				v: 0
			},
			side: 0,
			faded: 0
		});
		return way;
	};
	const far = () => (box.current?.offsetWidth || 1) * AWAY.far;
	const start = () => box.current && getComputedStyle(box.current).direction === "rtl" ? 1 : -1;
	const paint = () => {
		const { pile, out, variant } = now.current;
		const calm = still();
		const reach = far();
		let deep = lift.current.x + (calm ? 0 : out.reduce((sum, key) => sum + 1 - clamp(wayOf(key).gone.x), 0));
		const write = (key, depth, z) => {
			const el = els.current.get(key);
			if (!el) return;
			const { gone, side, faded } = wayOf(key);
			const leaves = calm ? faded : clamp((Math.abs(gone.x) - AWAY.fades) / (1 - AWAY.fades));
			el.style.translate = `${(gone.x * side * reach).toFixed(2)}px ${(depth * PILE.lower).toFixed(2)}px`;
			el.style.scale = `${(1 - depth * PILE.smaller).toFixed(4)}`;
			el.style.opacity = `${Math.min(1 - leaves, clamp(PILE.seen + .5 - depth))}`;
			el.style.zIndex = String(z);
			const inside = el.querySelector(":scope > [data-glass-host] > [data-inside]");
			if (inside) inside.style.opacity = variant === "glass" ? String(1 - clamp(depth)) : "";
			el.firstElementChild?.dispatchEvent(new Event("glass-measure"));
		};
		out.forEach((key, i) => write(key, 0, 20 + out.length - i));
		pile.forEach((key, i) => {
			write(key, deep, 10 - i);
			deep += calm ? 1 : 1 - clamp(wayOf(key).gone.x);
		});
	};
	const step = (dt) => {
		const { pile, out } = now.current;
		const each = Math.min(dt, 1 / 30);
		const calm = still();
		let moves = false;
		const landed = [];
		for (const key of [...out, ...pile]) {
			const way = wayOf(key);
			const target = out.includes(key) ? 1 : 0;
			if (hold.current?.moves && hold.current.key === key) {
				way.gone = {
					x: hold.current.at,
					v: 0
				};
				way.faded = 0;
				continue;
			}
			if (calm) {
				way.gone.v = 0;
				if (!target) way.gone.x = 0;
				way.faded = clamp(way.faded + (target ? each : -each) / FADE);
				if (way.faded !== target) moves = true;
				else if (target) landed.push(key);
			} else {
				way.faded = 0;
				const goes = stepSpring(way.gone, target, SPRINGS.slide, each);
				if (target && way.gone.x > .98) landed.push(key);
				else moves ||= goes;
			}
		}
		if (calm) lift.current = {
			x: 0,
			v: 0
		};
		else moves = stepSpring(lift.current, 0, SPRINGS.slide, each) || moves;
		paint();
		if (landed.length) {
			for (const key of landed) {
				const { side } = wayOf(key);
				ways.current.set(key, {
					gone: {
						x: 0,
						v: 0
					},
					side,
					faded: 0
				});
				if (els.current.has(key)) els.current.get(key)?.animate({ opacity: [0, 1] }, {
					duration: 200,
					easing: "ease-out"
				});
			}
			setScene((was) => ({
				...was,
				out: was.out.filter((key) => !landed.includes(key))
			}));
		}
		if (!moves) release.current = null;
		return moves;
	};
	const latest = (0, import_react.useRef)(step);
	latest.current = step;
	const wake = () => {
		release.current ??= drive((dt) => latest.current(dt));
	};
	/** Whether the focus is in a card. What is taken out of the page with it says nothing of that. */
	const focused = (0, import_react.useRef)(false);
	const done = (0, import_react.useRef)(scene);
	(0, import_react.useLayoutEffect)(() => {
		if (done.current !== scene) {
			const was = done.current;
			done.current = scene;
			if (was.top !== scene.top) {
				for (const key of scene.out) wayOf(key).side ||= start();
				if (scene.back && scene.top !== null) {
					const way = wayOf(scene.top);
					if (!was.out.includes(scene.top)) Object.assign(way, {
						gone: {
							x: still() ? 0 : 1,
							v: 0
						},
						faded: 1,
						side: way.side || start()
					});
				}
				if (scene.missed !== was.missed && !still()) lift.current.x += 1;
				if (hold.current && hold.current.key !== scene.top) hold.current = null;
				const front = scene.top === null ? null : els.current.get(scene.top);
				const active = document.activeElement;
				const kept = active && box.current?.contains(active) && active !== box.current && !front?.contains(active);
				const lost = focused.current && (!active || active === document.body);
				if (kept || lost) (front ?? root.current)?.focus({ preventScroll: true });
			}
			wake();
		}
		paint();
	});
	(0, import_react.useEffect)(() => () => {
		release.current?.();
		release.current = null;
		hold.current = null;
	}, []);
	(0, import_react.useEffect)(() => {
		for (const key of ways.current.keys()) if (!keys.includes(key)) ways.current.delete(key);
	});
	(0, import_react.useLayoutEffect)(() => {
		const el = root.current;
		const frame = box.current?.parentElement;
		if (!el || !frame) return;
		const measure = () => {
			let around = el.parentElement;
			while (around && around !== document.body && getComputedStyle(around).overflowX === "visible") around = around.parentElement;
			const edge = !around || around === document.body ? {
				left: 0,
				right: document.documentElement.clientWidth
			} : around.getBoundingClientRect();
			const mine = el.getBoundingClientRect();
			const room = (px) => `${clamp(Math.floor(px), 0, Math.ceil(mine.width * AWAY.far) + 64)}px`;
			frame.style.setProperty("--glass-stack-left", room(mine.left - edge.left));
			frame.style.setProperty("--glass-stack-right", room(edge.right - mine.right));
		};
		measure();
		const size = new ResizeObserver(measure);
		size.observe(el);
		size.observe(document.documentElement);
		return () => size.disconnect();
	}, [count > 0]);
	const spent = (0, import_react.useRef)(false);
	const letGo = (event) => {
		const held = hold.current;
		if (!held || event && event.pointerId !== held.id) return;
		hold.current = null;
		if (!held.moves) return;
		const way = wayOf(held.key);
		if (event?.type === "pointerup") {
			ownsTap(event.currentTarget)();
			const [first, last] = [held.seen[0], held.seen[held.seen.length - 1]];
			const speed = last && last.time > first.time && event.timeStamp - last.time < 80 ? (last.x - first.x) / (last.time - first.time) : 0;
			const x = way.gone.x * way.side * far();
			way.gone.v = speed * way.side * 1e3 / far();
			if (can(1) && (x + speed * HAND.on) * way.side > (box.current?.offsetWidth ?? 0) * HAND.leaves) go(asked.current + 1);
		}
		wake();
	};
	const hand = {
		onPointerDown: (event) => {
			spent.current = false;
			const target = event.target;
			const front = top === null ? null : els.current.get(top);
			if (event.button !== 0 || !event.isPrimary || hold.current || !top || !front?.contains(target)) return;
			if (front.contains(target.closest(FIELDS))) return;
			ownsTap(event.currentTarget);
			const { gone, side } = wayOf(top);
			hold.current = {
				id: event.pointerId,
				key: top,
				x: event.clientX,
				y: event.clientY,
				from: gone.x * side * far(),
				at: gone.x,
				moves: false,
				seen: []
			};
		},
		onPointerMove: (event) => {
			const held = hold.current;
			if (!held || event.pointerId !== held.id) return;
			if (event.pointerType === "mouse" && !event.buttons) return letGo(null);
			const dx = event.clientX - held.x;
			if (!held.moves) {
				const dy = event.clientY - held.y;
				if (Math.hypot(dx, dy) < HAND.slop) return;
				if (Math.abs(dy) >= Math.abs(dx)) return void (hold.current = null);
				held.moves = true;
				held.x = event.clientX;
				spent.current = true;
				event.currentTarget.setPointerCapture(event.pointerId);
				getGlassEngine()?.dim(event.pointerId);
				getSelection()?.removeAllRanges();
				return;
			}
			const asked = held.from + dx;
			const x = can(1) ? asked : Math.sign(asked) * BAND * (1 - Math.exp(-Math.abs(asked) / 48));
			const way = wayOf(held.key);
			way.side = Math.sign(x) || way.side || start();
			held.at = Math.abs(x) / far();
			held.seen = [...held.seen.filter(({ time }) => event.timeStamp - time < 80), {
				time: event.timeStamp,
				x
			}];
			wake();
		},
		onPointerUp: letGo,
		onPointerCancel: letGo,
		onClickCapture: (event) => {
			if (!spent.current) return;
			spent.current = false;
			if (!event.detail) return;
			event.preventDefault();
			event.stopPropagation();
		},
		onDragStart: (event) => event.preventDefault()
	};
	(0, import_react.useEffect)(() => {
		const onEscape = (event) => {
			if (event.key !== "Escape" || !hold.current?.moves) return;
			event.preventDefault();
			event.stopPropagation();
			hold.current = null;
			wake();
		};
		addEventListener("keydown", onEscape, true);
		return () => removeEventListener("keydown", onEscape, true);
	}, []);
	const keyed = (event) => {
		onKeyDown?.(event);
		const target = event.target;
		if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || !count) return;
		if (!event.currentTarget.contains(target) || target.closest(`${KEYED},[role=tab],[role=radio],[role=option],[role=menuitem],[role=gridcell],[role=spinbutton]`)) return;
		const on = getComputedStyle(event.currentTarget).direction === "rtl" ? "ArrowLeft" : "ArrowRight";
		const to = event.key === on ? asked.current + 1 : event.key === "ArrowLeft" || event.key === "ArrowRight" ? asked.current - 1 : event.key === "Home" ? 0 : event.key === "End" ? count - 1 : null;
		if (to === null) return;
		event.preventDefault();
		go(to);
	};
	const said = count ? countLabel(index + 1, count) : "";
	const button = (by) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
		iconOnly: true,
		"aria-disabled": !can(by) || void 0,
		"aria-label": by > 0 ? nextLabel : previousLabel,
		onClick: () => go(asked.current + by),
		className: "relative before:absolute before:-inset-1.5 before:rounded-full aria-disabled:cursor-not-allowed aria-disabled:opacity-40",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: by > 0 ? "chevron-right" : "chevron-left" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 436,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 428,
		columnNumber: 5
	}, this);
	const byKey = new Map(cards.map((card) => [card.key, card.child]));
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: root,
		role: "group",
		tabIndex: count ? void 0 : -1,
		...rest,
		onKeyDown: keyed,
		className: `not-prose flex min-w-0 flex-col ${count ? "" : `rounded-[28px] ${FOCUS}`} ${/(^|\s)!?(w-|size-)/.test(className) ? "" : "w-full"} ${noWider(className)} ${className}`,
		children: !count ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "grid min-h-24 flex-1 place-items-center",
			children: typeof empty === "string" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyState, {
				size: "sm",
				title: empty
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 444,
				columnNumber: 95
			}, this) : empty
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 444,
			columnNumber: 9
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "pointer-events-none relative -mr-(--glass-stack-right,0px) -ml-(--glass-stack-left,0px) flex min-h-0 flex-1 flex-col overflow-x-clip pr-(--glass-stack-right,0px) pl-(--glass-stack-left,0px)",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: box,
				...hand,
				onFocus: () => void (focused.current = true),
				onBlur: () => void (focused.current = false),
				...controls && count > 1 ? void 0 : {
					tabIndex: count > 1 ? 0 : void 0,
					role: "group",
					"aria-label": said
				},
				"data-glass-skip": "",
				"data-drawer-no-drag": "",
				"data-carousel-no-drag": "",
				className: `pointer-events-auto relative isolate grid min-h-0 min-w-0 flex-1 touch-pan-y grid-cols-[minmax(0,1fr)] rounded-[28px] ${count > 1 ? "mb-5" : ""} ${FOCUS}`,
				children: [...out, ...pile].map((key) => {
					const depth = out.includes(key) ? 0 : pile.indexOf(key);
					const front = key === top;
					const inside = byKey.get(key);
					return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						ref: (el) => {
							if (el) els.current.set(key, el);
							else els.current.delete(key);
						},
						role: "group",
						"aria-label": countLabel(keys.indexOf(key) + 1, count),
						"aria-hidden": front ? void 0 : true,
						inert: !front,
						tabIndex: -1,
						className: `col-start-1 row-start-1 min-h-0 min-w-0 origin-bottom rounded-[28px] ${FOCUS} ${count > 1 ? "select-none [&_:is(input,textarea,[contenteditable])]:select-text [-webkit-touch-callout:none]" : ""}`,
						style: {
							translate: `0px ${depth * PILE.lower}px`,
							scale: `${1 - depth * PILE.smaller}`,
							zIndex: 10 - depth
						},
						children: variant === "bare" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "h-full",
							children: inside
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 480,
							columnNumber: 23
						}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
							slack: SLACK,
							className: `h-full ${PLAIN} ${giveWay(cardClassName, "p-5")} ${cardClassName}`,
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								"data-inside": "",
								className: "h-full",
								style: { opacity: depth ? 0 : 1 },
								children: inside
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 483,
								columnNumber: 25
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 482,
							columnNumber: 23
						}, this)
					}, key, false, {
						fileName: _jsxFileName,
						lineNumber: 465,
						columnNumber: 19
					}, this);
				})
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 449,
				columnNumber: 13
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 447,
			columnNumber: 11
		}, this), count > 1 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: controls ? "relative z-1 mt-4 flex shrink-0 items-center justify-center gap-3" : "contents",
			children: [
				controls && button(-1),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-live": "polite",
					className: controls ? `min-w-14 text-center text-[13px] leading-5 tabular-nums text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!` : "sr-only fixed!",
					children: said
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 496,
					columnNumber: 15
				}, this),
				controls && button(1)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 494,
			columnNumber: 13
		}, this)] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 446,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 442,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassCardStack as t };
