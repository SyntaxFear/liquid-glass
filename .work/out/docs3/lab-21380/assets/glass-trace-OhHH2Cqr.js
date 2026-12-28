import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { Et as softButton, G as TONE, H as SOFT, Vt as useValue, a as EASE, bt as ownWidth, g as Glyph, q as TURNS, u as FOCUS } from "./glass-parts-DyUxHPok.js";
import { l as followGlass } from "./glass-layer-Cyo_Ij7I.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { o as TooltipTrigger, r as GlassTooltipShared, s as createTooltipController } from "./glass-tooltip-C-xyy9L5.js";
import { a as usePageLocale } from "./glass-dates-CewpiWqR.js";
import { n as GlassSpinner } from "./glass-spinner-CrhSBxxL.js";
import { n as GlassCollapsibleContent, r as GlassCollapsibleTrigger, t as GlassCollapsible } from "./glass-collapsible-BhK0caA1.js";
import { n as GlassHoverCardContent, r as GlassHoverCardTrigger, t as GlassHoverCard } from "./glass-hover-card-ClVr6WvA.js";
import { t as GlassStatusDot } from "./glass-status-dot-Cxq_n0Y6.js";
//#region src/components/liquid-glass/glass-trace.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-trace.tsx";
var LABELS = {
	working: "Working",
	worked: (time) => `Worked for ${time}`,
	steps: (count) => `${count} ${count === 1 ? "step" : "steps"}`,
	failed: "Failed"
};
/** The marks the kit's glyphs do not have: a spark, a prompt, a globe. */
var OWN = {
	think: "M11 4.5c.6 4.2 2.3 5.9 6.5 6.5-4.2.6-5.9 2.3-6.5 6.5-.6-4.2-2.3-5.9-6.5-6.5 4.2-.6 5.9-2.3 6.5-6.5M18.5 16v4M16.5 18h4",
	tool: "m7.5 9.5 2.5 2.5-2.5 2.5M12.5 15h4M6 4.5h12a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-11a2 2 0 0 1 2-2",
	web: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M3.5 12h17M12 3c2.6 2.6 3.7 5.6 3.7 9s-1.1 6.4-3.7 9c-2.6-2.6-3.7-5.6-3.7-9S9.4 5.6 12 3"
};
var Mark = ({ name, className = "size-4" }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	"aria-hidden": true,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 1.8,
	strokeLinecap: "round",
	strokeLinejoin: "round",
	className: `shrink-0 ${className}`,
	children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: OWN[name] }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 132,
		columnNumber: 5
	}, void 0)
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 131,
	columnNumber: 3
}, void 0);
var KIND = {
	think: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Mark, { name: "think" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 135,
		columnNumber: 23
	}, void 0),
	search: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "search" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 135,
		columnNumber: 54
	}, void 0),
	read: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "file" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 135,
		columnNumber: 85
	}, void 0),
	tool: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Mark, { name: "tool" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 135,
		columnNumber: 114
	}, void 0)
};
/** What is done stays in sight for a moment before it folds (ms). */
var REST = 800;
/**
* Open while it is at work, folded a moment after it is done. A press on its line, or anything done in what it
* holds, is a hand on it: from then on it is as that hand leaves it.
*/
function useFolding(active, given, first, onOpenChange) {
	const [open, setOpen] = useValue(given, first ?? active, onOpenChange);
	const touched = (0, import_react.useRef)(first !== void 0);
	const was = (0, import_react.useRef)(active);
	(0, import_react.useEffect)(() => {
		if (was.current === active) return;
		was.current = active;
		if (touched.current) return;
		if (active) return setOpen(true);
		const timer = setTimeout(() => touched.current || setOpen(false), REST);
		return () => clearTimeout(timer);
	}, [active, setOpen]);
	const touch = () => void (touched.current = true);
	return {
		root: {
			open,
			onOpenChange: (next) => {
				touch();
				setOpen(next);
			}
		},
		panel: {
			onPointerDown: touch,
			onFocus: touch
		}
	};
}
/** How long it has been at work: what it is given, or what is counted from when it was seen to begin. */
function useElapsed(running, given) {
	const [counted, setCounted] = (0, import_react.useState)();
	const counts = running && given === void 0;
	(0, import_react.useEffect)(() => {
		if (!counts) return;
		const from = performance.now();
		const count = () => setCounted(performance.now() - from);
		setCounted(0);
		const timer = setInterval(count, 1e3);
		return () => {
			clearInterval(timer);
			count();
		};
	}, [counts]);
	return given ?? counted;
}
/** `0.4s`, `12s`, `1m 4s`, in the page's language. */
function timeOf(ms, locale) {
	const say = (n, unit, digits = 0) => new Intl.NumberFormat(locale, {
		style: "unit",
		unit,
		unitDisplay: "narrow",
		maximumFractionDigits: digits
	}).format(n);
	if (ms < 950) return say(Math.max(.1, ms / 1e3), "second", 1);
	const seconds = Math.round(ms / 1e3);
	const minutes = Math.floor(seconds / 60);
	return minutes ? [say(minutes, "minute"), ...seconds % 60 ? [say(seconds % 60, "second")] : []].join(" ") : say(seconds, "second");
}
/**
* Slide to Confirm's shimmer: the words are dim, and the same words lie lit under a band that crosses them.
* The band and its words move against each other: two transforms, and nothing is painted for it.
* (Two sets of keyframes: Safari plays one set and its `reverse` out of step, and the words show twice.)
* (gradient-ok: a mask, the shape of the band.)
*/
var BAND = "linear-gradient(90deg,#0000,#000,#0000) center / 45% 100% no-repeat";
var CSS = "@keyframes glass-trace{from{transform:translateX(-75%)}to{transform:translateX(75%)}}@keyframes glass-trace-back{from{transform:translateX(75%)}to{transform:translateX(-75%)}}";
var RUNS = "motion-safe:[animation:glass-trace_2s_linear_infinite] rtl:motion-safe:[animation:glass-trace-back_2s_linear_infinite]";
var STAYS = "motion-safe:[animation:glass-trace-back_2s_linear_infinite] rtl:motion-safe:[animation:glass-trace_2s_linear_infinite]";
function Shimmer({ children }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "relative inline-block max-w-full overflow-x-clip",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("style", {
				href: "glass-trace",
				precedence: "default",
				children: CSS
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 211,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "motion-safe:opacity-70",
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 214,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: `absolute inset-0 overflow-clip motion-reduce:hidden ${RUNS}`,
				style: {
					mask: BAND,
					WebkitMask: BAND
				},
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: `absolute inset-0 ${STAYS}`,
					children
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 216,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 215,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 210,
		columnNumber: 5
	}, this);
}
/** Shut, it points to the side. */
var Fold = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
	className: "flex h-5 items-center opacity-60",
	children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
		name: "chevron-down",
		className: `${TURNS} -rotate-90 rtl:rotate-90 [[data-open]>span>&]:rotate-0`
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 225,
		columnNumber: 5
	}, void 0)
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 224,
	columnNumber: 3
}, void 0);
/** A line one can press: as wide as its words, with 24 px and more to press. */
var PRESSED = `relative isolate flex min-w-0 max-w-full cursor-pointer items-start gap-1.5 text-start select-none before:absolute before:-inset-x-2 before:-inset-y-1.5 before:-z-1 before:rounded-[14px] before:transition-[background-color] before:duration-150 hover:before:bg-current/10 focus-visible:before:outline-2 focus-visible:before:outline-solid focus-visible:before:outline-[#3291FF] outline-none`;
/** What stands under a step's line. While it is written only its last lines show, and the first of those fade. */
function Detail({ live, children }) {
	const box = (0, import_react.useRef)(null);
	const [long, setLong] = (0, import_react.useState)(false);
	(0, import_react.useLayoutEffect)(() => {
		const el = box.current;
		if (!live || !el) return setLong(false);
		const watch = new ResizeObserver(() => setLong(el.scrollHeight > el.clientHeight + 1));
		watch.observe(el.firstElementChild);
		return () => watch.disconnect();
	}, [live]);
	const fade = "linear-gradient(#0000, #000 2lh)";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: box,
		className: `text-sm leading-[22px] wrap-anywhere ${live ? "flex max-h-[9lh] flex-col-reverse overflow-y-auto [scrollbar-width:none]" : ""}`,
		style: long ? {
			mask: fade,
			WebkitMask: fade
		} : void 0,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 246,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 245,
		columnNumber: 5
	}, this);
}
function Step({ step, last, fresh, locale, labels }) {
	const { title, kind, icon, status = "done", duration, detail, sources } = step;
	const running = status === "running";
	const failed = status === "failed";
	const time = useElapsed(running, duration);
	const { root, panel } = useFolding(running || failed);
	const [live, setLive] = (0, import_react.useState)(running);
	if (running && !live) setLive(true);
	const [comes, setComes] = (0, import_react.useState)(fresh);
	const has = detail !== void 0 && detail !== null && detail !== false && detail !== "";
	const line = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "min-w-0 font-medium wrap-anywhere",
			children: running ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Shimmer, { children: title }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 265,
				columnNumber: 70
			}, this) : title
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 265,
			columnNumber: 7
		}, this),
		failed && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: `shrink-0 font-medium ${TONE.red.text}`,
			children: labels.failed
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 266,
			columnNumber: 18
		}, this),
		!running && time !== void 0 && time > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "shrink-0 tabular-nums opacity-70",
			children: timeOf(time, locale)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 267,
			columnNumber: 54
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 264,
		columnNumber: 5
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
		onTransitionEnd: (event) => event.target === event.currentTarget && setComes(false),
		className: `grid grid-cols-[minmax(0,1fr)] grid-rows-[1fr] ${comes ? `transition-[grid-template-rows,opacity] ${EASE} motion-safe:starting:grid-rows-[0fr] starting:opacity-0 motion-reduce:transition-opacity! motion-reduce:duration-150` : ""}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: `min-h-0 ${comes ? "overflow-clip" : ""}`,
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: `relative flex gap-2.5 ${last ? "" : "pb-4"}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: `flex h-5 w-4 shrink-0 items-center justify-center [&_img]:size-4 [&_svg]:size-4 ${failed ? TONE.red.text : running ? "" : "opacity-70"}`,
						children: running ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSpinner, {
							size: "sm",
							label: ""
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 279,
							columnNumber: 24
						}, this) : failed ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "error" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 279,
							columnNumber: 71
						}, this) : icon ?? (kind ? KIND[kind] : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStatusDot, { size: "sm" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 279,
							columnNumber: 126
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 278,
						columnNumber: 11
					}, this),
					!last && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"aria-hidden": true,
						className: `absolute start-[7.5px] top-[23px] bottom-[3px] w-px bg-current/15 forced-colors:bg-[CanvasText]`
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 281,
						columnNumber: 21
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "min-w-0 flex-1",
						children: [has ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCollapsible, {
							...root,
							onOpenChange: (next) => {
								if (next && !running) setLive(false);
								root.onOpenChange(next);
							},
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCollapsibleTrigger, {
								asChild: true,
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
									type: "button",
									"data-glass-pick": "",
									className: PRESSED,
									children: [line, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Fold, {}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 295,
										columnNumber: 21
									}, this)]
								}, void 0, true, {
									fileName: _jsxFileName,
									lineNumber: 293,
									columnNumber: 19
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 291,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCollapsibleContent, {
								className: `pt-2 pb-0.5 ${typeof detail === "string" ? "opacity-70" : ""}`,
								...panel,
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Detail, {
									live,
									children: detail
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 300,
									columnNumber: 19
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 299,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 284,
							columnNumber: 15
						}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex items-start gap-1.5",
							children: line
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 304,
							columnNumber: 15
						}, this), sources && sources.length > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTraceSources, {
							sources,
							className: "mt-2"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 306,
							columnNumber: 47
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 282,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 277,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 276,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 272,
		columnNumber: 5
	}, this);
}
function GlassTrace({ steps, running: given, duration, open, defaultOpen, onOpenChange, locale: own, labels: words, className = "", ...rest }) {
	const labels = {
		...LABELS,
		...words
	};
	const locale = usePageLocale(own);
	const now = steps.filter((step) => step.status === "running").at(-1);
	const running = given ?? !!now;
	const time = useElapsed(running, duration);
	const { root, panel } = useFolding(running, open, defaultOpen, onOpenChange);
	const [first] = (0, import_react.useState)(() => new Set(steps.map((step) => step.id)));
	const count = steps.length;
	const had = (0, import_react.useRef)(count);
	(0, import_react.useLayoutEffect)(() => {
		if (had.current !== count) followGlass(document.body);
		had.current = count;
	}, [count]);
	const known = time !== void 0 && time > 0;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `not-prose ${ownWidth(className) ? "" : "w-full"} text-sm leading-5 ${className}`,
		...rest,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCollapsible, {
			...root,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCollapsibleTrigger, {
				asChild: true,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
					type: "button",
					"data-glass-pick": "",
					className: `${PRESSED} w-fit`,
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: `min-w-0 font-medium wrap-anywhere ${running ? "" : "opacity-70"}`,
							children: running ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Shimmer, { children: !root.open && now?.title || labels.working }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 339,
								columnNumber: 26
							}, this) : known ? labels.worked(timeOf(time, locale)) : labels.steps(count)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 338,
							columnNumber: 13
						}, this),
						running && known && time >= 950 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "shrink-0 tabular-nums opacity-70",
							children: timeOf(time, locale)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 341,
							columnNumber: 49
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Fold, {}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 342,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 337,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 335,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCollapsibleContent, {
				className: "-mx-2 px-2 pt-3 pb-1.5",
				...panel,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ol", { children: steps.map((step, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Step, {
					step,
					last: i === count - 1,
					fresh: !first.has(step.id),
					locale,
					labels
				}, step.id, false, {
					fileName: _jsxFileName,
					lineNumber: 349,
					columnNumber: 15
				}, this)) }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 347,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 346,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 334,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			role: "status",
			className: "sr-only",
			children: running && now?.title
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 355,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 333,
		columnNumber: 5
	}, this);
}
var Cited = (0, import_react.createContext)(null);
var siteOf = ({ site, url }) => {
	if (site) return site;
	try {
		return new URL(url).hostname.replace(/^www\./, "");
	} catch {
		return url;
	}
};
var iconOf = ({ icon }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
	className: "flex size-4 shrink-0 items-center justify-center overflow-hidden rounded-[4px] [&_img]:size-full [&_svg]:size-4",
	children: icon ?? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Mark, {
		name: "web",
		className: "opacity-70"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 374,
		columnNumber: 182
	}, void 0)
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 374,
	columnNumber: 43
}, void 0);
/** The pages behind a step or an answer, as chips: an icon and whose page it is. Each is a link. */
function GlassTraceSources({ sources: own, max = 6, moreLabel = (count) => `${count} more`, label = "Sources", className = "", ...rest }) {
	const cited = (0, import_react.useContext)(Cited);
	const sources = own ?? cited ?? [];
	const [all, setAll] = (0, import_react.useState)(false);
	const [tips] = (0, import_react.useState)(createTooltipController);
	const list = (0, import_react.useRef)(null);
	const cut = !all && sources.length > max + 1;
	const chip = `${softButton("sm")} max-w-full min-w-0 shrink! gap-1.5! [&_svg]:size-4!`;
	(0, import_react.useLayoutEffect)(() => {
		if (all) list.current?.querySelectorAll("a")[max]?.focus();
	}, [all, max]);
	if (!sources.length) return null;
	const chips = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
		ref: list,
		"aria-label": label,
		className: `not-prose flex flex-wrap gap-1.5 pointer-coarse:gap-y-4 ${className}`,
		...rest,
		children: [(cut ? sources.slice(0, max) : sources).map((source, i) => {
			const link = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
				href: source.url,
				target: "_blank",
				rel: "noreferrer",
				"data-glass-pick": "",
				className: chip,
				children: [
					!own && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "tabular-nums opacity-70",
						children: i + 1
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 408,
						columnNumber: 22
					}, this),
					iconOf(source),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "min-w-0 truncate",
						children: siteOf(source)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 410,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "sr-only",
						children: [": ", source.title]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 411,
						columnNumber: 13
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 407,
				columnNumber: 11
			}, this);
			return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
				className: "flex max-w-full min-w-0",
				children: own ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TooltipTrigger, {
					controller: tips,
					payload: source.title,
					render: ({ "aria-describedby": _, type: __, children: ___, ...props }) => (0, import_react.cloneElement)(link, props)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 418,
					columnNumber: 15
				}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassHoverCardTrigger, {
					asChild: true,
					payload: source,
					children: link
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 420,
					columnNumber: 15
				}, this)
			}, `${source.url} ${i}`, false, {
				fileName: _jsxFileName,
				lineNumber: 415,
				columnNumber: 11
			}, this);
		}), cut && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
			size: "sm",
			onClick: () => setAll(true),
			children: moreLabel(sources.length - max)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 429,
			columnNumber: 11
		}, this) }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 428,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 404,
		columnNumber: 5
	}, this);
	if (!own) return chips;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [chips, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltipShared, { controller: tips }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 441,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 439,
		columnNumber: 5
	}, this);
}
/** Around an answer: the pages it stands on, in the order of their numbers. All its numbers share one card. */
function GlassCitations({ sources, children }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassHoverCard, {
		delay: 250,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Cited.Provider, {
			value: sources,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 450,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassHoverCardContent, {
			side: "top",
			className: "w-80",
			children: (source) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "flex items-center gap-2 text-[13px] leading-5",
					children: [iconOf(source), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "min-w-0 truncate opacity-70",
						children: siteOf(source)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 456,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 454,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
					href: source.url,
					target: "_blank",
					rel: "noreferrer",
					className: `mt-1.5 block rounded-[4px] font-semibold text-pretty hover:underline ${FOCUS}`,
					children: source.title
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 458,
					columnNumber: 13
				}, this),
				source.excerpt && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "mt-1.5 line-clamp-4 text-sm leading-5 text-pretty opacity-70",
					children: source.excerpt
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 461,
					columnNumber: 32
				}, this)
			] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 453,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 451,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 449,
		columnNumber: 5
	}, this);
}
/** The number of a page in the text of an answer, inside a GlassCitations: a link to it, and a card that says what stands there. */
function GlassCitation({ n, label = "Source", className = "", ...rest }) {
	const source = (0, import_react.useContext)(Cited)?.[n - 1];
	const look = `not-prose relative -top-px mx-px inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 align-middle text-xs leading-none font-semibold whitespace-nowrap tabular-nums no-underline ${className}`;
	if (!source) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: `${look} bg-current/10`,
		children: n
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 482,
		columnNumber: 23
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassHoverCardTrigger, {
		asChild: true,
		payload: source,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
			href: source.url,
			target: "_blank",
			rel: "noreferrer",
			"aria-label": `${label} ${n}: ${source.title}`,
			"data-glass-pick": "",
			className: `${look} transition-[background-color,color,scale] duration-150 motion-safe:active:scale-[0.97] after:absolute after:-inset-0.5 data-[open]:bg-[#1e6ef4]! data-[open]:text-white! ${SOFT} ${FOCUS}`,
			...rest,
			children: n
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 485,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 484,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassTraceSources as i, GlassCitations as n, GlassTrace as r, GlassCitation as t };
