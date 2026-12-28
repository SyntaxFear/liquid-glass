import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
//#region src/components/liquid-glass/glass-skeleton.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-skeleton.tsx";
/** How long what comes takes to fade in, and the skeleton to go (ms): `duration-200`, below. */
var FADE = 200;
var CSS = `@keyframes glass-skeleton{from{transform:translateX(calc(var(--glass-skeleton-x,0px) - 100%))}to{transform:translateX(calc(var(--glass-skeleton-x,0px) + 100vw))}}
[data-glass-skeleton-light]{background:linear-gradient(90deg,${Array.from({ length: 11 }, (_, i) => `rgb(255 255 255/calc(var(--glass-skeleton-light)*${(Math.sin(Math.PI * i / 10) ** 2).toFixed(3)}))`)})}`;
/** How bright it is depends on the ground: that of the page, or of the glass it is on. */
var LIGHT = "absolute inset-y-0 left-0 w-[40vw] min-w-60 motion-safe:animate-[glass-skeleton_1.6s_linear_infinite] motion-reduce:hidden rtl:[animation-direction:reverse] [--glass-skeleton-light:0.36] dark:[--glass-skeleton-light:0.1] in-data-[glass-tone=dark]:[--glass-skeleton-light:0.1] in-data-[glass-tone=light]:[--glass-skeleton-light:0.36]";
/**
* One observer for all of them: it tells each bar where the window begins, and starts its light at
* the beginning of the page's own time, so that a skeleton that comes later is in step. (It calls
* once for each new one, before that is first drawn, and all the bars are read before any is written.)
*/
var watch;
var inStep = () => watch ??= new ResizeObserver((entries) => {
	const lights = entries.flatMap((entry) => [...entry.target.querySelectorAll("[data-glass-skeleton-light]")]);
	const starts = lights.map((light) => light.parentElement.getBoundingClientRect().left);
	lights.forEach((light, i) => light.style.setProperty("--glass-skeleton-x", `${-starts[i]}px`));
	for (const run of document.getAnimations()) if (run.animationName === "glass-skeleton" && run.startTime !== 0) run.startTime = 0;
});
/** The skeletons that have something to say, by what they say: the first of each says it for the others, and the next one when that has gone. */
var waiting = /* @__PURE__ */ new Map();
function useSpeaks(label) {
	const [speaks, setSpeaks] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (!label) return;
		const all = waiting.get(label) ?? /* @__PURE__ */ new Set();
		waiting.set(label, all.add(setSpeaks));
		const next = () => all.values().next().value?.(true);
		next();
		return () => {
			all.delete(setSpeaks);
			setSpeaks(false);
			next();
		};
	}, [label]);
	return speaks;
}
/** Whether it stands in another one's `fallback`: that one speaks. */
var Within = (0, import_react.createContext)(false);
function Bar({ className }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: `relative isolate block overflow-hidden bg-current/10 ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"data-glass-skeleton-light": "",
			"data-glass-skip": "",
			className: LIGHT
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 102,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 100,
		columnNumber: 5
	}, this);
}
function GlassSkeleton({ shape = "text", lines = 1, loading = true, children, fallback, label = "Loading", className = "", ...rest }) {
	const root = (0, import_react.useRef)(null);
	const within = (0, import_react.useContext)(Within);
	const speaks = useSpeaks(loading && !within ? label : "");
	const [there, setThere] = (0, import_react.useState)(loading);
	if (loading && !there) setThere(true);
	(0, import_react.useEffect)(() => {
		if (loading) return;
		const timer = setTimeout(() => setThere(false), FADE);
		return () => clearTimeout(timer);
	}, [loading]);
	const count = Math.max(1, Math.floor(lines) || 1);
	const own = fallback === void 0;
	(0, import_react.useLayoutEffect)(() => {
		const el = root.current;
		if (!el || !there || !own) return;
		inStep().observe(el);
		return () => inStep().unobserve(el);
	}, [
		there,
		own,
		shape,
		count
	]);
	const has = (what) => new RegExp(`(^|\\s)!?(${what})-`).test(className);
	const box = shape === "circle" ? loading && own && !has("size|w|h") ? "size-10 shrink-0" : "shrink-0" : `${has("size|w") ? "" : "w-full"} ${shape === "block" && loading && own && !has("size|h|aspect") ? "h-24" : ""}`;
	const corners = has("rounded") || shape === "text" ? "" : shape === "circle" ? "rounded-full" : "rounded-[20px]";
	const place = /(^|\s)!?(absolute|fixed|sticky)(\s|$)/.test(className) ? "" : "relative";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		ref: root,
		"data-glass-skeleton": "",
		className: `block ${place} ${box} ${corners} ${className}`,
		...rest,
		children: [
			there && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-busy": loading,
				className: `block rounded-[inherit] transition-opacity duration-200 ${shape === "text" ? "" : "h-full"} ${loading ? "" : "pointer-events-none absolute inset-0 opacity-0"}`,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("style", {
					href: "glass-skeleton",
					precedence: "default",
					children: CSS
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 141,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-hidden": true,
					className: `block rounded-[inherit] ${shape === "text" ? "" : "h-full"}`,
					children: !own ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Within.Provider, {
						value: true,
						children: fallback
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 146,
						columnNumber: 15
					}, this) : shape === "text" ? Array.from({ length: count }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "flex h-[1lh] items-center",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Bar, { className: `h-[0.7em] rounded-full ${count > 1 && i === count - 1 ? "w-3/5" : "w-full"}` }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 150,
							columnNumber: 19
						}, this)
					}, i, false, {
						fileName: _jsxFileName,
						lineNumber: 149,
						columnNumber: 17
					}, this)) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Bar, { className: "h-full rounded-[inherit]" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 154,
						columnNumber: 15
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 144,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 140,
				columnNumber: 9
			}, this),
			speaks && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				role: "status",
				className: "sr-only",
				children: label
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 161,
				columnNumber: 9
			}, this),
			!loading && children !== void 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `block h-full transition-opacity duration-200 ${there ? "starting:opacity-0" : ""}`,
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 165,
				columnNumber: 46
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 138,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassSkeleton as t };
