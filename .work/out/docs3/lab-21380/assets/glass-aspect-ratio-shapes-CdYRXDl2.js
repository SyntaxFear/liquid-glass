import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassAspectRatio } from "./glass-aspect-ratio-DetnJdZi.js";
//#region src/docs/demos/glass-aspect-ratio-shapes.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-aspect-ratio-shapes.tsx";
/** A flat picture where you would have a photo: a lighthouse, at the right of a wide one. */
var coast = `data:image/svg+xml,${encodeURIComponent("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1800\" height=\"1200\" viewBox=\"0 0 180 120\"><path fill=\"#f7c59f\" d=\"M0 0h180v120H0z\"/><path fill=\"#fbe0c3\" d=\"M0 44h180v30H0z\"/><path fill=\"#2f6f8f\" d=\"M0 80h180v40H0z\"/><path fill=\"#4487a5\" d=\"M0 87h180v3H0zm0 12h180v3H0z\"/><path fill=\"#fdf6ea\" d=\"M30 58v24h16c-1-11-7-20-16-24zm-3 6v18H17c1-8 5-15 10-18z\"/><path fill=\"#8a2f38\" d=\"M14 84h36c-2 5-6 7-10 7H22c-4 0-7-3-8-7z\"/><path fill=\"#4b3b47\" d=\"M100 120c2-20 12-32 30-32s30 14 34 32z\"/><path fill=\"#fff\" d=\"M123 32h14l6 58h-26z\"/><path fill=\"#c8402f\" d=\"M121.700 46h16.600l1.300 13h-19.200zM119 72h22l1.400 14h-24.800z\"/><path fill=\"#2b2b33\" d=\"M120 28h20v5h-20z\"/><path fill=\"#fff4d2\" d=\"M125 18h10v10h-10z\"/><path fill=\"#c8402f\" d=\"m123 18 7-8 7 8z\"/></svg>")}`;
var shapes = [
	{
		ratio: 1,
		position: "78% 50%",
		says: "1, at 78%"
	},
	{
		ratio: "4 / 5",
		position: "0% 50%",
		says: "4 / 5, at 0%"
	},
	{
		ratio: 1,
		fit: "contain",
		says: "1, contain"
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
		className: "grid w-full max-w-xl grid-cols-3 items-start gap-3 text-[13px] leading-[18px] sm:gap-5",
		children: shapes.map(({ says, ...frame }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAspectRatio, {
			...frame,
			className: "rounded-2xl",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
				src: coast,
				alt: "A lighthouse on a rock, and a boat"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 23,
				columnNumber: 13
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 22,
			columnNumber: 11
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
			className: "mt-2 px-1 text-neutral-600 dark:text-neutral-400",
			children: says
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 25,
			columnNumber: 11
		}, this)] }, says, true, {
			fileName: _jsxFileName,
			lineNumber: 21,
			columnNumber: 9
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 19,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
