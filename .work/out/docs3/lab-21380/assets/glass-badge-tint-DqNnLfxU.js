import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassBadge } from "./glass-badge-WmGnLJfy.js";
//#region src/docs/demos/glass-badge-tint.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-badge-tint.tsx";
var bands = [
	"bg-[#0a84ff]",
	"bg-[#ff375f]",
	"bg-[#ffd60a]",
	"bg-[#30d158]"
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate w-full max-w-sm overflow-hidden rounded-[32px] p-7 pt-36",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: "absolute inset-0 -z-10 flex",
				children: bands.map((band) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `flex-1 ${band}` }, band, false, {
					fileName: _jsxFileName,
					lineNumber: 12,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 10,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "text-2xl font-semibold tracking-tight text-white",
				children: "Colour Fields"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 15,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "mt-1 text-[15px] text-white/80",
				children: "Tonight, 21:00 · Hall B"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 16,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBadge, {
				className: "absolute top-5 left-5 w-24 bg-black text-white",
				tint: .35,
				speed: .25,
				dotColor: "#ffd60a",
				children: "Sold out"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 17,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 9,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
