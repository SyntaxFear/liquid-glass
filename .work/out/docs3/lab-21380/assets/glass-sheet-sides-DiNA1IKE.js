import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { a as GlassSheetDescription, c as GlassSheetTrigger, i as GlassSheetContent, n as GlassSheetBody, o as GlassSheetFooter, r as GlassSheetClose, s as GlassSheetTitle, t as GlassSheet } from "./glass-sheet-7kiybLDJ.js";
//#region src/docs/demos/glass-sheet-sides.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-sheet-sides.tsx";
var stops = [
	"Harbour",
	"Old Town",
	"Botanical Garden",
	"Central Station",
	"University",
	"Museum Quarter",
	"River Park",
	"Observatory",
	"Fish Market",
	"Lighthouse",
	"Airport",
	"Ferry Terminal"
];
var Stops = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSheetBody, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
	className: "flex flex-col",
	children: stops.map((stop, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
		className: "flex items-center justify-between border-b border-current/15 py-3 last:border-0",
		children: [stop, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "text-sm tabular-nums opacity-60",
			children: [
				8 + Math.floor(i / 4),
				":",
				String(i * 13 % 60).padStart(2, "0")
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 11,
			columnNumber: 11
		}, void 0)]
	}, stop, true, {
		fileName: _jsxFileName,
		lineNumber: 9,
		columnNumber: 9
	}, void 0))
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 7,
	columnNumber: 5
}, void 0) }, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 6,
	columnNumber: 3
}, void 0);
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex flex-wrap items-center justify-center gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSheet, {
			side: "right",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSheetTrigger, { children: "From the right" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 24,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSheetContent, { children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSheetTitle, { children: "Line 4" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 26,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSheetDescription, { children: "Every stop, and the first tram of the day." }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 27,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Stops, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 28,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSheetFooter, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSheetClose, {
					variant: "solid",
					children: "Done"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 30,
					columnNumber: 13
				}, this) }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 29,
					columnNumber: 11
				}, this)
			] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 25,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 23,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSheet, {
			snapPoints: [.45, .9],
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSheetTrigger, { children: "In two steps" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 35,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSheetContent, {
				className: "h-[90dvh]",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSheetTitle, { children: "Line 4" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 37,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSheetDescription, { children: "Every stop, and the first tram of the day." }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 38,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Stops, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 39,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 36,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 34,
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
