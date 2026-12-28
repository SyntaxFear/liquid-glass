import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassCardStack } from "./glass-card-stack-y_et1SPX.js";
//#region src/docs/demos/glass-card-stack-photos.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-card-stack-photos.tsx";
var views = [
	{
		place: "Kazbegi",
		sky: "bg-[#8ec5e8]",
		far: "bg-[#5b87a6]",
		near: "bg-[#2f5d46]"
	},
	{
		place: "Vashlovani",
		sky: "bg-[#f6d6a8]",
		far: "bg-[#d99a5b]",
		near: "bg-[#9c5a33]"
	},
	{
		place: "Batumi",
		sky: "bg-[#f2b5a7]",
		far: "bg-[#4d7ea8]",
		near: "bg-[#22405f]"
	},
	{
		place: "Mestia",
		sky: "bg-[#cfd8ea]",
		far: "bg-[#8794b8]",
		near: "bg-[#3d4a6b]"
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCardStack, {
		variant: "bare",
		loop: true,
		"aria-label": "Places",
		className: "h-88 max-w-60",
		children: views.map(({ place, sky, far, near }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("figure", {
			className: `relative size-full overflow-hidden rounded-[28px] ${sky}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `absolute top-[38%] left-[8%] size-[90%] rotate-45 rounded-[28px] ${far}` }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 17,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `absolute top-[62%] -left-[30%] size-full rotate-45 rounded-[28px] ${near}` }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 18,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("figcaption", {
					className: `absolute inset-x-0 bottom-0 px-5 pt-3 pb-5 text-[17px] leading-6 font-semibold text-white ${near}`,
					children: place
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 19,
					columnNumber: 11
				}, this)
			]
		}, place, true, {
			fileName: _jsxFileName,
			lineNumber: 16,
			columnNumber: 9
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 14,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
