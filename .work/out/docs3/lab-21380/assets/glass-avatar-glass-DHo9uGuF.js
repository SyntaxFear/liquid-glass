import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
//#region src/docs/demos/glass-avatar-glass.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-avatar-glass.tsx";
/** A flat portrait: hair, skin and shirt on one colour. Yours is a photo. */
var portrait = `data:image/svg+xml,${encodeURIComponent("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 80 80\"><path fill=\"#f2c14e\" d=\"M0 0h80v80H0z\"/><path fill=\"#3b2417\" d=\"M22 36c0-16 8-23 18-23s18 7 18 23v24H22z\"/><path fill=\"#f1c9a5\" d=\"M33 46h14v14H33z\"/><ellipse cx=\"40\" cy=\"36\" rx=\"13\" ry=\"15.5\" fill=\"#f1c9a5\"/><path fill=\"#3b2417\" d=\"M26 34c0-12 6-18 14-18s14 6 14 18c-4-2-6-6-7-9-5 4-14 5-21 9z\"/><path fill=\"#2f6f8f\" d=\"M12 80c1-14 11-22 21-23 3 4 11 4 14 0 10 1 20 9 21 23z\"/></svg>")}`;
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
		className: "w-full max-w-sm overflow-clip text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "relative isolate h-32",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					"aria-hidden": true,
					className: "absolute inset-0 -z-10 overflow-hidden bg-[#7cc6fe]",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute top-4 right-12 size-16 rounded-full bg-[#ffd60a]" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 16,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute -bottom-52 -left-24 size-80 rounded-full bg-[#0a7d55]" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 17,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute -right-20 -bottom-60 size-80 rounded-full bg-[#ff6b3d]" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 18,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 15,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
					size: "2xl",
					variant: "glass",
					name: "Ana Beridze",
					src: portrait,
					status: "online",
					className: "absolute -bottom-8 left-1/2 -translate-x-1/2"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 20,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 14,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "mt-11 text-[17px] leading-6 font-semibold",
				children: "Ana Beridze"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 22,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "mb-6 text-sm leading-5 opacity-70",
				children: "Guide, north coast"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 23,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 13,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
