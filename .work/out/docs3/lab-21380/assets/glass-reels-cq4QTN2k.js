import { C as rubberBand, T as stepSpring } from "./engine-BkCMjP0V.js";
//#region src/components/liquid-glass/glass-reels.ts
/**
* The reels' geometry and motion, in rows (one row = `row` px). Measured on Arc UI's Date reel:
* do not tune casually.
*   angle   — a row turns the drum this far (radians: 20°)
*   radius  — the drum's radius, in rows
*   depth   — how far the eye is, in radii (the perspective that narrows a row as it turns away)
*   fade    — a row's opacity is cos(angle)^fade
*   drag    — px the finger moves for one row (about a row of the drum's arc at the band)
*   friction — a flick glides on with velocity × e^(−friction·t), and lands on the entry it reaches
*   spring  — a reel let go or stepped by a key settles on this spring
*   set     — a value set from outside (the controller, a reset) turns the reels on this softer one
*   stretch — past its first or last entry a reel follows the finger through rubberBand(d, limit, resistance)
*   wheel   — px of a wheel's deltaY for one row, followed on a stiffer spring (`wheelSpring`)
*   stagger — seconds between two reels setting off together (the way in, a value set from outside)
*   intro   — rows each reel turns on its way in (one more for each reel after the first)
*   reveal  — the reels' fade on their way in: its length, its curve, and how long after its start the reel turns
*/
var DATE_REEL = {
	row: 36,
	angle: 20 * Math.PI / 180,
	radius: 3.36,
	depth: 4,
	fade: 1.5,
	drag: 42,
	friction: 3,
	spring: {
		omega: 17.5,
		zeta: 1.04
	},
	set: {
		omega: 12.75,
		zeta: 1.04
	},
	stretch: {
		limit: 3,
		resistance: .5
	},
	wheel: 60,
	wheelSpring: {
		omega: 52.5,
		zeta: 1.18
	},
	stagger: .07,
	intro: 6,
	reveal: {
		duration: .36,
		ease: "cubic-bezier(.22,1,.36,1)",
		turn: .12
	}
};
var SIDE = 5;
var mod = (a, n) => (a % n + n) % n;
/** The entry a value is, and the value an entry has. */
var reelIndex = (spec, value) => Math.round((value - spec.min) / spec.step);
var reelValue = (spec, i) => spec.min + (spec.cyclic ? mod(i, spec.count) : Math.max(0, Math.min(spec.count - 1, i))) * spec.step;
/** All the reels of one picker, and the one loop that turns them. */
var Reels = class {
	reels = /* @__PURE__ */ new Map();
	raf = 0;
	last = 0;
	reduced = false;
	commit = () => {};
	/** When a key last went down in a reel: a value that changes just after it is the key's. */
	keyAt = -Infinity;
	wake() {
		if (this.raf || typeof window === "undefined") return;
		this.last = performance.now();
		this.raf = requestAnimationFrame(this.frame);
	}
	stop() {
		cancelAnimationFrame(this.raf);
		this.raf = 0;
	}
	frame = (now) => {
		this.raf = 0;
		const dt = Math.min(.05, Math.max(0, (now - this.last) / 1e3));
		this.last = now;
		let moving = false;
		for (const reel of this.reels.values()) {
			if (this.step(reel, dt)) moving = true;
			this.draw(reel);
		}
		if (moving) this.wake();
	};
	/** Sends a reel to an entry on the spring, from where it is and as fast as it goes. */
	settle(reel, target, { commit = false, wait = 0, pace = DATE_REEL.spring } = {}) {
		reel.target = target;
		reel.pace = pace;
		reel.commit = commit;
		reel.wait = wait;
		reel.motion = "spring";
		reel.spring.x = reel.pos;
		if (this.reduced) reel.wait = 0;
		this.wake();
	}
	/** The entry a reel would land on from where it is, going `delta` entries on (clamped when it ends). */
	land(reel, at) {
		const { cyclic, count, off } = reel.spec;
		const i = cyclic ? Math.round(at) : Math.max(0, Math.min(count - 1, Math.round(at)));
		if (!off?.(mod(i, count))) return i;
		const way = at < i ? -1 : 1;
		for (let far = 1; far < count; far++) for (const to of [i + way * far, i - way * far]) if ((cyclic || to >= 0 && to < count) && !off(mod(to, count))) return to;
		return reel.target;
	}
	step(reel, dt) {
		if (reel.motion === "rest" || reel.motion === "drag") return false;
		if (reel.wait > 0) {
			reel.wait -= dt;
			return true;
		}
		if (this.reduced && reel.motion !== "wheel") {
			reel.pos = reel.target;
			return this.rest(reel);
		}
		if (reel.motion === "glide") {
			const left = (reel.target - reel.pos) * Math.exp(-reel.rate * dt);
			reel.pos = reel.target - left;
			reel.spring.v = reel.rate * left;
			if (Math.abs(left) < .5) this.tell(reel);
			if (Math.abs(left) < .002) {
				reel.pos = reel.target;
				return this.rest(reel);
			}
			return true;
		}
		if (reel.motion === "wheel") {
			reel.wheelIdle += dt;
			const idle = reel.wheelIdle > .15;
			if (idle) reel.wheelTarget = this.land(reel, reel.wheelTarget);
			const moving = !this.reduced && stepSpring(reel.spring, reel.wheelTarget, DATE_REEL.wheelSpring, dt);
			reel.pos = this.reduced ? this.land(reel, reel.wheelTarget) : reel.spring.x;
			if (!moving && idle) {
				reel.target = reel.wheelTarget;
				return this.rest(reel);
			}
			return true;
		}
		const moving = stepSpring(reel.spring, reel.target, reel.pace, dt);
		reel.pos = reel.spring.x;
		if (Math.abs(reel.target - reel.pos) < .5) this.tell(reel);
		return moving || !this.rest(reel);
	}
	/** The reel has landed: keep its position small, and hand on the entry if the user turned it there. */
	rest(reel) {
		const { spec } = reel;
		reel.motion = "rest";
		reel.spring.v = 0;
		if (spec.cyclic) {
			const wrapped = mod(reel.target, spec.count);
			reel.pos += wrapped - reel.target;
			reel.target = wrapped;
		}
		reel.spring.x = reel.pos;
		this.tell(reel);
		return false;
	}
	/** Hands on the entry a reel goes to, if the user turned it there. */
	tell(reel) {
		if (!reel.commit) return;
		reel.commit = false;
		const value = reelValue(reel.spec, reel.target);
		if (value === reel.value) return;
		reel.value = value;
		this.commit(reel.spec.type, value);
	}
	/** Lays the reel's rows on the drum: up and down a circle, narrowed by perspective, faded as they turn away. */
	draw(reel) {
		const { row, angle, radius, depth, fade } = DATE_REEL;
		const R = radius * row;
		const D = depth * R;
		const base = Math.round(reel.pos);
		for (let k = -5; k <= SIDE; k++) {
			const i = base + k;
			const slot = mod(i, 11);
			const theta = (i - reel.pos) * angle;
			const inside = reel.spec.cyclic || i >= 0 && i < reel.spec.count;
			const text = inside ? reel.spec.label(reelValue(reel.spec, i)) : "";
			const visible = Math.abs(theta) < Math.PI / 2 - .001;
			const cos = Math.cos(theta);
			const p = D / (D + R * (1 - cos));
			const transform = visible ? `translate3d(0px, ${(R * Math.sin(theta)).toFixed(2)}px, 0px) scale(${p.toFixed(4)}, ${(p * cos).toFixed(4)})` : "scale(0)";
			const dim = inside && reel.spec.off?.(mod(i, reel.spec.count)) ? .4 : 1;
			const opacity = visible ? (Math.pow(cos, fade) * dim).toFixed(3) : "0";
			for (const [nodes, lens] of [[reel.drum, false], [reel.lens, true]]) {
				const node = nodes[slot];
				if (!node) continue;
				if (reel.shown[slot + (lens ? 11 : 0)] !== text) {
					node.textContent = text;
					reel.shown[slot + (lens ? 11 : 0)] = text;
				}
				node.style.transform = transform;
				node.style.opacity = lens ? visible ? String(dim) : "0" : opacity;
			}
		}
	}
	/** A finger takes hold of a reel: caught while it turns, it stops where it is. */
	grab(reel, y, pointer) {
		reel.motion = "drag";
		reel.wait = 0;
		reel.drag = {
			y0: y,
			pos0: reel.pos,
			samples: [{
				t: performance.now(),
				y
			}],
			moved: 0,
			pointer
		};
	}
	/** The finger moves: one row per row of arc at the band, so that the drum's face goes with it. */
	pull(reel, y) {
		const { drag } = reel;
		if (!drag) return;
		drag.moved = Math.max(drag.moved, Math.abs(y - drag.y0));
		drag.samples.push({
			t: performance.now(),
			y
		});
		if (drag.samples.length > 8) drag.samples.shift();
		const raw = drag.pos0 - (y - drag.y0) / DATE_REEL.drag;
		const { limit, resistance } = DATE_REEL.stretch;
		const last = reel.spec.count - 1;
		reel.pos = reel.spec.cyclic ? raw : raw < 0 ? -rubberBand(-raw, limit, resistance) : raw > last ? last + rubberBand(raw - last, limit, resistance) : raw;
		this.draw(reel);
	}
	/** The finger lets go. `tapped`: how far off the band's middle it was, in px, where it was a tap. */
	letGo(reel, tapped) {
		const { drag, spec } = reel;
		if (!drag) return;
		reel.drag = null;
		if (drag.moved < 4 && tapped !== void 0) {
			const y = Math.max(-1, Math.min(1, tapped / (DATE_REEL.radius * DATE_REEL.row)));
			this.settle(reel, this.land(reel, reel.pos + Math.asin(y) / DATE_REEL.angle), { commit: true });
			return;
		}
		const now = performance.now();
		const recent = drag.samples.filter((s) => now - s.t < 60);
		const first = recent[0];
		const end = recent[recent.length - 1];
		const span = first && end ? (end.t - first.t) / 1e3 : 0;
		const v = span > .004 ? -((end.y - first.y) / DATE_REEL.drag) / span : 0;
		reel.spring.v = v;
		if (!(!spec.cyclic && (reel.pos < 0 || reel.pos > spec.count - 1)) && Math.abs(v) > .5) {
			const target = this.land(reel, reel.pos + v / DATE_REEL.friction);
			const rate = v / (target - reel.pos);
			if (rate > 1 && rate < 8) {
				reel.target = target;
				reel.rate = rate;
				reel.motion = "glide";
				reel.commit = true;
				reel.wait = 0;
				this.wake();
				return;
			}
			this.settle(reel, target, { commit: true });
			reel.spring.v = v;
			return;
		}
		this.settle(reel, this.land(reel, reel.pos), { commit: true });
	}
	/** The wheel turns a reel by `px`; it lands on the nearest entry once the wheel stops. */
	roll(reel, px) {
		if (reel.motion !== "wheel") {
			reel.wheelTarget = reel.motion === "rest" ? reel.target : reel.pos;
			reel.spring.x = reel.pos;
		}
		reel.motion = "wheel";
		reel.commit = true;
		reel.wait = 0;
		reel.wheelIdle = 0;
		reel.wheelTarget += px / DATE_REEL.wheel;
		if (!reel.spec.cyclic) reel.wheelTarget = Math.max(0, Math.min(reel.spec.count - 1, reel.wheelTarget));
		this.wake();
	}
	/** The way in: each reel turns in from DATE_REEL.intro rows back (one that ends comes from its other end), one after another. */
	enter() {
		let order = 0;
		for (const reel of this.reels.values()) {
			const { spec } = reel;
			const to = reel.target;
			let from = to - DATE_REEL.intro - order;
			if (!spec.cyclic && from < 0) from = to + DATE_REEL.intro + order < spec.count ? to + DATE_REEL.intro + order : to === 0 ? Math.min(spec.count - 1, 1) : 0;
			reel.pos = from;
			reel.motion = "glide";
			reel.rate = DATE_REEL.friction;
			reel.wait = order * DATE_REEL.stagger + DATE_REEL.reveal.turn;
			reel.commit = false;
			this.draw(reel);
			order++;
		}
		this.wake();
	}
};
/** A reel that stands at an entry. */
var makeReel = (spec, at, value) => ({
	spec,
	pos: at,
	target: at,
	value,
	motion: "rest",
	spring: {
		x: at,
		v: 0
	},
	pace: DATE_REEL.spring,
	rate: DATE_REEL.friction,
	wait: 0,
	commit: false,
	wheelTarget: at,
	wheelIdle: 0,
	drag: null,
	el: null,
	drum: [],
	lens: [],
	shown: []
});
/** How far a wheel's event turns, in px, whatever its unit. */
var wheelPx = (e, height) => e.deltaMode === 1 ? e.deltaY * 16 : e.deltaMode === 2 ? e.deltaY * height : e.deltaY;
/** The fade of a reel on its way in, after the reels before it (their number, or a CSS variable that holds it). */
var reelFade = (order) => `opacity ${DATE_REEL.reveal.duration}s ${DATE_REEL.reveal.ease} ${typeof order === "number" ? `${order * DATE_REEL.stagger}s` : `calc(${order} * ${DATE_REEL.stagger}s)`}`;
//#endregion
export { reelFade as a, wheelPx as c, mod as i, Reels as n, reelIndex as o, makeReel as r, reelValue as s, DATE_REEL as t };
