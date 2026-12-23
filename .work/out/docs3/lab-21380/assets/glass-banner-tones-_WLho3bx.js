import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as GlassBannerAction, t as GlassBanner } from "./glass-banner-DpoAz-Xv.js";
//#region src/docs/demos/glass-banner-tones.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-banner-tones.tsx";
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-xl flex-col gap-3 overflow-hidden rounded-[20px]",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBanner, {
				tone: "red",
				sticky: false,
				action: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBannerAction, { children: "Status" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 8,
					columnNumber: 54
				}, this),
				children: "Tickets cannot be bought right now"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 8,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBanner, {
				tone: "orange",
				sticky: false,
				dismissible: true,
				children: "Trains to Borjomi run an hour late today"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 11,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBanner, {
				tone: "green",
				sticky: false,
				dismissible: true,
				children: "Payments work again. Thank you for waiting."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 14,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBanner, {
				tone: "blue",
				sticky: false,
				dismissible: true,
				action: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBannerAction, { children: "Choose a plan" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 17,
					columnNumber: 67
				}, this),
				children: "Your trial ends on Friday"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 17,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBanner, {
				tone: "neutral",
				side: "bottom",
				sticky: false,
				action: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBannerAction, { children: "Reload" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 20,
					columnNumber: 72
				}, this),
				children: "A new version is ready"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 20,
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
