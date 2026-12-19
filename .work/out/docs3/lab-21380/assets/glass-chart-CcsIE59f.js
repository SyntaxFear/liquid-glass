import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { T as stepSpring, _ as getGlassEngine, h as clamp, p as SPRINGS } from "./engine-BkCMjP0V.js";
import { N as POP, Ot as still, Q as fills, V as SLIDE, Vt as useValue, bt as ownWidth, yt as ownHeight } from "./glass-parts-DyUxHPok.js";
import { r as GlassLayer, y as SURFACE_CARD } from "./glass-layer-Cyo_Ij7I.js";
import { t as GlassCard } from "./glass-card-DHBZLuE4.js";
import { t as GlassCounter } from "./glass-counter-Cap6y9NZ.js";
import { t as GlassEmptyState } from "./glass-empty-state-B4CdT5wv.js";
import { a as usePageLocale } from "./glass-dates-CewpiWqR.js";
//#region src/components/liquid-glass/glass-chart-scale.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var there = (v) => v !== void 0 && v === v;
/** Two decimals are enough for a screen, and keep a path of a thousand points short. */
var px = (v) => Math.round(v * 100) / 100;
/** The round numbers an axis from `lo` to `hi` stands on, `steps` apart at most: 1, 2, 2.5 or 5, times a power of ten. `whole`: the values are counts, so there is no line at a half. */
function niceTicks(lo, hi, steps, whole = false) {
	const power = 10 ** Math.floor(Math.log10((hi - lo) / steps));
	for (const factor of [
		1,
		2,
		2.5,
		5,
		10,
		20
	]) {
		const step = whole ? Math.max(1, Math.ceil(factor * power)) : factor * power;
		const from = Math.floor(lo / step + 1e-9);
		const to = Math.ceil(hi / step - 1e-9);
		if (to - from <= steps) return {
			ticks: Array.from({ length: to - from + 1 }, (_, i) => Number(((from + i) * step).toPrecision(12))),
			step
		};
	}
	return {
		ticks: [lo, hi],
		step: hi - lo
	};
}
/** How the numbers of an axis are written: with the digits its steps differ in, short from ten thousand on where that is shorter, and as powers of ten where nothing else has room. */
function tickFormat(ticks, step) {
	const most = Math.max(...ticks.map(Math.abs));
	const place = Math.floor(Math.log10(step) + 1e-9);
	const digits = Math.floor(Math.log10(most) + 1e-9) - place + 1 + (Math.abs(step / 10 ** place - 2.5) < 1e-6 ? 1 : 0);
	const notation = most >= 0x38d7ea4c68000 || most < 1e-4 ? "scientific" : most >= 1e4 && digits <= 3 ? "compact" : void 0;
	return {
		...notation && { notation },
		minimumFractionDigits: 0,
		minimumSignificantDigits: 1,
		maximumSignificantDigits: Math.min(21, Math.max(1, digits))
	};
}
var DAY = 864e5;
/** The calendars that have the months of a written day. In another (the Persian one) a month would be named where it does not begin: there the names are Gregorian too, as in GlassCalendar. */
var MONTHS = /^(gregory|iso8601|buddhist|japanese|roc)$/;
/** A day as the kit writes it, with a time or without: "2026-10-16", "2026-10-16T09:00". */
var WRITTEN = /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2})?$/;
/** A place along the axis as a number: a number's own, the moment of a date. Null for a name, which takes the next place. */
var placeOf = (x) => typeof x === "number" ? x : x instanceof Date ? x.getTime() : typeof x === "string" && WRITTEN.test(x) ? Date.parse(x.length > 10 ? `${x}:00Z` : x) : null;
/** What to call the dates of a chart: by the least time between two of them, they are years, months, days or hours. `utc`: they are the kit's written days, else moments, read where the visitor is. */
function timeWords(times, locale, utc) {
	let gap = Infinity;
	for (let i = 1; i < times.length; i++) gap = Math.min(gap, Math.abs(times[i] - times[i - 1]) || Infinity);
	const span = Math.abs(times[times.length - 1] - times[0]);
	const write = (options) => {
		const all = {
			...options,
			timeZone: utc ? "UTC" : void 0
		};
		const own = new Intl.DateTimeFormat(locale, all);
		const { format } = MONTHS.test(own.resolvedOptions().calendar) ? own : new Intl.DateTimeFormat(locale, {
			...all,
			calendar: "gregory"
		});
		return (time) => format(time);
	};
	const read = (time) => {
		const at = new Date(time);
		return utc ? {
			month: at.getUTCMonth(),
			day: at.getUTCDate(),
			hour: at.getUTCHours(),
			minute: at.getUTCMinutes()
		} : {
			month: at.getMonth(),
			day: at.getDate(),
			hour: at.getHours(),
			minute: at.getMinutes()
		};
	};
	const unit = gap === Infinity ? "day" : gap > 360 * DAY ? "year" : gap > 27 * DAY ? "month" : gap > .9 * DAY ? "day" : "hour";
	const year = write({ year: "numeric" });
	const day = write({
		day: "numeric",
		month: "short"
	});
	const names = write({ month: "short" });
	const month = (time) => span > 340 * DAY && read(time).month === 0 ? year(time) : names(time);
	const hour = {
		hour: "numeric",
		...!(times.every((time) => read(time).minute === 0) && new Intl.DateTimeFormat(locale, { hour: "numeric" }).resolvedOptions().hour12) && { minute: "2-digit" }
	};
	const dated = write({
		day: "numeric",
		month: "short",
		hour: "numeric",
		minute: "2-digit"
	});
	const turns = [];
	if (unit !== "year") {
		let last = null;
		times.forEach((time, i) => {
			const now = read(time);
			const begins = unit === "hour" ? last ? now.day !== last.day : now.hour === 0 : last ? now.month !== last.month : now.day === 1;
			last = now;
			if (begins) turns.push({
				i,
				text: unit === "hour" ? day(time) : month(time),
				level: unit === "hour" || now.month % 3 ? 0 : now.month % 6 ? 1 : now.month ? 2 : 3
			});
		});
	}
	return {
		short: {
			year,
			month,
			day,
			hour: span > 1.1 * DAY ? dated : write(hour)
		}[unit],
		long: {
			year,
			month: write({
				month: "long",
				year: "numeric"
			}),
			day: write({
				weekday: "short",
				day: "numeric",
				month: "short",
				year: "numeric"
			}),
			hour: dated
		}[unit],
		turns
	};
}
/** Every second, third… then every fifteenth, fiftieth: the next count that reads as a step. */
var roundCount = (n) => {
	const by = n <= 12 ? 1 : n <= 30 ? 5 : 5 * 10 ** Math.floor(Math.log10(n));
	return Math.ceil(n / by) * by;
};
/** Which of the labels stand under the axis: every one, or every second, third…, so that none comes within `apart` px of the next. `at` is a label's middle and `wide` its width. */
function spaced(items, at, wide, room, apart = 14) {
	for (let every = roundCount(Math.max(1, Math.ceil(items.length * (apart + 6) / Math.max(1, room)))); every < items.length; every = roundCount(every + 1)) {
		const kept = items.filter((_, i) => i % every === 0);
		if (kept.every((item, i) => i === 0 || Math.abs(at(item) - at(kept[i - 1])) >= (wide(item) + wide(kept[i - 1])) / 2 + apart)) return kept;
	}
	return items.slice(0, 1);
}
/**
* How steep a smooth line is at a point: Steffen's rule (1990), as d3's `curveMonotoneX` has it. The
* curve never goes past its points, so it shows no peak and no dip that is not in the data.
*/
function slopeAt(xs, ys, i) {
	const rise = (a, b) => there(ys[a]) && there(ys[b]) && xs[b] !== xs[a] ? (ys[b] - ys[a]) / (xs[b] - xs[a]) : NaN;
	const inner = (k) => {
		const before = rise(k - 1, k);
		const after = rise(k, k + 1);
		if (!there(before) || !there(after)) return NaN;
		const h0 = xs[k] - xs[k - 1];
		const h1 = xs[k + 1] - xs[k];
		return (Math.sign(before) + Math.sign(after)) * Math.min(Math.abs(before), Math.abs(after), .5 * Math.abs((before * h1 + after * h0) / (h0 + h1))) || 0;
	};
	const own = inner(i);
	if (there(own)) return own;
	const after = rise(i, i + 1);
	const side = there(after) ? after : rise(i - 1, i);
	if (!there(side)) return 0;
	const next = inner(there(after) ? i + 1 : i - 1);
	return there(next) ? (3 * side - next) / 2 : side;
}
/** From the point `from` on to the point `to` (either way round), without the first move. */
function stretch(xs, ys, from, to, curve) {
	const way = to < from ? -1 : 1;
	let path = "";
	let lean = curve === "smooth" ? slopeAt(xs, ys, from) : 0;
	for (let i = from; i !== to; i += way) {
		const j = i + way;
		if (curve === "straight") path += `L${px(xs[j])} ${px(ys[j])}`;
		else {
			const next = slopeAt(xs, ys, j);
			const third = (xs[j] - xs[i]) / 3;
			path += `C${px(xs[i] + third)} ${px(ys[i] + third * lean)} ${px(xs[j] - third)} ${px(ys[j] - third * next)} ${px(xs[j])} ${px(ys[j])}`;
			lean = next;
		}
	}
	return path;
}
/** The stretches of points with no gap in them, as first and last. */
function runs(ys) {
	const found = [];
	for (let i = 0; i < ys.length; i++) {
		if (!there(ys[i])) continue;
		if (i > 0 && there(ys[i - 1])) found[found.length - 1][1] = i;
		else found.push([i, i]);
	}
	return found;
}
/** A line through the points. */
var linePath = (xs, ys, curve) => runs(ys).map(([a, b]) => a === b ? "" : `M${px(xs[a])} ${px(ys[a])}${stretch(xs, ys, a, b, curve)}`).join("");
/** The points with a gap at both sides, which no line reaches: strokes of no length, dots by their round ends. */
var dotsPath = (xs, ys) => runs(ys).map(([a, b]) => a === b ? `M${px(xs[a])} ${px(ys[a])}h0` : "").join("");
/** What lies between a line and the one under it. */
var areaPath = (xs, tops, bases, curve) => runs(tops).map(([a, b]) => a === b ? "" : `M${px(xs[a])} ${px(tops[a])}${stretch(xs, tops, a, b, curve)}L${px(xs[b])} ${px(bases[b])}${stretch(xs, bases, b, a, curve)}Z`).join("");
/** How high the line is at `x`, between its points too; across a gap, on the straight way over it. */
function heightAt(xs, ys, x, curve) {
	const way = xs[xs.length - 1] < xs[0] ? -1 : 1;
	let a = -1;
	let b = -1;
	for (let i = 0; i < xs.length && b < 0; i++) {
		if (!there(ys[i])) continue;
		if ((xs[i] - x) * way <= 0) a = i;
		else b = i;
	}
	if (a < 0 || b < 0) return ys[Math.max(a, b)] ?? NaN;
	const h = xs[b] - xs[a];
	const t = (x - xs[a]) / h;
	if (curve === "straight" || b - a > 1) return ys[a] + (ys[b] - ys[a]) * t;
	const m0 = slopeAt(xs, ys, a) * h;
	const m1 = slopeAt(xs, ys, b) * h;
	return (2 * t ** 3 - 3 * t ** 2 + 1) * ys[a] + (t ** 3 - 2 * t ** 2 + t) * m0 + (3 * t ** 2 - 2 * t ** 3) * ys[b] + (t ** 3 - t ** 2) * m1;
}
/** A bar from `a` to `b` along the axis, and from `base` to `tip` across it: square at its base, its corners rounded by `corner` at its tip. */
function barPath(a, b, base, tip, corner, upright) {
	const tall = tip - base;
	if (!(Math.abs(tall) > .25)) return "";
	const r = Math.min(corner, (b - a) / 2, Math.abs(tall));
	const shoulder = tip - Math.sign(tall) * r;
	const at = (along, across) => upright ? `${px(along)} ${px(across)}` : `${px(across)} ${px(along)}`;
	return r > 0 ? `M${at(a, base)}L${at(a, shoulder)}Q${at(a, tip)} ${at(a + r, tip)}L${at(b - r, tip)}Q${at(b, tip)} ${at(b, shoulder)}L${at(b, base)}Z` : `M${at(a, base)}L${at(a, tip)}L${at(b, tip)}L${at(b, base)}Z`;
}
var TURN = 2 * Math.PI;
/** A point of a circle about (`c`, `c`), `turns` of the way round from the top. */
var onRing = (c, radius, turns) => [c + radius * Math.sin(turns * TURN), c - radius * Math.cos(turns * TURN)];
/** A slice of a ring from `from` to `to` (in turns), `gap` px from the ones beside it. Thinner than the gap it is a sliver, never nothing. */
function slicePath(c, outer, inner, from, to, gap, corner) {
	if (!(to - from > 1e-6)) return "";
	const p = (radius, angle) => onRing(c, radius, angle / TURN).map(px).join(" ");
	if (to - from > 1 - 1e-6) return [outer, inner].map((r, i) => `M${p(r, 0)}A${r} ${r} 0 0 ${1 - i} ${p(r, Math.PI)}A${r} ${r} 0 0 ${1 - i} ${p(r, 0)}Z`).join("");
	const middle = (from + to) / 2 * TURN;
	const half = (radius) => Math.max(.5 / radius, (to - from) / 2 * TURN - gap / 2 / radius);
	const round = (radius) => Math.min(corner, half(radius) * radius, (outer - inner) / 2);
	const [o, i, ro, ri] = [
		half(outer),
		half(inner),
		round(outer),
		round(inner)
	];
	const [a, b, c0, d] = [
		middle - o,
		middle + o,
		middle + i,
		middle - i
	];
	return `M${p(outer - ro, a)}Q${p(outer, a)} ${p(outer, a + ro / outer)}A${outer} ${outer} 0 ${2 * (o - ro / outer) > Math.PI ? 1 : 0} 1 ${p(outer, b - ro / outer)}Q${p(outer, b)} ${p(outer - ro, b)}L${p(inner + ri, c0)}Q${p(inner, c0)} ${p(inner, c0 - ri / inner)}A${inner} ${inner} 0 ${2 * (i - ri / inner) > Math.PI ? 1 : 0} 0 ${p(inner, d + ri / inner)}Q${p(inner, d)} ${p(inner + ri, d)}Z`;
}
//#endregion
//#region src/components/liquid-glass/glass-chart.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-chart.tsx";
/**
* Not the kit's TONE: its green and orange are 2.2:1 on white, and a thin line needs 3:1. These have it on
* a page, a panel and the docs' grey (blue, the kit's own, is 2.98:1 there). The six are checked against
* each other, every pair and not only neighbours, for protan and deutan eyes (OKLab ΔE 8.7 at the least,
* Machado 2009) and for the rest (16.7). Change one and check all of them again. On glass they go by its
* tone and not by the page's, as every colour of the kit does.
*/
var INKS = {
	blue: "[--glass-chart-ink:#0088ff] dark:[--glass-chart-ink:#0091ff] [[data-glass-tone=light]_&]:[--glass-chart-ink:#0088ff] [[data-glass-tone=dark]_&]:[--glass-chart-ink:#0091ff]",
	orange: "[--glass-chart-ink:#ea5202] dark:[--glass-chart-ink:#d45003] [[data-glass-tone=light]_&]:[--glass-chart-ink:#ea5202] [[data-glass-tone=dark]_&]:[--glass-chart-ink:#d45003]",
	teal: "[--glass-chart-ink:#008f90] dark:[--glass-chart-ink:#0ab4ac] [[data-glass-tone=light]_&]:[--glass-chart-ink:#008f90] [[data-glass-tone=dark]_&]:[--glass-chart-ink:#0ab4ac]",
	purple: "[--glass-chart-ink:#6d2ff1] dark:[--glass-chart-ink:#6f49e4] [[data-glass-tone=light]_&]:[--glass-chart-ink:#6d2ff1] [[data-glass-tone=dark]_&]:[--glass-chart-ink:#6f49e4]",
	pink: "[--glass-chart-ink:#fe1f9d] dark:[--glass-chart-ink:#e40e80] [[data-glass-tone=light]_&]:[--glass-chart-ink:#fe1f9d] [[data-glass-tone=dark]_&]:[--glass-chart-ink:#e40e80]",
	gold: "[--glass-chart-ink:#7f5404] dark:[--glass-chart-ink:#b99a12] [[data-glass-tone=light]_&]:[--glass-chart-ink:#7f5404] [[data-glass-tone=dark]_&]:[--glass-chart-ink:#b99a12]",
	green: "[--glass-chart-ink:#1a8f46] dark:[--glass-chart-ink:#2fb457] [[data-glass-tone=light]_&]:[--glass-chart-ink:#1a8f46] [[data-glass-tone=dark]_&]:[--glass-chart-ink:#2fb457]",
	red: "[--glass-chart-ink:#e0322f] dark:[--glass-chart-ink:#ef4b4b] [[data-glass-tone=light]_&]:[--glass-chart-ink:#e0322f] [[data-glass-tone=dark]_&]:[--glass-chart-ink:#ef4b4b]",
	neutral: "[--glass-chart-ink:#77777e] dark:[--glass-chart-ink:#8e8f98] [[data-glass-tone=light]_&]:[--glass-chart-ink:#77777e] [[data-glass-tone=dark]_&]:[--glass-chart-ink:#8e8f98]"
};
var SIX = [
	"blue",
	"orange",
	"teal",
	"purple",
	"pink",
	"gold"
];
/** Lines beside each other have a dash each, in the same order. (Their ends are round, which adds 2 px to every stroke.) */
var DASHES = [
	void 0,
	"7 6",
	"0 5",
	"14 6",
	"10 6 0 6",
	"3 5"
];
var INK = "var(--glass-chart-ink)";
/** The colour of the one at `i`: yours, or the next of the six. From the seventh on it is grey: a colour that comes round again would say that two are one. */
var inkOf = ({ tone, color }, i) => ({
	className: INKS[tone ?? SIX[i] ?? "neutral"],
	style: color ? { "--glass-chart-ink": color } : void 0
});
/** Room over the highest line for half of its number, at the end for half of the lens, and under the drawing for the names. */
var ROOM = {
	top: 8,
	end: 14,
	names: 24
};
/** A bar is no thicker than this, and stands 2 px from the next, beside it or on top of it. */
var BAR = {
	most: 32,
	gap: 2,
	corner: 6,
	fill: .66
};
/** The lens on a line, the pane over several, and how far a pane reaches past a group of bars: beside it, over the scale and under its foot. */
var LENS = {
	round: 56,
	slim: 32,
	beside: 12,
	over: 10,
	under: 6
};
/**
* On a line the lens is the kit's `clear` glass, which bends most of what is in it. A bar or a part of a
* ring would be there twice, and a dash be a line, so a pane bends at a narrow rim only and shows the
* rest as it is; on a ring it shows that a fifth larger.
*/
var RIM = {
	bendMode: "bezel",
	bendDepth: .22,
	refraction: .8,
	rimShine: .8,
	dispersion: .4,
	light: .35,
	fresnel: .4,
	inner: 0,
	shadow: .6
};
var LOUPE = {
	...RIM,
	bendDepth: .35,
	refraction: 1,
	zoom: 1.2
};
/** (There are no words on it, so it need not answer what is behind it.) */
var PLAIN = { adaptive: false };
/** Between the lens and the pane with the values, and as far as that may reach past the chart. */
var BESIDE = 12;
/** The least there is between the two. */
var CLOSE = 4;
/** As wide as this the pane may be where half of the chart is less, and one side of the lens has the room (px). */
var PANE = 240;
/** Values on their way: Sheet's spring, which lands 1% past its place. */
var VALUES = {
	omega: 16,
	zeta: .82
};
/** A line is drawn from its first point to its last. */
var DRAW = {
	duration: 600,
	easing: "cubic-bezier(0.2,0.8,0.2,1)"
};
var real = (v) => typeof v === "number" && Number.isFinite(v) ? v : NaN;
/** Whether two lists, or two records of lists, say the same. */
var same = (a, b) => {
	if (Object.is(a, b)) return true;
	if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((v, i) => same(v, b[i]));
	if (!a || !b || typeof a !== "object" || typeof b !== "object" || Array.isArray(a) || Array.isArray(b)) return false;
	return same(Object.entries(a), Object.entries(b));
};
/** The last one, while the new one says the same: a list written in place is a new one on every render. */
function useSame(value) {
	const last = (0, import_react.useRef)(value);
	if (!same(last.current, value)) last.current = value;
	return last.current;
}
function usePlace(ref) {
	const [place, setPlace] = (0, import_react.useState)(null);
	(0, import_react.useLayoutEffect)(() => {
		const el = ref.current;
		if (!el) return;
		const measure = () => {
			const width = el.clientWidth;
			if (!width) return;
			const { direction, fontFamily: font } = getComputedStyle(el);
			const next = {
				width,
				rtl: direction === "rtl",
				font,
				come: document.fonts.status === "loaded"
			};
			setPlace((was) => same(was, next) ? was : next);
		};
		measure();
		document.fonts.ready.then(measure);
		const size = new ResizeObserver(measure);
		size.observe(el);
		return () => size.disconnect();
	}, [ref]);
	return place;
}
var pen = null;
/** How wide a label of 12 px is. (`even`: with figures that are all as wide as a 0, `tabular-nums`, which a canvas does not know. The Arabic ones are nearly as wide as their 3; as they stand the 0 is a dot.) */
function widthOf(text, font, even = true) {
	pen ??= document.createElement("canvas").getContext("2d");
	if (!pen) return text.length * 7;
	pen.font = `12px ${font}`;
	return Math.ceil(pen.measureText(even ? text.replace(/\d/g, "0").replace(/[٠-٩۰-۹]/g, "٣") : text).width);
}
/** Whether a quarter of it has been on screen. */
function useSeen(ref) {
	const [seen, setSeen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (!el) return;
		const watch = new IntersectionObserver((entries) => {
			if (!entries.some((entry) => entry.isIntersecting)) return;
			setSeen(true);
			watch.disconnect();
		}, { threshold: .25 });
		watch.observe(el);
		return () => watch.disconnect();
	}, [ref]);
	return seen;
}
/**
* The marks on their way: what is painted goes from where it is to `goal` on a spring, whatever it was
* doing. A list that has more or fewer numbers than before starts from the shape the last one had, a new
* one from `born`. (`look` is what else changes the outlines.) A new `place` (the chart is wider now), reduced motion and no engine put them there at once.
*/
function useMoves(goal, born, look, place, seen, paint, landed) {
	const own = (0, import_react.useRef)({
		springs: {},
		place: void 0,
		seen: false,
		release: null
	});
	const latest = (0, import_react.useRef)({
		goal,
		paint,
		landed
	});
	latest.current = {
		goal,
		paint,
		landed
	};
	(0, import_react.useLayoutEffect)(() => {
		const me = own.current;
		if (!goal) return;
		const engine = getGlassEngine();
		const first = seen && !me.seen;
		const jump = !seen || !engine || still() || !first && me.place !== place;
		me.place = place;
		me.seen = seen;
		const next = {};
		for (const [name, to] of Object.entries(goal)) {
			const was = first ? void 0 : me.springs[name];
			const from = born?.[name] ?? to;
			next[name] = to.map((x, i) => {
				if (jump) return {
					x,
					v: 0
				};
				if (!was?.length) return {
					x: from[i],
					v: 0
				};
				if (was.length === to.length) return was[i].x === was[i].x ? was[i] : {
					x,
					v: 0
				};
				const at = to.length > 1 ? i / (to.length - 1) * (was.length - 1) : 0;
				const [a, b] = [was[Math.floor(at)].x, was[Math.ceil(at)].x];
				const old = a + (b - a) * (at % 1);
				return {
					x: name === "x" || old !== old ? x : old,
					v: 0
				};
			});
		}
		me.springs = next;
		const show = () => latest.current.paint(Object.fromEntries(Object.entries(me.springs).map(([name, springs]) => [name, springs.map((s) => s.x)])));
		const land = () => {
			me.release?.();
			me.release = null;
			latest.current.landed();
		};
		show();
		if (jump) return land();
		me.release ??= engine.drive((dt) => {
			const to = latest.current.goal;
			if (!me.release || !to) return false;
			let moving = false;
			for (const [name, springs] of Object.entries(me.springs)) springs.forEach((s, i) => {
				const x = to[name]?.[i] ?? NaN;
				if (x !== x) s.x = x;
				else if ((s.x !== x || s.v !== 0) && stepSpring(s, x, VALUES, Math.min(dt, 1 / 30))) moving = true;
			});
			show();
			if (!moving) land();
			return moving;
		});
	}, [
		goal,
		born,
		look,
		place,
		seen
	]);
	(0, import_react.useEffect)(() => {
		const me = own.current;
		return () => {
			me.release?.();
			me.release = null;
		};
	}, []);
}
/**
* The lines of the scale and the names on it go with the marks: with other numbers the ones that stay slide
* to where they are now, and a new one fades in. (What it is told is the layout: a new `place` puts them there at once, as the marks.)
*/
function useAxis(axis, layout, place, lying, landed) {
	const own = (0, import_react.useRef)(null);
	const latest = (0, import_react.useRef)(landed);
	latest.current = landed;
	(0, import_react.useLayoutEffect)(() => {
		const last = own.current;
		own.current = null;
		if (!axis.current || !layout) return;
		const all = [...axis.current.children];
		const spots = new Map(all.map((el) => [el, {
			x: el.offsetLeft,
			y: el.offsetTop,
			run: void 0
		}]));
		own.current = {
			place,
			lying,
			spots
		};
		if (!last || last.place !== place || still() || !getGlassEngine()) return;
		const froms = all.map((el) => {
			const was = last.lying === lying && last.spots.get(el);
			if (!was) return null;
			const { m41, m42 } = was.run?.playState === "running" ? new DOMMatrix(getComputedStyle(el).transform) : {
				m41: 0,
				m42: 0
			};
			return {
				was,
				x: was.x + m41,
				y: was.y + m42
			};
		});
		let run;
		all.forEach((el, i) => {
			const from = froms[i];
			const spot = spots.get(el);
			if (!from) return void (run = el.animate({ opacity: [0, 1] }, SLIDE));
			const [x, y] = [from.x - spot.x, from.y - spot.y];
			from.was.run?.cancel();
			if (Math.abs(x) + Math.abs(y) >= 1) run = spot.run = el.animate({ transform: [`translate(${x}px, ${y}px)`, "none"] }, SLIDE);
		});
		run?.finished.then(() => latest.current(), () => {});
	}, [
		axis,
		layout,
		place,
		lying
	]);
}
/**
* Which row is read: by a pointer over the drawing, a finger on it (it stays when the finger has gone,
* until the next touch elsewhere, and a finger that scrolls the page reads nothing), or the keys of a
* slider. `stops` are the rows that hold a value, `find` the row at a point of the drawing.
*/
function useReading(root, { active: given, defaultActive = null, onActiveChange }, stops, down, find, says) {
	const [value, setValue] = useValue(given, defaultActive, onActiveChange);
	const active = value !== null && stops.includes(value) ? value : null;
	const area = (0, import_react.useRef)(null);
	const keyed = (0, import_react.useRef)(false);
	const last = (0, import_react.useRef)(0);
	if (active !== null) last.current = active;
	const touch = (0, import_react.useRef)(null);
	/** It is read here, and not only in a chart beside it. */
	const here = (0, import_react.useRef)(false);
	const set = (index) => {
		here.current = index !== null;
		if (index !== value) setValue(index);
	};
	const read = (x, y) => {
		const box = area.current?.parentElement?.getBoundingClientRect();
		if (!box) return;
		keyed.current = false;
		set(find(x - box.left, y - box.top));
	};
	const letGo = () => {
		clearTimeout(touch.current?.timer);
		touch.current = null;
	};
	(0, import_react.useEffect)(() => letGo, []);
	const reading = active !== null;
	const close = (0, import_react.useRef)(set);
	close.current = set;
	(0, import_react.useEffect)(() => {
		if (!reading) return;
		const onDown = (event) => {
			if (!root.current?.contains(event.target)) close.current(null);
		};
		document.addEventListener("pointerdown", onDown, { passive: true });
		return () => document.removeEventListener("pointerdown", onDown);
	}, [reading, root]);
	const none = !stops.length;
	(0, import_react.useEffect)(() => {
		if (none && here.current) close.current(null);
	}, [none]);
	const step = (to) => {
		keyed.current = true;
		set(stops[clamp(to, 0, stops.length - 1)]);
	};
	const place = Math.max(0, stops.indexOf(last.current));
	return {
		active,
		set,
		keyed,
		props: {
			ref: area,
			role: "slider",
			tabIndex: 0,
			"aria-orientation": down ? "vertical" : "horizontal",
			"aria-valuemin": 1,
			"aria-valuemax": stops.length,
			"aria-valuenow": place + 1,
			"aria-valuetext": stops.length ? says(stops[place]) : void 0,
			onPointerDown: (event) => {
				const { clientX: x, clientY: y } = event;
				if (event.pointerType !== "touch") return read(x, y);
				letGo();
				touch.current = {
					x,
					y,
					timer: window.setTimeout(() => read(x, y), 140)
				};
			},
			onPointerMove: (event) => {
				const { clientX: x, clientY: y } = event;
				const from = touch.current;
				if (event.pointerType === "touch" && !(from && (active !== null || Math.abs(x - from.x) > Math.max(6, Math.abs(y - from.y))))) return;
				clearTimeout(from?.timer);
				read(x, y);
			},
			onPointerUp: (event) => {
				if (touch.current) read(event.clientX, event.clientY);
				letGo();
			},
			onPointerCancel: () => {
				letGo();
				set(null);
			},
			onPointerLeave: (event) => {
				if (event.pointerType !== "touch") set(null);
			},
			onFocus: (event) => {
				if (active === null && event.currentTarget.matches(":focus-visible")) step(place);
			},
			onBlur: () => set(null),
			onKeyDown: (event) => {
				if (event.ctrlKey || event.metaKey || event.altKey || !stops.length) return;
				if (event.key === "Escape") {
					if (active === null) return;
					event.preventDefault();
					event.stopPropagation();
					return set(null);
				}
				const on = getComputedStyle(event.currentTarget).direction === "rtl" ? "ArrowLeft" : "ArrowRight";
				const tenth = Math.max(1, Math.round(stops.length / 10));
				const by = {
					ArrowUp: down ? -1 : 1,
					ArrowDown: down ? 1 : -1,
					ArrowLeft: -1,
					ArrowRight: -1,
					[on]: 1,
					PageUp: tenth,
					PageDown: -tenth,
					Home: -Infinity,
					End: Infinity
				}[event.key];
				if (!by) return;
				event.preventDefault();
				step(active === null && Number.isFinite(by) ? place : place + by);
			}
		}
	};
}
/**
* The reading glass: a clear lens at `where(at)`, and beside it the values on the glass of every small
* surface that opens (Tooltip's). `at` is a place along a line or a ring, so the lens goes along that
* and never across. Its glass keeps a picture of the page with room around it, and reads from that.
*/
function ReadingGlass({ open, at, across = 0, where, width, height, corners, room, lying = false, rtl = false, ring = false, dots = [], mark, optics, keyed, follow, children }) {
	const lens = (0, import_react.useRef)(null);
	const card = (0, import_react.useRef)(null);
	const own = (0, import_react.useRef)({
		at: null,
		across: {
			x: across,
			v: 0
		},
		x: {
			x: 0,
			v: 0
		},
		y: {
			x: 0,
			v: 0
		},
		side: rtl ? -1 : 1,
		spare: 0,
		release: null
	});
	const latest = (0, import_react.useRef)({
		at,
		across,
		where,
		width,
		height,
		room,
		lying,
		rtl
	});
	latest.current = {
		at,
		across,
		where,
		width,
		height,
		room,
		lying,
		rtl
	};
	const wrap = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		const el = wrap.current;
		const box = el?.parentElement?.getBoundingClientRect();
		if (!el || !box) return;
		const reach = clamp(Math.min(box.left, document.documentElement.clientWidth - box.right), 0, 64);
		el.style.setProperty("--glass-chart-reach", `${reach}px`);
		own.current.spare = Math.min(BESIDE, reach);
	}, [room.width]);
	(0, import_react.useLayoutEffect)(() => {
		const me = own.current;
		/** Where the pane with the values goes: beside the lens, on the side it was on while there is room; level with a round lens, and at the top beside a tall one. */
		const beside = () => {
			const { at, across, where, width, height, room, lying, rtl } = latest.current;
			const { x, y } = where(at, across);
			const w = card.current?.offsetWidth ?? 0;
			const h = card.current?.offsetHeight ?? 0;
			if (lying) {
				const under = y + height / 2 + BESIDE;
				return {
					x: clamp(room.width * (rtl ? 1 / 3 : 2 / 3) - w / 2, 0, room.width - w),
					y: under + h > room.height ? y - height / 2 - BESIDE - h : under
				};
			}
			const right = Math.min(x + width / 2 + BESIDE, room.width + me.spare - w);
			const left = Math.max(x - width / 2 - BESIDE - w, -me.spare);
			if (me.side > 0 ? right < x + width / 2 + CLOSE - 1 : left + w > x - width / 2 - CLOSE + 1) me.side = -me.side;
			return {
				x: me.side > 0 ? right : left,
				y: height > width ? 0 : clamp(y - h / 2, 0, Math.max(0, room.height - h))
			};
		};
		const put = () => {
			const { at, where, width, height } = latest.current;
			const spot = where(me.at?.x ?? at, me.across.x);
			if (lens.current) {
				lens.current.style.transform = `translate3d(${(spot.x - width / 2).toFixed(2)}px,${(spot.y - height / 2).toFixed(2)}px,0)`;
				lens.current.querySelectorAll("[data-dot]").forEach((dot, i) => {
					const y = spot.dots?.[i] ?? NaN;
					dot.style.opacity = y === y ? "" : "0";
					if (y === y) dot.style.transform = `translateY(${(y - spot.y).toFixed(2)}px)`;
				});
			}
			if (card.current) card.current.style.transform = `translate3d(${me.x.x.toFixed(2)}px,${me.y.x.toFixed(2)}px,0)`;
			for (const part of [lens.current, card.current]) part?.firstElementChild?.dispatchEvent(new Event("glass-measure"));
		};
		const engine = getGlassEngine();
		const first = !me.at;
		me.at ??= {
			x: at,
			v: 0
		};
		if (ring) me.at.x = at + ((me.at.x - at + .5) % 1 + 1) % 1 - .5;
		const aim = beside();
		if (first || !engine || still()) {
			me.release?.();
			me.release = null;
			Object.assign(me, {
				at: {
					x: at,
					v: 0
				},
				across: {
					x: across,
					v: 0
				},
				x: {
					x: aim.x,
					v: 0
				},
				y: {
					x: aim.y,
					v: 0
				}
			});
		} else me.release ??= engine.drive((dt) => {
			if (!me.release || !me.at) return false;
			const spring = keyed.current ? SPRINGS.slide : SPRINGS.drag;
			const to = beside();
			const each = Math.min(dt, 1 / 30);
			const moving = [
				stepSpring(me.at, latest.current.at, spring, each),
				stepSpring(me.across, latest.current.across, spring, each),
				stepSpring(me.x, to.x, spring, each),
				stepSpring(me.y, to.y, spring, each)
			].some(Boolean);
			put();
			if (!moving) me.release = null;
			return moving;
		});
		follow.current = () => {
			if (!me.release) {
				const to = beside();
				me.x.x = to.x;
				me.y.x = to.y;
			}
			put();
		};
		put();
	}, [
		at,
		across,
		width,
		height,
		room.width,
		room.height,
		lying,
		rtl,
		ring,
		keyed,
		follow
	]);
	(0, import_react.useEffect)(() => {
		const me = own.current;
		return () => {
			follow.current = null;
			me.release?.();
			me.release = null;
		};
	}, [follow]);
	const leaves = open ? void 0 : "";
	const half = (room.width - width) / 2;
	const most = Math.max(half, Math.min(PANE, half + Math.abs(where(at, across).x - room.width / 2)));
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: wrap,
		"aria-hidden": true,
		"data-glass-skip": "",
		className: "pointer-events-none absolute inset-0 z-1 -mx-(--glass-chart-reach) overflow-x-clip px-(--glass-chart-reach) select-none",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "relative h-full",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: lens,
				className: "absolute top-0 left-0",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					"data-glass-host": "",
					"data-ending-style": leaves,
					className: `border border-black/20 bg-white/10 shadow-sm dark:border-white/35 dark:bg-white/5 ${corners} ${POP} origin-center! starting:scale-[0.8] starting:opacity-0`,
					style: {
						width,
						height
					},
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
							surface: optics ? "liquid" : "clear",
							tint: 0,
							look: PLAIN,
							optics,
							swell: false,
							slack: {
								x: 128,
								y: height > width ? 0 : 96,
								fixedWidth: true
							},
							restHeight: optics && LENS.round
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 694,
							columnNumber: 13
						}, this),
						dots.map((ink, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							"data-dot": "",
							style: ink.style,
							className: `absolute top-1/2 left-1/2 -mt-[5px] -ml-[5px] size-2.5 rounded-full border-2 border-white bg-(--glass-chart-ink) dark:border-[#1c1d20] ${ink.className}`
						}, i, false, {
							fileName: _jsxFileName,
							lineNumber: 696,
							columnNumber: 15
						}, this)),
						mark
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 688,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 687,
				columnNumber: 9
			}, this), children && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: card,
				className: "absolute top-0 left-0 w-max",
				style: { maxWidth: lying ? room.width : `calc(${most - CLOSE}px + min(${BESIDE}px, var(--glass-chart-reach)))` },
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCard, {
					...SURFACE_CARD,
					slack: {
						x: 96,
						y: 48
					},
					"data-ending-style": leaves,
					className: `group/glass relative rounded-[16px] px-3 py-2 text-[13px] leading-5 font-medium overflow-visible! origin-(--transform-origin) [transition:opacity_.2s_ease-out,scale_.6s_linear(0,0.094,0.303,0.54,0.752,0.914,1.02,1.076,1.094,1.089,1.07,1.048,1.027,1.011,1,0.993,0.991,0.991,0.993,0.995,1)] data-[starting-style]:scale-[0.92] data-[starting-style]:opacity-0 data-[ending-style]:scale-[0.97] data-[ending-style]:opacity-0 data-[ending-style]:[transition:opacity_.15s_cubic-bezier(0.23,1,0.32,1),scale_.15s_cubic-bezier(0.23,1,0.32,1)] data-[instant]:[transition:none]! motion-reduce:scale-100! origin-center! starting:scale-[0.92] starting:opacity-0`,
					children
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 708,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 707,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 686,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 685,
		columnNumber: 5
	}, this);
}
/** The row that is read, and for the 150 ms in which the glass goes the last one that was. */
function useLinger(active) {
	const [last, setLast] = (0, import_react.useState)(active);
	if (active !== null && active !== last) setLast(active);
	(0, import_react.useEffect)(() => {
		if (active !== null || last === null) return;
		const id = setTimeout(() => setLast(null), 150);
		return () => clearTimeout(id);
	}, [active, last]);
	return active ?? last;
}
/** What a series looks like, beside its name: a piece of its line, or a spot of its colour. */
var Sample = ({ ink, dash, line }) => line ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	"aria-hidden": true,
	viewBox: "0 0 22 8",
	style: ink.style,
	className: `me-2 h-2 w-[22px] shrink-0 ${ink.className}`,
	children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
		d: "M1.5 4h19",
		fill: "none",
		stroke: INK,
		strokeWidth: 2,
		strokeLinecap: "round",
		strokeDasharray: dash
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 739,
		columnNumber: 7
	}, void 0)
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 738,
	columnNumber: 5
}, void 0) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
	"aria-hidden": true,
	style: ink.style,
	className: `me-2 size-2.5 shrink-0 rounded-[3px] bg-(--glass-chart-ink) ${ink.className}`
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 742,
	columnNumber: 5
}, void 0);
/** One value on the pane: a number alone, or after whose it is. */
var Value = ({ name, sample, value, text, least }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
	className: "flex items-center",
	children: [name && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
		sample,
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "min-w-0 truncate opacity-70",
			children: name
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 751,
			columnNumber: 9
		}, void 0),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "w-5 min-w-1 grow shrink-[999]" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 753,
			columnNumber: 9
		}, void 0)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 749,
		columnNumber: 7
	}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: `font-semibold tabular-nums ${name ? "text-end" : "text-[15px]"}`,
		style: { minWidth: least },
		children: value === value ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCounter, {
			follow: true,
			value,
			text
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 757,
			columnNumber: 26
		}, void 0) : "–"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 756,
		columnNumber: 5
	}, void 0)]
}, void 0, true, {
	fileName: _jsxFileName,
	lineNumber: 747,
	columnNumber: 3
}, void 0);
/** The same numbers as a table, for whoever does not see the drawing. */
var Sheet = (0, import_react.memo)(function Sheet({ caption, corner, heads, names, cells }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"data-glass-skip": "",
		className: "sr-only",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("table", { children: [
			caption && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("caption", { children: caption }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 767,
				columnNumber: 21
			}, this),
			heads && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("thead", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("tr", { children: [corner ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("th", {
				scope: "col",
				children: corner
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 771,
				columnNumber: 25
			}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("td", {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 771,
				columnNumber: 57
			}, this), heads.map((head, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("th", {
				scope: "col",
				children: head
			}, i, false, {
				fileName: _jsxFileName,
				lineNumber: 773,
				columnNumber: 17
			}, this))] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 770,
				columnNumber: 13
			}, this) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 769,
				columnNumber: 11
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("tbody", { children: names.map((name, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("tr", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("th", {
				scope: "row",
				children: name
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 783,
				columnNumber: 15
			}, this), cells[i].map((cell, j) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("td", { children: cell }, j, false, {
				fileName: _jsxFileName,
				lineNumber: 785,
				columnNumber: 17
			}, this))] }, i, true, {
				fileName: _jsxFileName,
				lineNumber: 782,
				columnNumber: 13
			}, this)) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 780,
				columnNumber: 9
			}, this)
		] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 766,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 765,
		columnNumber: 5
	}, this);
});
/** Writes a value: your way, or by the language, with the digits it needs where it is tiny and as a power of ten where it is huge. */
function useNumbers(format, locale) {
	const given = typeof format === "function" ? format : JSON.stringify(format);
	return (0, import_react.useMemo)(() => {
		if (typeof given === "function") return {
			say: given,
			options: null
		};
		const options = given ? JSON.parse(given) : {};
		const plain = new Intl.NumberFormat(locale, options);
		const small = new Intl.NumberFormat(locale, { maximumSignificantDigits: 3 });
		const far = new Intl.NumberFormat(locale, {
			maximumSignificantDigits: 4,
			notation: "scientific"
		});
		const say = (value) => {
			const size = Math.abs(value);
			if (given || size === 0 || size >= .01 && size < 0x38d7ea4c68000) return plain.format(value);
			return (size < 1e-5 || size >= 0x38d7ea4c68000 ? far : small).format(value);
		};
		return {
			say,
			options
		};
	}, [given, locale]);
}
/**
* Tells the glass over the drawing that it is another one now. Glass keeps the picture it has of an SVG
* until the SVG's own colour or size changes (dom-snapshot.ts), so its colour, which none of the marks
* wears, turns by a tenth of a per cent; and what makes glass look again at the box it is in is a scroll.
*/
function pictureAgain(svg) {
	if (!svg) return;
	svg.style.color = svg.style.color ? "" : "color-mix(in srgb, currentColor 99.9%, transparent)";
	svg.parentElement?.dispatchEvent(new Event("scroll"));
}
/** Without decimals, whatever was asked for. */
var WHOLE = {
	minimumFractionDigits: 0,
	maximumFractionDigits: 0,
	minimumSignificantDigits: void 0,
	maximumSignificantDigits: void 0
};
/** Where everything is, in px. (The axis the rows stand along is `x`, the values' is `y`: a `horizontal` chart lies on its side.) */
function layOut({ keys, values, names, places, turns }, { mark, stacked, horizontal, height, min, max }, { width, rtl, font }, { say, options }, locale) {
	const piles = names.map(() => [0, 0]);
	const spans = values.map((list) => list.map((v, i) => {
		if (!stacked) return [v === v ? 0 : NaN, v];
		if (v !== v && mark === "bar") return [NaN, NaN];
		const side = v < 0 ? 1 : 0;
		const from = piles[i][side];
		piles[i][side] += v || 0;
		return [from, piles[i][side]];
	}));
	let lo = Infinity;
	let hi = -Infinity;
	for (const list of spans) for (const [, to] of list) {
		if (to < lo) lo = to;
		if (to > hi) hi = to;
	}
	const flat = lo === hi || mark === "area" || mark === "bar";
	if (flat || lo < hi / 2) lo = Math.min(lo, 0);
	if (flat || hi > lo / 2) hi = Math.max(hi, 0);
	if (real(min) < lo) lo = real(min);
	if (real(max) > hi) hi = real(max);
	if (!(hi > lo)) hi = lo + 1;
	const counts = !options?.style && values.every((list) => list.every((v) => v !== v || Number.isInteger(v)));
	const { ticks, step } = niceTicks(lo, hi, clamp(Math.floor((horizontal ? width * .7 : height - ROOM.names) / 48), 1, 4), counts);
	const short = options && new Intl.NumberFormat(locale, {
		...options,
		...tickFormat(ticks, step)
	});
	const nought = options && new Intl.NumberFormat(locale, {
		...options,
		...WHOLE
	});
	const lines = ticks.map((value) => ({
		value,
		text: (value === 0 ? nought : short)?.format(value) ?? say(value)
	}));
	const widest = (texts) => texts.reduce((most, text) => Math.max(most, widthOf(text, font)), 0);
	const start = horizontal ? Math.min(width * .36, widest(names) + 1) + 12 : widest(lines.map(({ text }) => text)) + 10;
	const end = mark === "bar" && !horizontal ? 0 : ROOM.end;
	const left = rtl ? end : start;
	const right = Math.max(left + 1, width - (rtl ? start : end));
	const top = horizontal ? 0 : ROOM.top;
	const wide = (right - left) / names.length;
	const twice = mark === "bar" && !horizontal && wide >= 44 && widest(names) + 10 > wide && widest(names.flatMap((name) => name.split(/\s+/))) <= wide - 2;
	const bottom = Math.max(top + 1, height - ROOM.names - (twice ? 14 : 0));
	const y = (value) => {
		const share = (value - ticks[0]) / (ticks[ticks.length - 1] - ticks[0]);
		return !horizontal ? bottom - share * (bottom - top) : rtl ? right - share * (right - left) : left + share * (right - left);
	};
	const long = horizontal ? bottom - top : right - left;
	const band = long / names.length;
	const from = places ? Math.min(...places) : 0;
	const span = places ? Math.max(...places) - from : names.length - 1;
	const xs = names.map((_, i) => {
		const along = mark === "bar" ? (i + .5) * band : span > 0 ? ((places ? places[i] : i) - from) / span * long : long / 2;
		return horizontal ? top + along : rtl ? right - along : left + along;
	});
	const beside = stacked ? 1 : Math.max(1, values.length);
	const gap = Math.min(BAR.gap, band * .2 / beside);
	const thick = Math.max(.5, Math.min(BAR.most, (band * BAR.fill - gap * (beside - 1)) / beside));
	const goal = { x: xs };
	const born = { x: xs };
	const grows = Math.sign(y(1) - y(0));
	spans.forEach((list, s) => {
		goal[`base ${keys[s]}`] = list.map(([base]) => y(base));
		goal[`top ${keys[s]}`] = list.map(([base, tip]) => mark === "bar" && tip !== base && Math.abs(y(tip) - y(base)) < 1 ? y(base) + grows * Math.sign(tip - base) : y(tip));
		born[`base ${keys[s]}`] = born[`top ${keys[s]}`] = list.map(([base]) => base === base ? y(0) : NaN);
	});
	/** In a pile only the outermost has round corners, and the others leave a gap over them. */
	const outer = values.map((list, s) => list.map((v, i) => !stacked || !values.slice(s + 1).some((other) => other[i] && other[i] > 0 === v > 0)));
	const middle = (i, text) => clamp(xs[i], widthOf(text, font) / 2, Math.max(width - widthOf(text, font) / 2, 0));
	const pick = (items) => spaced(items.map((_, k) => k), (k) => middle(items[k].i, items[k].text), (k) => widthOf(items[k].text, font), long).map((k) => ({
		i: items[k].i,
		text: items[k].text,
		at: middle(items[k].i, items[k].text)
	}));
	const all = names.map((text, i) => ({
		i,
		text,
		at: xs[i]
	}));
	let labels = all.filter(({ i }) => i % Math.ceil(18 / band) === 0);
	if (!horizontal && !twice) {
		labels = pick(all);
		if (labels.length < all.length && turns.length > 2) {
			const kept = [
				0,
				1,
				2,
				3
			].map((level) => turns.filter((turn) => turn.level >= level)).filter((some) => some.length > 1);
			labels = pick(kept.find((some) => pick(some).length === some.length) ?? kept[kept.length - 1]);
		}
	}
	return {
		width,
		height,
		rtl,
		font,
		left,
		right,
		top,
		bottom,
		start,
		lines,
		labels,
		column: twice ? wide - 2 : void 0,
		y,
		xs,
		goal,
		born,
		outer,
		band,
		thick,
		gap,
		group: thick * beside + gap * (beside - 1)
	};
}
function GlassChart({ data, series, x, mark, stacked = false, horizontal: lying = false, curve = "smooth", xLabel, totalLabel, xFormat, format, locale: ownLocale, min, max, height = 240, legend = series.length > 1, empty = "Nothing here", active, defaultActive, onActiveChange, children, className = "", "aria-label": label, "aria-labelledby": labelledBy, ...rest }) {
	const locale = usePageLocale(ownLocale);
	const root = (0, import_react.useRef)(null);
	const room = (0, import_react.useRef)(null);
	const svg = (0, import_react.useRef)(null);
	const place = usePlace(room);
	const seen = useSeen(room);
	const numbers = useNumbers(format, locale);
	const { say } = numbers;
	const lines = mark === "line" || mark === "area";
	const horizontal = lying && !lines;
	const keys = useSame(series.map(({ key }) => key));
	const values = useSame((0, import_react.useMemo)(() => series.map(({ key }) => data.map((row) => real(row[key]))), [data, series]));
	const here = !!place;
	const { names, long, places, turns } = useSame((0, import_react.useMemo)(() => {
		const raw = data.map((row) => typeof x === "function" ? x(row) : row[x]);
		const moments = raw.map(placeOf);
		const places = moments.every((at) => at !== null && at === at) && data.length > 0 && raw.every((at) => typeof at === "number" === (typeof raw[0] === "number")) ? moments : null;
		const time = places && typeof raw[0] !== "number" && !xFormat ? timeWords(places, locale, !(here && raw.some((at) => at instanceof Date))) : null;
		const write = xFormat ?? String;
		return {
			names: time && places ? places.map(time.short) : raw.map(write),
			long: time && places ? places.map(time.long) : raw.map(write),
			places,
			turns: time ? time.turns : []
		};
	}, [
		data,
		x,
		xFormat,
		locale,
		here
	]));
	const stops = (0, import_react.useMemo)(() => names.flatMap((_, i) => values.some((list) => list[i] === list[i]) ? i : []), [names, values]);
	const some = stops.length > 0;
	const layout = (0, import_react.useMemo)(() => place && some ? layOut({
		keys,
		values,
		names,
		places,
		turns
	}, {
		mark,
		stacked,
		horizontal,
		height,
		min,
		max
	}, place, numbers, locale) : null, [
		keys,
		values,
		names,
		places,
		turns,
		mark,
		stacked,
		horizontal,
		height,
		min,
		max,
		place,
		numbers,
		locale,
		some
	]);
	const inks = series.map(inkOf);
	const dash = (i) => lines && !stacked && series.length > 1 ? DASHES[i % DASHES.length] : void 0;
	const shown = (0, import_react.useRef)({});
	const follow = (0, import_react.useRef)(null);
	const paint = (now) => {
		shown.current = now;
		if (!layout) return;
		svg.current?.querySelectorAll("[data-mark]").forEach((path) => {
			const [kind, s] = path.dataset.mark?.split(" ") ?? [];
			const tops = now[`top ${keys[+s]}`] ?? [];
			const bases = now[`base ${keys[+s]}`] ?? [];
			const { thick, gap, group, outer } = layout;
			const bars = () => tops.map((tip, i) => {
				const from = now.x[i] - group / 2 + (stacked ? 0 : +s * (thick + gap));
				const lift = stacked && Math.abs(bases[i] - layout.y(0)) > .5 && Math.abs(tip - bases[i]) > 2 * gap ? Math.sign(tip - bases[i]) * gap : 0;
				return barPath(from, from + thick, bases[i] + lift, tip, outer[+s]?.[i] ? BAR.corner : 0, !horizontal);
			});
			path.setAttribute("d", kind === "line" ? linePath(now.x, tops, curve) : kind === "dots" ? dotsPath(now.x, tops) : kind === "area" ? areaPath(now.x, tops, bases, curve) : bars().join(""));
		});
		follow.current?.();
	};
	useMoves(useSame(layout?.goal ?? null), useSame(mark === "bar" && layout ? layout.born : null), `${mark} ${curve} ${stacked}`, place, seen, paint, () => pictureAgain(svg.current));
	const axis = (0, import_react.useRef)(null);
	useAxis(axis, layout, place, horizontal, () => pictureAgain(svg.current));
	const ready = seen && !!layout;
	(0, import_react.useLayoutEffect)(() => {
		const el = svg.current;
		if (!ready || !layout || !el || mark === "bar" && !still() && getGlassEngine()) return;
		const { width, left, right, rtl } = layout;
		const shut = rtl ? `inset(-8px -16px -8px ${right}px)` : `inset(-8px ${width - left}px -8px -16px)`;
		const run = el.animate(lines && !still() ? { clipPath: [shut, "inset(-8px -16px -8px -16px)"] } : { opacity: [0, 1] }, lines && !still() ? DRAW : {
			duration: 250,
			easing: "ease-out"
		});
		run.onfinish = () => pictureAgain(el);
		return () => run.cancel();
	}, [ready]);
	const near = (px, py) => {
		const at = horizontal ? py : px;
		return stops.reduce((best, i) => Math.abs((layout?.xs[i] ?? 0) - at) < Math.abs((layout?.xs[best] ?? 0) - at) ? i : best, stops[0]);
	};
	const name = (s) => series[s].label ?? series[s].key;
	const sum = (i) => values.reduce((all, list) => all + (list[i] || 0), 0);
	const reading = useReading(root, {
		active,
		defaultActive,
		onActiveChange
	}, stops, horizontal, (px, py) => layout ? near(px, py) : null, (i) => `${long[i]}: ${[...values.flatMap((list, s) => list[i] === list[i] ? series.length > 1 ? `${name(s)} ${say(list[i])}` : say(list[i]) : []), ...totalLabel ? [`${totalLabel} ${say(sum(i))}`] : []].join(", ")}`);
	const last = useLinger(reading.active);
	const read = last !== null && last < names.length ? last : null;
	const single = lines && series.length === 1;
	/** How wide the pane is over one row: no wider than what the row has, unless that is too thin to be a pane. */
	const across = mark === "bar" && layout ? Math.max(LENS.slim, Math.min(layout.group + 2 * (horizontal ? LENS.under : LENS.beside), layout.band)) : LENS.slim;
	const where = (at) => {
		if (!layout) return {
			x: 0,
			y: 0
		};
		const { left, right, top, bottom } = layout;
		if (horizontal) return {
			x: (left + right) / 2,
			y: at
		};
		const middle = (top - LENS.over + bottom + LENS.under) / 2;
		if (!lines) return {
			x: at,
			y: middle
		};
		const dots = values.map((list, s) => stacked || read !== null && list[read] === list[read] ? heightAt(shown.current.x ?? [], shown.current[`top ${keys[s]}`] ?? [], at, curve) : NaN);
		return {
			x: at,
			y: single ? dots[0] : middle,
			dots
		};
	};
	const cells = useSame((0, import_react.useMemo)(() => names.map((_, i) => {
		const row = values.map((list) => list[i]);
		return [...row.map((v) => v === v ? say(v) : ""), ...totalLabel ? [say(row.reduce((all, v) => all + (v || 0), 0))] : []];
	}), [
		names,
		values,
		say,
		totalLabel
	]));
	const heads = useSame([...series.map((_, s) => name(s)), ...totalLabel ? [totalLabel] : []]);
	const roomy = (0, import_react.useMemo)(() => {
		const longest = (texts) => texts.reduce((most, text) => text.length > most.length ? text : most, "");
		return place ? {
			name: widthOf(longest(long), place.font, false),
			value: Math.ceil(widthOf(longest(cells.flat()), place.font) * 1.16)
		} : {
			name: 0,
			value: 0
		};
	}, [
		long,
		cells,
		place
	]);
	const caption = label ?? (labelledBy ? void 0 : series.map((_, s) => name(s)).join(", "));
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: root,
		className: `not-prose relative min-w-0 ${fills(className)} ${className}`,
		...rest,
		children: [
			legend && some && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
				"aria-hidden": true,
				className: "mb-3 flex flex-wrap gap-x-5 gap-y-1 text-[13px] leading-5",
				children: series.map(({ key }, s) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
					className: "flex min-w-0 items-center",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Sample, {
						ink: inks[s],
						dash: dash(s),
						line: lines && !stacked
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1101,
						columnNumber: 15
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "min-w-0 truncate",
						children: name(s)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1102,
						columnNumber: 15
					}, this)]
				}, key, true, {
					fileName: _jsxFileName,
					lineNumber: 1100,
					columnNumber: 13
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1098,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: room,
				className: "relative isolate",
				style: { height },
				children: [!some && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "grid h-full place-items-center",
					children: typeof empty === "string" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyState, {
						size: "sm",
						title: empty
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1108,
						columnNumber: 96
					}, this) : empty
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1108,
					columnNumber: 19
				}, this), layout && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						ref: axis,
						"aria-hidden": true,
						className: "absolute inset-0 text-xs leading-4 whitespace-nowrap tabular-nums",
						children: [layout.lines.map(({ value, text }) => {
							const at = Math.round(layout.y(value));
							const line = value === 0 && layout.lines.some((one) => one.value < 0) ? "bg-current/30" : "bg-current/15 forced-colors:bg-[CanvasText]";
							return horizontal ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: `absolute w-px ${line}`,
								style: {
									left: at,
									top: layout.top,
									height: layout.bottom - layout.top
								}
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1119,
								columnNumber: 21
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: `absolute -translate-x-1/2 text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`,
								style: {
									left: at,
									top: layout.bottom + 8
								},
								children: text
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1120,
								columnNumber: 21
							}, this)] }, value, true, {
								fileName: _jsxFileName,
								lineNumber: 1118,
								columnNumber: 19
							}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_react.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: `absolute h-px ${line}`,
								style: {
									top: at,
									left: layout.rtl ? 0 : layout.start,
									width: layout.width - layout.start
								}
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1126,
								columnNumber: 21
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: `absolute start-0 -translate-y-1/2 text-end text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`,
								style: {
									top: at,
									width: layout.start - 10
								},
								children: text
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1127,
								columnNumber: 21
							}, this)] }, value, true, {
								fileName: _jsxFileName,
								lineNumber: 1125,
								columnNumber: 19
							}, this);
						}), layout.labels.map(({ i, text, at }) => horizontal ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "absolute start-0 -translate-y-1/2 truncate",
							style: {
								top: at,
								width: layout.start - 12
							},
							children: text
						}, i, false, {
							fileName: _jsxFileName,
							lineNumber: 1135,
							columnNumber: 19
						}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: `absolute -translate-x-1/2 text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70! ${layout.column ? "line-clamp-2 text-center leading-[14px] whitespace-normal wrap-break-word" : ""}`,
							style: {
								left: at,
								top: layout.bottom + 8,
								width: layout.column
							},
							children: text
						}, i, false, {
							fileName: _jsxFileName,
							lineNumber: 1139,
							columnNumber: 19
						}, this))]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1111,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
						ref: svg,
						"aria-hidden": true,
						width: layout.width,
						height,
						fontSize: 12,
						className: "absolute inset-0 overflow-visible print:opacity-100!",
						style: {
							opacity: ready ? void 0 : 0,
							fontFamily: layout.font
						},
						children: [mark && series.map(({ key }, s) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("g", {
							...inks[s],
							children: [
								mark === "bar" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
									"data-mark": `bar ${s}`,
									fill: "var(--glass-chart-ink)"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1150,
									columnNumber: 40
								}, this),
								mark === "area" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
									"data-mark": `area ${s}`,
									fill: "var(--glass-chart-ink)",
									fillOpacity: stacked ? .3 : .12
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1151,
									columnNumber: 41
								}, this),
								lines && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
									"data-mark": `line ${s}`,
									fill: "none",
									stroke: "var(--glass-chart-ink)",
									strokeWidth: 2,
									strokeLinecap: "round",
									strokeLinejoin: "round",
									strokeDasharray: dash(s)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1152,
									columnNumber: 31
								}, this),
								lines && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
									"data-mark": `dots ${s}`,
									fill: "none",
									stroke: "var(--glass-chart-ink)",
									strokeWidth: 8,
									strokeLinecap: "round"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1153,
									columnNumber: 31
								}, this)
							]
						}, key, true, {
							fileName: _jsxFileName,
							lineNumber: 1149,
							columnNumber: 19
						}, this)), children?.({
							left: layout.left,
							right: layout.right,
							top: layout.top,
							bottom: layout.bottom,
							x: (index) => layout.xs[index],
							y: layout.y
						})]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1145,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						...reading.props,
						"data-drawer-no-drag": "",
						"data-carousel-no-drag": "",
						"aria-label": caption,
						"aria-labelledby": labelledBy,
						className: `absolute -inset-x-1.5 inset-y-0 touch-pan-y rounded-[14px] select-none [-webkit-touch-callout:none] outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]`
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1158,
						columnNumber: 13
					}, this),
					read !== null && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ReadingGlass, {
						open: reading.active !== null,
						at: layout.xs[read],
						where,
						width: single ? LENS.round : horizontal ? layout.right - layout.left + 2 * LENS.beside : across,
						height: single ? LENS.round : horizontal ? across : layout.bottom - layout.top + LENS.over + LENS.under,
						corners: mark === "bar" ? "rounded-[14px]" : "rounded-full",
						room: {
							width: layout.width,
							height
						},
						lying: horizontal,
						rtl: layout.rtl,
						dots: lines ? inks : void 0,
						optics: single ? void 0 : RIM,
						keyed: reading.keyed,
						follow,
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "text-xs leading-4 opacity-70",
								style: { minWidth: Math.min(roomy.name, layout.width / 2 - 80) },
								children: long[read]
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1175,
								columnNumber: 17
							}, this),
							series.map(({ key }, s) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Value, {
								name: series.length > 1 ? name(s) : void 0,
								sample: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Sample, {
									ink: inks[s],
									dash: dash(s),
									line: lines && !stacked
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 1179,
									columnNumber: 91
								}, this),
								value: values[s][read],
								text: say(values[s][read]),
								least: roomy.value
							}, key, false, {
								fileName: _jsxFileName,
								lineNumber: 1179,
								columnNumber: 19
							}, this)),
							totalLabel && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Value, {
								name: totalLabel,
								value: sum(read),
								text: say(sum(read)),
								least: roomy.value
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1181,
								columnNumber: 32
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1160,
						columnNumber: 15
					}, this)
				] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 1110,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 1107,
				columnNumber: 7
			}, this),
			some && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Sheet, {
				caption,
				corner: xLabel,
				heads,
				names: long,
				cells
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1187,
				columnNumber: 16
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1096,
		columnNumber: 5
	}, this);
}
/** What changes from one point to the next, usually with time: a line a series. */
function GlassLineChart(props) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChart, {
		...props,
		mark: "line"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 1194,
		columnNumber: 10
	}, this);
}
/** Sizes beside each other: a bar a value, in groups where there are more series, or `stacked`; `horizontal` for long names. */
function GlassBarChart(props) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChart, {
		...props,
		mark: "bar"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 1204,
		columnNumber: 10
	}, this);
}
/** A whole in its parts, their sum in the middle. The reading glass goes along the ring, and the middle says what it is on. */
function GlassDonutChart({ data, totalLabel = "Total", height = 200, legend = true, empty = "Nothing here", format, locale: ownLocale, active, defaultActive, onActiveChange, className = "", "aria-label": label, "aria-labelledby": labelledBy, ...rest }) {
	const locale = usePageLocale(ownLocale);
	const root = (0, import_react.useRef)(null);
	const svg = (0, import_react.useRef)(null);
	const seen = useSeen(root);
	const { say, options } = useNumbers(format, locale);
	const parts = (0, import_react.useMemo)(() => {
		const whole = new Intl.NumberFormat(locale, { style: "percent" });
		const small = new Intl.NumberFormat(locale, {
			style: "percent",
			maximumSignificantDigits: 1
		});
		return (share) => (share < .01 ? small : whole).format(share);
	}, [locale]);
	const sizes = data.map(({ value }) => Math.max(0, real(value) || 0));
	const total = sizes.reduce((sum, size) => sum + size, 0);
	const share = (i) => total > 0 ? sizes[i] / total : 0;
	/** Where each part ends, in turns from the top. */
	let run = 0;
	const ends = sizes.map((_, i) => run += share(i));
	const goal = useSame({ ends });
	const born = useSame({ ends: ends.map(() => 0) });
	const stops = useSame(sizes.flatMap((size, i) => size > 0 ? i : []));
	const c = height / 2;
	const outer = c - 2;
	const inner = outer - clamp(height * .13, 12, 32);
	const most = (2 * inner - 20) / .6;
	const middle = (value) => {
		const text = say(value);
		return options && text.length * 22 > most ? new Intl.NumberFormat(locale, {
			...options,
			...WHOLE,
			notation: "compact",
			maximumSignificantDigits: 3
		}).format(value) : text;
	};
	const paint = ({ ends }) => svg.current?.querySelectorAll("[data-mark]").forEach((path, i) => path.setAttribute("d", slicePath(c, outer, inner, clamp(i > 0 ? ends[i - 1] : 0), clamp(ends[i]), stops.length > 1 ? 2.5 : 0, 5)));
	useMoves(goal, born, "", height, seen, paint, () => pictureAgain(svg.current));
	const find = (x, y) => {
		const from = Math.hypot(x - c, y - c);
		if (from < inner - 14 || from > outer + 14) return null;
		const at = (Math.atan2(x - c, c - y) / (2 * Math.PI) + 1) % 1;
		return stops.find((i) => at < ends[i]) ?? stops[stops.length - 1] ?? null;
	};
	const reading = useReading(root, {
		active,
		defaultActive,
		onActiveChange
	}, stops, true, find, (i) => `${data[i].label}: ${say(sizes[i])}, ${parts(share(i))}`);
	const last = useLinger(reading.active);
	const read = last !== null && stops.includes(last) ? last : null;
	const now = reading.active;
	const said = middle(now === null ? total : sizes[now]);
	const follow = (0, import_react.useRef)(null);
	const names = useSame(data.map((slice) => slice.label));
	const cells = useSame(data.map(({ value }, i) => [`${say(real(value) || 0)} (${parts(share(i))})`]));
	const caption = label ?? (labelledBy ? void 0 : totalLabel);
	const wide = outer - inner + 36;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: root,
		className: `not-prose relative flex min-w-0 flex-wrap items-center justify-center gap-x-8 gap-y-5 ${ownWidth(className) ? "" : "w-full"} ${className}`,
		...rest,
		children: [
			data.length === 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "grid place-items-center",
				style: { minHeight: height },
				children: typeof empty === "string" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyState, {
					size: "sm",
					title: empty
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1279,
					columnNumber: 129
				}, this) : empty
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1279,
				columnNumber: 29
			}, this),
			data.length > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "relative isolate shrink-0",
				style: {
					width: height,
					height
				},
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
						ref: svg,
						"aria-hidden": true,
						width: height,
						height,
						className: "absolute inset-0 overflow-visible transition-opacity duration-[250ms] print:opacity-100!",
						style: { opacity: seen ? void 0 : 0 },
						children: [total === 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("circle", {
							cx: c,
							cy: c,
							r: (outer + inner) / 2,
							fill: "none",
							stroke: "currentColor",
							strokeOpacity: .12,
							strokeWidth: outer - inner
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1284,
							columnNumber: 29
						}, this), data.map((slice, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("g", {
							...inkOf(slice, i),
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
								"data-mark": "",
								fill: "var(--glass-chart-ink)",
								fillRule: "evenodd"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1287,
								columnNumber: 17
							}, this)
						}, i, false, {
							fileName: _jsxFileName,
							lineNumber: 1286,
							columnNumber: 15
						}, this))]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1282,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						"aria-hidden": true,
						className: "pointer-events-none absolute inset-0 grid place-content-center justify-items-center text-center",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "leading-7 font-semibold",
							style: { fontSize: clamp(Math.floor(most / said.length), 11, 22) },
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCounter, {
								follow: true,
								value: now === null ? total : sizes[now],
								text: said
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 1293,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1292,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: `truncate text-xs leading-4 text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`,
							style: { maxWidth: 2 * inner - 24 },
							children: now === null ? totalLabel : `${data[now].label} · ${parts(share(now))}`
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1295,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 1291,
						columnNumber: 11
					}, this),
					stops.length > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						...reading.props,
						"data-drawer-no-drag": "",
						"data-carousel-no-drag": "",
						"aria-label": caption,
						"aria-labelledby": labelledBy,
						className: `absolute inset-0 touch-pan-y rounded-full select-none [-webkit-touch-callout:none] outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]`
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1299,
						columnNumber: 32
					}, this),
					read !== null && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ReadingGlass, {
						ring: true,
						open: now !== null,
						at: ends[read] - share(read) / 2,
						where: (at) => {
							const [x, y] = onRing(c, (outer + inner) / 2, at);
							return {
								x,
								y
							};
						},
						width: wide,
						height: wide,
						corners: "rounded-full",
						optics: LOUPE,
						room: {
							width: height,
							height
						},
						keyed: reading.keyed,
						follow
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1301,
						columnNumber: 13
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 1281,
				columnNumber: 9
			}, this),
			legend && data.length > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
				"aria-hidden": true,
				className: "-mx-3 max-w-74 min-w-48 flex-1 text-[13px] leading-5",
				children: data.map((slice, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
					className: `flex h-8 items-center px-3 transition-[background-color] duration-150 rounded-[14px] ${now === i ? "bg-current/10" : ""}`,
					onPointerEnter: (event) => event.pointerType !== "touch" && stops.includes(i) && reading.set(i),
					onPointerUp: (event) => event.pointerType === "touch" && stops.includes(i) && reading.set(i),
					onPointerLeave: (event) => event.pointerType !== "touch" && reading.set(null),
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Sample, {
							ink: inkOf(slice, i),
							line: false
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1331,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "min-w-0 truncate",
							children: slice.label
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1332,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "ms-auto ps-3 font-semibold tabular-nums",
							children: say(real(slice.value) || 0)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1333,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: `min-w-12 shrink-0 ps-2.5 text-end tabular-nums text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`,
							children: parts(share(i))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1334,
							columnNumber: 15
						}, this)
					]
				}, i, true, {
					fileName: _jsxFileName,
					lineNumber: 1323,
					columnNumber: 13
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1321,
				columnNumber: 9
			}, this),
			data.length > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Sheet, {
				caption,
				names,
				cells
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1339,
				columnNumber: 27
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1278,
		columnNumber: 5
	}, this);
}
/**
* How it went, beside the number it came to: no axis, no names, nothing to point at. It is drawn once
* where it is rendered (on the server too), and stretches with its box. With an `aria-label` it is a
* picture of that name; without one it is only for the eye, so say what it shows beside it.
*/
function GlassSparkline({ data, tone, color, area = false, dot = true, min, max, className = "", "aria-label": label, ...rest }) {
	const ys = data.map(real);
	const told = ys.filter((v) => v === v);
	const lo = [real(min), ...told].reduce((a, b) => b < a ? b : a, Infinity);
	const hi = [real(max), ...told].reduce((a, b) => b > a ? b : a, -Infinity);
	const at = (v) => hi > lo ? 100 - (v - lo) / (hi - lo) * 100 : 50;
	const xs = ys.map((_, i) => ys.length > 1 ? i / (ys.length - 1) * 100 : 50);
	const tops = ys.map(at);
	const last = ys.reduce((found, v, i) => v === v ? i : found, -1);
	const ink = inkOf({
		tone: tone ?? "blue",
		color
	}, 0);
	const pen = {
		fill: "none",
		stroke: INK,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		vectorEffect: "non-scaling-stroke"
	};
	const size = `${ownHeight(className) ? "" : "h-8"} ${ownWidth(className) ? "" : "w-24"}`;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
		role: label ? "img" : void 0,
		"aria-label": label,
		"aria-hidden": label ? void 0 : true,
		viewBox: "0 0 100 100",
		preserveAspectRatio: "none",
		className: `shrink-0 overflow-visible p-[3px] rtl:-scale-x-100 ${size} ${ink.className} ${className}`,
		...rest,
		style: {
			...ink.style,
			...rest.style
		},
		children: [
			area && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				d: areaPath(xs, tops, tops.map((v) => v === v ? 100 : NaN), "smooth"),
				fill: "var(--glass-chart-ink)",
				fillOpacity: .12
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1375,
				columnNumber: 16
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				d: linePath(xs, tops, "smooth"),
				strokeWidth: 2,
				...pen
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1376,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				d: dotsPath(xs, tops),
				strokeWidth: 4,
				...pen
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1378,
				columnNumber: 7
			}, this),
			dot && last >= 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				d: `M${xs[last]} ${tops[last]}h0`,
				strokeWidth: 6,
				...pen
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1379,
				columnNumber: 28
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1365,
		columnNumber: 5
	}, this);
}
//#endregion
export { useReading as _, INK as a, widthOf as b, ReadingGlass as c, inkOf as d, pictureAgain as f, usePlace as g, useNumbers as h, GlassSparkline as i, Sheet as l, useLinger as m, GlassDonutChart as n, LENS as o, real as p, GlassLineChart as r, LOUPE as s, GlassBarChart as t, Value as u, useSame as v, spaced as x, useSeen as y };
