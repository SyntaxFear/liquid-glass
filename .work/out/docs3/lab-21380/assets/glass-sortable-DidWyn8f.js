import { C as rubberBand, T as stepSpring, _ as getGlassEngine, h as clamp, p as SPRINGS } from "./engine-BkCMjP0V.js";
import { Ot as still, at as heightOf, ut as isShown } from "./glass-parts-DyUxHPok.js";
import { l as followGlass } from "./glass-layer-Cyo_Ij7I.js";
//#region src/components/liquid-glass/glass-sortable.ts
/** How the face rises: 2% larger. */
var RISE = .02;
/** A mouse has gone this far (px) before a whole row comes along: a click stays a click. A finger rests this long (ms), and may tremble this much (px): one that goes further scrolls. */
var START = {
	mouse: 4,
	finger: 10,
	hold: 200
};
/** This near an edge (px, a quarter of a small box at most) what is there scrolls, at most this fast (px/s). */
var SCROLL = {
	edge: 56,
	speed: 1100
};
/** What snaps goes one step after another there: the first after this long (ms), the next after a longer while. */
var STEP = {
	first: 250,
	next: 900
};
/** The keys keep a row at least this far inside what scrolls (px). */
var INSIDE = 6;
/** How far past the ends of its list a row can be pulled where there is no other list (px). */
var BAND = 24;
/** The speed at which it leans as far as it may (px/s). */
var LEAN = 900;
var HANDLE = "[data-sortable-handle]";
var CONTROL = "button,input,select,textarea,summary,[contenteditable],[role=button],[role=slider],[role=switch],[role=checkbox]";
/** What the browser gives an element in its top layer, taken back: a look of yours still wins. Render it once (React 19 keeps one of a kind). */
var SORTABLE_CSS = "@layer components{:where([data-sortable-row]>[popover]){overflow:visible;padding:0;border-width:0;color:inherit;background-color:transparent}}";
var rowsOf = (list) => [...list.el.children].filter((row) => row.dataset.sortableRow !== void 0);
var spring = () => ({
	x: 0,
	v: 0
});
var slide = () => ({
	x: spring(),
	y: spring()
});
/** How large it is seen, against its own px. (`offsetWidth` is a whole number: less than a px apart they are the same.) */
var scaleOf = (el) => {
	const { width } = el.getBoundingClientRect();
	return Math.abs(width - el.offsetWidth) < 1 ? 1 : width / el.offsetWidth;
};
/** To rest: within a tenth of a px and nearly still, it is there. (The spring's own tail runs on for a second.) */
var toRest = (s, how, dt) => {
	stepSpring(s, 0, how, dt);
	if (Math.abs(s.x) > .1 || Math.abs(s.v) > 4) return true;
	s.x = s.v = 0;
	return false;
};
/** On the engine's frame. raf-ok: without WebGL2 there is no engine and no glass, and the rows still have to get where they are going. */
var drive = (step) => {
	const engine = getGlassEngine();
	if (engine) return engine.drive(step);
	let last = 0;
	let id = requestAnimationFrame(function frame(now) {
		const goes = step(last ? (now - last) / 1e3 : 1 / 60);
		last = now;
		id = goes ? requestAnimationFrame(frame) : 0;
	});
	return () => cancelAnimationFrame(id);
};
/** Into the top layer, at the window's corner: from there it is moved by `translate`. (Where a browser has no popover, it is fixed over the page.) */
var raise = (el, { w, h }, k = 1) => {
	el.setAttribute("popover", "manual");
	el.setAttribute("data-glass-skip", "");
	Object.assign(el.style, {
		position: "fixed",
		inset: "0 auto auto 0",
		margin: "0",
		width: `${w / k}px`,
		height: `${h / k}px`,
		zIndex: "50"
	});
	if (el.showPopover && !el.matches(":popover-open")) el.showPopover();
};
var lower = (el) => {
	if (el.hidePopover && el.matches(":popover-open")) el.hidePopover();
	el.removeAttribute("popover");
	el.removeAttribute("data-glass-skip");
	for (const name of [
		"position",
		"inset",
		"margin",
		"width",
		"height",
		"z-index",
		"translate",
		"scale",
		"rotate"
	]) el.style.removeProperty(name);
};
/** What an element stands in that lies over the page: a menu or a dialog that was opened, or a face that is lifted. */
var layerOf = (el) => el.closest("[popover],dialog");
/** What scrolls around a list: itself, the boxes it is in, the page. */
var scrollersOf = (el) => {
	const boxes = [];
	for (let box = el; box && box !== document.body; box = box.parentElement) {
		const { overflowX, overflowY } = getComputedStyle(box);
		if (/auto|scroll/.test(overflowX + overflowY)) boxes.push(box);
	}
	return [...boxes, document.scrollingElement];
};
/** How hard an edge pulls at a point between two: −1 to 1. */
var pull = (at, from, to) => {
	const edge = Math.min(SCROLL.edge, (to - from) / 4);
	const share = at < from + edge ? (at - from) / edge - 1 : at > to - edge ? 1 - (to - at) / edge : 0;
	return clamp(share, -1, 1) * Math.abs(clamp(share, -1, 1));
};
function createSortable(does) {
	const lists = /* @__PURE__ */ new Map();
	/** The rows on their way to their place. */
	const slides = /* @__PURE__ */ new Map();
	/** The edges on their way: the height each is to have, and how far it still is from that. */
	const edges = /* @__PURE__ */ new Map();
	/** The boxes that are told so (`lead`), until the row has landed. */
	const calmed = /* @__PURE__ */ new Set();
	/** The lists that keep their width (`lead`), and the least one they had of their own. */
	const wide = /* @__PURE__ */ new Map();
	let hand = null;
	let release = null;
	let holding = null;
	/** What is left of a scroll of less than a px. */
	const carry = {
		x: 0,
		y: 0
	};
	/** When a box that snaps takes its next step; 0 while nothing pulls at it. */
	let turn = 0;
	/** What is under the glass has moved since its last picture. */
	let changed = false;
	let pictured = 0;
	const run = () => void (release ??= drive(step));
	const put = (row, { x, y }) => row.style.translate = x.x || y.x ? `${x.x.toFixed(2)}px ${y.x.toFixed(2)}px` : "";
	/** The element that keeps the place it would land in. */
	const room = (h) => h.stand ?? h.row;
	/** Reads where the rows of a list are laid out, whatever slide they are on. */
	const measure = (list) => {
		const { el } = list;
		const box = el.getBoundingClientRect();
		const k = list.k = scaleOf(el);
		list.rows = rowsOf(list).filter((row) => row !== hand?.row);
		list.spots = /* @__PURE__ */ new Map();
		for (const row of hand?.list === list ? [...list.rows, room(hand)] : list.rows) {
			const r = row.getBoundingClientRect();
			const on = slides.get(row);
			list.spots.set(row, {
				x: (r.left - box.left) / k + el.scrollLeft - (on?.x.x ?? 0),
				y: (r.top - box.top) / k + el.scrollTop - (on?.y.x ?? 0),
				w: r.width / k,
				h: r.height / k
			});
		}
		return list.spots;
	};
	/** Rows that are laid out elsewhere than they were: they are put back where they were seen, and go from there. */
	const glide = (list, was) => {
		const { el } = list;
		const now = measure(list);
		if (!was || still()) return;
		const box = el.getBoundingClientRect();
		const seen = ({ y, h }) => {
			const top = (y - el.scrollTop) * list.k + box.top;
			return top + h * list.k > -innerHeight / 2 && top < innerHeight * 1.5;
		};
		for (const [row, spot] of now) {
			const old = was.get(row);
			if (!old || Math.abs(old.x - spot.x) + Math.abs(old.y - spot.y) < .5 || !(seen(old) || seen(spot))) continue;
			const on = slides.get(row) ?? slide();
			on.x.x += old.x - spot.x;
			on.y.x += old.y - spot.y;
			slides.set(row, on);
			put(row, on);
		}
	};
	/** How tall the edge of a list is seen. */
	const tall = (list) => heightOf(list.how().edge?.());
	const settled = (el) => {
		edges.delete(el);
		el.style.removeProperty("height");
		el.style.removeProperty("overflow-y");
	};
	/** It stays where it was seen, and goes from there: on the rows' spring, and with their speed. */
	const stretch = (list, seen) => {
		const el = list.how().edge?.();
		if (!el || seen === void 0) return;
		const off = edges.get(el)?.off ?? spring();
		settled(el);
		const to = el.offsetHeight;
		if (still() || Math.abs(seen - to) < 1) return;
		off.x = seen - to;
		edges.set(el, {
			to,
			off
		});
		reach(el, to + off.x);
		run();
		followGlass(document.body);
	};
	/** (What is under the edge is cut on the way, where that is a pane.) */
	const reach = (el, height) => {
		el.style.height = `${Math.max(0, height).toFixed(2)}px`;
		if (el.hasAttribute("data-glass-panel")) el.style.overflowY = "clip";
		el.dispatchEvent(new Event("glass-measure"));
	};
	/** Where the room is in the window. */
	const slot = (h) => {
		const r = room(h).getBoundingClientRect();
		const on = slides.get(room(h));
		return {
			x: r.left - (on?.x.x ?? 0) * h.list.k,
			y: r.top - (on?.y.x ?? 0) * h.list.k
		};
	};
	/** Led by its place and not by a pointer: it goes on from where it is seen. */
	const rebase = () => {
		if (!hand || hand.by === "pointer") return;
		const to = slot(hand);
		hand.off.x.x = still() ? 0 : hand.at.x - to.x;
		hand.off.y.x = still() ? 0 : hand.at.y - to.y;
	};
	/** Lays a list out with the room where it belongs: what is after it has a higher `order`. (Not a number for each: only those it passes are written.) */
	const arrange = (list) => {
		const at = hand?.list === list ? hand.index : Infinity;
		rowsOf(list).filter((row) => row !== hand?.row).forEach((row, i) => {
			const order = i < at ? "" : "2";
			if (row.style.order !== order) row.style.order = order;
		});
		if (at < Infinity) room(hand).style.order = "1";
	};
	/** The row that was lifted keeps its room, in its own list; it gives it up while another list has it. */
	const keep = (h, here) => {
		const horizontal = h.home.how().layout === "horizontal";
		h.row.toggleAttribute("data-sortable-room", here);
		Object.assign(h.row.style, here ? {
			position: "",
			top: "",
			height: `${h.size.h / h.home.k}px`,
			width: horizontal ? `${h.size.w / h.home.k}px` : ""
		} : {
			position: "absolute",
			top: "0",
			height: "0",
			width: "0"
		});
	};
	const free = (row) => {
		row.removeAttribute("data-sortable-room");
		for (const name of [
			"position",
			"top",
			"height",
			"width",
			"order"
		]) row.style.removeProperty(name);
	};
	/** What scrolls around a list is scrolled from here now. (Told not to hold on to a row of its own choice, as Firefox does while rows pass each other.) */
	const lead = (h, list) => {
		if (list.how().layout !== "horizontal" && !wide.has(list.el)) {
			wide.set(list.el, list.el.style.minWidth);
			list.el.style.minWidth = getComputedStyle(list.el).width;
		}
		const was = h.scrollers;
		h.scrollers = scrollersOf(list.el).map((box) => was.find((one) => one.box === box) ?? {
			box,
			steps: getComputedStyle(box).scrollSnapType !== "none",
			deep: {
				x: [Infinity, Infinity],
				y: [Infinity, Infinity]
			}
		});
		for (const { box } of h.scrollers) {
			calmed.add(box);
			box.style.overflowAnchor = "none";
		}
	};
	/** It would land here now: the room goes there, and the rows it passes make way. */
	const go = (list, index, tell = true) => {
		const h = hand;
		if (list === h.list && index === h.index) return;
		const from = h.list;
		const touched = list === from ? [list] : [from, list];
		const was = touched.map((one) => measure(one));
		const seen = touched.map(tall);
		if (list !== from) {
			h.stand?.remove();
			h.stand = null;
			keep(h, list === h.home);
			if (list !== h.home) {
				const stand = h.stand = h.row.cloneNode(false);
				for (const name of [
					"data-sortable-row",
					"id",
					"style"
				]) stand.removeAttribute(name);
				stand.setAttribute("data-sortable-room", "");
				stand.setAttribute("aria-hidden", "true");
				stand.style.height = `${h.size.h / list.k}px`;
				if (list.how().layout === "horizontal") stand.style.width = `${h.size.w / list.k}px`;
				list.el.append(stand);
			}
			lead(h, list);
		}
		h.list = list;
		h.index = index;
		touched.forEach(arrange);
		touched.forEach((one, i) => glide(one, was[i]));
		touched.forEach((one, i) => stretch(one, seen[i]));
		changed = true;
		if (tell) does().onOver?.(h.value, {
			list: list.name,
			index
		}, homeOf(h));
	};
	/** The place in a list that is nearest to where the face is held (its corner, in the window). */
	const nearest = (list, { x, y }) => {
		const h = hand;
		const { el, rows, spots, k } = list;
		const { layout } = list.how();
		const box = el.getBoundingClientRect();
		const at = {
			x: (x - box.left) / k + el.scrollLeft,
			y: (y - box.top) / k + el.scrollTop,
			w: h.size.w / k,
			h: h.size.h / k
		};
		const own = h.list === list ? spots.get(room(h)) : void 0;
		const gap = own ? h.index : rows.length;
		const spot = (i) => spots.get(rows[i]);
		let best = gap;
		let least = Infinity;
		if (layout === "grid") {
			const far = (to) => Math.hypot(to.x + to.w / 2 - at.x - at.w / 2, to.y + to.h / 2 - at.y - at.h / 2);
			if (own) least = far(own) - 4;
			for (let i = 0; i < rows.length; i++) {
				const d = far(spot(i));
				if (d < least) [least, best] = [d, own && i >= gap ? i + 1 : i];
			}
			const last = rows.length ? spot(rows.length - 1) : null;
			if (!own && last && best === rows.length - 1 && (at.y > last.y + last.h / 2 || (getComputedStyle(el).direction === "rtl" ? at.x < last.x : at.x > last.x))) best++;
			return best;
		}
		const across = layout === "horizontal";
		const rtl = across && getComputedStyle(el).direction === "rtl";
		const size = across ? at.w : at.h;
		const start = (s) => across ? rtl ? -s.x - s.w : s.x : s.y;
		const end = (s) => start(s) + (across ? s.w : s.h);
		const edge = across ? rtl ? -at.x - at.w : at.x : at.y;
		for (let i = 0; i <= rows.length; i++) {
			const place = i < gap ? start(spot(i)) : i > gap ? end(spot(i - 1)) - size : own ? start(own) : rows.length ? end(spot(i - 1)) : 0;
			const d = Math.abs(place - edge);
			if (d < least) [least, best] = [d, i];
		}
		return best;
	};
	/** The list the pointer is in, or nearest to: one it is beside is further away than one it is past the end of. A list can say how far it reaches (`data-sortable-zone`, on it or around it). */
	const listAt = ({ x, y }) => {
		const h = hand;
		let best = h.list;
		let least = Infinity;
		if (lists.size > 1) for (const list of [h.list, ...lists.values()]) {
			const { layout, disabled } = list.how();
			if (disabled) continue;
			const r = (list.el.closest("[data-sortable-zone]") ?? list.el).getBoundingClientRect();
			const dx = Math.max(r.left - x, 0, x - r.right);
			const dy = Math.max(r.top - y, 0, y - r.bottom);
			const far = layout === "horizontal" ? dx + 4 * dy : 4 * dx + dy;
			if (far < least) [least, best] = [far, list];
		}
		return best;
	};
	/** Where the hand has it. In a list on its own it stays in its lane, and past the ends the band holds it. */
	const held = (h) => {
		const x = h.pointer.x - h.grab.x;
		const y = h.pointer.y - h.grab.y;
		const { layout } = h.list.how();
		if (lists.size > 1 || layout === "grid") return {
			x,
			y
		};
		const lane = slot(h);
		const r = h.list.el.getBoundingClientRect();
		const band = (at, from, to) => at < from ? from - rubberBand(from - at, BAND) : at > to ? to + rubberBand(at - to, BAND) : at;
		return layout === "vertical" ? {
			x: lane.x,
			y: band(y, r.top, r.bottom - h.size.h)
		} : {
			x: band(x, r.left, r.right - h.size.w),
			y: lane.y
		};
	};
	/** How far there is to go until the rest of the lists is in sight, that way (px). */
	const unseen = (axis, way, from, to) => {
		const all = [...lists.values()].map((list) => list.el.getBoundingClientRect());
		return way < 0 ? from - Math.min(...all.map((r) => axis === "x" ? r.left : r.top)) : Math.max(...all.map((r) => axis === "x" ? r.right : r.bottom)) - to;
	};
	/**
	* Scrolls what the pointer is at the edge of: the innermost box that still can, each way. An edge
	* pulls from where the hand took the row: one that lies there can be carried sideways, and nothing
	* runs away under it. And what is around the lists only brings the rest of them into sight.
	*/
	const scroll = (h, dt) => {
		if (!h.went) return false;
		const { layout } = h.list.how();
		const free = lists.size > 1 || layout === "grid";
		const open = {
			x: free || layout === "horizontal",
			y: free || layout === "vertical"
		};
		let scrolled = false;
		let pulled = false;
		for (const { box, steps, deep } of h.scrollers) {
			const page = box === document.scrollingElement;
			const r = box.getBoundingClientRect();
			for (const [axis, side, near, far, size, most] of [[
				"x",
				"scrollLeft",
				r.left,
				r.right,
				innerWidth,
				box.scrollWidth - box.clientWidth
			], [
				"y",
				"scrollTop",
				r.top,
				r.bottom,
				innerHeight,
				box.scrollHeight - box.clientHeight
			]]) {
				const [from, to] = page ? [0, size] : [Math.max(0, near), Math.min(size, far)];
				if (to <= from) continue;
				const [at, taken, ends] = [
					h.pointer[axis],
					h.taken[axis],
					deep[axis]
				];
				const edge = Math.min(SCROLL.edge, (to - from) / 4);
				ends[0] = Math.min(ends[0], Math.max(0, from + edge - Math.max(at, taken)));
				ends[1] = Math.min(ends[1], Math.max(0, Math.min(at, taken) - to + edge));
				const way = open[axis] ? pull(at, from - ends[0], to + ends[1]) : 0;
				if (!way || most < 1) continue;
				if (box !== h.list.el && unseen(axis, way, from, to) <= (page ? 0 : -SCROLL.edge)) continue;
				if (steps) {
					const now = performance.now();
					turn ||= now + STEP.first;
					if (now >= turn) {
						box.scrollBy({
							[axis === "x" ? "left" : "top"]: Math.sign(way) * .8 * (axis === "x" ? box.clientWidth : box.clientHeight),
							behavior: still() ? "instant" : "smooth"
						});
						turn = now + STEP.next;
					}
					open[axis] = false;
					pulled = scrolled = true;
					continue;
				}
				carry[axis] += way * SCROLL.speed * dt;
				const by = Math.trunc(carry[axis]);
				const was = box[side];
				if (by) box.scrollTo({
					[axis === "x" ? "left" : "top"]: was + by,
					behavior: "instant"
				});
				carry[axis] -= by;
				if (by && box[side] === was) continue;
				open[axis] = false;
				scrolled = true;
			}
		}
		if (!pulled) turn = 0;
		return scrolled;
	};
	const write = (h) => {
		const pane = does().pane?.();
		/** (Both turn and grow about their middle, and the face has its own px.) */
		const look = (k) => {
			const scale = k * (still() ? 1 : 1 + RISE * h.lift.x);
			const [x, y] = [h.at.x + (h.size.w - h.size.w / k) / 2, h.at.y + (h.size.h - h.size.h / k) / 2];
			return {
				translate: `${x.toFixed(2)}px ${y.toFixed(2)}px`,
				scale: scale === 1 ? "" : scale.toFixed(4),
				rotate: h.tilt.x ? `${h.tilt.x.toFixed(2)}deg` : ""
			};
		};
		Object.assign(h.face.style, look(h.k));
		if (!pane) changed = false;
		if (!pane) return;
		Object.assign(pane.style, look(1), { opacity: clamp(h.lift.x).toFixed(3) });
		pane.querySelector("[data-glass-host]")?.dispatchEvent(new Event("glass-measure"));
		if (!changed || performance.now() - pictured < 32) return;
		changed = false;
		pictured = performance.now();
		pane.dispatchEvent(new Event("scroll"));
	};
	function step(dt) {
		const t = clamp(dt, .001, 1 / 30);
		let moving = false;
		if (hand?.by === "pointer") {
			if (scroll(hand, t)) moving = changed = true;
			const at = held(hand);
			for (const axis of ["x", "y"]) hand.speed[axis] += ((at[axis] - hand.at[axis]) / t - hand.speed[axis]) * Math.min(1, t * 20);
			hand.at = at;
			const list = listAt(hand.pointer);
			if (list !== hand.list) measure(list);
			go(list, nearest(list, at));
			if (Math.abs(hand.speed.x) + Math.abs(hand.speed.y) > 1) moving = true;
		}
		for (const [row, on] of slides) {
			const x = toRest(on.x, SPRINGS.slide, t);
			const y = toRest(on.y, SPRINGS.slide, t);
			put(row, on);
			if (x || y) moving = true;
			else slides.delete(row);
			changed = true;
		}
		for (const [el, { to, off }] of edges) {
			if (toRest(off, SPRINGS.slide, t)) moving = true;
			else {
				settled(el);
				el.dispatchEvent(new Event("glass-measure"));
				continue;
			}
			reach(el, to + off.x);
		}
		if (hand) {
			const h = hand;
			if (h.by !== "pointer") {
				const x = toRest(h.off.x, SPRINGS.slide, t);
				const y = toRest(h.off.y, SPRINGS.slide, t);
				const to = slot(h);
				h.at = {
					x: to.x + h.off.x.x,
					y: to.y + h.off.y.x
				};
				if (x || y) moving = true;
			}
			const down = !h.by && Math.hypot(h.off.x.x, h.off.y.x) < 24;
			if (down) h.face.removeAttribute("data-lifted");
			if (stepSpring(h.lift, down ? 0 : 1, down ? SPRINGS.budIn : SPRINGS.press, t)) moving = true;
			const lean = still() ? 0 : clamp(h.speed.x / LEAN, -1, 1) * (h.by ? does().tilt ?? 0 : 0);
			if (stepSpring(h.tilt, lean, SPRINGS.press, t)) moving = true;
			write(h);
			if (changed || h.waits) moving = true;
			if (!h.by && !moving) end();
		}
		if (!moving) release = null;
		return moving;
	}
	const homeOf = (h) => ({
		list: h.home.name,
		index: h.from
	});
	/** Whether a row may not be lifted now. (A fieldset around it turns its handle off, which only the element knows.) */
	const off = (list, row) => list.how().disabled || row.hasAttribute("data-disabled") || !!row.querySelector(HANDLE)?.matches(":disabled");
	const begin = (list, row, by, pointer) => {
		if (hand?.waits) late();
		if (hand) end();
		const face = row.firstElementChild;
		const r = face.getBoundingClientRect();
		const focused = document.activeElement;
		lists.forEach(measure);
		const from = list.rows.indexOf(row);
		const at = {
			x: r.left,
			y: r.top
		};
		const size = {
			w: r.width,
			h: r.height
		};
		hand = {
			value: row.dataset.sortableRow,
			row,
			face,
			home: list,
			from,
			list,
			index: from,
			stand: null,
			size,
			k: list.k,
			by,
			led: by === "keys",
			pointer,
			grab: {
				x: pointer.x - r.left,
				y: pointer.y - r.top
			},
			went: false,
			taken: pointer,
			at,
			speed: {
				x: 0,
				y: 0
			},
			off: slide(),
			lift: spring(),
			tilt: spring(),
			waits: 0,
			scrollers: []
		};
		lead(hand, list);
		keep(hand, true);
		arrange(list);
		measure(list);
		does().onLift?.(hand.value, {
			list: list.name,
			index: from
		});
		const pane = does().pane?.();
		if (pane) {
			pane.style.borderRadius = getComputedStyle(face).borderRadius.replace(/[\d.]+(?=px)/g, (px) => `${+px * list.k}`);
			raise(pane, size);
		}
		face.setAttribute("data-lifted", "");
		raise(face, size, list.k);
		if (face.contains(focused) && document.activeElement !== focused) focused.focus({ preventScroll: true });
		changed = true;
		write(hand);
		run();
	};
	/** Everything as it was before, but for the order. */
	const end = () => {
		const h = hand;
		if (!h) return;
		clearTimeout(h.waits);
		hand = null;
		if (h.by) does().onCancel?.(h.value, homeOf(h));
		h.face.removeAttribute("data-lifted");
		lower(h.face);
		const pane = does().pane?.();
		if (pane) lower(pane);
		h.stand?.remove();
		free(h.row);
		lists.forEach(arrange);
		for (const box of calmed) box.style.removeProperty("overflow-anchor");
		calmed.clear();
		for (const [el, own] of wide) el.style.minWidth = own;
		wide.clear();
		does().onRest?.();
	};
	const stop = () => {
		holding?.abort();
		holding = null;
	};
	/** Lets it go where it is, or puts it back. */
	const drop = (back = false) => {
		const h = hand;
		if (!h?.by) return;
		stop();
		back ||= off(h.home, h.row) || !!h.list.how().disabled;
		if (back) go(h.home, h.from, false);
		const from = homeOf(h);
		const to = {
			list: h.list.name,
			index: h.index
		};
		if (h.by === "pointer") for (const axis of ["x", "y"]) h.off[axis].v = clamp(h.speed[axis], -2500, 2500);
		h.by = null;
		rebase();
		if (still()) h.off = slide();
		reveal(h, still() ? "instant" : "smooth");
		run();
		if (back) return does().onCancel?.(h.value, from);
		if (to.list !== from.list || to.index !== from.index) h.waits = window.setTimeout(late, 100);
		does().onDrop(h.value, to, from);
	};
	const check = () => {
		if (hand?.by && (off(hand.home, hand.row) || hand.list.how().disabled)) drop(true);
	};
	/** Nobody has changed the rows: they go back. */
	const late = () => {
		note();
		settle();
	};
	/** The rows there were in any of the lists before they changed: one that has only gone to another list is not new. */
	let known = /* @__PURE__ */ new Set();
	const note = () => {
		known = new Set([...lists.values()].flatMap((list) => rowsOf(list).map((row) => row.dataset.sortableRow)));
		lists.forEach((list) => {
			list.was = isShown(list.el) ? measure(list) : void 0;
			list.tall = tall(list);
		});
	};
	const settle = () => {
		const h = hand;
		if (h) {
			const find = (list) => rowsOf(list).find((row) => row.dataset.sortableRow === h.value);
			const list = (h.by ? [h.home] : [h.list, h.home]).find(find);
			const row = list && find(list);
			if (h.waits) {
				clearTimeout(h.waits);
				h.waits = 0;
			}
			if (!row || !list) {
				stop();
				end();
			} else {
				if (!h.by) {
					h.stand?.remove();
					h.stand = null;
				}
				if (row !== h.row) {
					h.row = row;
					h.face = row.firstElementChild;
					const r = h.face.getBoundingClientRect();
					h.size = {
						w: r.width,
						h: r.height
					};
					h.k = scaleOf(h.face);
					h.face.setAttribute("data-lifted", "");
					if (h.led && document.activeElement === document.body) h.face.querySelector(HANDLE)?.focus({ preventScroll: true });
				}
				const stays = h.list === h.home && h.index === h.from;
				h.from = rowsOf(list).indexOf(row);
				if (h.by) {
					const others = rowsOf(h.list).filter((one) => one !== row);
					const next = others.indexOf(h.list.rows.slice(h.index).find((one) => others.includes(one)));
					h.index = stays ? h.from : next < 0 ? others.length : next;
				} else {
					h.home = h.list = list;
					h.index = h.from;
				}
				keep(h, h.list === h.home);
				const pane = does().pane?.();
				if (pane) raise(pane, h.size);
				raise(h.face, h.size, h.k);
			}
		}
		lists.forEach(arrange);
		lists.forEach((list) => {
			glide(list, list.was);
			if (list.was) {
				for (const row of rowsOf(list)) if (row !== hand?.row && !known.has(row.dataset.sortableRow)) row.animate({ opacity: [0, 1] }, {
					duration: 150,
					easing: "ease-out"
				});
			}
			stretch(list, list.tall);
			list.was = list.tall = void 0;
		});
		rebase();
		changed = true;
		if (hand) write(hand);
		if (hand || slides.size) run();
		check();
	};
	const press = (name, event) => {
		const list = lists.get(name);
		const target = event.target;
		const row = target.closest("[data-sortable-row]");
		if (!list || !row || row.parentElement !== list.el || event.defaultPrevented || event.button !== 0 || !event.isPrimary) return;
		if (hand?.by) return drop();
		const { handle } = list.how();
		const inside = (el) => el && row.contains(el) ? el : null;
		const layer = inside(layerOf(target));
		if (layer && layer !== row.firstElementChild) return;
		const grip = inside(target.closest(HANDLE));
		const control = inside(target.closest(CONTROL));
		if (off(list, row) || handle && !grip || control && control !== grip) return;
		stop();
		const touch = event.pointerType !== "mouse";
		const from = {
			x: event.clientX,
			y: event.clientY
		};
		let at = from;
		/** The click at the end is not one on the row. It comes when the button is let go, whatever has put the row down before (Escape, new rows), and after a finger a while later. (A mouse that only pressed a handle has clicked what is there.) */
		const hush = () => {
			const over = new AbortController();
			const how = {
				signal: over.signal,
				capture: true
			};
			const swallow = (click) => {
				if (!click.detail) return;
				click.stopPropagation();
				click.preventDefault();
			};
			const up = (gone) => {
				if (gone.pointerId !== event.pointerId) return;
				window.addEventListener("click", swallow, how);
				setTimeout(() => over.abort(), touch ? 300 : 0);
			};
			window.addEventListener("pointerup", up, how);
			window.addEventListener("pointerdown", (next) => next.isPrimary && over.abort(), how);
		};
		const lift = () => {
			if (!row.isConnected) return stop();
			begin(list, row, "pointer", from);
			getGlassEngine()?.dim(event.pointerId);
			if (touch) hush();
		};
		const mine = () => hand?.by === "pointer";
		const wait = touch ? window.setTimeout(lift, START.hold) : 0;
		holding = new AbortController();
		const { signal } = holding;
		signal.addEventListener("abort", () => clearTimeout(wait));
		const on = (type, run) => window.addEventListener(type, run, {
			signal,
			capture: true
		});
		on("pointermove", (move) => {
			if (move.pointerId !== event.pointerId) return;
			if (!touch && !move.buttons) return mine() ? drop() : stop();
			at = {
				x: move.clientX,
				y: move.clientY
			};
			const far = Math.hypot(at.x - from.x, at.y - from.y);
			if (!mine()) {
				if (touch && far > START.finger) stop();
				if (touch || far < START.mouse) return;
				lift();
			}
			if (!hand) return;
			move.stopPropagation();
			hand.pointer = at;
			if (!hand.went && far > START.mouse) {
				hand.went = true;
				if (!touch) hush();
			}
			run();
		});
		window.addEventListener("touchmove", (move) => mine() && (move.cancelable && move.preventDefault(), move.stopPropagation()), {
			signal,
			capture: true,
			passive: false
		});
		on("pointerup", (up) => {
			if (up.pointerId !== event.pointerId) return;
			if (mine()) drop();
			else stop();
		});
		on("pointercancel", (gone) => gone.pointerId === event.pointerId && (mine() ? drop(true) : stop()));
		on("scroll", () => mine() && run());
		on("contextmenu", (menu) => touch && mine() && menu.preventDefault());
		on("focusin", (focus) => touch && mine() && !hand?.went && layerOf(focus.target) !== hand?.face && drop(true));
		window.addEventListener("selectstart", (select) => mine() && select.preventDefault(), {
			signal,
			capture: true
		});
		on("keydown", keys);
		if (!touch && grip) lift();
	};
	/** Brings its place into sight, in every box around it. (Not `scrollIntoView`: that goes by where the row is seen, and it is still on its way.) */
	const reveal = (h, behavior = "instant") => {
		for (const { box } of h.scrollers) {
			const page = box === document.scrollingElement;
			const r = box.getBoundingClientRect();
			const { x, y } = slot(h);
			const k = page ? 1 : scaleOf(box);
			const over = (at, size, from, to) => (at < from + INSIDE ? at - from - INSIDE : Math.max(0, Math.min(at + size - to + INSIDE, at - from - INSIDE))) / k;
			const by = {
				left: over(x, h.size.w, page ? 0 : r.left, page ? innerWidth : r.right),
				top: over(y, h.size.h, page ? 0 : r.top, page ? innerHeight : r.bottom)
			};
			if (Math.abs(by.left) >= 1 || Math.abs(by.top) >= 1) box.scrollBy({
				...by,
				behavior
			});
		}
	};
	/** The list that lies this way from the one it is in. */
	const beyond = (x, y) => {
		const middle = ({ el }) => {
			const r = (el.closest("[data-sortable-zone]") ?? el).getBoundingClientRect();
			return {
				x: r.left + r.width / 2,
				y: r.top + r.height / 2
			};
		};
		const here = middle(hand.list);
		let best = null;
		let least = Infinity;
		for (const list of lists.values()) {
			if (list === hand.list || list.how().disabled) continue;
			const there = middle(list);
			const along = (there.x - here.x) * x + (there.y - here.y) * y;
			const aside = Math.abs((there.x - here.x) * y) + Math.abs((there.y - here.y) * x);
			if (along > 1 && along * 2 > aside && along + aside < least) [least, best] = [along + aside, list];
		}
		return best;
	};
	const keys = (event) => {
		const h = hand;
		if (!h?.by) return;
		const own = () => {
			event.preventDefault();
			event.stopPropagation();
		};
		if (event.key === "Escape") {
			own();
			return drop(true);
		}
		if (h.by !== "keys") return;
		const last = h.list.rows.length;
		const x = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
		const y = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
		const end = event.key === "Home" ? 0 : event.key === "End" ? last : -1;
		if (!x && !y && end < 0) return;
		own();
		const { layout } = h.list.how();
		const by = layout === "vertical" ? y : getComputedStyle(h.list.el).direction === "rtl" ? -x : x;
		let to = end >= 0 ? end : by ? h.index + by : -1;
		if (layout === "grid" && y) {
			const here = h.list.spots.get(room(h));
			let least = Infinity;
			h.list.rows.forEach((row, i) => {
				const there = h.list.spots.get(row);
				const ahead = (there.y + there.h / 2 - here.y - here.h / 2) * y;
				const far = ahead * 4 + Math.abs(there.x + there.w / 2 - here.x - here.w / 2);
				if (ahead > Math.min(here.h, there.h) / 2 && far < least) [least, to] = [far, i >= h.index ? i + 1 : i];
			});
		}
		if (to >= 0 && to <= last) go(h.list, to);
		else {
			const list = beyond(x, y);
			if (!list) return;
			measure(list);
			go(list, nearest(list, slot(h)));
		}
		reveal(h);
		rebase();
		run();
	};
	const click = (name, event) => {
		const list = lists.get(name);
		const row = event.target.closest(HANDLE)?.closest("[data-sortable-row]");
		if (!list || !row || row.parentElement !== list.el || event.detail || event.defaultPrevented) return;
		if (hand?.by) return drop();
		if (off(list, row)) return;
		const r = row.getBoundingClientRect();
		begin(list, row, "keys", {
			x: r.left,
			y: r.top
		});
		holding = new AbortController();
		const { signal } = holding;
		window.addEventListener("keydown", keys, {
			signal,
			capture: true
		});
		window.addEventListener("focusout", (out) => hand?.by && hand.face.contains(out.target) && !hand.face.contains(out.relatedTarget) && document.hasFocus() && drop(), { signal });
	};
	const join = (name, el, how) => {
		const list = {
			name,
			el,
			how,
			k: 1,
			rows: [],
			spots: /* @__PURE__ */ new Map()
		};
		lists.set(name, list);
		const touch = (event) => hand?.by === "pointer" && event.cancelable && event.preventDefault();
		const own = (event) => event.target.closest?.("[data-sortable-row]")?.parentElement === el && holding && event.preventDefault();
		const repeats = (event) => event.repeat && event.key === "Enter" && event.target.closest(HANDLE) && event.preventDefault();
		el.addEventListener("touchmove", touch, { passive: false });
		el.addEventListener("dragstart", own);
		el.addEventListener("keydown", repeats);
		return () => {
			el.removeEventListener("touchmove", touch);
			el.removeEventListener("dragstart", own);
			el.removeEventListener("keydown", repeats);
			if (lists.get(name) === list) lists.delete(name);
			if (hand && (hand.home === list || hand.list === list)) {
				stop();
				end();
			}
			for (const row of slides.keys()) if (el.contains(row)) {
				row.style.translate = "";
				slides.delete(row);
			}
			for (const edge of edges.keys()) if (edge.contains(el) || !edge.isConnected) settled(edge);
			if (lists.size) return;
			stop();
			release?.();
			release = null;
		};
	};
	return {
		join,
		element: (name) => lists.get(name)?.el,
		press,
		click,
		note,
		settle,
		check
	};
}
//#endregion
export { createSortable as a, raise as c, START as i, scrollersOf as l, SCROLL as n, drive as o, SORTABLE_CSS as r, pull as s, RISE as t, toRest as u };
