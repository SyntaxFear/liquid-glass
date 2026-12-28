import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as tellForm } from "./shared-DukVHxrL.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { n as inFullYear, r as readDayHours } from "./glass-dates-CewpiWqR.js";
import { a as DateInputSegment, i as DateInput, n as TimeInputSegment, o as createDateInputController, r as createTimeInputController, t as TimeInput } from "./time-input-DAFffA7I.js";
import { a as reelFade, c as wheelPx, i as mod, n as Reels, o as reelIndex, r as makeReel, s as reelValue, t as DATE_REEL } from "./glass-reels-cq4QTN2k.js";
//#region src/components/liquid-glass/glass-date-reel.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName$1 = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-date-reel.tsx";
/** The nearest value `min` and `max` allow, each of which may be a day alone. (A year reel ends with them: past its end it would show another year than the value's.) */
var within = (at, min, max) => {
	const to = (end) => (end + at.slice(end.length)).slice(0, at.length);
	return min && at < to(min) ? to(min) : max && at > to(max) ? to(max) : at;
};
/** Calls `change` whenever the page's language (`<html lang>`) changes: a site that switches language without a reload. */
var onPageLang = (change) => {
	const watch = new MutationObserver(change);
	watch.observe(document.documentElement, {
		attributes: true,
		attributeFilter: ["lang"]
	});
	return () => watch.disconnect();
};
var pad2 = (v) => String(v).padStart(2, "0");
var daysIn = (year, month) => new Date(Date.UTC(year, month, 0)).getUTCDate();
/** What a part that is empty stands at, and takes once another is turned: now, minutes and seconds at 0. */
function partOf(type, now, twelve) {
	const hour = now.getHours();
	if (type === "hour") return twelve ? hour % 12 || 12 : hour;
	if (type === "dayPeriod") return hour >= 12 ? 1 : 0;
	if (type === "day") return now.getDate();
	if (type === "month") return now.getMonth() + 1;
	return type === "year" ? now.getFullYear() : 0;
}
/** The ISO value for these segments with one of them changed (empty ones take now). */
function compose(segments, mode, change, now) {
	const f = {};
	for (const s of segments) if (s.editable) f[s.type] = change[s.type] ?? s.value ?? void 0;
	const has = (t) => segments.some((s) => s.type === t);
	const twelve = has("dayPeriod");
	let time = `${pad2(!has("hour") ? 0 : twelve ? (f.hour ?? partOf("hour", now, true)) % 12 + ((f.dayPeriod ?? partOf("dayPeriod", now, true)) === 1 ? 12 : 0) : f.hour ?? partOf("hour", now, false))}:${pad2(f.minute ?? 0)}`;
	if (has("second")) time += `:${pad2(f.second ?? 0)}`;
	if (mode === "time") return time;
	const year = f.year ?? now.getFullYear();
	const month = f.month ?? now.getMonth() + 1;
	const day = Math.min(f.day ?? now.getDate(), daysIn(year, month));
	const date = `${String(year).padStart(4, "0")}-${pad2(month)}-${pad2(day)}`;
	return mode === "date" ? date : `${date}T${time}`;
}
/** Now, as the value of this mode, on the minute step. */
function nowValue(mode, step) {
	const d = /* @__PURE__ */ new Date();
	d.setMinutes(Math.round(d.getMinutes() / step) * step, 0, 0);
	const time = `${pad2(d.getHours())}:${pad2(d.getMinutes())}`;
	const date = `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
	return mode === "time" ? time : mode === "date" ? date : `${date}T${time}`;
}
/** The reels of a date: a part that is still empty takes now, within `min` and `max`. */
var DateReels = class extends Reels {
	now = () => /* @__PURE__ */ new Date();
};
/** The names of a type's entries in this locale. */
function specOf(segment, locale, step, years) {
	const { type } = segment;
	if (type === "month") {
		const fmt = new Intl.DateTimeFormat(locale, {
			month: "short",
			timeZone: "UTC"
		});
		const names = Array.from({ length: 12 }, (_, m) => fmt.format(Date.UTC(2001, m, 1)));
		return {
			type,
			min: 1,
			count: 12,
			step: 1,
			cyclic: true,
			label: (v) => names[v - 1] ?? ""
		};
	}
	if (type === "year") return {
		type,
		min: years[0],
		count: years[1] - years[0] + 1,
		step: 1,
		cyclic: false,
		label: String
	};
	if (type === "dayPeriod") {
		const fmt = new Intl.DateTimeFormat(locale, {
			hour: "numeric",
			hour12: true,
			timeZone: "UTC"
		});
		const name = (h) => fmt.formatToParts(Date.UTC(2001, 0, 1, h)).find((p) => p.type === "dayPeriod")?.value ?? (h < 12 ? "AM" : "PM");
		const names = [name(9), name(21)];
		return {
			type,
			min: 0,
			count: 2,
			step: 1,
			cyclic: false,
			label: (v) => names[v] ?? ""
		};
	}
	const s = type === "minute" ? step : 1;
	const twoDigits = type === "minute" || type === "second" || type === "hour" && segment.min === 0;
	return {
		type,
		min: segment.min,
		count: Math.floor((segment.max - segment.min) / s) + 1,
		step: s,
		cyclic: true,
		label: (v) => twoDigits ? pad2(v) : String(v)
	};
}
function GlassDateReel({ mode = "datetime", value, defaultValue, onValueChange, min, max, hourCycle, locale, unavailable, minuteStep = 1, intro = true, controller, className = "", ...rest }) {
	const own = (0, import_react.useMemo)(() => mode === "time" ? createTimeInputController() : createDateInputController(), [mode]);
	const ctl = controller ?? own;
	const reels = (0, import_react.useMemo)(() => new DateReels(), []);
	const names = (0, import_react.useSyncExternalStore)(onPageLang, () => locale ?? (document.documentElement.lang || navigator.language), () => locale ?? "en-US");
	const [start] = (0, import_react.useState)(() => value === void 0 && defaultValue === void 0 ? within(nowValue(mode, minuteStep), min, max) : defaultValue);
	const [was, setWas] = (0, import_react.useState)({
		mode,
		ctl
	});
	if (was.mode !== mode || was.ctl !== ctl) {
		const had = was.ctl.getValue(), time = had?.slice(10) || was.time;
		setWas({
			mode,
			ctl,
			time,
			left: value === void 0 && was.mode !== mode && was.mode !== "time" && mode !== "time" ? had && mode === "datetime" ? had.slice(0, 10) + (time ?? "") : had : void 0
		});
	}
	const segmentsRef = (0, import_react.useRef)([]);
	const root = (0, import_react.useRef)(null);
	const [, look] = (0, import_react.useReducer)((n) => n + 1, 0);
	const [introState, setIntro] = (0, import_react.useState)(intro ? "wait" : "done");
	const tell = () => tellForm(root.current?.querySelector("input[type=\"hidden\"]") ?? root.current, "input", "change");
	const reel = {
		getValue: () => ctl.getValue(),
		setValue: (next) => {
			const done = ctl.setValue(next);
			if (done) tell();
			return done;
		}
	};
	reels.now = () => mode === "time" ? /* @__PURE__ */ new Date() : new Date(within(nowValue("datetime", 1), min, max));
	reels.commit = (type, v) => {
		reel.setValue(compose(segmentsRef.current, mode, { [type]: v }, reels.now()));
		if (value !== void 0) setTimeout(look, 600);
	};
	(0, import_react.useEffect)(() => {
		const media = window.matchMedia("(prefers-reduced-motion: reduce)");
		const read = () => reels.reduced = media.matches;
		read();
		media.addEventListener("change", read);
		return () => {
			media.removeEventListener("change", read);
			reels.stop();
		};
	}, [reels]);
	(0, import_react.useEffect)(() => {
		if (introState !== "wait" || !root.current) return;
		const el = root.current;
		const io = new IntersectionObserver((entries) => {
			if (!entries.some((e) => e.isIntersecting)) return;
			io.disconnect();
			reels.enter();
			setIntro("play");
		}, { threshold: .5 });
		io.observe(el);
		return () => io.disconnect();
	}, [introState, reels]);
	(0, import_react.useLayoutEffect)(() => void (was.left !== void 0 && was.ctl.setValue(was.left)), [was]);
	(0, import_react.useLayoutEffect)(() => void (ctl.getValue() && ctl.setValue(ctl.getValue())), [
		hourCycle,
		names,
		mode
	]);
	const thisYear = (/* @__PURE__ */ new Date()).getFullYear();
	const years = [min ? Number(min.slice(0, 4)) || thisYear - 100 : thisYear - 100, max ? Number(max.slice(0, 4)) || thisYear + 20 : thisYear + 20];
	const shared = {
		value,
		defaultValue: start,
		onValueChange: (...[next, details]) => {
			const whole = next && mode !== "time" && details.reason === "input-change" ? inFullYear(next, min, max) : next;
			if (whole !== next) {
				details.cancel();
				reel.setValue(whole);
				return;
			}
			onValueChange?.(next, details);
			if (![
				"imperative",
				"reset",
				"restore"
			].includes(details.reason)) tell();
		},
		min,
		max,
		hourCycle,
		locale: names,
		controller: ctl,
		className: "relative isolate flex",
		...rest
	};
	const render = ({ segments, disabled, readOnly }) => {
		segmentsRef.current = segments;
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ReelRow, {
			segments,
			disabled,
			readOnly,
			reels,
			locale: names,
			step: minuteStep,
			years,
			mode,
			ctl: reel,
			playing: introState === "play"
		}, void 0, false, {
			fileName: _jsxFileName$1,
			lineNumber: 288,
			columnNumber: 12
		}, this);
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: root,
		"data-reel-intro": introState === "wait" ? "" : void 0,
		className: `relative inline-flex select-none ${className}`,
		children: mode === "time" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TimeInput, {
			...shared,
			children: render
		}, void 0, false, {
			fileName: _jsxFileName$1,
			lineNumber: 294,
			columnNumber: 9
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DateInput, {
			...shared,
			granularity: mode === "date" ? "day" : "minute",
			unavailable,
			children: render
		}, mode, false, {
			fileName: _jsxFileName$1,
			lineNumber: 296,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 292,
		columnNumber: 5
	}, this);
}
function ReelRow({ segments, disabled, readOnly, reels, locale, step, years, mode, ctl, playing }) {
	const editable = segments.filter((s) => s.editable);
	const height = 2 * DATE_REEL.radius * DATE_REEL.row;
	(0, import_react.useLayoutEffect)(() => {
		const pace = performance.now() - reels.keyAt < 250 ? DATE_REEL.spring : DATE_REEL.set;
		let order = 0;
		for (const s of editable) {
			const reel = reels.reels.get(s.type);
			if (!reel || s.value === null) continue;
			const want = reel.spec.cyclic ? reelIndex(reel.spec, s.value) : Math.max(0, Math.min(reel.spec.count - 1, reelIndex(reel.spec, s.value)));
			const current = reel.spec.cyclic ? mod(reel.target, reel.spec.count) : reel.target;
			const same = reel.value === s.value;
			reel.value = s.value;
			if (want === current) continue;
			if (reel.motion === "drag" || reel.commit && same) continue;
			let to = want;
			if (reel.spec.cyclic) {
				const n = reel.spec.count;
				let d = mod(want - current, n);
				if (d > n / 2) d -= n;
				to = reel.target + d;
			}
			reels.settle(reel, to, {
				wait: order * DATE_REEL.stagger,
				pace
			});
			order++;
		}
	});
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"aria-hidden": true,
			className: "pointer-events-none absolute inset-x-0 z-[1] rounded-xl bg-black/[0.05] dark:bg-white/[0.1]",
			style: {
				top: height / 2 - DATE_REEL.row / 2,
				height: DATE_REEL.row
			}
		}, void 0, false, {
			fileName: _jsxFileName$1,
			lineNumber: 362,
			columnNumber: 7
		}, this),
		editable.map((s, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ReelColumn, {
			segment: s,
			disabled,
			readOnly,
			order: i,
			reels,
			locale,
			step,
			years,
			mode,
			ctl,
			height,
			playing,
			twelve: editable.some((part) => part.type === "dayPeriod")
		}, s.type, false, {
			fileName: _jsxFileName$1,
			lineNumber: 368,
			columnNumber: 9
		}, this)),
		segments.filter((s) => !s.editable).map((s) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Segment, {
			mode,
			segment: s,
			className: "hidden"
		}, s.key, false, {
			fileName: _jsxFileName$1,
			lineNumber: 374,
			columnNumber: 11
		}, this))
	] }, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 360,
		columnNumber: 5
	}, this);
}
function Segment({ mode, ...props }) {
	return mode === "time" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TimeInputSegment, { ...props }, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 381,
		columnNumber: 28
	}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(DateInputSegment, { ...props }, void 0, false, {
		fileName: _jsxFileName$1,
		lineNumber: 381,
		columnNumber: 107
	}, this);
}
function ReelColumn({ segment, disabled, readOnly, order, reels, locale, step, years, mode, ctl, height, playing, twelve }) {
	const el = (0, import_react.useRef)(null);
	const drum = (0, import_react.useRef)(null);
	const lens = (0, import_react.useRef)(null);
	const spec = (0, import_react.useMemo)(() => specOf(segment, locale, step, years), [
		segment.type,
		segment.min,
		segment.max,
		locale,
		step,
		years[0],
		years[1]
	]);
	(0, import_react.useLayoutEffect)(() => {
		let reel = reels.reels.get(segment.type);
		const raw = reelIndex(spec, segment.value ?? partOf(segment.type, reels.now(), twelve));
		const at = spec.cyclic ? raw : Math.max(0, Math.min(spec.count - 1, raw));
		if (!reel) {
			reel = makeReel(spec, at, segment.value);
			reels.reels.set(segment.type, reel);
		} else if (reel.spec !== spec) {
			const resting = reel.motion === "rest";
			reel.spec = spec;
			if (resting) reel.pos = reel.target = reel.spring.x = at;
		}
		reel.el = el.current;
		reel.drum = Array.from(drum.current?.children ?? []);
		reel.lens = Array.from(lens.current?.children ?? []);
		reel.shown = [];
		reels.draw(reel);
	}, [
		reels,
		segment.type,
		spec
	]);
	(0, import_react.useEffect)(() => () => void reels.reels.delete(segment.type), [reels, segment.type]);
	(0, import_react.useEffect)(() => {
		const node = el.current;
		if (!node) return;
		const onWheel = (e) => {
			const reel = reels.reels.get(segment.type);
			if (!reel || disabled || readOnly) return;
			e.preventDefault();
			reels.roll(reel, wheelPx(e, node.clientHeight));
		};
		node.addEventListener("wheel", onWheel, { passive: false });
		return () => node.removeEventListener("wheel", onWheel);
	}, [
		reels,
		segment.type,
		disabled,
		readOnly
	]);
	const onPointerDown = (e) => {
		const reel = reels.reels.get(segment.type);
		if (!reel || disabled || e.button !== 0) return;
		e.preventDefault();
		const input = e.currentTarget.querySelector("input");
		if (input) {
			input.dataset.pressed = "";
			input.focus({ preventScroll: true });
		}
		if (readOnly) return;
		e.currentTarget.setPointerCapture(e.pointerId);
		reels.grab(reel, e.clientY, e.pointerId);
		e.currentTarget.closest("[data-slot]")?.setAttribute("data-dragging", "");
	};
	const onPointerMove = (e) => {
		const reel = reels.reels.get(segment.type);
		if (reel?.drag?.pointer === e.pointerId) reels.pull(reel, e.clientY);
	};
	const onPointerUp = (e) => {
		const reel = reels.reels.get(segment.type);
		if (reel?.drag?.pointer !== e.pointerId) return;
		e.currentTarget.closest("[data-slot]")?.removeAttribute("data-dragging");
		const box = e.currentTarget.getBoundingClientRect();
		reels.letGo(reel, e.type === "pointerup" ? e.clientY - (box.top + box.height / 2) : void 0);
	};
	const onKeyDownCapture = (e) => {
		reels.keyAt = performance.now();
		if (e.key !== "Shift" && e.target instanceof HTMLElement) delete e.target.dataset.pressed;
		if (e.key === "Enter") onStep();
		if (readOnly || disabled || segment.value === null) return;
		const at = reelIndex(spec, segment.value);
		let to = null;
		if (spec.type === "year") {
			const by = {
				ArrowUp: 1,
				ArrowDown: -1,
				PageUp: 5,
				PageDown: -5
			}[e.key];
			if (e.key === "Home") to = 0;
			else if (e.key === "End") to = spec.count - 1;
			else if (by) to = Math.max(0, Math.min(spec.count - 1, at + by));
		} else if (spec.step > 1) {
			const by = {
				ArrowUp: 1,
				ArrowDown: -1,
				PageUp: 3,
				PageDown: -3
			}[e.key];
			if (by) to = at + by;
		}
		if (to === null) return;
		e.preventDefault();
		e.stopPropagation();
		ctl.setValue(compose(reelSegments(reels), mode, { [spec.type]: reelValue(spec, to) }, reels.now()));
	};
	/** Takes a typed minute between two entries to the nearer one. */
	const onStep = () => {
		const now = ctl.getValue();
		const typed = Number(now?.match(/(?:^|T)\d\d:(\d\d)/)?.[1]);
		if (spec.type !== "minute" || readOnly || disabled || !now || !(typed % spec.step)) return;
		const near = reelValue(spec, Math.min(spec.count - 1, reelIndex(spec, typed)));
		ctl.setValue(now.replace(/((?:^|T)\d\d:)\d\d/, `$1${String(near).padStart(2, "0")}`));
	};
	const onBlur = (e) => {
		delete e.currentTarget.dataset.pressed;
		queueMicrotask(onStep);
	};
	const labels = (0, import_react.useMemo)(() => Array.from({ length: Math.min(spec.count, 400) }, (_, i) => spec.label(spec.min + i * spec.step)), [spec]);
	const item = "absolute inset-x-0 top-1/2 text-center whitespace-nowrap will-change-transform";
	const itemStyle = {
		height: DATE_REEL.row,
		marginTop: -DATE_REEL.row / 2,
		lineHeight: `${DATE_REEL.row}px`,
		opacity: 0
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: el,
		"data-reel": segment.type,
		onPointerDown,
		onPointerMove,
		onPointerUp,
		onPointerCancel: onPointerUp,
		onKeyDownCapture,
		className: "relative cursor-grab touch-none px-2 text-lg tabular-nums in-data-dragging:cursor-grabbing in-data-disabled:cursor-default in-data-disabled:opacity-50",
		style: {
			height,
			"--reel-i": order
		},
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				ref: segment.type === "hour" ? readDayHours : void 0,
				"aria-hidden": true,
				className: "invisible grid font-medium",
				style: {
					height: DATE_REEL.row,
					lineHeight: `${DATE_REEL.row}px`,
					marginTop: height / 2 - DATE_REEL.row / 2
				},
				children: labels.map((l, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "col-start-1 row-start-1 whitespace-nowrap",
					children: l
				}, i, false, {
					fileName: _jsxFileName$1,
					lineNumber: 549,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 547,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				ref: drum,
				"aria-hidden": true,
				"data-reel-drum": "",
				className: "pointer-events-none absolute inset-x-2 inset-y-0 z-0 text-neutral-500 in-data-reel-intro:opacity-0 dark:text-neutral-400",
				style: { transition: reelFade(playing ? order : 0) },
				children: Array.from({ length: 11 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"data-reel-item": "",
					className: item,
					style: itemStyle
				}, i, false, {
					fileName: _jsxFileName$1,
					lineNumber: 563,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 555,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				ref: lens,
				"aria-hidden": true,
				"data-reel-drum": "",
				"data-reel-window": "",
				className: `pointer-events-none absolute inset-x-2 z-[2] overflow-hidden font-medium ${segment.value === null ? "text-neutral-500 dark:text-neutral-400" : "text-neutral-900 dark:text-white"} in-data-reel-intro:opacity-0 in-data-invalid:text-[#FF3B30] dark:in-data-invalid:text-[#FF453A]`,
				style: {
					top: height / 2 - DATE_REEL.row / 2,
					height: DATE_REEL.row,
					transition: reelFade(playing ? order : 0)
				},
				children: Array.from({ length: 11 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"data-reel-item": "",
					className: item,
					style: {
						...itemStyle,
						top: DATE_REEL.row / 2
					}
				}, i, false, {
					fileName: _jsxFileName$1,
					lineNumber: 576,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 567,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Segment, {
				mode,
				segment,
				inputMode: "none",
				onBlur,
				className: "absolute inset-0 z-[3] size-full cursor-[inherit] appearance-none rounded-xl bg-transparent text-transparent caret-transparent forced-color-adjust-none outline-none! selection:bg-transparent data-pressed:opacity-0 focus-visible:not-data-pressed:ring-2 focus-visible:not-data-pressed:ring-[#3291FF]"
			}, void 0, false, {
				fileName: _jsxFileName$1,
				lineNumber: 585,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName$1,
		lineNumber: 535,
		columnNumber: 5
	}, this);
}
/** The segments as the reels last saw them (for composing a value from a key the reel took over). */
function reelSegments(reels) {
	return Array.from(reels.reels.values()).map((r) => ({
		type: r.spec.type,
		value: r.value,
		editable: true,
		key: r.spec.type,
		text: "",
		min: r.spec.min,
		max: r.spec.min + (r.spec.count - 1) * r.spec.step,
		empty: r.value === null,
		label: ""
	}));
}
//#endregion
//#region src/docs/demos/glass-date-reel-basic.tsx
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-date-reel-basic.tsx";
var pad = (n) => String(n).padStart(2, "0");
var iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
/** Tomorrow at nine, and the next Monday at nine. */
var at = (days) => {
	const d = /* @__PURE__ */ new Date();
	d.setDate(d.getDate() + days);
	d.setHours(9, 0, 0, 0);
	return iso(d);
};
var lang = () => document.documentElement.lang || void 0;
var nextMonday = () => (8 - (/* @__PURE__ */ new Date()).getDay()) % 7 || 7;
function Demo() {
	const label = (0, import_react.useId)();
	const [send] = (0, import_react.useState)(createDateInputController);
	const [value, setValue] = (0, import_react.useState)(null);
	const when = value ? new Date(value) : null;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex h-[26rem] w-full max-w-xl flex-col items-center justify-center gap-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				id: label,
				className: "sr-only",
				children: "Send at"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 33,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDateReel, {
				"aria-labelledby": label,
				controller: send,
				defaultValue: at(1),
				minuteStep: 5,
				onValueChange: setValue
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 36,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex flex-wrap justify-center gap-2",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
						size: "sm",
						material: "tinted",
						className: "bg-orange-500 text-white",
						onClick: () => send.setValue(at(0).slice(0, 11) + pad(Math.min(23, (/* @__PURE__ */ new Date()).getHours() + 1)) + ":00"),
						children: "In an hour"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 38,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
						size: "sm",
						surface: "liquid",
						onClick: () => send.setValue(at(1)),
						children: "Tomorrow, 9:00"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 41,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
						size: "sm",
						material: "tinted",
						className: "bg-purple-600 text-white",
						onClick: () => send.setValue(at(nextMonday())),
						children: "Monday, 9:00"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 44,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 37,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				"aria-live": "polite",
				className: "h-5 text-sm text-neutral-500 tabular-nums dark:text-neutral-400",
				children: when ? when.toLocaleString(lang(), {
					weekday: "long",
					month: "long",
					day: "numeric",
					hour: lang() === "tr" ? "2-digit" : "numeric",
					minute: "2-digit"
				}) : ""
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 48,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 32,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
