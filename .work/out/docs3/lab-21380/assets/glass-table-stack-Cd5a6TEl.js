import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { o as GlassTabs } from "./glass-tabs-D7UXpsOF.js";
import { c as GlassTableRow, i as GlassTableCell, n as GlassTableBody, o as GlassTableHead, s as GlassTableHeader, t as GlassTable } from "./glass-table-0vjKdus_.js";
//#region src/docs/demos/glass-table-stack.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-table-stack.tsx";
var legs = [
	{
		leg: "Tbilisi to Kutaisi",
		by: "Train, 5 h 20",
		leaves: "09:00",
		price: "$9"
	},
	{
		leg: "Kutaisi to Mestia",
		by: "Minibus, 4 h 30",
		leaves: "15:15",
		price: "$18"
	},
	{
		leg: "Mestia to Ushguli",
		by: "Jeep, 2 h",
		leaves: "08:30",
		price: "$74"
	}
];
function Demo() {
	const [place, setPlace] = (0, import_react.useState)("phone");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-[35rem] w-full flex-col items-center gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTabs, {
			"aria-label": "The place it stands in",
			value: place,
			onValueChange: setPlace,
			options: [{
				value: "page",
				label: "Page"
			}, {
				value: "phone",
				label: "Phone"
			}]
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 19,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: place === "page" ? "w-full max-w-xl" : "w-full max-w-80",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTable, {
				stack: true,
				"aria-label": "The way to Ushguli",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableHeader, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableHead, { children: "Leg" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 32,
						columnNumber: 15
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableHead, { children: "By" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 33,
						columnNumber: 15
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableHead, {
						numeric: true,
						children: "Leaves"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 34,
						columnNumber: 15
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableHead, {
						numeric: true,
						children: "Price"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 35,
						columnNumber: 15
					}, this)
				] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 31,
					columnNumber: 13
				}, this) }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 30,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableBody, { children: legs.map(({ leg, by, leaves, price }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableRow, { children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableCell, {
						className: "font-medium",
						children: leg
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 41,
						columnNumber: 17
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableCell, {
						label: "By",
						children: by
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 42,
						columnNumber: 17
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableCell, {
						label: "Leaves",
						numeric: true,
						children: leaves
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 43,
						columnNumber: 17
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableCell, {
						label: "Price",
						numeric: true,
						children: price
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 46,
						columnNumber: 17
					}, this)
				] }, leg, true, {
					fileName: _jsxFileName,
					lineNumber: 40,
					columnNumber: 15
				}, this)) }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 38,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 29,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 28,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 18,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
