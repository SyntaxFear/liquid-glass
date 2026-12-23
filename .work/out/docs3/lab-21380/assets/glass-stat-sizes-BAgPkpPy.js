import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassSparkline } from "./glass-chart-CcsIE59f.js";
import { t as GlassStat } from "./glass-stat-CKB5z2j2.js";
//#region src/docs/demos/glass-stat-sizes.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-stat-sizes.tsx";
var minutes = (value) => `${Math.floor(value / 60)} min ${value % 60} s`;
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-md flex-col gap-9",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStat, {
			size: "lg",
			label: "Guests this year",
			value: 6120,
			change: .18,
			note: "from 2025",
			chart: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSparkline, {
				data: [
					210,
					260,
					420,
					610,
					780,
					640,
					820,
					910
				],
				area: true,
				className: "h-14 w-40"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 11,
				columnNumber: 104
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 11,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex flex-wrap justify-between gap-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStat, {
					size: "sm",
					label: "To first answer",
					value: 258,
					format: minutes,
					change: -.31,
					goodWhen: "down"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 13,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStat, {
					size: "sm",
					label: "Guides",
					value: 24,
					change: 0,
					note: "from May"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 14,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStat, {
					size: "sm",
					label: "Rating",
					value: null,
					note: "After ten reviews"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 15,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 12,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 10,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
