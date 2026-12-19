import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassAlertAction, r as GlassAlert } from "./glass-alert-ZK55O8LC.js";
//#region src/docs/demos/glass-alert-tones.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-alert-tones.tsx";
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-lg flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAlert, { title: "Quiet hours are from 23:00 to 7:00" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 8,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAlert, {
				tone: "blue",
				title: "A new version is ready",
				actions: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAlertAction, { children: "Reload" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 9,
					columnNumber: 71
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 9,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAlert, {
				tone: "green",
				title: "Your booking is confirmed",
				children: "Four nights at Pine Lodge, 12 to 16 March."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 10,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAlert, {
				tone: "orange",
				children: "Two of the guests have not sent their passports yet."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 13,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAlert, {
				tone: "red",
				title: "The payment did not go through",
				actions: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAlertAction, { children: "Try again" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 19,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAlertAction, { children: "Use another card" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 20,
					columnNumber: 13
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 18,
					columnNumber: 11
				}, this),
				children: "The bank turned down the card that ends in 4821. Nothing was taken."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 14,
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
