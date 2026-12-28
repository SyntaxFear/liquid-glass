import { a as __toESM, n as require_react } from "./jsx-dev-runtime-6YsP-MN5.js";
import { _ as getGlassEngine } from "./engine-BkCMjP0V.js";
import { a as usePageLocale } from "./glass-dates-CewpiWqR.js";
//#region src/components/liquid-glass/glass-media.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var AT_FIRST = {
	playing: false,
	started: false,
	ended: false,
	waiting: false,
	failed: false,
	duration: 0,
	live: false,
	buffered: 0,
	rate: 1,
	volume: 1,
	muted: false
};
var EVENTS = [
	"play",
	"playing",
	"pause",
	"ended",
	"waiting",
	"canplay",
	"loadedmetadata",
	"loadeddata",
	"durationchange",
	"progress",
	"seeking",
	"seeked",
	"ratechange",
	"volumechange",
	"emptied",
	"error"
];
function bufferedTo(el) {
	const { buffered, currentTime } = el;
	for (let i = 0; i < buffered.length; i++) if (buffered.start(i) <= currentTime + .1 && buffered.end(i) >= currentTime) return buffered.end(i);
	return 0;
}
var read = (el) => ({
	playing: !el.paused && !el.ended,
	started: !el.paused || el.currentTime > 0,
	ended: el.ended,
	waiting: !el.paused && !el.ended && !el.error && el.readyState < 3,
	failed: !!el.error || el.networkState === 3,
	duration: Number.isFinite(el.duration) ? el.duration : 0,
	live: el.duration === Infinity,
	buffered: bufferedTo(el),
	rate: el.playbackRate,
	volume: el.volume,
	muted: el.muted
});
/** This long (ms) it may wait before it says so. */
var PATIENCE = 350;
/** The one that is heard. */
var heard = null;
/** One that begins (or is given its sound back) stops the one before it. A silent one, a loop behind words, is in nobody's way. */
function takeTheFloor(el) {
	if (el.paused || el.muted || heard === el) return;
	heard?.pause();
	heard = el;
}
/** Stops the one that is heard: something else wants to listen (GlassVoiceInput). */
var hush = () => heard?.pause();
/** What the element is doing. It is read once on mount too: its file may have come before React did. */
function useGlassMedia(ref) {
	const [state, setState] = (0, import_react.useState)(AT_FIRST);
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (!el) return;
		let timer = 0;
		let long = false;
		const look = () => {
			takeTheFloor(el);
			const next = read(el);
			if (!next.waiting) {
				clearTimeout(timer);
				timer = 0;
				long = false;
			} else if (!long) {
				next.waiting = false;
				timer ||= window.setTimeout(() => {
					long = true;
					look();
				}, PATIENCE);
			}
			setState((was) => Object.keys(next).every((key) => next[key] === was[key]) ? was : next);
		};
		look();
		for (const event of EVENTS) el.addEventListener(event, look, true);
		return () => {
			for (const event of EVENTS) el.removeEventListener(event, look, true);
			clearTimeout(timer);
			if (heard === el) heard = null;
		};
	}, [ref]);
	return state;
}
/** Tells where it is: on every frame of the engine while it plays, and whenever it is moved. */
function followTime(el, tell) {
	let release = null;
	const run = () => {
		tell(el.currentTime);
		if (el.paused || el.ended || release) return;
		release = getGlassEngine()?.drive(() => {
			tell(el.currentTime);
			if (!el.paused && !el.ended) return true;
			release = null;
			return false;
		}) ?? null;
	};
	const events = [
		"timeupdate",
		"play",
		"pause",
		"seeking",
		"seeked",
		"loadedmetadata",
		"emptied"
	];
	run();
	for (const event of events) el.addEventListener(event, run);
	return () => {
		release?.();
		for (const event of events) el.removeEventListener(event, run);
	};
}
/** Where it is (seconds), as finely as `grain` says: a change smaller than that renders nothing, unless it is another second on the clock. `held` keeps it as it is, while a hand is moving it. */
function useGlassMediaTime(ref, grain, held) {
	const [time, setTime] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (el) return followTime(el, (now) => !held?.current && setTime((was) => Math.abs(now - was) < grain.current && Math.floor(now) === Math.floor(was) && now > 0 ? was : now));
	}, [
		ref,
		grain,
		held
	]);
	return [time, setTime];
}
/** Plays it. A browser that will not (nobody has pressed anything yet, its file is gone) says so in the element's own state. */
var play = (el) => void el?.play().catch(() => {});
/** How fast it plays, and the file after this one too. */
function setRate(el, rate) {
	if (el) el.playbackRate = el.defaultPlaybackRate = rate;
}
/** Times in the digits of the page's language: `show` as on a clock (1:04), `say` in words for a screen reader (1 minute 4 seconds). */
function useGlassClock(own) {
	const locale = usePageLocale(own);
	return (0, import_react.useMemo)(() => {
		const plain = new Intl.NumberFormat(locale, { useGrouping: false });
		const two = new Intl.NumberFormat(locale, {
			minimumIntegerDigits: 2,
			useGrouping: false
		});
		const [hour, minute, second] = [
			"hour",
			"minute",
			"second"
		].map((unit) => new Intl.NumberFormat(locale, {
			style: "unit",
			unit,
			unitDisplay: "long"
		}));
		const split = (time) => {
			const all = Math.max(0, Math.floor(time) || 0);
			return [
				Math.floor(all / 3600),
				Math.floor(all / 60) % 60,
				all % 60
			];
		};
		return {
			show: (time) => {
				const [h, m, s] = split(time);
				return `${h ? `${plain.format(h)}:${two.format(m)}` : plain.format(m)}:${two.format(s)}`;
			},
			say: (time) => {
				const [h, m, s] = split(time);
				return [
					h && hour.format(h),
					m && minute.format(m),
					(s || !(h || m)) && second.format(s)
				].filter(Boolean).join(" ");
			},
			/** So many seconds on or back: +10s. */
			skip: (by) => new Intl.NumberFormat(locale, {
				style: "unit",
				unit: "second",
				unitDisplay: "narrow",
				signDisplay: "always"
			}).format(by),
			percent: (part) => new Intl.NumberFormat(locale, { style: "percent" }).format(part),
			/** A speed: 1.5×. */
			rate: (rate) => `${plain.format(rate)}×`
		};
	}, [locale]);
}
//#endregion
export { useGlassMedia as a, useGlassClock as i, play as n, useGlassMediaTime as o, setRate as r, hush as t };
