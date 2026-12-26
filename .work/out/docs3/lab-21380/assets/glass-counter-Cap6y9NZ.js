import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
//#region src/components/liquid-glass/glass-counter.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-counter.tsx";
/**
* A number whose digits roll to their new value, each on a drum of 0-9: "Spinning counter" of
* Jakub Antalik's Transitions.dev (https://transitions.dev/detail.html?t=spinning-counter).
* Not glass: no engine and no picture of the page. The look, the roll, the landing and every
* number in REEL are that page's, taken as they stand (`look`, `place`, `wave` and the landing
* are its functions, line for line): a digit that changes turns through the numbers up to its
* target, 130 ms a number, each column 90 ms after the one before it; the neighbours pass
* smaller, dimmer and blurred; and the target pulls back (0.94), springs past its place (1.03)
* and settles in 740 ms. A digit that does not change stays still.
*
* What is ours, because this one is fed by a page (a slider being dragged) and not by its own
* button:
* - the page's own reads its numbers from CSS custom properties on :root; here they are REEL,
*   and the lengths that are in em are worked out from the font size of the number itself;
* - a number that changes while a drum is still turning does not start again from rest: the
*   drum goes on from where it is, at the roll's mean speed (one number in `stepDur`), and
*   lands when the value stops. The page's own builds its drums anew and jumps;
* - `follow`: the drum turns the way the value went, up for a larger number and down for a
*   smaller one. The page's own always turns one way, so one step down is nine numbers round:
*   right for a counter, wrong under a thumb;
* - the number is formatted with Intl.NumberFormat (`locales`, `format`), is on the page before
*   any script has run, and is read out as one text;
* - on a page that reads from the right the digits still stand from the left, as in every number.
* Under reduced motion the new number is simply there.
*/
var REEL = {
	/** Milliseconds a drum takes for one number. */
	stepDur: 130,
	/** Milliseconds between one column starting and the next. */
	stagger: 90,
	ease: [
		.35,
		-.02,
		.43,
		1
	],
	/** The neighbours of the digit in the middle: how small, how far (em), how dim. */
	sideScale: .7,
	sideOffset: .52,
	sideOpacity: .17,
	/** The digit in the middle while the drum turns: its size and its blur (em). */
	centerScale: .9,
	centerBlur: .042,
	/** The target pulling back before it lands: how long, how small, how far up (em). */
	anticDur: 100,
	anticScale: .94,
	anticLift: .125,
	/** The spring it lands on, and how far past its size it goes. */
	landDur: 740,
	landPeak: 1.03
};
/** The neighbours' blur in px at a font size: max(0.067em, 0.171em - 2.1px). */
var sideBlur = (em) => Math.max(.067 * em, .171 * em - 2.1);
var STEP = 50 * Math.PI / 180;
var ENTER_MS = 120;
var FADE_END = 1.8;
var LAND_AT = .6;
var ARRIVE_AT = .29;
var CLEAR_MS = 200;
var CSS = `
.t-reel{--reel-cell:1.2em;display:inline-flex;align-items:center;height:var(--reel-cell);font-variant-numeric:tabular-nums;white-space:pre}
.t-reel-col{position:relative;display:inline-block;height:var(--reel-cell);line-height:var(--reel-cell)}
.t-reel-sizer{visibility:hidden}
.t-reel-digit{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;will-change:transform,filter,opacity}
.t-reel-sep{display:inline-block;height:var(--reel-cell);line-height:var(--reel-cell)}
@media (prefers-reduced-motion:reduce){.t-reel-digit{filter:none!important}}
`;
function bezier([x1, y1, x2, y2]) {
	const at = (a, b, t) => 3 * a * t * (1 - t) * (1 - t) + 3 * b * t * t * (1 - t) + t * t * t;
	return (x) => {
		if (x <= 0) return 0;
		if (x >= 1) return 1;
		let lo = 0;
		let hi = 1;
		let t = x;
		for (let i = 0; i < 20; i++) {
			if (at(x1, x2, t) < x) lo = t;
			else hi = t;
			t = (lo + hi) / 2;
		}
		return at(y1, y2, t);
	};
}
var ease = bezier(REEL.ease);
/** The share of its time at which a roll has come this far. */
function shareAt(way) {
	let share = 0;
	while (share < 1 && ease(share) < way) share += .01;
	return share;
}
function smooth(x) {
	x = Math.max(0, Math.min(1, x));
	return x * x * (3 - 2 * x);
}
function wave(s) {
	return s >= 1 ? 0 : Math.exp(-3 * s) * Math.cos(3 * Math.PI * s) * (1 - s);
}
var WAVE_TROUGH = (() => {
	let low = 0;
	for (let i = 1; i < 400; i++) low = Math.min(low, wave(i / 400));
	return -low;
})();
var isDigit = (ch) => ch >= "0" && ch <= "9";
function buildColumns(el, str) {
	el.replaceChildren();
	const cols = [];
	for (const ch of str) {
		if (!isDigit(ch)) {
			const sep = document.createElement("span");
			sep.className = "t-reel-sep";
			sep.textContent = ch;
			el.appendChild(sep);
			continue;
		}
		const col = document.createElement("span");
		col.className = "t-reel-col";
		const sizer = document.createElement("span");
		sizer.className = "t-reel-sizer";
		sizer.textContent = "0";
		col.appendChild(sizer);
		const cells = [];
		for (let d = 0; d < 10; d++) {
			const cell = document.createElement("span");
			cell.className = "t-reel-digit";
			cell.textContent = String(d);
			col.appendChild(cell);
			cells.push(cell);
		}
		el.appendChild(col);
		cols.push({
			cells,
			digit: +ch,
			pos: +ch,
			from: +ch,
			total: 0,
			dir: 1,
			start: 0,
			pace: REEL.stepDur,
			carried: false,
			done: true
		});
	}
	return cols;
}
function rest(col, digit) {
	col.pos = digit;
	col.cells.forEach((cell, d) => {
		cell.style.transform = "none";
		cell.style.filter = "none";
		cell.style.zIndex = "";
		cell.style.opacity = d === digit ? "1" : "0";
	});
}
function look(dist, middle) {
	const angle = Math.min(dist * STEP, Math.PI / 2);
	const face = (Math.cos(angle) - Math.cos(STEP)) / (1 - Math.cos(STEP));
	return {
		angle,
		scale: REEL.sideScale + (middle - REEL.sideScale) * face,
		back: dist <= 1 ? 1 + (REEL.sideOpacity - 1) * dist : REEL.sideOpacity * (1 - (dist - 1) / .8)
	};
}
function place(col, pos, spread, middle, o, land) {
	const radius = o.offset / Math.sin(STEP);
	col.cells.forEach((cell, d) => {
		let p = ((d - pos) % 10 + 10) % 10;
		if (p > 5) p -= 10;
		const dist = Math.abs(p);
		if (dist >= FADE_END) {
			cell.style.opacity = "0";
			return;
		}
		const l = look(dist, middle);
		let y = (p < 0 ? 1 : -1) * radius * Math.sin(l.angle);
		const blur = (o.centerBlur + (o.sideBlur - o.centerBlur) * Math.min(dist, 1)) * spread;
		const away = Math.max(0, Math.min(1, (dist - .3) / .5));
		let opacity = l.back * (1 - (1 - spread) * away);
		let scale = l.scale;
		let z = 100 - Math.round(dist * 10);
		if (land && d === col.digit) {
			y = y * land.arrive + land.lift;
			scale = land.scale;
			opacity = land.opacity;
			z = 200;
		}
		cell.style.transform = `translateY(${y.toFixed(2)}px) scale(${scale.toFixed(4)})`;
		cell.style.filter = blur > .01 ? `blur(${blur.toFixed(2)}px)` : "none";
		cell.style.opacity = opacity.toFixed(3);
		cell.style.zIndex = String(z);
	});
}
/** One frame of one column at `t`. Says whether it is still going. */
function step(c, t, o) {
	if (c.done) return false;
	const local = t - c.start;
	if (local <= 0) return true;
	const share = c.total > 0 ? local / (c.total * c.pace) : 1;
	const left = c.total * (1 - (c.carried ? Math.min(1, share) : ease(share)));
	const pos = c.from + c.dir * (c.total - left);
	c.pos = pos;
	const enter = c.carried ? 1 : Math.min(1, local / ENTER_MS);
	if (c.landAt === void 0 && left < LAND_AT) c.landAt = t;
	const since = c.landAt === void 0 ? -1 : t - c.landAt;
	if (since >= REEL.anticDur + REEL.landDur) {
		rest(c, c.digit);
		c.done = true;
		return false;
	}
	const middle = 1 + (REEL.centerScale - 1) * enter;
	let spread = enter;
	let land = null;
	if (since >= 0) {
		if (!c.landFrom) c.landFrom = look(left, middle);
		const arrive = 1 - smooth(since / (REEL.anticDur + REEL.landDur * ARRIVE_AT));
		if (since < REEL.anticDur) {
			const a = smooth(since / REEL.anticDur);
			land = {
				scale: c.landFrom.scale + (REEL.anticScale - c.landFrom.scale) * a,
				lift: -o.anticLift * a,
				opacity: c.landFrom.back + (1 - c.landFrom.back) * a,
				arrive
			};
		} else {
			const sp = since - REEL.anticDur;
			const sn = sp / REEL.landDur;
			const w = wave(sn);
			land = {
				scale: sn < 1 / 6 ? 1 + (REEL.anticScale - 1) * w : 1 - (REEL.landPeak - 1) * w / WAVE_TROUGH,
				lift: -o.anticLift * w,
				opacity: 1,
				arrive
			};
			spread = 1 - Math.min(1, sp / CLEAR_MS);
		}
	}
	place(c, pos, spread, middle, o, land);
	return true;
}
function GlassCounter({ value, follow = false, locales, format, text: written, duration, onRest, className }) {
	const text = written ?? new Intl.NumberFormat(locales, {
		signDisplay: "negative",
		...format
	}).format(value);
	const reel = (0, import_react.useRef)(null);
	const rested = (0, import_react.useRef)(onRest);
	rested.current = onRest;
	const first = (0, import_react.useRef)(text).current;
	const state = (0, import_react.useRef)({
		text,
		value,
		cols: null,
		raf: 0
	});
	(0, import_react.useEffect)(() => {
		const el = reel.current;
		if (!el) return;
		const s = state.current;
		if (s.cols && text === s.text) {
			s.value = value;
			return;
		}
		cancelAnimationFrame(s.raf);
		const before = s.cols;
		const cols = buildColumns(el, text);
		const dir = follow === true && value < s.value ? -1 : 1;
		const oldDigits = s.text.replace(/\D/g, "");
		s.cols = cols;
		s.text = text;
		s.value = value;
		if (!before || matchMedia("(prefers-reduced-motion: reduce)").matches) {
			cols.forEach((c) => rest(c, c.digit));
			if (before) rested.current?.();
			return;
		}
		const em = parseFloat(getComputedStyle(el).fontSize) || 16;
		const o = {
			offset: REEL.sideOffset * em,
			sideBlur: sideBlur(em),
			centerBlur: REEL.centerBlur * em,
			anticLift: REEL.anticLift * em
		};
		const now = performance.now();
		cols.forEach((c, i) => {
			const fromEnd = cols.length - 1 - i;
			const was = before[before.length - 1 - fromEnd];
			c.carried = !!was && !was.done;
			if (was && c.carried && was.digit === c.digit && was.start <= now) {
				Object.assign(c, {
					from: was.from,
					total: was.total,
					dir: was.dir,
					start: was.start,
					pace: was.pace,
					carried: was.carried,
					landAt: was.landAt,
					landFrom: was.landFrom,
					done: false
				});
				step(c, now, o);
				return;
			}
			c.from = c.carried ? (was.pos % 10 + 10) % 10 : +(oldDigits[oldDigits.length - 1 - fromEnd] ?? 0);
			c.dir = follow === "near" && (c.digit - c.from + 10) % 10 > 5 ? -1 : dir;
			c.total = ((c.digit - c.from) * c.dir % 10 + 10) % 10;
			if (c.carried && c.total > 9.5) {
				c.dir = -c.dir;
				c.total = 10 - c.total;
			}
			c.start = c.carried ? now : now + i * REEL.stagger;
			c.done = !c.carried && c.from === c.digit;
			if (c.done) rest(c, c.digit);
			else if (c.carried) step(c, now + .01, o);
			else rest(c, c.from);
		});
		if (duration !== void 0 && duration >= 0) {
			const landing = REEL.anticDur + REEL.landDur;
			const moving = cols.filter((c) => !c.done && !c.carried);
			const rolls = Math.max(1, ...moving.map((c) => c.start - now + c.total * c.pace * shareAt(1 - LAND_AT / c.total)));
			const slower = Math.max(.25, (duration - landing) / rolls);
			for (const c of moving) {
				c.start = now + (c.start - now) * slower;
				c.pace *= slower;
			}
		}
		const tick = () => {
			const t = performance.now();
			let running = false;
			for (const c of cols) if (step(c, t, o)) running = true;
			if (running) s.raf = requestAnimationFrame(tick);
			else rested.current?.();
		};
		tick();
	}, [
		text,
		value,
		follow,
		duration
	]);
	(0, import_react.useEffect)(() => () => cancelAnimationFrame(state.current.raf), []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("style", {
				href: "glass-counter",
				precedence: "default",
				children: CSS
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 363,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				ref: reel,
				"aria-hidden": true,
				dir: "ltr",
				className: "t-reel",
				suppressHydrationWarning: true,
				children: first
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 367,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "sr-only fixed!",
				children: text
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 370,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 362,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassCounter as t };
