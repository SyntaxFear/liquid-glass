import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { n as GlassBreadcrumbItem, t as GlassBreadcrumb } from "./glass-breadcrumb-Cfy1iTtB.js";
import { t as RangeSlider } from "./RangeSlider-BmpX-nUk.js";
//#region src/docs/demos/glass-breadcrumb-fold.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-breadcrumb-fold.tsx";
var levels = [
	"Home",
	"Clients",
	"Studio Amara",
	"Photos"
];
function Demo() {
	const [width, setWidth] = (0, import_react.useState)(92);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full min-h-[13rem] max-w-lg flex-col items-center justify-center gap-8",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
			className: "flex flex-col gap-1 p-4",
			style: { width: `${width}%` },
			children: [void 0, 3].map((most) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBreadcrumb, {
				"aria-label": most ? "At most three" : "As many as fit",
				maxItems: most,
				children: [levels.map((name) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBreadcrumbItem, {
					href: `#${name.toLowerCase().replace(/ /g, "-")}`,
					children: name
				}, name, false, {
					fileName: _jsxFileName,
					lineNumber: 19,
					columnNumber: 15
				}, this)), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBreadcrumbItem, { children: "Cover" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 23,
					columnNumber: 13
				}, this)]
			}, most ?? "all", true, {
				fileName: _jsxFileName,
				lineNumber: 17,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 15,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "w-full max-w-64",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(RangeSlider, {
				label: "Width",
				showValue: false,
				min: 45,
				max: 100,
				value: width,
				onChange: setWidth
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 28,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 27,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 14,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
