import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as require_react_dom } from "./index-D1FPASuO.js";
import { t as Button } from "./button-BmHBkDeJ.js";
import { S as useGlassSurface, g as DEFAULT_SURFACE, r as GlassLayer } from "./glass-layer-Cyo_Ij7I.js";
import { n as sweepPage, t as sweepFrom } from "./glass-sweep-Dn4GXKW_.js";
//#region src/components/liquid-glass/glass-action-button.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-action-button.tsx";
var sizes = {
	sm: {
		host: "h-8 pl-4 text-[13px]",
		drop: "size-8 [&_svg]:size-3.5",
		apart: 52,
		merged: 30,
		cap: 32
	},
	md: {
		host: "h-10 pl-5 text-sm",
		drop: "size-10 [&_svg]:size-4",
		apart: 65,
		merged: 36,
		cap: 40
	},
	lg: {
		host: "h-12 pl-6 text-[15px]",
		drop: "size-12 [&_svg]:size-[18px]",
		apart: 78,
		merged: 42,
		cap: 48
	}
};
var fallback = {
	clear: "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900",
	tinted: ""
};
var LETTER = {
	duration: .25,
	gap: .01
};
var RISE = .25;
var CHECK = .54;
var SUCCESS_WAIT = .6;
var LETTERS_CSS = `
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-fade{from{opacity:0}}
@media (prefers-reduced-motion:reduce){[data-glass-letter]{animation:glass-fade .15s ease-out both}}
`;
var fade = (to) => `linear-gradient(${to},transparent,#000 8px,#000 calc(100% - 8px),transparent)`;
var LABEL_MASK = {
	maskImage: `${fade("to right")},${fade("to bottom")}`,
	maskComposite: "intersect",
	WebkitMaskImage: `${fade("to right")},${fade("to bottom")}`,
	WebkitMaskComposite: "source-in"
};
var BEND = { scale: "var(--glass-bend, 1)" };
var ease = "duration-300 ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none";
var svg = {
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	"aria-hidden": true
};
var Arrow = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	...svg,
	strokeWidth: "2",
	children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M4 12h14" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 174,
		columnNumber: 5
	}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "m11 5 7 7-7 7" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 175,
		columnNumber: 5
	}, void 0)]
}, void 0, true, {
	fileName: _jsxFileName,
	lineNumber: 173,
	columnNumber: 3
}, void 0);
var Spinner = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	...svg,
	strokeWidth: "2.5",
	"data-glass-spin": "",
	children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M21 12a9 9 0 1 1-6.22-8.56" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 180,
		columnNumber: 5
	}, void 0)
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 179,
	columnNumber: 3
}, void 0);
var Check = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	...svg,
	strokeWidth: "2.5",
	children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
		"data-glass-draw": "",
		d: "M4.5 12.75l6 6 9-13.5"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 185,
		columnNumber: 5
	}, void 0)
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 184,
	columnNumber: 3
}, void 0);
function GlassActionButton({ children, onAction, onActionError, pendingLabel, successLabel, errorLabel, resetAfter = 0, resetKey, icon, sweep = false, material = "clear", surface, size = "md", tint, className = "", type = "button", ...props }) {
	const s = sizes[size];
	const glass = useGlassSurface(surface, tint === void 0 && !className.includes("--glass-tint") ? DEFAULT_SURFACE : "liquid");
	const { onClick: wrapped, ...rest } = props;
	const [state, setState] = (0, import_react.useState)("idle");
	const [failed, setFailed] = (0, import_react.useState)(false);
	const [touched, setTouched] = (0, import_react.useState)(false);
	const [labelWidth, setLabelWidth] = (0, import_react.useState)();
	const [landed, setLanded] = (0, import_react.useState)(0);
	const sizer = (0, import_react.useRef)(null);
	const alive = (0, import_react.useRef)(true);
	const label = state === "pending" ? pendingLabel ?? children : state === "success" ? successLabel ?? children : failed ? errorLabel ?? children : children;
	(0, import_react.useEffect)(() => {
		const el = sizer.current;
		if (!el) return;
		const ro = new ResizeObserver(() => setLabelWidth(el.offsetWidth));
		ro.observe(el);
		return () => ro.disconnect();
	}, []);
	(0, import_react.useEffect)(() => {
		alive.current = true;
		return () => {
			alive.current = false;
		};
	}, []);
	(0, import_react.useEffect)(() => {
		if (state !== "success" || !resetAfter) return;
		const id = setTimeout(() => setState("idle"), resetAfter);
		return () => clearTimeout(id);
	}, [state, resetAfter]);
	const runId = (0, import_react.useRef)(0);
	const release = (0, import_react.useRef)(void 0);
	const lastKey = (0, import_react.useRef)(resetKey);
	(0, import_react.useEffect)(() => {
		if (Object.is(lastKey.current, resetKey)) return;
		lastKey.current = resetKey;
		runId.current++;
		release.current?.();
		setState("idle");
		setFailed(false);
	}, [resetKey]);
	const press = (event) => {
		if (state !== "idle") return event.preventDefault();
		wrapped?.(event);
		if (event.defaultPrevented) return;
		const host = event.currentTarget;
		return new Promise((done) => {
			release.current = done;
			run(host);
		});
	};
	const run = (host) => {
		const id = ++runId.current;
		const current = () => alive.current && id === runId.current;
		setTouched(true);
		setFailed(false);
		setState("pending");
		const work = new Promise((done) => done(onAction()));
		const land = () => {
			if (!current()) return;
			setState("success");
			setLanded((n) => n + 1);
			release.current?.();
		};
		const fail = (error) => {
			if (current()) {
				setState("idle");
				setFailed(true);
				release.current?.();
			}
			onActionError?.(error);
		};
		const turn = sweep === true ? {} : sweep || null;
		if (!turn) return void work.then(land, fail);
		const change = () => {
			if (!current()) return;
			let turned;
			(0, import_react_dom.flushSync)(() => {
				land();
				turned = turn.change?.();
			});
			return turned;
		};
		const from = sweepFrom(host, turn.from);
		if (material === "clear") from.under = null;
		if (sweepPage({
			...from,
			colors: turn.colors,
			tune: turn.tune,
			work,
			change
		})) work.catch(fail);
		else work.then(change, fail);
	};
	const swap = touched ? { "data-glass-in": "" } : {};
	const spelled = typeof label === "string";
	const entrance = !touched ? 0 : spelled ? LETTER.duration + LETTER.gap * Math.max(0, Array.from(label).length - 1) : RISE;
	const swollen = Math.max(entrance, touched ? CHECK : 0) + SUCCESS_WAIT;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		role: "status",
		className: "sr-only fixed!",
		children: state === "pending" ? pendingLabel ?? "" : state === "success" ? successLabel ?? "" : failed ? errorLabel ?? "" : ""
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 331,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Button, {
		type,
		"data-glass-host": "",
		"data-glass-tempo": "quick",
		"data-state": state,
		"aria-disabled": state !== "idle" || void 0,
		pendingAnnouncement: "",
		onClick: press,
		style: { paddingRight: s.merged },
		className: `inline-flex shrink-0 cursor-pointer items-center rounded-full font-semibold whitespace-nowrap outline-none select-none rtl:flex-row-reverse focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-40 aria-disabled:cursor-default data-disabled:cursor-not-allowed data-disabled:opacity-40 ${s.host} ${fallback[material]} ${className}`,
		...rest,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
				material,
				surface: glass,
				tint,
				droplet: state === "idle" ? "apart" : "merged",
				pulse: landed,
				pulseHold: swollen
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 348,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("style", {
				href: "liquid-glass-letters",
				precedence: "default",
				children: LETTERS_CSS
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 349,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: `relative -m-4 box-content inline-flex overflow-hidden p-4 transition-[width] ${ease}`,
				style: {
					width: labelWidth,
					...LABEL_MASK,
					...BEND
				},
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					ref: sizer,
					className: "invisible absolute",
					children: label
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 355,
					columnNumber: 11
				}, this), spelled ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { children: Array.from(label, (char, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					...touched ? { "data-glass-letter": "" } : {},
					style: { "--glass-c": i },
					children: char
				}, i, false, {
					fileName: _jsxFileName,
					lineNumber: 361,
					columnNumber: 17
				}, this)) }, state, false, {
					fileName: _jsxFileName,
					lineNumber: 359,
					columnNumber: 13
				}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					...swap,
					children: label
				}, state, false, {
					fileName: _jsxFileName,
					lineNumber: 367,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 354,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: `shrink-0 transition-[width] ${ease}`,
				style: { width: state === "idle" ? s.apart - s.merged : 0 }
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 372,
				columnNumber: 9
			}, this),
			state === "idle" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				"data-glass-fallback": "",
				className: "pointer-events-none absolute inset-y-2 w-px bg-current opacity-20",
				style: { right: s.cap }
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 375,
				columnNumber: 11
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				"data-glass-drop": "",
				className: `pointer-events-none absolute top-0 right-0 flex items-center justify-center transition-[translate] [&_svg]:shrink-0 ${ease} ${s.drop}`,
				style: {
					...BEND,
					translate: state === "idle" ? void 0 : `-3px`
				},
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "flex",
					...swap,
					children: state === "pending" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Spinner, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 379,
						columnNumber: 36
					}, this) : state === "success" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Check, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 379,
						columnNumber: 72
					}, this) : icon ?? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Arrow, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 379,
						columnNumber: 93
					}, this)
				}, state, false, {
					fileName: _jsxFileName,
					lineNumber: 378,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 377,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "sr-only",
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 382,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 334,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 329,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassActionButton as t };
