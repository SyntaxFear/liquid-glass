import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassSparkline, n as GlassDonutChart } from "./glass-chart-CcsIE59f.js";
import { c as GlassTableRow, i as GlassTableCell, n as GlassTableBody, o as GlassTableHead, s as GlassTableHeader, t as GlassTable } from "./glass-table-0vjKdus_.js";
//#region src/docs/demos/glass-chart-parts.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-chart-parts.tsx";
var channels = [
	{
		label: "Direct",
		value: 412
	},
	{
		label: "Partners",
		value: 286
	},
	{
		label: "Search",
		value: 174
	},
	{
		label: "Friends",
		value: 98
	},
	{
		label: "Other",
		value: 41,
		tone: "neutral"
	}
];
var guides = [
	{
		guide: "Nino Beridze",
		trips: 31,
		weeks: [
			2,
			3,
			2,
			4,
			3,
			5,
			4,
			8
		]
	},
	{
		guide: "Kwame Mensah",
		trips: 26,
		weeks: [
			4,
			5,
			3,
			3,
			4,
			2,
			3,
			2
		]
	},
	{
		guide: "Lucía Ortega",
		trips: 19,
		weeks: [
			1,
			1,
			null,
			null,
			3,
			4,
			5,
			5
		]
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-lg flex-col gap-8",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDonutChart, {
			"aria-label": "Where guests come from",
			data: channels,
			totalLabel: "Guests"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 24,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTable, {
			density: "compact",
			"aria-label": "Trips by guide",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableHeader, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableHead, { children: "Guide" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 28,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableHead, { children: "Last 8 weeks" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 29,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableHead, {
					numeric: true,
					children: "Trips"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 30,
					columnNumber: 13
				}, this)
			] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 27,
				columnNumber: 11
			}, this) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 26,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableBody, { children: guides.map(({ guide, trips, weeks }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableCell, {
					className: "font-medium",
					children: guide
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 36,
					columnNumber: 15
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableCell, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSparkline, {
					data: weeks,
					min: 0,
					max: 8,
					className: "block h-7 w-20",
					"aria-label": `Trips a week, lately ${weeks.at(-1)}`
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 38,
					columnNumber: 17
				}, this) }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 37,
					columnNumber: 15
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableCell, {
					numeric: true,
					children: trips
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 40,
					columnNumber: 15
				}, this)
			] }, guide, true, {
				fileName: _jsxFileName,
				lineNumber: 35,
				columnNumber: 13
			}, this)) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 33,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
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
