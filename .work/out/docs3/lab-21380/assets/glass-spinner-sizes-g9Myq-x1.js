import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as GlassSpinner } from "./glass-spinner-CrhSBxxL.js";
//#region src/docs/demos/glass-spinner-sizes.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-spinner-sizes.tsx";
var sizes = [
	"xs",
	"sm",
	"md",
	"lg",
	"xl"
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex flex-col items-center gap-10 text-neutral-900 dark:text-white",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex items-center gap-8",
				children: sizes.map((size) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSpinner, { size }, size, false, {
					fileName: _jsxFileName,
					lineNumber: 11,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 9,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSpinner, {
				size: "sm",
				label: "Looking for flights to Tbilisi",
				showLabel: true,
				className: "text-sm text-neutral-600 dark:text-neutral-400"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 14,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSpinner, {
				size: "sm",
				label: "Taking the payment",
				showLabel: true,
				className: "text-sm font-medium text-blue-700 dark:text-blue-400"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 15,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 8,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
