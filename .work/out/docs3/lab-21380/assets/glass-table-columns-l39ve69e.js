import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { c as GlassTableRow, i as GlassTableCell, n as GlassTableBody, o as GlassTableHead, r as GlassTableCaption, s as GlassTableHeader, t as GlassTable } from "./glass-table-0vjKdus_.js";
//#region src/docs/demos/glass-table-columns.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-table-columns.tsx";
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
var cities = [
	{
		city: "Tbilisi",
		highs: [
			7,
			9,
			14,
			19,
			24,
			29,
			32,
			32,
			27,
			21,
			13,
			9
		]
	},
	{
		city: "Lisbon",
		highs: [
			15,
			16,
			18,
			20,
			22,
			26,
			28,
			28,
			27,
			23,
			18,
			15
		]
	},
	{
		city: "Reykjavík",
		highs: [
			3,
			3,
			4,
			7,
			10,
			13,
			15,
			14,
			11,
			7,
			4,
			3
		]
	},
	{
		city: "Kyoto",
		highs: [
			9,
			10,
			14,
			20,
			25,
			28,
			32,
			34,
			29,
			23,
			17,
			12
		]
	},
	{
		city: "Nairobi",
		highs: [
			26,
			27,
			27,
			25,
			24,
			23,
			22,
			23,
			26,
			26,
			24,
			25
		]
	},
	{
		city: "Oaxaca",
		highs: [
			27,
			29,
			31,
			33,
			32,
			29,
			28,
			28,
			27,
			27,
			27,
			26
		]
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTable, {
		stickyColumn: true,
		density: "compact",
		className: "max-w-xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableCaption, { children: "The usual high of the day, in °C" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 19,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableHeader, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableRow, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableHead, { children: "City" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 22,
				columnNumber: 11
			}, this), months.map((month) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableHead, {
				numeric: true,
				children: month
			}, month, false, {
				fileName: _jsxFileName,
				lineNumber: 24,
				columnNumber: 13
			}, this))] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 21,
				columnNumber: 9
			}, this) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 20,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableBody, { children: cities.map(({ city, highs }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableRow, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableHead, {
				scope: "row",
				children: city
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 33,
				columnNumber: 13
			}, this), highs.map((high, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableCell, {
				numeric: true,
				children: high
			}, months[i], false, {
				fileName: _jsxFileName,
				lineNumber: 35,
				columnNumber: 15
			}, this))] }, city, true, {
				fileName: _jsxFileName,
				lineNumber: 32,
				columnNumber: 11
			}, this)) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 30,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 18,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
