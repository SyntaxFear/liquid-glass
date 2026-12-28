import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassBarChart } from "./glass-chart-CcsIE59f.js";
import { o as GlassTabs } from "./glass-tabs-D7UXpsOF.js";
//#region src/docs/demos/glass-chart-bars.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-chart-bars.tsx";
var trips = [
	{
		trip: "Kazbek on foot",
		guide: 5400,
		stay: 7200,
		food: 3100
	},
	{
		trip: "Svaneti towers",
		guide: 4300,
		stay: 9800,
		food: 3900
	},
	{
		trip: "Wine in Kakheti",
		guide: 2600,
		stay: 4100,
		food: 6700
	},
	{
		trip: "Batumi coast",
		guide: 1500,
		stay: 8600,
		food: 4400
	},
	{
		trip: "Tbilisi weekend",
		guide: 1900,
		stay: 5200,
		food: 3600
	}
];
var series = [
	{
		key: "stay",
		label: "Stay"
	},
	{
		key: "food",
		label: "Food"
	},
	{
		key: "guide",
		label: "Guide"
	}
];
function Demo() {
	const [way, setWay] = (0, import_react.useState)("beside");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-xl flex-col gap-5",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
				className: "text-[17px] leading-6 font-semibold",
				children: "What a trip brought in"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 30,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTabs, {
				"aria-label": "Bars",
				size: "sm",
				value: way,
				onValueChange: setWay,
				options: [
					{
						value: "beside",
						label: "Beside"
					},
					{
						value: "stacked",
						label: "Stacked"
					},
					{
						value: "lying",
						label: "Lying"
					}
				]
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 31,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 29,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBarChart, {
			"aria-label": "What a trip brought in",
			data: trips,
			x: "trip",
			xLabel: "Trip",
			series,
			stacked: way !== "beside",
			totalLabel: way !== "beside" ? "Total" : void 0,
			horizontal: way === "lying",
			format: {
				style: "currency",
				currency: "EUR",
				maximumFractionDigits: 0
			},
			height: 260
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 43,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 28,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
