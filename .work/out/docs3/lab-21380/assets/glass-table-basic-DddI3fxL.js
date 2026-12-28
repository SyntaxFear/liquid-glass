import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassChip } from "./glass-chip-D4VuKj53.js";
import { a as GlassTableFooter, c as GlassTableRow, i as GlassTableCell, n as GlassTableBody, o as GlassTableHead, s as GlassTableHeader, t as GlassTable } from "./glass-table-0vjKdus_.js";
//#region src/docs/demos/glass-table-basic.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-table-basic.tsx";
var bookings = [
	{
		guest: "Ana Beridze",
		trip: "Kazbek on foot",
		nights: 3,
		total: 640,
		tone: "green",
		status: "Paid"
	},
	{
		guest: "Mateo Silva",
		trip: "Tbilisi to Batumi",
		nights: 7,
		total: 1480,
		tone: "green",
		status: "Paid"
	},
	{
		guest: "Yuki Tanaka",
		trip: "Wine in Kakheti",
		nights: 2,
		total: 390,
		tone: "orange",
		status: "Due"
	},
	{
		guest: "Kwame Mensah",
		trip: "Svaneti towers",
		nights: 5,
		total: 1120,
		tone: "green",
		status: "Paid"
	},
	{
		guest: "Ingrid Dahl",
		trip: "Ski in Gudauri",
		nights: 6,
		total: 1965,
		tone: "red",
		status: "Late"
	},
	{
		guest: "Farah Aziz",
		trip: "Tbilisi weekend",
		nights: 2,
		total: 310,
		tone: "green",
		status: "Paid"
	},
	{
		guest: "Leilani Kahale",
		trip: "Black Sea coast",
		nights: 4,
		total: 725,
		tone: "orange",
		status: "Due"
	},
	{
		guest: "Tomasz Nowak",
		trip: "Kazbek on foot",
		nights: 3,
		total: 640,
		tone: "green",
		status: "Paid"
	},
	{
		guest: "Chidi Okafor",
		trip: "Wine in Kakheti",
		nights: 2,
		total: 390,
		tone: "green",
		status: "Paid"
	},
	{
		guest: "Lucía Ortega",
		trip: "Svaneti towers",
		nights: 5,
		total: 1120,
		tone: "orange",
		status: "Due"
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTable, {
		stickyHeader: true,
		className: "max-h-88 max-w-2xl",
		"aria-label": "Bookings",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableHeader, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableHead, { children: "Guest" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 25,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableHead, { children: "Trip" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 26,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableHead, { children: "Status" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 27,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableHead, {
					numeric: true,
					children: "Nights"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 28,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableHead, {
					numeric: true,
					children: "Total"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 29,
					columnNumber: 11
				}, this)
			] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 24,
				columnNumber: 9
			}, this) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 23,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableBody, { children: bookings.map(({ guest, trip, nights, total, tone, status }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableCell, {
					className: "font-medium",
					children: guest
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 35,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableCell, { children: trip }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 36,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableCell, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChip, {
					size: "sm",
					tone,
					dot: true,
					children: status
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 38,
					columnNumber: 15
				}, this) }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 37,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableCell, {
					numeric: true,
					children: nights
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 42,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableCell, {
					numeric: true,
					children: ["$", total.toLocaleString("en")]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 43,
					columnNumber: 13
				}, this)
			] }, guest, true, {
				fileName: _jsxFileName,
				lineNumber: 34,
				columnNumber: 11
			}, this)) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 32,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableFooter, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableRow, { children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableCell, {
					colSpan: 3,
					children: "10 bookings"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 49,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableCell, {
					numeric: true,
					children: bookings.reduce((sum, { nights }) => sum + nights, 0)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 50,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableCell, {
					numeric: true,
					children: ["$", bookings.reduce((sum, { total }) => sum + total, 0).toLocaleString("en")]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 51,
					columnNumber: 11
				}, this)
			] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 48,
				columnNumber: 9
			}, this) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 47,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 22,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
