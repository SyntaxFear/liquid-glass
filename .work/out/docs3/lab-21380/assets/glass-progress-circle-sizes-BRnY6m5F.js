import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { i as GlassProgressCircle } from "./glass-progress-circle-DoHthBFM.js";
//#region src/docs/demos/glass-progress-circle-sizes.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-progress-circle-sizes.tsx";
var maps = [
	{
		name: "Svaneti",
		size: "148 MB",
		got: 100
	},
	{
		name: "Kazbegi",
		size: "92 MB",
		got: 71
	},
	{
		name: "Lagodekhi",
		size: "64 MB",
		got: 18
	},
	{
		name: "Tusheti",
		size: "120 MB",
		got: null
	}
];
var steps = [
	"Bag",
	"Tent",
	"Stove",
	"Food",
	"Map"
];
function Demo() {
	const [packed, setPacked] = (0, import_react.useState)(2);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-xs flex-col gap-8",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
			className: "text-sm text-neutral-900 dark:text-white",
			children: maps.map(({ name, size, got }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
				className: "flex h-12 items-center gap-3 border-b border-current/15 last:border-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "flex-1 font-medium",
						children: name
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 24,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "text-neutral-600 tabular-nums dark:text-neutral-400",
						children: size
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 25,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassProgressCircle, {
						size: "xs",
						celebrate: true,
						value: got ?? 0,
						indeterminate: got === null,
						"aria-label": `Map of ${name}`
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 26,
						columnNumber: 13
					}, this)
				]
			}, name, true, {
				fileName: _jsxFileName,
				lineNumber: 23,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 21,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex items-center gap-4",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassProgressCircle, {
					value: packed,
					max: steps.length,
					segments: steps.length,
					celebrate: true,
					format: (value) => `${value}/${steps.length}`,
					"aria-label": "Packed"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 31,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "flex-1 text-sm",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "block font-medium text-neutral-900 dark:text-white",
						children: packed === steps.length ? "All packed" : steps[packed]
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 33,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "text-neutral-600 dark:text-neutral-400",
						children: packed === steps.length ? "See you at the trailhead" : `${packed} of ${steps.length} packed`
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 34,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 32,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
					size: "sm",
					onClick: () => setPacked(packed === steps.length ? 0 : packed + 1),
					children: packed === steps.length ? "Unpack" : "Next"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 36,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 30,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 20,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
