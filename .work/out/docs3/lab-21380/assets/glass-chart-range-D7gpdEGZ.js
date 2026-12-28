import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { r as GlassLineChart } from "./glass-chart-CcsIE59f.js";
import { o as GlassTabs } from "./glass-tabs-D7UXpsOF.js";
//#region src/docs/demos/glass-chart-range.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-chart-range.tsx";
var series = [
	{
		key: "tbilisi",
		label: "Tbilisi"
	},
	{
		key: "batumi",
		label: "Batumi"
	},
	{
		key: "mestia",
		label: "Mestia"
	}
];
/** How full three houses were, in per cent. Batumi was shut for a week in October: nothing, not zero. */
var year = Array.from({ length: 365 }, (_, i) => {
	const season = Math.sin((i - 100) / 365 * 2 * Math.PI);
	const week = Math.sin(i / 7 * 2 * Math.PI);
	const full = (middle, swing, weekend) => Math.round(Math.min(100, middle + swing * season + weekend * week + 3 * Math.sin(i * 1.7)));
	return {
		day: new Date(Date.UTC(2026, 0, 1 + i)).toISOString().slice(0, 10),
		tbilisi: full(66, 12, 8),
		batumi: i >= 343 && i < 350 ? null : full(48, 38, 6),
		mestia: full(38, -20, 5)
	};
});
/** Every day of the last month or three, and a day a week of the whole year. */
var RANGES = {
	month: year.slice(-31),
	quarter: year.slice(-92),
	year: year.filter((_, i) => i % 7 === 0)
};
function Demo() {
	const [range, setRange] = (0, import_react.useState)("month");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-2xl flex-col gap-5",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex flex-wrap items-center justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
				className: "text-[17px] leading-6 font-semibold",
				children: "Beds taken"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 39,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTabs, {
				"aria-label": "Range",
				size: "sm",
				value: range,
				onValueChange: setRange,
				options: [
					{
						value: "month",
						label: "Month"
					},
					{
						value: "quarter",
						label: "Quarter"
					},
					{
						value: "year",
						label: "Year"
					}
				]
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 40,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 38,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLineChart, {
			"aria-label": "Beds taken, by house",
			data: RANGES[range],
			x: "day",
			xLabel: "Day",
			series,
			min: 0,
			max: 100,
			format: (value) => `${value}%`,
			height: 260,
			children: ({ left, right, y }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("line", {
				x1: left,
				x2: right,
				y1: y(80),
				y2: y(80),
				stroke: "currentColor",
				strokeOpacity: .55
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 65,
				columnNumber: 13
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("text", {
				x: right,
				y: y(80) - 6,
				textAnchor: "end",
				fill: "currentColor",
				fillOpacity: .7,
				children: "Target"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 66,
				columnNumber: 13
			}, this)] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 64,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 52,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 37,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
