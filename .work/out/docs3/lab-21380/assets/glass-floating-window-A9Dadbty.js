import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as require_react_dom } from "./index-D1FPASuO.js";
import { C as rubberBand, T as stepSpring, _ as getGlassEngine, d as PULL, h as clamp, p as SPRINGS } from "./engine-BkCMjP0V.js";
import { t as isComposing } from "./events-CO15QhpM.js";
import { Ft as useHold, Mt as useAsOpen, N as POP, Ot as still, Rt as useOpenAlong, V as SLIDE, Vt as useValue, _ as Going, d as FOCUS_INSIDE, g as Glyph, vt as openedOver, xt as ownsTap, zt as usePageBody } from "./glass-parts-DyUxHPok.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { l as PANE_GLASS, p as usePaneGlass, u as PANE_SHADOW } from "./glass-dialog-BFibqQsu.js";
//#region src/components/liquid-glass/glass-floating-window.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-floating-window.tsx";
/** How far it keeps from the edges (px), and the same on a narrow screen, which is one under `narrow`: there it stands at the foot, and takes `most` of the height. */
var EDGE = {
	wide: 16,
	tight: 8
};
var DOCK = {
	narrow: 480,
	most: .7
};
/** The pill: how tall, how wide at most, and the space between the pills of a narrow screen (px). The window's own corners. */
var PILL = {
	h: 44,
	most: 260,
	gap: 8
};
var CORNER = 24;
/** From place to place it goes as a sheet does, damped so that it lands about 1% past; a size that follows its content never swings; thrown, it glides. */
var PACE = {
	land: {
		omega: SPRINGS.press.omega,
		zeta: .82
	},
	grow: {
		omega: Math.sqrt(545),
		zeta: 1
	},
	glide: {
		omega: 7,
		zeta: 1
	}
};
/** A throw to a corner is aimed this far ahead (seconds of its speed). A sheet folds when it is pulled down by this share of its height, or thrown this fast (px/s). */
var THROW = {
	ahead: .22,
	down: .3,
	speed: 500
};
/** A key's step (px). */
var STEP = 16;
/** It pictures this much more of the page than lies behind it, and reads from that as it moves. */
var SLACK = {
	x: 192,
	y: 192
};
var SLACK_DOCKED = {
	y: 192,
	fixedWidth: true
};
var HANDLES = [
	{
		sides: {
			across: 0,
			down: -1
		},
		className: "inset-x-3 -top-1.5 h-2.5 cursor-ns-resize"
	},
	{
		sides: {
			across: 0,
			down: 1
		},
		className: "inset-x-3 -bottom-1.5 h-2.5 cursor-ns-resize"
	},
	{
		sides: {
			across: -1,
			down: 0
		},
		className: "inset-y-3 -left-1.5 w-2.5 cursor-ew-resize"
	},
	{
		sides: {
			across: 1,
			down: 0
		},
		className: "inset-y-3 -right-1.5 w-2.5 cursor-ew-resize"
	},
	{
		sides: {
			across: -1,
			down: -1
		},
		className: "-top-2 -left-2 size-5 cursor-nwse-resize pointer-coarse:size-8"
	},
	{
		sides: {
			across: 1,
			down: -1
		},
		className: "-top-2 -right-2 size-5 cursor-nesw-resize pointer-coarse:-top-4 pointer-coarse:-right-4 pointer-coarse:size-8"
	},
	{
		sides: {
			across: -1,
			down: 1
		},
		className: "-bottom-2 -left-2 size-5 cursor-nesw-resize pointer-coarse:size-8"
	},
	{
		sides: {
			across: 1,
			down: 1
		},
		className: "-right-2 -bottom-2 size-5 cursor-nwse-resize pointer-coarse:size-8"
	}
];
var KEYS = {
	ArrowLeft: {
		across: -1,
		down: 0
	},
	ArrowRight: {
		across: 1,
		down: 0
	},
	ArrowUp: {
		across: 0,
		down: -1
	},
	ArrowDown: {
		across: 0,
		down: 1
	}
};
var all = {
	front: [],
	pills: []
};
var listeners = /* @__PURE__ */ new Set();
var subscribe = (listener) => {
	listeners.add(listener);
	return () => void listeners.delete(listener);
};
var tell = () => listeners.forEach((listener) => listener());
var raise = (id) => {
	if (all.front.at(-1) === id) return;
	all.front = [...all.front.filter((one) => one !== id), id];
	tell();
};
/** Those pills stand in rows, from the end of the foot upwards: where one of them is, and how many rows there are. */
var rowsOf = (pills, room, width, id) => {
	let [x, row, count] = [
		0,
		0,
		0
	];
	const at = {
		x: 0,
		row: 0
	};
	for (const pill of pills) {
		if (pill.room !== room) continue;
		if (x > 0 && x + pill.w > width) [x, row] = [0, row + 1];
		if (pill.id === id) Object.assign(at, {
			x,
			row
		});
		x += pill.w + PILL.gap;
		count = row + 1;
	}
	return {
		...at,
		count
	};
};
var recall = (key) => {
	try {
		const kept = JSON.parse(key && localStorage.getItem(key) || "{}");
		return kept && typeof kept === "object" ? kept : {};
	} catch {
		return {};
	}
};
var remember = (key, kept) => {
	try {
		localStorage.setItem(key, JSON.stringify(kept));
	} catch {}
};
var SHAPE = [
	"x",
	"y",
	"w",
	"h",
	"r"
];
/** The window's place and size, which follow the hand, the keys, what it holds and the screen. */
function createFloat(id, host, pane, pill, rules, first) {
	let { place } = first;
	const size = {
		w: first.w,
		h: first.h
	};
	const now = Object.fromEntries(SHAPE.map((key) => [key, {
		x: 0,
		v: 0
	}]));
	let goal = {
		x: 0,
		y: 0,
		w: 0,
		h: 0,
		r: CORNER
	};
	let pace = PACE.land;
	let release = null;
	let room = {
		x: 0,
		y: 0,
		w: 0,
		h: 0
	};
	let docked = false;
	let started = false;
	let folded = rules().minimized;
	/** The screen (over a keyboard that is up, inside a phone's cutouts), or the box around it, less the edge it keeps from. */
	const measureRoom = () => {
		const box = rules().inline ? host.offsetParent : null;
		const seen = box ? null : window.visualViewport;
		const zoomed = seen && Math.abs(seen.scale - 1) > .01;
		const page = document.documentElement;
		const bar = page.hasAttribute("data-glass-gutter") ? parseFloat(page.style.getPropertyValue("--scrollbar-width")) || 0 : 0;
		const [w, h] = box ? [box.clientWidth, box.clientHeight] : [page.clientWidth - bar, seen && !zoomed ? seen.height : window.innerHeight];
		if (!w || !h) return;
		docked = w < DOCK.narrow;
		const edge = docked ? EDGE.tight : EDGE.wide;
		const safe = getComputedStyle(host);
		const [top, right, bottom, left] = [
			"top",
			"right",
			"bottom",
			"left"
		].map((side) => Math.max(edge, box ? 0 : parseFloat(safe.getPropertyValue(`--glass-safe-${side}`)) || 0));
		room = {
			x: left,
			y: top + (seen && !zoomed ? seen.offsetTop : 0),
			w: Math.max(0, w - left - right),
			h: Math.max(0, h - top - bottom)
		};
		rules().dock(docked);
	};
	/** Where it belongs, and how large. */
	const target = () => {
		const { minimized, line, least, inline } = rules();
		const w = docked ? room.w : Math.min(room.w, Math.max(size.w, Math.min(least.w, room.w)));
		pane.style.width = `${w}px`;
		pane.style.height = "";
		const tall = size.h && !docked ? size.h : pane.offsetHeight;
		const h = Math.min(tall, room.h * (docked ? DOCK.most : 1));
		pane.style.height = tall > h || size.h && !docked ? `${h}px` : "";
		const [bw, bh, r] = minimized ? [
			Math.min(pill.offsetWidth, PILL.most, room.w),
			PILL.h,
			PILL.h / 2
		] : [
			w,
			h,
			CORNER
		];
		let [x, y] = [place.right ? room.x + room.w - place.dx - bw : room.x + place.dx, place.bottom ? room.y + room.h - place.dy - bh : room.y + place.dy];
		const box = inline ? host.offsetParent : null;
		line(docked && minimized ? {
			room: box,
			w: bw
		} : null);
		if (docked) {
			const at = rowsOf(all.pills, box, room.w, id);
			const over = (minimized ? at.row : at.count) * (PILL.h + PILL.gap);
			x = !minimized || first.rtl ? room.x + at.x : room.x + room.w - at.x - bw;
			y = room.y + room.h - bh - over;
		}
		return {
			x: clamp(x, room.x, room.x + room.w - bw),
			y: clamp(y, room.y, room.y + room.h - bh),
			w: bw,
			h: bh,
			r
		};
	};
	/** The place it has at a point, from the corner that is nearest. */
	const placeAt = ({ x, y, w, h }) => {
		const [left, top] = [x - room.x, y - room.y];
		const [right, bottom] = [left + w / 2 > room.w / 2, top + h / 2 > room.h / 2];
		return {
			right,
			bottom,
			dx: Math.max(0, right ? room.w - left - w : left),
			dy: Math.max(0, bottom ? room.h - top - h : top)
		};
	};
	const save = () => !docked && rules().save({
		...place,
		width: Math.round(size.w),
		height: size.h && Math.round(size.h)
	});
	const write = () => {
		const { x, y, w, h, r } = now;
		host.style.translate = `${x.x.toFixed(2)}px ${y.x.toFixed(2)}px`;
		host.style.width = `${Math.max(1, w.x).toFixed(2)}px`;
		host.style.height = `${Math.max(1, h.x).toFixed(2)}px`;
		host.style.borderRadius = `${Math.max(0, r.x).toFixed(2)}px`;
		host.dispatchEvent(new Event("glass-measure"));
	};
	/** What it holds keeps its size while the window folds round it, into the corner the window stands by. */
	const hang = () => {
		const [right, bottom] = docked ? [!first.rtl, true] : [place.right, place.bottom];
		Object.assign(pane.style, {
			left: right ? "auto" : "0",
			right: right ? "0" : "auto",
			top: bottom ? "auto" : "0",
			bottom: bottom ? "0" : "auto"
		});
		host.style.setProperty("--transform-origin", `${bottom ? "bottom" : "top"} ${right ? "right" : "left"}`);
	};
	const land = () => {
		for (const key of SHAPE) now[key] = {
			x: goal[key],
			v: 0
		};
	};
	const step = (dt) => {
		let moving = false;
		for (const key of SHAPE) {
			stepSpring(now[key], goal[key], pace, Math.min(dt, 1 / 30));
			if (Math.abs(now[key].x - goal[key]) < .2 && Math.abs(now[key].v) < 8) now[key] = {
				x: goal[key],
				v: 0
			};
			else moving = true;
		}
		const edge = docked ? EDGE.tight : EDGE.wide;
		now.x.x = clamp(now.x.x, room.x - edge, Math.max(room.x, room.x + room.w + edge - now.w.x));
		if (!docked) now.y.x = clamp(now.y.x, room.y - edge, Math.max(room.y, room.y + room.h + edge - now.h.x));
		write();
		if (!moving) release = null;
		return moving;
	};
	const go = (how) => {
		if (drag) return;
		const next = target();
		hang();
		if (started && SHAPE.every((key) => next[key] === goal[key])) return;
		goal = next;
		pace = how ?? PACE.land;
		const engine = getGlassEngine();
		if (!how || !started || still() || !engine) {
			const { translate, width, height, borderRadius } = getComputedStyle(host);
			release?.();
			release = null;
			land();
			write();
			if (how && started && !still()) host.animate([{
				translate,
				width,
				height,
				borderRadius
			}, {}], SLIDE);
			started = true;
			return;
		}
		release ??= engine.drive(step);
	};
	let drag = null;
	let trail = [];
	const spend = ownsTap(host);
	const box = () => ({
		x: now.x.x,
		y: now.y.x,
		w: now.w.x,
		h: now.h.x
	});
	const down = (event, el, sides) => {
		deaf?.();
		if (drag || event.button !== 0 || docked && (sides || rules().minimized)) return;
		release?.();
		release = null;
		for (const key of SHAPE) now[key].v = 0;
		drag = {
			id: event.pointerId,
			sides,
			x: event.clientX,
			y: event.clientY,
			box: box(),
			place,
			size: { ...size },
			moved: false,
			el
		};
		trail = [];
		el.addEventListener("pointermove", move);
		el.addEventListener("pointerup", up);
		el.addEventListener("pointercancel", up);
		try {
			el.setPointerCapture(event.pointerId);
		} catch {}
		if (sides) hold();
	};
	const hold = () => {
		if (drag) drag.moved = true;
		host.setAttribute("data-held", "");
	};
	const move = (event) => {
		if (!drag || event.pointerId !== drag.id) return;
		let [dx, dy] = [event.clientX - drag.x, event.clientY - drag.y];
		if (!drag.moved) {
			const [far, slop] = [Math.hypot(dx, dy), event.pointerType === "touch" ? 8 : 3];
			if (far < slop) return;
			hold();
			drag.x += dx * slop / far;
			drag.y += dy * slop / far;
			[dx, dy] = [event.clientX - drag.x, event.clientY - drag.y];
		}
		trail.push({
			x: event.clientX,
			y: event.clientY,
			t: event.timeStamp
		});
		if (trail.length > 40) trail.shift();
		const from = drag.box;
		if (drag.sides) return pull(from, drag.sides, dx, dy);
		const give = (value, low, high) => {
			const held = clamp(value, low, Math.max(low, high));
			return held + rubberBand(value - held, (docked ? EDGE.tight : EDGE.wide) * .9, PULL.resistance);
		};
		now.x.x = docked ? from.x : give(from.x + dx, room.x, room.x + room.w - from.w);
		now.y.x = docked && dy > 0 ? from.y + dy : give(from.y + dy, room.y, room.y + room.h - from.h);
		draw();
	};
	/** On the engine's frame, with its glass. */
	const draw = () => {
		const engine = getGlassEngine();
		if (!engine) return write();
		release ??= engine.drive(() => {
			release = null;
			write();
			return false;
		});
	};
	/** One edge or two go with the hand; the others stay. */
	const pull = (from, { across, down }, dx, dy) => {
		const { least } = rules();
		const along = (side, by, start, length, min, low, high) => {
			const most = Math.min(min, high - low);
			if (side < 0) {
				const to = clamp(start + by, low, start + length - most);
				return [to, start + length - to];
			}
			return [start, side > 0 ? clamp(length + by, most, high - start) : length];
		};
		const [x, w] = along(across, dx, from.x, from.w, least.w, room.x, room.x + room.w);
		let [y, h] = along(down, dy, from.y, from.h, least.h, room.y, room.y + room.h);
		size.w = w;
		if (down) size.h = h;
		pane.style.width = `${w}px`;
		if (size.h === void 0) {
			pane.style.height = "";
			h = Math.min(pane.offsetHeight, room.h);
			y = place.bottom ? from.y + from.h - h : from.y;
		}
		pane.style.height = size.h === void 0 ? "" : `${h}px`;
		Object.assign(now, {
			x: {
				x,
				v: 0
			},
			y: {
				x: clamp(y, room.y, room.y + room.h - h),
				v: 0
			},
			w: {
				x: w,
				v: 0
			},
			h: {
				x: h,
				v: 0
			}
		});
		draw();
	};
	/** The click that may follow a drag is heard by nobody: not by the pill or the title, and after a finger's, which may have left the window behind, not by the page either. What waits for one that does not come goes with the next press. */
	let deaf = null;
	const drop = () => {
		if (!drag) return;
		drag.el.removeEventListener("pointermove", move);
		drag.el.removeEventListener("pointerup", up);
		drag.el.removeEventListener("pointercancel", up);
		host.removeAttribute("data-held");
		release?.();
		release = null;
		drag = null;
		goal = {
			...goal,
			x: NaN
		};
	};
	const up = (event) => {
		if (!drag || event.pointerId !== drag.id) return;
		const { moved, sides, el, box: from } = drag;
		if (event.type === "pointercancel") return cancel();
		drop();
		if (!moved) return go(PACE.land);
		spend();
		const hush = (click) => {
			if (click.detail > 0) click.stopPropagation();
			deaf?.();
		};
		el.addEventListener("click", hush, true);
		deaf = () => {
			el.removeEventListener("click", hush, true);
			deaf = null;
		};
		const [first, last] = [trail.find((point) => event.timeStamp - point.t < 100), trail.at(-1)];
		const time = first && last && event.timeStamp - last.t < 80 ? last.t - first.t : 0;
		const v = time > 8 && !sides && !still() ? {
			x: (last.x - first.x) / time * 1e3,
			y: (last.y - first.y) / time * 1e3
		} : {
			x: 0,
			y: 0
		};
		const at = box();
		if (docked) {
			now.y.v = v.y;
			if (at.y - from.y > from.h * THROW.down || v.y > THROW.speed) return rules().fold(true);
			return go(PACE.land);
		}
		const { snap } = rules();
		const ahead = sides ? 0 : snap ? THROW.ahead : 1 / PACE.glide.omega;
		place = placeAt({
			...at,
			x: clamp(at.x + v.x * ahead, room.x, room.x + room.w - at.w),
			y: clamp(at.y + v.y * ahead, room.y, room.y + room.h - at.h)
		});
		if (snap && !sides) place = {
			...place,
			dx: 0,
			dy: 0
		};
		const how = snap || sides ? PACE.land : PACE.glide;
		const next = target();
		for (const [key, speed] of [["x", v.x], ["y", v.y]]) now[key].v = clamp(speed, ...next[key] < now[key].x ? [how.omega * (next[key] - now[key].x), 0] : [0, how.omega * (next[key] - now[key].x)]);
		go(how);
		save();
	};
	/** Escape, or a touch that the page has taken: back to where it was. */
	const cancel = () => {
		if (!drag) return false;
		const was = drag;
		drop();
		place = was.place;
		Object.assign(size, was.size);
		go(PACE.land);
		return true;
	};
	const fit = () => {
		measureRoom();
		if (room.w) go(null);
	};
	const grown = new ResizeObserver(() => {
		if (!started) return fit();
		if (!drag) go(PACE.grow);
	});
	measureRoom();
	if (room.w) go(null);
	for (const el of [
		pane,
		pill,
		pane.lastElementChild?.firstElementChild
	]) if (el) grown.observe(el);
	const around = new ResizeObserver(fit);
	if (rules().inline && host.offsetParent) around.observe(host.offsetParent);
	window.addEventListener("resize", fit);
	window.visualViewport?.addEventListener("resize", fit);
	window.visualViewport?.addEventListener("scroll", fit);
	return {
		down,
		cancel,
		/** It folds, it opens, or a pill under its own has gone. */
		update: () => {
			const { minimized } = rules();
			if (minimized !== folded) cancel();
			folded = minimized;
			go(PACE.land);
		},
		/** By keys: one step, or, where it only rests in corners, the corner on that side. */
		nudge: ({ across, down }, sized) => {
			if (docked) return;
			const at = {
				x: goal.x,
				y: goal.y,
				w: goal.w,
				h: goal.h
			};
			if (sized) {
				const { least } = rules();
				size.w = clamp(at.w + across * STEP, Math.min(least.w, room.w), room.w);
				if (down) size.h = clamp(at.h + down * STEP, Math.min(least.h, room.h), room.h);
			} else if (rules().snap) place = {
				right: across ? across > 0 : place.right,
				bottom: down ? down > 0 : place.bottom,
				dx: 0,
				dy: 0
			};
			else place = placeAt({
				...at,
				x: clamp(at.x + across * STEP, room.x, room.x + room.w - at.w),
				y: clamp(at.y + down * STEP, room.y, room.y + room.h - at.h)
			});
			go(PACE.land);
			save();
		},
		/** Round the screen, the way a clock goes. */
		turn: () => {
			place = {
				right: place.bottom ? false : true,
				bottom: place.right,
				dx: 0,
				dy: 0
			};
			go(PACE.land);
			save();
		},
		destroy: () => {
			drop();
			release?.();
			release = null;
			grown.disconnect();
			around.disconnect();
			window.removeEventListener("resize", fit);
			window.visualViewport?.removeEventListener("resize", fit);
			window.visualViewport?.removeEventListener("scroll", fit);
		}
	};
}
function Pane({ children, title, icon, minimized: ownMinimized, defaultMinimized = false, onMinimizedChange, corner = "bottom-end", snap = false, resizable = true, width = 320, height, minWidth = 220, minHeight = 140, storageKey, inline = false, moveLabel = "Move", moveHint = "Arrow keys move it, with Shift they size it. Enter takes it to the next corner.", minimizeLabel = "Minimize", closeLabel = "Close", className = "", bodyClassName = "", tint = PANE_GLASS.tint, blur = PANE_GLASS.blur, optics, style, leaving, close, back, asked, ...rest }) {
	const id = (0, import_react.useId)();
	const [kept] = (0, import_react.useState)(() => recall(storageKey));
	const [minimized, setMinimized] = useValue(ownMinimized, kept.minimized ?? defaultMinimized, onMinimizedChange);
	const [docked, setDocked] = (0, import_react.useState)(false);
	const inner = (0, import_react.useRef)(null);
	const pane = (0, import_react.useRef)(null);
	const pill = (0, import_react.useRef)(null);
	const fold = (0, import_react.useRef)(null);
	const float = (0, import_react.useRef)(null);
	const glass = usePaneGlass(optics);
	const order = (0, import_react.useSyncExternalStore)(subscribe, () => all.front.indexOf(id), () => 0);
	const pills = (0, import_react.useSyncExternalStore)(subscribe, () => all.pills, () => all.pills);
	const line = (pill) => {
		const was = all.pills.find((one) => one.id === id);
		if (pill ? was?.room === pill.room && Math.abs(was.w - pill.w) < 1 : !was) return;
		if (!pill) all.pills = all.pills.filter((one) => one !== was);
		else all.pills = was ? all.pills.map((one) => one === was ? {
			...pill,
			id
		} : one) : [...all.pills, {
			...pill,
			id
		}];
		tell();
	};
	(0, import_react.useEffect)(() => {
		raise(id);
		return () => {
			all.front = all.front.filter((one) => one !== id);
			all.pills = all.pills.filter((one) => one.id !== id);
			tell();
		};
	}, [id]);
	const last = (0, import_react.useRef)(null);
	const keep = () => {
		if (storageKey && last.current) remember(storageKey, {
			...last.current,
			minimized
		});
	};
	const rules = {
		inline,
		snap,
		minimized,
		least: {
			w: minWidth,
			h: minHeight
		},
		line,
		fold: setMinimized,
		dock: setDocked,
		save: (next) => {
			last.current = next;
			keep();
		}
	};
	const latest = (0, import_react.useRef)(rules);
	latest.current = rules;
	(0, import_react.useLayoutEffect)(() => {
		const host = inner.current?.parentElement;
		if (!host || !pane.current || !pill.current) return;
		const rtl = getComputedStyle(host).direction === "rtl";
		const place = {
			right: kept.right ?? corner.endsWith("end") !== rtl,
			bottom: kept.bottom ?? corner.startsWith("bottom"),
			dx: Number(kept.dx) || 0,
			dy: Number(kept.dy) || 0
		};
		last.current = {
			...place,
			width: kept.width,
			height: kept.height
		};
		float.current = createFloat(id, host, pane.current, pill.current, () => latest.current, {
			place,
			w: Number(kept.width) || width,
			h: Number(kept.height) || height,
			rtl
		});
		return () => {
			float.current?.destroy();
			float.current = null;
		};
	}, []);
	(0, import_react.useLayoutEffect)(() => float.current?.update(), [minimized, pills]);
	const first = (0, import_react.useRef)(true);
	/** One of its buttons was pressed: it goes with what it was on, and the other one has the focus. */
	const pressed = (0, import_react.useRef)(false);
	const turn = (next) => {
		pressed.current = true;
		setMinimized(next);
	};
	(0, import_react.useEffect)(() => {
		if (first.current) return void (first.current = false);
		keep();
		if (pressed.current) (minimized ? pill : fold).current?.focus({ preventScroll: true });
		pressed.current = false;
	}, [minimized]);
	(0, import_react.useLayoutEffect)(() => {
		if (!leaving || !(asked.current || inner.current?.parentElement?.contains(document.activeElement))) return;
		const to = back.current;
		if (to instanceof HTMLElement && to.isConnected) to.focus({ preventScroll: true });
	}, [leaving]);
	const hold = useHold();
	(0, import_react.useLayoutEffect)(() => {
		const host = inner.current?.parentElement;
		return host ? hold?.own(host) : void 0;
	}, [hold]);
	const press = (sides) => (event) => float.current?.down(event.nativeEvent, event.currentTarget, sides);
	const has = (what, where) => new RegExp(`(^|\\s)!?(${what})-`).test(where);
	const name = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [icon && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "flex shrink-0 [&_svg]:size-4",
		children: icon
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 656,
		columnNumber: 16
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "truncate",
		children: title
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 657,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 655,
		columnNumber: 5
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
		role: "dialog",
		"aria-labelledby": minimized ? `${id}-pill` : `${id}-title`,
		...rest,
		"data-glass-skip": "",
		"data-docked": docked ? "" : void 0,
		"data-minimized": minimized ? "" : void 0,
		"data-ending-style": leaving ? "" : void 0,
		inert: leaving,
		surface: "liquid",
		tint,
		blur,
		optics: glass,
		slack: docked ? SLACK_DOCKED : SLACK,
		className: `group/glass ${inline ? "absolute" : "fixed"} top-0 left-0 ${has("z", className) ? "" : "z-[calc(50+var(--glass-window-order))]"} rounded-3xl overflow-visible! text-sm outline-none [--glass-safe-bottom:env(safe-area-inset-bottom,0px)] [--glass-safe-left:env(safe-area-inset-left,0px)] [--glass-safe-right:env(safe-area-inset-right,0px)] [--glass-safe-top:env(safe-area-inset-top,0px)] ${POP} starting:scale-[0.92] starting:opacity-0 ${className}`,
		style: {
			"--glass-window-order": Math.max(0, order),
			...style
		},
		onPointerDownCapture: (event) => {
			rest.onPointerDownCapture?.(event);
			raise(id);
		},
		onFocus: (event) => {
			rest.onFocus?.(event);
			raise(id);
			if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) back.current = event.relatedTarget;
		},
		onKeyDown: (event) => {
			rest.onKeyDown?.(event);
			if (event.key !== "Escape" || event.defaultPrevented || isComposing(event) || openedOver(event.currentTarget, event.target)) return;
			event.preventDefault();
			if (!float.current?.cancel()) close();
		},
		onSubmit: (event) => {
			rest.onSubmit?.(event);
			const form = event.target;
			const { submitter } = event.nativeEvent;
			if ((submitter?.getAttribute("formmethod") ?? form.getAttribute("method"))?.toLowerCase() !== "dialog" || form.closest("[role=dialog],[role=alertdialog],[data-slot=hover-card-content],[data-glass-popup]") !== event.currentTarget) return;
			event.preventDefault();
			close();
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				ref: inner,
				"aria-hidden": true,
				className: PANE_SHADOW
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 705,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "absolute -inset-px overflow-clip rounded-[inherit]",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					ref: pane,
					inert: minimized,
					className: `absolute flex max-w-none flex-col transition-opacity ${minimized ? "opacity-0 duration-150" : "opacity-100 delay-100 duration-200"}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: `relative flex shrink-0 items-center gap-2 pe-2.5 ${docked ? "h-12 pt-1.5" : "h-11"}`,
							children: [
								docked && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									"aria-hidden": true,
									className: "absolute top-1.5 left-1/2 h-[5px] w-9 -translate-x-1/2 rounded-full bg-current/25"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 715,
									columnNumber: 24
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
									type: "button",
									"aria-labelledby": `${id}-move ${id}-title`,
									"aria-describedby": docked ? void 0 : `${id}-hint`,
									onPointerDown: press(null),
									onClick: (event) => {
										if (event.detail > 0) return;
										if (docked) turn(true);
										else float.current?.turn();
									},
									onKeyDown: (event) => {
										const sides = KEYS[event.key];
										if (!sides || event.ctrlKey || event.metaKey || event.altKey) return;
										event.preventDefault();
										if (!event.shiftKey || resizable) float.current?.nudge(sides, event.shiftKey);
									},
									className: `flex h-full min-w-0 flex-1 cursor-grab touch-none items-center gap-2 rounded-t-3xl ps-4 text-start font-semibold select-none in-data-[held]:cursor-grabbing ${FOCUS_INSIDE}`,
									children: [
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											id: `${id}-move`,
											className: "sr-only",
											children: moveLabel
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 737,
											columnNumber: 15
										}, this),
										icon && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											className: "flex shrink-0 [&_svg]:size-4",
											children: icon
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 740,
											columnNumber: 24
										}, this),
										/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
											id: `${id}-title`,
											className: "truncate",
											children: title
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 741,
											columnNumber: 15
										}, this)
									]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 717,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
									id: `${id}-hint`,
									hidden: true,
									children: moveHint
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 745,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
									ref: fold,
									size: "sm",
									variant: "bare",
									iconOnly: true,
									"aria-label": minimizeLabel,
									"aria-expanded": true,
									onClick: () => turn(true),
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "minus" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 749,
										columnNumber: 15
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 748,
									columnNumber: 13
								}, this),
								/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
									size: "sm",
									variant: "bare",
									iconOnly: true,
									"aria-label": closeLabel,
									onClick: close,
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "close" }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 752,
										columnNumber: 15
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 751,
									columnNumber: 13
								}, this)
							]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 713,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: `min-h-0 flex-1 overflow-y-auto overscroll-contain ${NO_BARS}`,
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: `min-h-full overflow-clip wrap-break-word ${has("p|px|ps|pe|pl|pr", bodyClassName) ? "" : "px-4"} ${has("p|py|pt|pb", bodyClassName) ? "" : "pt-1 pb-4"} ${bodyClassName}`,
								children
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 757,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 755,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 759,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 708,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
					ref: pill,
					type: "button",
					"data-glass-pick": "",
					id: `${id}-pill`,
					inert: !minimized,
					"aria-expanded": false,
					onPointerDown: press(null),
					onClick: () => turn(false),
					className: `absolute start-0 top-0 flex h-11 max-w-[260px] cursor-pointer touch-none items-center gap-2 rounded-full px-4 font-semibold whitespace-nowrap select-none motion-safe:active:scale-[0.97] ${FOCUS_INSIDE} ${minimized ? "opacity-100 [transition:opacity_.2s_.1s,scale_.15s]" : "opacity-0 [transition:opacity_.15s]"}`,
					children: [name, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
						name: "chevron-up",
						className: "opacity-60"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 774,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 762,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 707,
				columnNumber: 7
			}, this),
			resizable && !docked && !minimized && HANDLES.map(({ sides, className: at }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				onPointerDown: press(sides),
				className: `absolute touch-none select-none ${at}`
			}, at, false, {
				fileName: _jsxFileName,
				lineNumber: 777,
				columnNumber: 88
			}, this))
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 661,
		columnNumber: 5
	}, this);
}
function GlassFloatingWindow({ open: given, defaultOpen = true, onOpenChange, ...rest }) {
	const [shown, setOpen] = useValue(given, defaultOpen, onOpenChange);
	const open = useOpenAlong(shown, given === void 0 ? void 0 : () => setOpen(false));
	const { title, icon, children } = useAsOpen(open, {
		title: rest.title,
		icon: rest.icon,
		children: rest.children
	});
	const body = usePageBody();
	const [there, setThere] = (0, import_react.useState)(open);
	if (open && !there) setThere(true);
	(0, import_react.useEffect)(() => {
		if (open || !there) return;
		const timer = setTimeout(() => setThere(false), 160);
		return () => clearTimeout(timer);
	}, [open, there]);
	const back = (0, import_react.useRef)(null);
	const root = (0, import_react.useRef)(false);
	(0, import_react.useLayoutEffect)(() => {
		if (open && root.current && document.activeElement !== document.body) back.current = document.activeElement;
		root.current = true;
	}, [open]);
	/** One of its own buttons or Escape asked for it. */
	const asked = (0, import_react.useRef)(false);
	const close = () => {
		asked.current = true;
		setOpen(false);
		setTimeout(() => asked.current = false);
	};
	if (!there || !body) return null;
	const window = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Pane, {
		...rest,
		title,
		icon,
		leaving: !open,
		close,
		back,
		asked,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Going, {
			open,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 815,
			columnNumber: 7
		}, this)
	}, rest.storageKey, false, {
		fileName: _jsxFileName,
		lineNumber: 814,
		columnNumber: 5
	}, this);
	return rest.inline ? window : (0, import_react_dom.createPortal)(window, body);
}
//#endregion
export { GlassFloatingWindow as t };
