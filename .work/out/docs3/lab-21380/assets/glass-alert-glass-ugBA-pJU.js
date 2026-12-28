import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassAlertAction, r as GlassAlert } from "./glass-alert-ZK55O8LC.js";
//#region src/docs/demos/glass-alert-glass.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-alert-glass.tsx";
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative grid w-full max-w-lg gap-4 overflow-hidden rounded-3xl bg-[#17607a] px-5 py-10 sm:px-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: "absolute inset-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute -top-20 -left-6 size-40 rounded-full bg-[#ffd60a]" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 9,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute top-20 -right-10 size-56 rounded-full bg-[#f2f0e6]" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 10,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute -bottom-12 left-1/4 size-48 rounded-full bg-[#2596ab]" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 11,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 8,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAlert, {
				variant: "glass",
				tone: "red",
				title: "Strong wind on the lake",
				dismissible: true,
				actions: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAlertAction, { children: "See the forecast" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 13,
					columnNumber: 99
				}, this),
				children: "The boats stay in until Thursday morning."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 13,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAlert, {
				variant: "glass",
				tone: "blue",
				title: "The upper path is open again"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 16,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 7,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
