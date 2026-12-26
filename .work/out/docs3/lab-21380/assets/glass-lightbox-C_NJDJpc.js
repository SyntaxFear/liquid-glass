import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { C as rubberBand, T as stepSpring, _ as getGlassEngine, d as PULL, h as clamp, p as SPRINGS } from "./engine-BkCMjP0V.js";
import { Ot as still, P as PRESS, Pt as useGoesAlong, Vt as useValue, g as Glyph, rt as heedless, u as FOCUS, xt as ownsTap } from "./glass-parts-DyUxHPok.js";
import { i as GlassButton, r as BUTTON_SQUARE } from "./glass-button-CZIWlU7M.js";
import { t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { t as GlassEmptyState } from "./glass-empty-state-B4CdT5wv.js";
import { n as GlassImage } from "./glass-aspect-ratio-DetnJdZi.js";
import { a as DialogContent, n as Dialog, t as useFullWindow, u as createDialogController } from "./glass-gutter-CabS3MNF.js";
import { n as GlassSpinner } from "./glass-spinner-CrhSBxxL.js";
//#region src/components/liquid-glass/glass-lightbox.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-lightbox.tsx";
/**
* How it flies up and into a zoom: the kit's press spring, damped as a sheet's is, so a picture lands
* about 1% past its place. Going home it is faster and never swings; so is a swipe that lands.
*/
var PACE = {
	fly: {
		omega: SPRINGS.press.omega,
		zeta: .82
	},
	home: {
		omega: 26,
		zeta: 1
	},
	back: {
		omega: SPRINGS.slide.omega,
		zeta: 1
	},
	follow: {
		omega: 24,
		zeta: 1
	}
};
/** The space between one picture and the next as they go by (px), and the corners of a picture that has room beside it. */
var GAP = 32;
var CORNER = 12;
/** A finger or a pointer has to go this far (px) before it is a drag. */
var SLOP = {
	touch: 8,
	mouse: 4
};
/** Pulled this far down (px), or let go of at this speed (px/s), it goes home; a swipe goes on to the next at a third of the way, or let go of at this speed. */
var AWAY = {
	by: 96,
	speed: 600
};
var TURN = {
	by: .34,
	speed: 400
};
/** How small a picture gets as it is pulled down, and how much of the dark goes with it. */
var PULLED = {
	shrink: .35,
	clear: .75
};
/** What gives past an end: a share of a page past the last one, a share of the screen past an edge, a power of e past a zoom. */
var GIVE = {
	page: .35,
	move: .3,
	zoom: .35
};
/** A second press this soon (ms), this near (px), is a double press: it zooms to this, or further where the picture has the pixels. */
var DOUBLE = {
	ms: 280,
	px: 28,
	zoom: 2.5
};
/** The wheel: this much of a zoom for one px of it (pinching a trackpad sends far fewer), and it rests after this long (ms). A sideways sweep of so many px is a swipe. */
var WHEEL = {
	zoom: .0022,
	pinch: .01,
	rest: 150,
	sweep: 48
};
/** A key's step: × the zoom, and px across a zoomed picture. */
var KEY = {
	zoom: 1.5,
	move: 96
};
/** The controls go after this long without a move (ms). */
var STILL = 3e3;
/** The glass over the picture pictures it again this often while it moves (ms). */
var TELL = 120;
var ROOT = "[data-glass-lightbox]";
/** Every GlassLightboxImage says here what it is; the list is in the order of the page. */
function createShelf() {
	const items = /* @__PURE__ */ new Map();
	const listeners = /* @__PURE__ */ new Set();
	let list = [];
	let sorted = true;
	const change = () => {
		sorted = false;
		for (const listener of listeners) listener();
	};
	return {
		put: (item) => {
			const was = items.get(item.id);
			if (was && Object.keys(item).every((key) => Object.is(was[key], item[key]))) return void (sorted = false);
			items.set(item.id, item);
			change();
		},
		take: (id) => {
			items.delete(id);
			change();
		},
		subscribe: (listener) => {
			listeners.add(listener);
			return () => void listeners.delete(listener);
		},
		list: () => {
			if (!sorted) {
				sorted = true;
				const next = [...items.values()].sort((a, b) => a.button.compareDocumentPosition(b.button) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
				if (next.length !== list.length || next.some((item, i) => item !== list[i])) list = next;
			}
			return list;
		}
	};
}
var NONE = [];
var ShelfContext = (0, import_react.createContext)(null);
/** What a picture that does not come says, on the page and over it. */
var ErrorLabel = (0, import_react.createContext)(void 0);
/** The picture on the page that the open one came out of. */
var thumbOf = (item) => item?.button.querySelector("img") ?? item?.button ?? null;
var PLACE = {
	x: 0,
	y: 0,
	s: 1,
	top: 0,
	right: 0,
	bottom: 0,
	left: 0,
	corner: 0,
	seen: 1
};
var KEYS = Object.keys(PLACE);
/** Nearer than this it is there. (A spring's last hundredths take as long as the rest of it.) */
var NEAR = (key) => key === "s" ? 8e-4 : key === "seen" ? .01 : .2;
/** Without the engine. */
var BY_CSS = [
	"transform",
	"clip-path",
	"opacity"
].map((what) => `${what} .28s cubic-bezier(0.2,0.8,0.2,1)`).join();
/** The stage: a row of pictures on a track, one of them in front, which is moved, zoomed and put back by hand. */
function createStage(does) {
	const slides = /* @__PURE__ */ new Map();
	let root = null;
	let track = null;
	let shade = null;
	let size = {
		w: 0,
		h: 0
	};
	let rtl = 1;
	/** Which place on the track is in front, and where the track is on its way there. */
	let front = null;
	let slot = 0;
	let way = {
		x: 0,
		v: 0
	};
	/** How dark it still is (0–1), as the picture is pulled down. */
	let dark = {
		x: 1,
		v: 0
	};
	let release = null;
	let arriving = true;
	let leaving = false;
	let told = 0;
	let landing = 0;
	let zoomed = false;
	const current = () => front ? slides.get(front) : void 0;
	const at = (slide, key) => slide.now[key].x;
	const landed = (slide) => ({
		...PLACE,
		corner: slide.rest.w > size.w - 2 ? 0 : CORNER
	});
	/** As large as there is room for, over its caption. */
	const fit = (slide) => {
		const { figure, picture } = slide;
		const { paddingLeft, paddingRight, paddingTop, paddingBottom, rowGap } = getComputedStyle(figure);
		const caption = figure.querySelector("figcaption");
		const w = figure.clientWidth - parseFloat(paddingLeft) - parseFloat(paddingRight);
		const h = figure.clientHeight - parseFloat(paddingTop) - parseFloat(paddingBottom) - (caption ? caption.offsetHeight + parseFloat(rowGap) : 0);
		if (!(w > 0 && h > 0)) return;
		const across = Math.min(w, h * slide.ratio);
		picture.style.width = `${across}px`;
		picture.style.height = `${across / slide.ratio}px`;
		slide.rest = {
			x: picture.offsetLeft + across / 2,
			y: picture.offsetTop + across / slide.ratio / 2,
			w: across,
			h: across / slide.ratio
		};
	};
	/** The same picture as its thumbnail on the page shows it: where, how large, cut how and with which corners. Null where there is none to be seen. */
	const asThumb = (slide) => {
		const thumb = thumbOf(slide.item);
		if (!thumb?.isConnected || !root || thumb.checkVisibility?.() === false) return null;
		const box = thumb.getBoundingClientRect();
		const stage = root.getBoundingClientRect();
		if (box.width < 2 || box.height < 2 || box.right <= stage.left || box.left >= stage.right || box.bottom <= stage.top || box.top >= stage.bottom) return null;
		const { objectFit, objectPosition } = getComputedStyle(thumb);
		const cornerOf = (el) => {
			const value = getComputedStyle(el).borderTopLeftRadius;
			return (parseFloat(value) || 0) * (value.endsWith("%") ? Math.min(box.width, box.height) : 100) / 100;
		};
		const { ratio, rest } = slide;
		const w = /contain|scale-down/.test(objectFit) ? Math.min(box.width, box.height * ratio) : Math.max(box.width, box.height * ratio);
		const h = w / ratio;
		const [px, py] = objectPosition.split(" ");
		const along = (value, room) => value?.endsWith("px") ? parseFloat(value) : (parseFloat(value ?? "50") || 0) / 100 * room;
		const left = box.left + along(px, box.width - w);
		const top = box.top + along(py, box.height - h);
		return {
			x: left + w / 2 - stage.left - rest.x,
			y: top + h / 2 - stage.top - rest.y,
			s: w / rest.w,
			top: Math.max(0, box.top - top),
			left: Math.max(0, box.left - left),
			right: Math.max(0, left + w - box.right),
			bottom: Math.max(0, top + h - box.bottom),
			corner: cornerOf(thumb) || cornerOf(slide.item.button),
			seen: 1
		};
	};
	const write = (transition = "none") => {
		if (!track || !shade) return;
		track.style.transition = transition === "none" && still() ? "" : transition;
		track.style.transform = `translateX(${(-way.x * (size.w + GAP) * rtl).toFixed(2)}px)`;
		shade.style.setProperty("--glass-lightbox-left", clamp(dark.x).toFixed(3));
		for (const slide of slides.values()) {
			const s = Math.max(.01, at(slide, "s"));
			const cut = (key) => `${(Math.max(0, at(slide, key)) / s).toFixed(2)}px`;
			const { style } = slide.picture;
			style.transition = transition;
			style.transform = `translate(${at(slide, "x").toFixed(2)}px, ${at(slide, "y").toFixed(2)}px) scale(${s.toFixed(5)})`;
			style.clipPath = `inset(${cut("top")} ${cut("right")} ${cut("bottom")} ${cut("left")} round ${cut("corner")})`;
			style.opacity = clamp(at(slide, "seen")).toFixed(3);
		}
		if (performance.now() - told > TELL) tell();
	};
	/** The glass over the picture has something else under it. */
	const tell = () => {
		told = performance.now();
		root?.querySelectorAll("[data-glass-host]").forEach((host) => host.dispatchEvent(new Event("glass-measure")));
	};
	/** While it moves it is a layer of its own; at rest it is drawn anew at the size it has, and is sharp. */
	const lift = (on) => {
		for (const { picture } of slides.values()) picture.style.willChange = on ? "transform" : "";
		if (track) track.style.willChange = on ? "transform" : "";
	};
	const land = () => {
		way = {
			x: slot,
			v: 0
		};
		dark = {
			x: 1,
			v: 0
		};
		for (const slide of slides.values()) for (const key of KEYS) slide.now[key] = {
			x: slide.goal[key],
			v: 0
		};
	};
	const rest = () => {
		landing = 0;
		lift(false);
		tell();
		does().rest();
		if (leaving) does().home();
	};
	const step = (dt) => {
		const by = Math.min(dt, 1 / 30);
		let moving = false;
		if (drag?.what !== "swipe") moving = stepSpring(way, slot, PACE.back, by);
		if (drag?.what !== "pull" && !leaving) moving = stepSpring(dark, 1, PACE.back, by) || moving;
		for (const slide of slides.values()) {
			if (drag && drag.slide === slide && drag.what !== "swipe") continue;
			for (const key of KEYS) {
				const spring = slide.now[key];
				stepSpring(spring, slide.goal[key], slide.pace, by);
				if (Math.abs(spring.x - slide.goal[key]) < NEAR(key) && Math.abs(spring.v) < NEAR(key) * 40) slide.now[key] = {
					x: slide.goal[key],
					v: 0
				};
				else moving = true;
			}
		}
		write();
		if (moving) return true;
		release = null;
		if (!drag) rest();
		return false;
	};
	const run = () => {
		if (still()) {
			release?.();
			release = null;
			land();
			write();
			return rest();
		}
		const engine = getGlassEngine();
		if (engine) {
			if (!release) lift(true);
			release ??= engine.drive(step);
			return;
		}
		write();
		track?.offsetWidth;
		land();
		write(BY_CSS);
		clearTimeout(landing);
		landing = window.setTimeout(rest, 300);
	};
	const go = (slide, goal, pace) => {
		slide.goal = goal;
		slide.pace = pace;
		if (slide === current() && !leaving) nearer(goal.s > 1.01);
		run();
	};
	const nearer = (near) => {
		if (near !== zoomed) does().near(zoomed = near);
	};
	const put = (slide, pose) => {
		for (const key of KEYS) if (pose[key] !== void 0) slide.now[key] = {
			x: pose[key],
			v: 0
		};
	};
	/** How far it may be moved at a zoom: until its edge meets the stage's. One that is smaller than the stage stays as near its place as there is room. */
	const reach = (slide, s) => {
		const { x, y, w, h } = slide.rest;
		const along = (middle, length, room) => {
			const [first, last] = [length / 2 - middle, room - middle - length / 2];
			if (length > room) return [last, first];
			const only = clamp(0, first, last);
			return [only, only];
		};
		return {
			x: along(x, w * s, size.w),
			y: along(y, h * s, size.h)
		};
	};
	/** The place it has at a zoom, with what is under `point` (from its middle at rest) staying there. */
	const zoomedAt = (slide, from, s, point, held = true) => {
		if (held && s <= 1.01) return landed(slide);
		const x = point.x - (point.x - from.x) / from.s * s;
		const y = point.y - (point.y - from.y) / from.s * s;
		const most = reach(slide, s);
		return {
			...landed(slide),
			s,
			x: held ? clamp(x, ...most.x) : x,
			y: held ? clamp(y, ...most.y) : y
		};
	};
	const fromMiddle = (slide, { x, y }) => {
		const box = root?.getBoundingClientRect();
		return {
			x: x - (box?.left ?? 0) - slide.rest.x,
			y: y - (box?.top ?? 0) - slide.rest.y
		};
	};
	const zoom = (s, point, pace = PACE.fly) => {
		const slide = current();
		if (!slide || slide.item.video || leaving || drag) return;
		go(slide, zoomedAt(slide, slide.goal, clamp(s, 1, does().maxZoom()), point ? fromMiddle(slide, point) : {
			x: 0,
			y: 0
		}), pace);
	};
	const fingers = /* @__PURE__ */ new Map();
	let drag = null;
	/** The last tenth of a second of it: how fast it is let go of. */
	let trail = [];
	let tapped = {
		t: -Infinity,
		x: 0,
		y: 0
	};
	const gather = () => {
		const points = [...fingers.values()];
		const mid = {
			x: 0,
			y: 0
		};
		for (const point of points) {
			mid.x += point.x / points.length;
			mid.y += point.y / points.length;
		}
		return {
			mid,
			apart: points.length > 1 ? Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y) : 0
		};
	};
	const grab = (what) => {
		const slide = current();
		if (!slide) return;
		drag = {
			slide,
			what,
			...gather(),
			x: at(slide, "x"),
			y: at(slide, "y"),
			s: at(slide, "s"),
			way: way.x
		};
		trail = [];
		for (const key of KEYS) slide.now[key].v = 0;
	};
	const speed = (t) => {
		const [first, last] = [trail.find((point) => t - point.t < 100), trail.at(-1)];
		const time = first && last && t - last.t < 80 ? last.t - first.t : 0;
		return time > 8 ? {
			x: (last.x - first.x) / time * 1e3,
			y: (last.y - first.y) / time * 1e3
		} : {
			x: 0,
			y: 0
		};
	};
	const down = (event) => {
		const target = event.target;
		const slide = current();
		if (!slide || arriving || leaving || event.button !== 0 || fingers.size > 1 || target.closest("figcaption")) return;
		const player = target.closest("[data-lightbox-video]");
		if (player && event.clientY > player.getBoundingClientRect().bottom - 72) return;
		clearTimeout(waiting);
		spun = null;
		fingers.set(event.pointerId, {
			x: event.clientX,
			y: event.clientY
		});
		grab(fingers.size > 1 ? slide.item.video ? "press" : "move" : Math.abs(way.x - slot) > .02 ? "swipe" : "press");
		if (fingers.size > 1 || !player) for (const id of fingers.keys()) hold(id);
		root?.setAttribute("data-held", "");
	};
	const hold = (id) => {
		try {
			track?.setPointerCapture(id);
		} catch {}
	};
	const move = (event) => {
		if (!drag || !fingers.has(event.pointerId)) return;
		if (event.pointerType === "mouse" && !event.buttons) return up(event);
		fingers.set(event.pointerId, {
			x: event.clientX,
			y: event.clientY
		});
		const now = gather();
		const { slide } = drag;
		let [dx, dy] = [now.mid.x - drag.mid.x, now.mid.y - drag.mid.y];
		if (drag.what === "press") {
			const [far, slop] = [Math.hypot(dx, dy), SLOP[event.pointerType === "touch" ? "touch" : "mouse"]];
			if (fingers.size > 1 || far < slop) return;
			const { mid } = drag;
			grab(slide.goal.s > 1.01 ? "move" : Math.abs(dx) > Math.abs(dy) ? "swipe" : "pull");
			hold(event.pointerId);
			drag.mid = {
				x: mid.x + dx * slop / far,
				y: mid.y + dy * slop / far
			};
			[dx, dy] = [now.mid.x - drag.mid.x, now.mid.y - drag.mid.y];
		}
		trail.push({
			...now.mid,
			t: event.timeStamp
		});
		if (trail.length > 40) trail.shift();
		if (drag.what === "swipe") {
			const to = drag.way - dx * rtl / (size.w + GAP);
			const [first, last] = [does().has(-1) ? slot - 1 : slot, does().has(1) ? slot + 1 : slot];
			const held = clamp(to, Math.min(first, drag.way), Math.max(last, drag.way));
			way = {
				x: held + rubberBand(to - held, GIVE.page, PULL.resistance),
				v: 0
			};
		} else if (drag.what === "pull") {
			const by = dy > 0 ? dy : rubberBand(dy, 64, PULL.resistance);
			const share = clamp(by / (size.h * .6));
			const s = 1 - PULLED.shrink * share;
			const point = fromMiddle(slide, drag.mid);
			put(slide, {
				s,
				x: point.x + dx - (point.x - drag.x) * s,
				y: point.y + by - (point.y - drag.y) * s,
				corner: Math.max(slide.goal.corner, CORNER * clamp(share * 4))
			});
			dark = {
				x: 1 - PULLED.clear * share,
				v: 0
			};
			root?.toggleAttribute("data-pulled", by > 24);
		} else if (drag.what === "move") {
			const want = drag.apart && now.apart ? drag.s * (now.apart / drag.apart) : drag.s;
			const s = clamp(want, Math.min(1, drag.s), Math.max(does().maxZoom(), drag.s));
			const shown = s * Math.exp(rubberBand(Math.log(want / s), GIVE.zoom, PULL.resistance));
			const [from, to] = [fromMiddle(slide, drag.mid), fromMiddle(slide, now.mid)];
			const free = {
				x: to.x - (from.x - drag.x) / drag.s * shown,
				y: to.y - (from.y - drag.y) / drag.s * shown
			};
			const most = reach(slide, shown);
			const within = (value, was, [low, high], room) => {
				const held = clamp(value, Math.min(low, was), Math.max(high, was));
				return held + rubberBand(value - held, room * GIVE.move, PULL.resistance);
			};
			put(slide, {
				s: shown,
				x: within(free.x, drag.x, most.x, size.w),
				y: within(free.y, drag.y, most.y, size.h)
			});
			nearer(shown > 1.01);
		}
		const engine = getGlassEngine();
		if (!engine) return write();
		if (!release) lift(true);
		release ??= engine.drive(step);
	};
	const up = (event) => {
		if (!drag || !fingers.delete(event.pointerId)) return;
		const { slide, what } = drag;
		if (what !== "press" && track) ownsTap(track)();
		if (fingers.size) return grab(what === "press" ? "press" : "move");
		const fast = event.type === "pointercancel" ? {
			x: 0,
			y: 0
		} : speed(event.timeStamp);
		const [x, y] = [at(slide, "x"), at(slide, "y")];
		drag = null;
		root?.removeAttribute("data-held");
		root?.removeAttribute("data-pulled");
		if (what === "press") {
			go(slide, slide.goal, slide.pace);
			if (event.type === "pointerup") press(slide, event);
		} else if (what === "swipe") {
			const by = way.x - slot;
			way.v = -fast.x * rtl / (size.w + GAP);
			const to = Math.abs(fast.x) > TURN.speed ? Math.sign(way.v) : Math.abs(by) > TURN.by ? Math.sign(by) : 0;
			run();
			if ((to === 1 || to === -1) && by * to > -.02) does().step(to);
		} else if (what === "pull") {
			slide.now.x.v = fast.x;
			slide.now.y.v = fast.y;
			const goes = event.type === "pointerup" && (y > AWAY.by || fast.y > AWAY.speed);
			go(slide, landed(slide), PACE.back);
			if (goes) does().away("swipe", event);
		} else {
			const s = clamp(at(slide, "s"), 1, does().maxZoom());
			const most = reach(slide, s);
			slide.now.x.v = fast.x;
			slide.now.y.v = fast.y;
			const glide = (value, v, [low, high]) => clamp(value + (still() ? 0 : v / PACE.back.omega), low, high);
			go(slide, s > 1.01 ? {
				...landed(slide),
				s,
				x: glide(x, fast.x, most.x),
				y: glide(y, fast.y, most.y)
			} : landed(slide), PACE.back);
		}
	};
	/** Let go of where it came down: once it does what a press does, twice it zooms. */
	let waiting = 0;
	const press = (slide, event) => {
		const point = {
			x: event.clientX,
			y: event.clientY
		};
		const box = slide.picture.getBoundingClientRect();
		const on = point.x >= box.left && point.x <= box.right && point.y >= box.top && point.y <= box.bottom;
		const again = event.timeStamp - tapped.t < DOUBLE.ms && Math.hypot(point.x - tapped.x, point.y - tapped.y) < DOUBLE.px;
		tapped = again ? {
			t: -Infinity,
			x: 0,
			y: 0
		} : {
			t: event.timeStamp,
			...point
		};
		if (!on) {
			if (track) ownsTap(track)();
			return does().tap(event, "beside");
		}
		if (slide.item.video) return;
		if (!again) return void (waiting = window.setTimeout(() => does().tap(event, "picture"), DOUBLE.ms));
		const large = slide.picture.querySelector("img:last-of-type");
		zoom(slide.goal.s > 1.01 ? 1 : clamp((large?.naturalWidth ?? 0) / slide.rest.w, DOUBLE.zoom, does().maxZoom()), point);
	};
	let spun = null;
	let swept = 0;
	let resting = 0;
	const wheel = (event) => {
		const slide = current();
		if (!slide || event.target.closest("[data-lightbox-strip], figcaption")) return;
		event.preventDefault();
		if (arriving || leaving || drag) return;
		const unit = event.deltaMode === 1 ? 16 : 1;
		const [dx, dy] = [event.deltaX * unit, event.deltaY * unit];
		clearTimeout(resting);
		if (!event.ctrlKey && Math.abs(dx) > Math.abs(dy)) {
			if (slide.goal.s > 1.01) shift(-dx, 0, PACE.follow);
			else {
				const was = swept;
				swept += dx;
				if (Math.abs(was) < WHEEL.sweep && Math.abs(swept) >= WHEEL.sweep) does().step(swept * rtl > 0 ? 1 : -1);
			}
			resting = window.setTimeout(() => swept = 0, WHEEL.rest);
			return;
		}
		pinch(slide, {
			x: event.clientX,
			y: event.clientY
		}, (raw) => raw - dy * (event.ctrlKey ? WHEEL.pinch : WHEEL.zoom));
		resting = window.setTimeout(unpinch, WHEEL.rest);
	};
	/** Zoomed from a control that says how much, not where: past its ends it gives, and comes back once that rests. */
	const pinch = (slide, point, by) => {
		if (slide.item.video) return;
		const most = Math.log(does().maxZoom());
		spun ??= { raw: Math.log(slide.goal.s) };
		spun.raw = clamp(by(spun.raw), -1, most + 1);
		const held = clamp(spun.raw, 0, most);
		const s = Math.exp(held + rubberBand(spun.raw - held, GIVE.zoom / 2, PULL.resistance));
		go(slide, zoomedAt(slide, slide.goal, s, fromMiddle(slide, point), s > 1), PACE.follow);
	};
	const unpinch = () => {
		if (!spun) return;
		spun = null;
		const slide = current();
		if (slide) zoom(slide.goal.s, void 0, PACE.back);
	};
	let began = 0;
	const gesture = (event) => {
		const slide = current();
		event.preventDefault();
		if (!slide || fingers.size || arriving || leaving) return;
		if (event.type === "gesturestart") began = Math.log(slide.goal.s);
		else if (event.type === "gestureend") unpinch();
		else pinch(slide, {
			x: event.clientX,
			y: event.clientY
		}, () => began + Math.log(event.scale));
	};
	/** A zoomed picture, moved over the stage. */
	const shift = (dx, dy, pace = PACE.back) => {
		const slide = current();
		if (!slide || leaving || drag) return;
		const { goal } = slide;
		const most = reach(slide, goal.s);
		go(slide, {
			...goal,
			x: clamp(goal.x + dx, ...most.x),
			y: clamp(goal.y + dy, ...most.y)
		}, pace);
	};
	const arrive = () => {
		const slide = current();
		if (!slide || !slide.rest.w) return;
		arriving = false;
		const from = still() ? null : asThumb(slide);
		put(slide, from ?? {
			...landed(slide),
			...still() ? null : {
				s: .92,
				seen: 0
			}
		});
		go(slide, landed(slide), PACE.fly);
		does().up();
	};
	const measure = () => {
		if (!root || !root.clientWidth) return;
		const first = !size.w;
		size = {
			w: root.clientWidth,
			h: root.clientHeight
		};
		for (const slide of slides.values()) {
			const { x, w } = slide.rest;
			fit(slide);
			if (first || arriving || drag || !release || !w) continue;
			slide.now.x.x += x - slide.rest.x;
			slide.now.s.x *= w / slide.rest.w;
		}
		if (arriving) return arrive();
		if (first) return;
		for (const slide of slides.values()) {
			const { goal } = slide;
			const most = reach(slide, goal.s);
			if (!leaving) slide.goal = goal.s > 1.01 ? {
				...goal,
				x: clamp(goal.x, ...most.x),
				y: clamp(goal.y, ...most.y)
			} : landed(slide);
		}
		if (release || drag) return write();
		land();
		write(landing ? BY_CSS : void 0);
		tell();
	};
	let watch = null;
	return {
		mount: (stage, row, ground) => {
			root = stage;
			track = row;
			ownsTap(row);
			shade = ground;
			rtl = getComputedStyle(stage).direction === "rtl" ? -1 : 1;
			size = {
				w: 0,
				h: 0
			};
			watch = new ResizeObserver(measure);
			watch.observe(stage);
			for (const { figure } of slides.values()) watch.observe(figure.querySelector("figcaption") ?? figure);
			const listen = [
				[
					row,
					"pointerdown",
					down
				],
				[
					row,
					"pointermove",
					move
				],
				[
					row,
					"pointerup",
					up
				],
				[
					row,
					"pointercancel",
					up
				],
				[
					stage,
					"wheel",
					wheel
				],
				...[
					"gesturestart",
					"gesturechange",
					"gestureend"
				].map((type) => [
					stage,
					type,
					gesture
				])
			];
			for (const [el, type, listener] of listen) el.addEventListener(type, listener, { passive: false });
			return () => {
				for (const [el, type, listener] of listen) el.removeEventListener(type, listener);
				watch?.disconnect();
				watch = null;
				release?.();
				release = null;
				for (const timer of [
					waiting,
					resting,
					landing
				]) clearTimeout(timer);
				fingers.clear();
				drag = null;
				root = track = shade = null;
			};
		},
		add: (figure, picture, item, ratio) => {
			const slide = {
				figure,
				picture,
				item,
				ratio,
				rest: {
					x: 0,
					y: 0,
					w: 0,
					h: 0
				},
				now: Object.fromEntries(KEYS.map((key) => [key, {
					x: PLACE[key],
					v: 0
				}])),
				goal: PLACE,
				pace: PACE.back
			};
			slides.set(figure, slide);
			const caption = figure.querySelector("figcaption");
			if (caption) watch?.observe(caption);
			if (size.w) {
				fit(slide);
				slide.goal = landed(slide);
				put(slide, slide.goal);
				write(release ? "none" : track?.style.transition);
			}
			return () => {
				if (caption) watch?.unobserve(caption);
				slides.delete(figure);
				if (drag?.slide === slide) {
					drag = null;
					fingers.clear();
				}
			};
		},
		/** What it is has changed, or its shape is known now. */
		set: (figure, item, ratio) => {
			const slide = slides.get(figure);
			if (!slide) return;
			slide.item = item;
			if (Math.abs(slide.ratio - ratio) < .002) return;
			slide.ratio = ratio;
			measure();
		},
		/** Another picture in front. The one that was there goes back to its place as it leaves. */
		turn: (figure, to) => {
			const was = current();
			front = figure;
			slot = to;
			if (!size.w || arriving || was?.figure === figure) {
				if (arriving) way = {
					x: to,
					v: 0
				};
				return;
			}
			fingers.clear();
			drag = null;
			root?.removeAttribute("data-held");
			root?.removeAttribute("data-pulled");
			if (was) go(was, landed(was), PACE.back);
			const slide = current();
			if (slide) go(slide, landed(slide), PACE.back);
		},
		/** Closed: home to its thumbnail, or, where that is not to be seen, it sinks away. */
		leave: () => {
			const slide = current();
			leaving = true;
			clearTimeout(waiting);
			fingers.clear();
			drag = null;
			if (!slide?.rest.w || still()) return;
			go(slide, asThumb(slide) ?? {
				...slide.goal,
				s: slide.goal.s * .97,
				seen: 0
			}, PACE.home);
		},
		/** Opened again on its way home: it turns round from where it is. */
		stay: () => {
			if (!leaving) return;
			leaving = false;
			const slide = current();
			if (slide) go(slide, landed(slide), PACE.fly);
		},
		zoom: (by) => {
			const slide = current();
			if (slide) zoom(by ? slide.goal.s * by : 1);
		},
		shift,
		rtl: () => rtl
	};
}
/** White on the dark, and its room: the bar above, the strip below, the two buttons beside. A low screen keeps only the sides. */
var FIGURE = "absolute inset-y-0 flex w-full flex-col items-center justify-center gap-4 px-0 pt-20 sm:px-20 [@media(max-height:30rem)]:gap-2 [@media(max-height:30rem)]:px-20 [@media(max-height:30rem)]:py-4";
/** Where the controls are not, nothing takes a press but the picture under them. */
var BAR = "pointer-events-none absolute flex items-center *:pointer-events-auto";
/** A round button over a picture. (Before its glass draws, and without it, it is a dark one: white marks read on any picture.) */
var DISC = `${BUTTON_SQUARE.lg} not-data-[glass-ready]:border-white/20! not-data-[glass-ready]:bg-black/45! not-data-[glass-ready]:text-white!`;
/** One picture in its place on the track, with its caption under it. */
function SlideView({ stage, item, at, front, landed, strip, loadingLabel, errorLabel, hold }) {
	const figure = (0, import_react.useRef)(null);
	const picture = (0, import_react.useRef)(null);
	const large = (0, import_react.useRef)(null);
	const { src, alt, thumbnail = src, caption, width, height, video } = item;
	const [came, setCame] = (0, import_react.useState)(null);
	const [failed, setFailed] = (0, import_react.useState)("");
	const there = came?.src === src;
	const look = () => {
		const { naturalWidth: w, naturalHeight: h } = large.current ?? {};
		if (w && h) setCame({
			src,
			ratio: w / h
		});
	};
	const shape = () => {
		const thumb = thumbOf(item);
		const seen = thumb instanceof HTMLImageElement && thumb.naturalWidth ? thumb.naturalWidth / thumb.naturalHeight : 0;
		return there && came.ratio || (width && height ? width / height : 0) || seen || 1.5;
	};
	const latest = (0, import_react.useRef)({
		item,
		shape
	});
	latest.current = {
		item,
		shape
	};
	(0, import_react.useLayoutEffect)(() => {
		if (figure.current && picture.current) return stage.add(figure.current, picture.current, latest.current.item, latest.current.shape());
	}, [stage, !!caption]);
	(0, import_react.useLayoutEffect)(() => {
		if (large.current?.complete) look();
	}, [src]);
	(0, import_react.useLayoutEffect)(() => {
		if (figure.current) stage.set(figure.current, latest.current.item, latest.current.shape());
	}, [
		stage,
		item,
		came
	]);
	(0, import_react.useLayoutEffect)(() => {
		if (!front) return;
		hold(figure.current);
	}, [front, hold]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("figure", {
		ref: figure,
		inert: !front,
		className: `${FIGURE} ${strip ? "pb-24" : "pb-8"}`,
		style: { insetInlineStart: `calc(${at} * (100% + ${GAP}px))` },
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: picture,
				style: { opacity: 0 },
				className: "relative shrink-0 select-none [-webkit-user-drag:none]",
				children: failed === src ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "grid size-full place-items-center bg-current/10",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyState, {
						kind: "error",
						size: "sm",
						title: errorLabel
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 874,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 873,
					columnNumber: 11
				}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
					thumbnail !== src && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
						src: thumbnail,
						alt: "",
						decoding: "sync",
						draggable: false,
						className: "absolute inset-0 size-full object-cover"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 879,
						columnNumber: 35
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
						ref: large,
						src,
						alt: video && front && landed ? "" : alt,
						decoding: thumbnail === src ? "sync" : "async",
						draggable: false,
						onLoad: look,
						onError: () => setFailed(src),
						className: `absolute inset-0 size-full object-cover ${thumbnail === src ? "" : `transition-opacity duration-200 ${there ? "" : "opacity-0"}`}`
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 880,
						columnNumber: 13
					}, this),
					!there && front && landed && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSpinner, {
						delay: 400,
						size: "lg",
						label: loadingLabel,
						className: "absolute! inset-0 m-auto w-fit drop-shadow-md"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 890,
						columnNumber: 43
					}, this),
					video && front && landed && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						"data-lightbox-video": "",
						className: "absolute inset-0 transition-opacity duration-200 *:size-full *:rounded-none! *:object-contain starting:opacity-0 group-data-[ending-style]/lightbox:**:animate-none!",
						children: video
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 892,
						columnNumber: 15
					}, this)
				] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 877,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 871,
				columnNumber: 7
			}, this),
			caption && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("figcaption", {
				dir: "auto",
				className: "max-h-[20dvh] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden w-full max-w-xl shrink-0 cursor-auto touch-pan-y overflow-y-auto overscroll-contain px-6 text-center text-[15px] leading-6 text-pretty wrap-anywhere transition-opacity duration-200 select-text group-data-[near]/stage:opacity-0 group-data-[pulled]/stage:opacity-0 group-data-[ending-style]/lightbox:opacity-0 group-data-[starting-style]/lightbox:opacity-0",
				children: caption
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 900,
				columnNumber: 9
			}, this),
			caption && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 904,
				columnNumber: 19
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 869,
		columnNumber: 5
	}, this);
}
function Viewer({ items, index, setIndex, open, away, keys, maxZoom, strip, actions, countLabel, closeLabel, previousLabel, nextLabel, loadingLabel, errorLabel }) {
	const root = (0, import_react.useRef)(null);
	const track = (0, import_react.useRef)(null);
	const shade = (0, import_react.useRef)(null);
	/** What the dialog waits for as it closes: it is over when the picture is home. */
	const wait = (0, import_react.useRef)(null);
	const controls = (0, import_react.useRef)(null);
	const row = (0, import_react.useRef)(null);
	const item = items[index];
	const count = items.length;
	const [place, setPlace] = (0, import_react.useState)({
		slot: 0,
		index,
		id: item.id,
		kept: []
	});
	const [landed, setLanded] = (0, import_react.useState)(false);
	let { slot, kept } = place;
	if (place.id !== item.id || place.index !== index) {
		if (place.id !== item.id) {
			const old = items.find(({ id }) => id === place.id);
			kept = [...kept.filter((one) => Math.abs(one.slot - slot) < 4), ...old ? [{
				slot,
				item: old
			}] : []];
			slot += index < place.index ? -1 : 1;
		}
		setPlace({
			slot,
			index,
			id: item.id,
			kept
		});
	}
	const shown = new Map(kept.map((one) => [one.slot, one.item]));
	for (const by of landed ? [-1, 1] : []) if (items[index + by] && !shown.has(slot + by)) shown.set(slot + by, items[index + by]);
	shown.set(slot, item);
	const [quiet, setQuiet] = (0, import_react.useState)(false);
	const timer = (0, import_react.useRef)(0);
	const wake = () => {
		setQuiet(false);
		clearTimeout(timer.current);
		timer.current = window.setTimeout(() => {
			const hover = matchMedia("(hover: hover)").matches ? ", button:hover, a:hover" : "";
			if (controls.current?.querySelector(`:focus-visible, [aria-expanded=true]${hover}`)) wake();
			else setQuiet(true);
		}, STILL);
	};
	const pointer = (0, import_react.useRef)("");
	(0, import_react.useEffect)(() => {
		wake();
		return () => clearTimeout(timer.current);
	}, []);
	const [up, setUp] = (0, import_react.useState)(false);
	const [near, setNear] = (0, import_react.useState)(false);
	const has = (by) => !!items[index + by];
	const step = (by) => has(by) && setIndex(index + by);
	const latest = (0, import_react.useRef)({
		step,
		has,
		away,
		quiet,
		wake,
		maxZoom
	});
	latest.current = {
		step,
		has,
		away,
		quiet,
		wake,
		maxZoom
	};
	const [stage] = (0, import_react.useState)(() => createStage(() => ({
		step: (by) => latest.current.step(by),
		has: (by) => latest.current.has(by),
		away: (reason, event) => latest.current.away(reason, event),
		tap: (event, on) => {
			const { quiet, wake, away } = latest.current;
			if (event.pointerType === "touch" && quiet) wake();
			else if (on === "beside") away("outside-press", event);
			else if (event.pointerType === "touch") setQuiet(true);
		},
		up: () => setUp(true),
		home: () => wait.current?.getAnimations().forEach((move) => move.finish()),
		near: setNear,
		rest: () => {
			setLanded(true);
			setPlace((was) => was.kept.length ? {
				...was,
				kept: []
			} : was);
		},
		maxZoom: () => Math.max(1, latest.current.maxZoom)
	})));
	(0, import_react.useLayoutEffect)(() => {
		if (root.current && track.current && shade.current) return stage.mount(root.current, track.current, shade.current);
	}, [stage]);
	const front = (0, import_react.useRef)(null);
	const [hold] = (0, import_react.useState)(() => (figure) => void (front.current = figure));
	(0, import_react.useLayoutEffect)(() => {
		if (open) stage.stay();
		else stage.leave();
	}, [stage, open]);
	(0, import_react.useLayoutEffect)(() => {
		if (!front.current) return;
		stage.turn(front.current, slot);
		if (landed && document.activeElement === document.body) root.current?.closest("[role=dialog]")?.focus({ preventScroll: true });
	}, [
		stage,
		slot,
		item.id
	]);
	(0, import_react.useLayoutEffect)(() => {
		const thumb = thumbOf(item);
		if (!up || !thumb || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const was = thumb.style.visibility;
		thumb.style.visibility = "hidden";
		const { top, bottom, left, right } = thumb.getBoundingClientRect();
		if (bottom < 0 || top > innerHeight || right < 0 || left > innerWidth) thumb.scrollIntoView({
			block: "center",
			inline: "nearest",
			behavior: "instant"
		});
		return () => void (thumb.style.visibility = was);
	}, [item.button, up]);
	(0, import_react.useLayoutEffect)(() => {
		const el = row.current;
		const button = el?.children[index];
		if (!el || !button) return;
		if (el.contains(document.activeElement)) button.focus({ preventScroll: true });
		const left = button.offsetLeft - (el.clientWidth - button.offsetWidth) / 2;
		const near = Math.abs(left - el.scrollLeft) < el.clientWidth;
		el.scrollTo({
			left,
			behavior: landed && near && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "instant"
		});
	}, [
		index,
		strip,
		count,
		landed
	]);
	keys.current = (event) => {
		if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.target.closest("[data-lightbox-video], input, textarea, select")) return;
		wake();
		const { key } = event;
		const by = key === "ArrowRight" ? 1 : key === "ArrowLeft" ? -1 : 0;
		const down = key === "ArrowDown" ? 1 : key === "ArrowUp" ? -1 : 0;
		if (near && (by || down)) stage.shift(-by * KEY.move, -down * KEY.move);
		else if (by) step(by * stage.rtl());
		else if (key === "PageDown" || key === "PageUp") step(key === "PageDown" ? 1 : -1);
		else if (key === "Home" || key === "End") setIndex(key === "Home" ? 0 : count - 1);
		else if (key === "+" || key === "=") stage.zoom(KEY.zoom);
		else if (key === "-" || key === "_") stage.zoom(1 / KEY.zoom);
		else if (key === "0") stage.zoom(0);
		else return;
		event.preventDefault();
	};
	const fade = `transition-opacity duration-200 ease-out group-data-[pulled]/stage:opacity-0 group-data-[starting-style]/lightbox:opacity-0 group-data-[ending-style]/lightbox:opacity-0 group-data-[ending-style]/lightbox:duration-150 ${quiet ? "pointer-events-none opacity-0 *:pointer-events-none!" : ""}`;
	const disc = (label, by) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
		size: "lg",
		backdrop: ROOT,
		"aria-label": label,
		"aria-disabled": !has(by) || void 0,
		onClick: () => step(by),
		className: `${DISC} absolute! top-1/2 -mt-6 ${by < 0 ? "start-4" : "end-4"}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: by < 0 ? "chevron-left" : "chevron-right" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1061,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 1053,
		columnNumber: 5
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: root,
		"data-glass-lightbox": "",
		"data-near": near ? "" : void 0,
		onPointerMove: (event) => {
			const at = `${event.clientX}|${event.clientY}`;
			if (event.pointerType !== "touch" && at !== pointer.current) wake();
			pointer.current = at;
		},
		onFocus: (event) => controls.current?.contains(event.target) && wake(),
		className: `group/stage absolute inset-0 overflow-hidden bg-neutral-700/1 text-white dark:bg-neutral-950/1 ${quiet ? "cursor-none" : ""}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				ref: wait,
				"aria-hidden": true,
				className: "pointer-events-none absolute size-0 transition-opacity duration-2000 group-data-[ending-style]/lightbox:opacity-0 motion-reduce:transition-none"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1080,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: shade,
				"data-glass-skip": "",
				className: "absolute inset-0 bg-[rgb(0_0_0/calc(var(--glass-lightbox-dim)*var(--glass-lightbox-left,1)))] backdrop-blur-xl transition-opacity duration-300 ease-out group-data-[ending-style]/lightbox:opacity-0 group-data-[starting-style]/lightbox:opacity-0 motion-reduce:duration-200 motion-reduce:group-data-[ending-style]/lightbox:duration-150"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1082,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: track,
				className: `absolute inset-0 touch-none motion-reduce:transition-opacity motion-reduce:duration-200 motion-reduce:ease-out motion-reduce:group-data-[ending-style]/lightbox:duration-150 motion-reduce:group-data-[ending-style]/lightbox:opacity-0 motion-reduce:group-data-[starting-style]/lightbox:opacity-0 ${near && !quiet ? "cursor-grab in-data-[held]:cursor-grabbing" : ""}`,
				children: [...shown].map(([at, one]) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SlideView, {
					stage,
					item: one,
					at,
					front: at === slot,
					landed,
					strip: strip && count > 1,
					loadingLabel,
					errorLabel,
					hold
				}, `${at}:${one.id}`, false, {
					fileName: _jsxFileName,
					lineNumber: 1085,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1083,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: controls,
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: `${BAR} inset-x-0 top-0 gap-2 p-4 pt-[max(1rem,env(safe-area-inset-top))] ${fade}`,
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								dir: "auto",
								className: "me-auto text-sm font-medium tabular-nums transition-opacity duration-200 group-data-[near]/stage:opacity-0",
								children: count > 1 && countLabel(index + 1, count)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1090,
								columnNumber: 11
							}, this),
							typeof actions === "function" ? actions({
								src: item.src,
								alt: item.alt,
								index
							}) : actions,
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
								size: "lg",
								backdrop: ROOT,
								"aria-label": closeLabel,
								onClick: (event) => away("close-press", event.nativeEvent),
								className: DISC,
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "close" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1093,
									columnNumber: 13
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1092,
								columnNumber: 11
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1089,
						columnNumber: 9
					}, this),
					count > 1 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: `${BAR} inset-0 ${fade}`,
						children: [disc(previousLabel, -1), disc(nextLabel, 1)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1097,
						columnNumber: 11
					}, this),
					strip && count > 1 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: `${BAR} inset-x-0 bottom-0 justify-center pb-[max(1rem,env(safe-area-inset-bottom))] group-data-[near]/stage:opacity-0 [@media(max-height:30rem)]:hidden ${fade}`,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							ref: row,
							"data-lightbox-strip": "",
							className: "relative flex max-w-full gap-2 overflow-x-auto overscroll-x-contain px-4 py-1 [scrollbar-width:none]",
							children: items.map(({ id, src, thumbnail = src, alt }, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								"aria-label": alt || countLabel(i + 1, count),
								"aria-current": i === index || void 0,
								tabIndex: i === index ? 0 : -1,
								onClick: () => setIndex(i),
								className: `size-11 shrink-0 cursor-pointer overflow-hidden rounded-[10px] opacity-60 hover:opacity-100 transition-[background-color,scale] duration-150 active:scale-[0.97] motion-reduce:active:scale-100 transition-[opacity,scale]! aria-current:opacity-100 aria-current:not-focus-visible:outline-2 aria-current:not-focus-visible:outline-offset-2 aria-current:not-focus-visible:outline-white aria-current:not-focus-visible:outline-solid outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]`,
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassImage, {
									src: thumbnail,
									alt: "",
									loading: "lazy",
									placeholder: "transparent",
									errorLabel,
									draggable: false,
									className: "has-[>div]:bg-white/10 [&>div]:text-white!"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1116,
									columnNumber: 19
								}, this)
							}, id, false, {
								fileName: _jsxFileName,
								lineNumber: 1107,
								columnNumber: 17
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1104,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1103,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 1088,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				role: "status",
				className: "sr-only",
				children: count > 1 ? `${countLabel(index + 1, count)}: ${item.alt}` : item.alt
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1123,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1065,
		columnNumber: 5
	}, this);
}
function GlassLightbox({ children, open, defaultOpen, onOpenChange, index: ownIndex, defaultIndex = 0, onIndexChange, maxZoom = 4, dim = .72, strip = true, actions, label = "Pictures", countLabel = (position, count) => `${position} of ${count}`, closeLabel = "Close", previousLabel = "Previous", nextLabel = "Next", loadingLabel = "Loading", errorLabel = "This picture cannot be shown", className = "" }) {
	useFullWindow();
	const [shelf] = (0, import_react.useState)(createShelf);
	const pane = useGoesAlong({
		open,
		defaultOpen,
		onOpenChange
	}, createDialogController);
	const control = pane.controller;
	const items = (0, import_react.useSyncExternalStore)(shelf.subscribe, shelf.list, () => NONE);
	const [asked, setIndex] = useValue(ownIndex, defaultIndex, onIndexChange);
	const index = clamp(Math.round(asked) || 0, 0, Math.max(0, items.length - 1));
	const keys = (0, import_react.useRef)(() => {});
	const latest = (0, import_react.useRef)(setIndex);
	latest.current = setIndex;
	const had = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (had.current && !items.length) control.close();
		had.current = items.length > 0;
	}, [items.length, control]);
	const [context] = (0, import_react.useState)(() => ({
		shelf,
		open: (id, event) => {
			const at = shelf.list().findIndex((item) => item.id === id);
			if (at < 0) return;
			latest.current(at);
			control.open({
				reason: "trigger-press",
				event
			});
		}
	}));
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ShelfContext.Provider, {
		value: context,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ErrorLabel.Provider, {
			value: errorLabel,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1178,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Dialog, {
			...pane,
			onOpenChange: heedless(pane.onOpenChange),
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DialogContent, {
				"data-glass-skip": "",
				"aria-label": label,
				initialFocus: "content",
				finalFocus: () => items[index]?.button,
				onKeyDown: (event) => keys.current(event),
				className: `group/lightbox fixed inset-0 m-0 size-auto max-h-none max-w-none border-0 bg-transparent p-0 outline-none ${className}`,
				style: { "--glass-lightbox-dim": `${clamp(dim) * 100}%` },
				render: (props, state) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					...props,
					children: items.length > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Viewer, {
						items,
						index,
						setIndex,
						open: state.open,
						away: (reason, event) => void control.close({
							reason,
							event
						}),
						keys,
						maxZoom,
						strip,
						actions,
						countLabel,
						closeLabel,
						previousLabel,
						nextLabel,
						loadingLabel,
						errorLabel
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1193,
						columnNumber: 17
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1191,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1180,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1179,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1177,
		columnNumber: 5
	}, this);
}
/** A picture on the page: a button that opens it. */
function GlassLightboxImage({ src, alt, thumbnail, caption, width, height, video, children, className = "", onClick, ref, ...rest }) {
	const context = (0, import_react.useContext)(ShelfContext);
	if (!context) throw new Error("GlassLightboxImage must be used inside <GlassLightbox>.");
	const { shelf, open } = context;
	const errorLabel = (0, import_react.useContext)(ErrorLabel);
	const id = (0, import_react.useId)();
	const button = (0, import_react.useRef)(null);
	const hold = (0, import_react.useCallback)((el) => {
		button.current = el;
		if (typeof ref === "function") return ref(el);
		if (ref) ref.current = el;
	}, [ref]);
	(0, import_react.useLayoutEffect)(() => {
		if (button.current) shelf.put({
			id,
			button: button.current,
			src,
			alt,
			thumbnail,
			caption,
			width,
			height,
			video
		});
	});
	(0, import_react.useLayoutEffect)(() => () => shelf.take(id), [shelf, id]);
	const corners = /(^|\s)!?rounded-/.test(className) ? "" : "rounded-2xl";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
		ref: hold,
		type: "button",
		"aria-haspopup": "dialog",
		"aria-label": children ? alt || void 0 : void 0,
		className: `relative block cursor-zoom-in overflow-hidden select-none disabled:cursor-default disabled:opacity-40 ${PRESS} ${FOCUS} ${corners} ${className}`,
		onClick: (event) => {
			onClick?.(event);
			if (!event.defaultPrevented) open(id, event.nativeEvent);
		},
		...rest,
		children: [children ?? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassImage, {
			src: thumbnail ?? src,
			alt,
			placeholder: "transparent",
			errorLabel,
			draggable: false,
			className: "rounded-[inherit] has-[>div]:bg-current/5"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1248,
			columnNumber: 20
		}, this), video && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": true,
			className: "absolute inset-0 m-auto grid size-11 place-items-center rounded-full bg-black/55 text-white backdrop-blur-md",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
				name: "play",
				className: "size-5 translate-x-px"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1251,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1250,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1235,
		columnNumber: 5
	}, this);
}
/** A round button of the kit's glass, over the picture: a download, a share. With `asChild` it is your link. */
function GlassLightboxAction({ label, className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
		size: "lg",
		backdrop: ROOT,
		"aria-label": label,
		className: `${DISC} ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 1260,
		columnNumber: 10
	}, this);
}
//#endregion
export { ShelfContext as i, GlassLightboxAction as n, GlassLightboxImage as r, GlassLightbox as t };
