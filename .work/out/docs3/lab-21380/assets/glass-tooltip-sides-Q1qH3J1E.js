import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { a as GlassTooltipTrigger, n as GlassTooltipContent, t as GlassTooltip } from "./glass-tooltip-C-xyy9L5.js";
//#region src/docs/demos/glass-tooltip-sides.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-tooltip-sides.tsx";
var sides = [
	"top",
	"right",
	"bottom",
	"left"
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "grid grid-cols-2 gap-x-6 gap-y-16 px-10 py-14",
		children: sides.map((side) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltip, {
			toggleable: true,
			delay: 200,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltipTrigger, {
				className: "w-28 capitalize",
				children: side
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 11,
				columnNumber: 11
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltipContent, {
				side,
				children: side === "bottom" ? "Longer words take a second line, and stay as wide as they need." : `On the ${side}`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 12,
				columnNumber: 11
			}, this)]
		}, side, true, {
			fileName: _jsxFileName,
			lineNumber: 10,
			columnNumber: 9
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 8,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
