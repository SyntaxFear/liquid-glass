import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { n as GlassImage, t as GlassAspectRatio } from "./glass-aspect-ratio-DetnJdZi.js";
//#region src/docs/demos/glass-aspect-ratio-loading.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-aspect-ratio-loading.tsx";
/** The same flat picture, as large as a photo and as the 24 px copy a server would send with the page. */
var pass = (width) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${width * 2 / 3}" viewBox="0 0 180 120"><path fill="#bfe0ea" d="M0 0h180v120H0z"/><circle cx="142" cy="28" r="11" fill="#fff4d2"/><path fill="#8fb3c4" d="m0 74 34-38 24 24 30-42 38 46 22-18 32 30v44H0z"/><path fill="#fff" d="m34 36 10 10-7 2-5-4-6 5-4-1zM88 18l14 17-9-2-6 5-7-6-5 4z"/><path fill="#5d8a6b" d="M0 84c30-14 62-8 90 0s60 8 90-4v40H0z"/><path fill="#41684f" d="M0 98c40-8 80 2 110 6s50 0 70-6v22H0z"/></svg>`)}`;
var waits = [
	{ name: "A skeleton" },
	{
		name: "Its main colour",
		placeholder: "#8fb3c4"
	},
	{
		name: "A tiny copy, out of focus",
		placeholder: pass(24)
	},
	{
		name: "One that never comes",
		placeholder: "#8fb3c4",
		lost: true
	}
];
function Demo() {
	const [here, setHere] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		if (here) return;
		const timer = setTimeout(() => setHere(true), 1800);
		return () => clearTimeout(timer);
	}, [here]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-lg flex-col items-center gap-6 text-sm leading-5 text-neutral-900 dark:text-white",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
			className: "grid w-full grid-cols-2 gap-x-4 gap-y-5",
			children: waits.map(({ name, placeholder, lost }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAspectRatio, {
				ratio: 3 / 2,
				className: "rounded-2xl",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassImage, {
					src: here ? lost ? "data:image/png,lost" : pass(1800) : void 0,
					alt: "A road over a mountain pass",
					placeholder
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 34,
					columnNumber: 15
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 33,
				columnNumber: 13
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "mt-2 px-1 text-neutral-600 dark:text-neutral-400",
				children: name
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 36,
				columnNumber: 13
			}, this)] }, name, true, {
				fileName: _jsxFileName,
				lineNumber: 32,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 30,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			size: "sm",
			disabled: !here,
			onClick: () => setHere(false),
			children: "Load again"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 40,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 29,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
