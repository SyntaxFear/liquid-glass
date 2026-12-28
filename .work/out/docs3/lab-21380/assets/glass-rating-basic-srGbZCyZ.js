import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassRating } from "./glass-rating-BOjB8aoy.js";
//#region src/docs/demos/glass-rating-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-rating-basic.tsx";
var words = [
	"Tap a star",
	"Would not go again",
	"Not for me",
	"It was fine",
	"Very good",
	"One of the best"
];
function Demo() {
	const [stars, setStars] = (0, import_react.useState)(4);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex flex-col items-center gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "text-[17px] font-semibold text-neutral-900 dark:text-white",
				children: "How was the night train?"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 14,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassRating, {
				size: "lg",
				"aria-label": "The night train",
				value: stars,
				onValueChange: setStars
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 15,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-live": "polite",
				className: "text-sm text-neutral-600 dark:text-neutral-400",
				children: words[stars ?? 0]
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 16,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 13,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
