import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { G as TONE, Ot as still, V as SLIDE } from "./glass-parts-DyUxHPok.js";
import { a as GlassStyles, l as followGlass, r as GlassLayer } from "./glass-layer-Cyo_Ij7I.js";
//#region src/components/liquid-glass/glass-top-loading-bar.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-top-loading-bar.tsx";
/** What starts and ends the bar, from anywhere: make one outside of React and hand it to GlassTopLoadingBar. */
function createLoadingBar() {
	const listeners = /* @__PURE__ */ new Set();
	let state = {
		busy: 0,
		progress: null
	};
	let round = 0;
	const say = (busy, progress) => {
		if (busy === state.busy && progress === state.progress) return;
		state = {
			busy,
			progress
		};
		for (const change of [...listeners]) change();
	};
	const bar = {
		start: () => say(state.busy + 1, state.busy ? state.progress : null),
		set: (progress) => {
			if (state.busy && progress >= (state.progress ?? 0)) say(state.busy, Math.min(1, progress));
		},
		done: (all) => {
			if (all === true) round++;
			say(all === true ? 0 : Math.max(0, state.busy - 1), state.progress);
		},
		track: (promise) => {
			bar.start();
			const mine = round;
			const end = () => {
				if (mine === round) bar.done();
			};
			promise.then(end, end);
			return promise;
		},
		subscribe: (change) => {
			listeners.add(change);
			return () => void listeners.delete(change);
		},
		get: () => state
	};
	return bar;
}
/** On its own it goes towards `most`, by this share of what is left each second; after `time` ms it is as good as there. */
var CREEP = {
	most: .9,
	rate: 1.3,
	time: 8e3
};
/** The same as a CSS timing function: its points lie closer where it is fast. */
var CREEP_CSS = `linear(${Array.from({ length: 25 }, (_, i) => {
	const t = (i / 24) ** 2;
	return `${i === 24 ? 1 : (1 - Math.exp(-CREEP.rate * CREEP.time * t / 1e3)).toFixed(4)} ${(t * 100).toFixed(2)}%`;
}).join(",")})`;
/** The way out: the line runs to the end, then fades (ms). To a place that is known it goes as a plain part of the kit moves. */
var OUT = {
	run: SLIDE.duration,
	fade: 150
};
/** The bead: a dome from edge to edge, lit along its rim, with a little of the line's colour in it. As small as it is, that is what it is seen by. */
var BEAD = {
	bendMode: "bezel",
	bendDepth: 1,
	rimShine: 1,
	zoom: 1.25,
	tintColor: "#0088ff",
	dark: { tintColor: "#0091ff" }
};
/** It reads the page from one picture of the strip it runs along, this far to either side (px). */
var SLACK = {
	x: 2048,
	fixedWidth: true
};
var NONE = {
	busy: 0,
	progress: null
};
function GlassTopLoadingBar({ controller, loading = false, delay = 120, color, label = "Loading", className = "", ...rest }) {
	const [own] = (0, import_react.useState)(createLoadingBar);
	const bar = controller ?? own;
	(0, import_react.useEffect)(() => {
		if (!loading) return;
		let over;
		bar.track(new Promise((settle) => over = settle));
		return over;
	}, [bar, loading]);
	const { busy, progress } = (0, import_react.useSyncExternalStore)(bar.subscribe, bar.get, () => NONE);
	const on = busy > 0;
	const [phase, setPhase] = (0, import_react.useState)("none");
	const root = (0, import_react.useRef)(null);
	const line = (0, import_react.useRef)(null);
	const motion = (0, import_react.useRef)(null);
	/** Where the head of the line is, from 0 to 1. */
	const head = () => {
		const box = root.current?.getBoundingClientRect();
		const at = line.current?.getBoundingClientRect();
		if (!box?.width || !at || !motion.current) return 0;
		return getComputedStyle(root.current).direction === "rtl" ? (box.right - at.left) / box.width : (at.right - box.left) / box.width;
	};
	/** Goes there from where it is. */
	const go = (to, duration, easing) => {
		const el = line.current;
		if (!el || !root.current) return null;
		const from = head();
		const side = getComputedStyle(root.current).direction === "rtl" ? 1 : -1;
		const place = (share) => `${(side * (1 - share) * 100).toFixed(3)}% 0`;
		motion.current?.cancel();
		motion.current = el.animate({ translate: [place(from), place(to)] }, {
			duration,
			easing,
			fill: "both"
		});
		followGlass(root.current);
		return motion.current;
	};
	(0, import_react.useEffect)(() => {
		if (phase === "none" && on) {
			const timer = setTimeout(() => setPhase("run"), delay);
			return () => clearTimeout(timer);
		}
		if (phase === "run" && !on) setPhase("end");
		if (phase === "end" && on && head() < CREEP.most) setPhase("run");
		if (phase === "fade") {
			const timer = setTimeout(() => setPhase("none"), OUT.fade);
			return () => clearTimeout(timer);
		}
	}, [
		phase,
		on,
		delay
	]);
	(0, import_react.useLayoutEffect)(() => {
		if (phase === "none" || phase === "fade") return;
		const calm = still();
		if (phase === "end") {
			const out = go(1, calm ? 0 : OUT.run, SLIDE.easing);
			out?.finished.then(() => setPhase((now) => now === "end" && motion.current === out ? "fade" : now), () => {});
		} else if (progress !== null) go(Math.max(progress, calm ? 0 : head()), calm ? 0 : SLIDE.duration, SLIDE.easing);
		else if (calm) go(1, 0, "linear");
		else go(CREEP.most, CREEP.time, CREEP_CSS);
	}, [phase, progress]);
	(0, import_react.useEffect)(() => {
		if (phase === "none") motion.current = null;
	}, [phase]);
	const bead = (0, import_react.useMemo)(() => color ? {
		...BEAD,
		tintColor: color,
		dark: { tintColor: color }
	} : BEAD, [color]);
	if (phase === "none") return null;
	const has = (what) => what.test(className);
	const place = has(/(^|\s)!?(absolute|relative|sticky)(\s|$)/) ? "" : "fixed";
	const top = has(/(^|\s)!?-?top-/) ? "" : "top-[env(safe-area-inset-top,0px)]";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: root,
		"data-glass-skip": "",
		role: "progressbar",
		"aria-label": label,
		"aria-valuemin": progress === null ? void 0 : 0,
		"aria-valuemax": progress === null ? void 0 : 100,
		"aria-valuenow": progress === null ? void 0 : Math.round(progress * 100),
		className: `pointer-events-none inset-x-0 h-[3px] overflow-x-clip transition-opacity duration-150 motion-reduce:starting:opacity-0 ${phase === "fade" ? "opacity-0" : ""} ${place} ${top} ${has(/(^|\s)!?z-/) ? "" : "z-50"} ${className}`,
		...rest,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStyles, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 206,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref: line,
			className: "relative h-full",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `absolute inset-0 rounded-e-full ${progress === null && phase === "run" ? "motion-reduce:[animation:glass-breathe_1.6s_ease-in-out_infinite]" : ""} ${color ? "" : TONE.blue.solid}`,
				style: { background: color }
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 208,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"data-glass-host": "",
				className: "absolute! -end-2 top-0 size-3.5 rounded-full motion-reduce:hidden",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
					surface: "liquid",
					tint: .6,
					swell: false,
					slack: SLACK,
					optics: bead
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 211,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"data-glass-fallback": "",
					className: `absolute inset-0 -z-1 rounded-full border border-black/10 shadow-[0_1px_2px_rgb(0_0_0/0.05)] dark:border-white/20 ${color ? "" : TONE.blue.solid}`,
					style: { background: color }
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 213,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 210,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 207,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 195,
		columnNumber: 5
	}, this);
}
//#endregion
export { createLoadingBar as n, GlassTopLoadingBar as t };
