import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { t as GlassRating } from "./glass-rating-BOjB8aoy.js";
//#region src/docs/demos/glass-rating-shown.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-rating-shown.tsx";
var hotels = [
	{
		name: "Hotel Aurora",
		place: "By the old harbour",
		stars: 4.3,
		count: 128
	},
	{
		name: "The Linden",
		place: "Two streets from the station",
		stars: 3.8,
		count: 2041
	},
	{
		name: "Casa Mirto",
		place: "Up on the hill",
		stars: 4.9,
		count: 36
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
		className: "w-full max-w-md px-5",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
			className: "divide-y divide-current/15",
			children: hotels.map(({ name, place, stars, count }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
				className: "flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5 py-4",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "flex flex-col",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "text-[15px] font-medium",
						children: name
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 19,
						columnNumber: 15
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "text-[13px] opacity-70",
						children: place
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 20,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 18,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassRating, {
					readOnly: true,
					size: "sm",
					value: stars,
					count
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 22,
					columnNumber: 13
				}, this)]
			}, name, true, {
				fileName: _jsxFileName,
				lineNumber: 17,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 15,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 14,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
