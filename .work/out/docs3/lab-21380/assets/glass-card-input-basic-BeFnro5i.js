import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassCardInput } from "./glass-card-input-BP352xCo.js";
//#region src/docs/demos/glass-card-input-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-card-input-basic.tsx";
var COLS = 13;
/** Fainter towards the edge. */
var fade = (x, y) => Math.max(0, 1 - Math.hypot((x - 6) / 7, (y - 3) / 4));
function Demo() {
	const [complete, setComplete] = (0, import_react.useState)(true);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate flex h-72 w-full max-w-xl flex-col items-center justify-center gap-3 overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: "absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]",
				children: Array.from({ length: 91 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "relative size-10",
					style: { opacity: fade(i % COLS, Math.floor(i / COLS)) },
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 20,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 21,
						columnNumber: 13
					}, this)]
				}, i, true, {
					fileName: _jsxFileName,
					lineNumber: 19,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 17,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCardInput, {
				"aria-label": "Card number",
				defaultValue: {
					number: "4242424242424242",
					expiry: "12/34",
					cvc: "123"
				},
				onValueChange: (_, details) => setComplete(details.complete)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 25,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				"aria-live": "polite",
				className: "text-sm text-neutral-600 dark:text-neutral-400",
				children: complete ? "Complete" : "Not complete yet"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 26,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 16,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
