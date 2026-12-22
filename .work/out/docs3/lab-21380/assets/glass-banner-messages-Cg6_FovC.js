import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as GlassBannerAction, t as GlassBanner } from "./glass-banner-DpoAz-Xv.js";
//#region src/docs/demos/glass-banner-messages.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-banner-messages.tsx";
var messages = [
	{
		text: "Free changes until May",
		action: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBannerAction, { children: "How it works" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 4,
			columnNumber: 45
		}, void 0)
	},
	{
		text: "Bicycles travel on every train",
		action: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBannerAction, { children: "Book a place" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 5,
			columnNumber: 53
		}, void 0)
	},
	{ text: "The office in Kutaisi is closed on Sunday" }
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex h-72 w-full max-w-xl flex-col overflow-hidden rounded-[20px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBanner, {
			messages,
			dismissible: true
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 16,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"aria-hidden": true,
			className: "grid flex-1 grid-cols-3 gap-3 p-5",
			children: [
				"#0a84ff",
				"#ff9f0a",
				"#30d158"
			].map((colour) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "rounded-2xl",
				style: { background: colour }
			}, colour, false, {
				fileName: _jsxFileName,
				lineNumber: 19,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 17,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 15,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
