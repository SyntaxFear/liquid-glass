import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { r as GlassLineChart } from "./glass-chart-CcsIE59f.js";
//#region src/docs/demos/glass-chart-basic.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-chart-basic.tsx";
var months = [
	{
		month: "2026-01-01",
		nights: 212
	},
	{
		month: "2026-02-01",
		nights: 268
	},
	{
		month: "2026-03-01",
		nights: 241
	},
	{
		month: "2026-04-01",
		nights: 356
	},
	{
		month: "2026-05-01",
		nights: 402
	},
	{
		month: "2026-06-01",
		nights: 538
	},
	{
		month: "2026-07-01",
		nights: 694
	},
	{
		month: "2026-08-01",
		nights: 721
	},
	{
		month: "2026-09-01",
		nights: 563
	},
	{
		month: "2026-10-01",
		nights: 418
	},
	{
		month: "2026-11-01",
		nights: 297
	},
	{
		month: "2026-12-01",
		nights: 455
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("figure", {
		className: "w-full max-w-xl",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("figcaption", {
			className: "mb-4 text-[17px] leading-6 font-semibold",
			children: "Nights booked in 2026"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 24,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLineChart, {
			"aria-label": "Nights booked in 2026",
			data: months,
			x: "month",
			xLabel: "Month",
			series: [{
				key: "nights",
				label: "Nights"
			}]
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 25,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 23,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
