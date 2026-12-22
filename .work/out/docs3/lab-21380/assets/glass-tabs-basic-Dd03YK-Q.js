import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassCounter } from "./glass-counter-Cap6y9NZ.js";
import { o as GlassTabs } from "./glass-tabs-D7UXpsOF.js";
//#region src/docs/demos/glass-tabs-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-tabs-basic.tsx";
var distance = {
	day: 8.4,
	week: 52.1,
	month: 214,
	year: 2480
};
var NARROW = "(max-width: 359px)";
var watchNarrow = (change) => {
	const query = matchMedia(NARROW);
	query.addEventListener("change", change);
	return () => query.removeEventListener("change", change);
};
function Demo() {
	const [range, setRange] = (0, import_react.useState)("week");
	const narrow = (0, import_react.useSyncExternalStore)(watchNarrow, () => matchMedia(NARROW).matches, () => false);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex flex-col items-center gap-8",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "text-center",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "text-6xl font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCounter, {
					value: distance[range],
					locales: "en-US"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 25,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "ml-1.5 text-2xl font-medium text-neutral-500",
					children: "km"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 26,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 24,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "mt-2 text-sm text-neutral-600 dark:text-neutral-400",
				children: ["Distance this ", range]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 28,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 23,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTabs, {
			"aria-label": "Range",
			size: narrow ? "sm" : "lg",
			value: range,
			onValueChange: setRange,
			options: [
				{
					value: "day",
					label: "Day"
				},
				{
					value: "week",
					label: "Week"
				},
				{
					value: "month",
					label: "Month"
				},
				{
					value: "year",
					label: "Year"
				}
			]
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 30,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 22,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
