import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { t as GlassHeatmap } from "./glass-heatmap-BTnX5qDD.js";
//#region src/docs/demos/glass-heatmap-two-ways.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-heatmap-two-ways.tsx";
var months = [
	"Jan",
	"Feb",
	"Mar",
	"Apr",
	"May",
	"Jun",
	"Jul",
	"Aug",
	"Sep",
	"Oct",
	"Nov",
	"Dec"
];
var places = [
	"Batumi",
	"Tbilisi",
	"Gudauri",
	"Mestia"
];
var degrees = [
	[
		6,
		6,
		8,
		12,
		16,
		20,
		23,
		23,
		20,
		16,
		12,
		8
	],
	[
		2,
		4,
		8,
		13,
		18,
		22,
		25,
		25,
		20,
		14,
		8,
		4
	],
	[
		-10,
		-10,
		-6,
		0,
		5,
		9,
		12,
		12,
		8,
		3,
		-3,
		-8
	],
	[
		-6,
		-4,
		1,
		7,
		12,
		15,
		18,
		18,
		13,
		8,
		2,
		-4
	]
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
		className: "flex w-full max-w-2xl flex-col gap-5 p-6",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
			className: "text-[17px] leading-6 font-semibold",
			children: "Mean temperature"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 18,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassHeatmap, {
			"aria-label": "Mean temperature",
			rows: places,
			columns: months,
			data: degrees,
			tone: "orange",
			belowTone: "blue",
			format: {
				style: "unit",
				unit: "celsius"
			}
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 19,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 17,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
