import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassScrollArea } from "./glass-scroll-area-ieZp-h5y.js";
//#region src/docs/demos/glass-scroll-area-edges.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-scroll-area-edges.tsx";
var edges = [
	"fade",
	"blur",
	"line"
];
var rules = [
	"Breakfast is from seven to ten, on the roof when the wind allows it.",
	"The front door is locked at midnight. Your room key opens it.",
	"Towels for the beach are in the basket by the stairs.",
	"Please keep the window shut while the heating is on.",
	"The ferry to the islands leaves at ten past nine, from the second pier.",
	"Leave the key at the desk when you go. If nobody is there, the green box is for keys."
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "grid w-full max-w-2xl gap-6 text-sm leading-5 text-neutral-900 sm:grid-cols-3 dark:text-white",
		children: edges.map((edge) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
			id: `edge-${edge}`,
			className: "mb-2 px-4 font-semibold",
			children: edge
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 19,
			columnNumber: 11
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollArea, {
			edges: edge,
			"aria-labelledby": `edge-${edge}`,
			className: "h-44",
			contentClassName: "flex flex-col gap-3 px-4",
			children: rules.map((rule) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: rule }, rule, false, {
				fileName: _jsxFileName,
				lineNumber: 24,
				columnNumber: 15
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 22,
			columnNumber: 11
		}, this)] }, edge, true, {
			fileName: _jsxFileName,
			lineNumber: 18,
			columnNumber: 9
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 16,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
