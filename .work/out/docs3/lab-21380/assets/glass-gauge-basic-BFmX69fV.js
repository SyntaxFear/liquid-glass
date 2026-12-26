import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as GlassToggleGroupItem, t as GlassToggleGroup } from "./glass-toggle-group-Dv7ZRSdp.js";
import { t as GlassGauge } from "./glass-gauge-B3UhcwJt.js";
//#region src/docs/demos/glass-gauge-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-gauge-basic.tsx";
var work = {
	idle: 12,
	export: 71,
	render: 94
};
function Demo() {
	const [doing, setDoing] = (0, import_react.useState)("export");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex flex-col items-center gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassGauge, {
			size: "lg",
			label: "Processor",
			value: work[doing],
			format: (value) => `${value}%`,
			showRange: true,
			zones: [
				{
					from: 0,
					label: "Normal",
					tone: "green"
				},
				{
					from: 60,
					label: "Busy",
					tone: "orange"
				},
				{
					from: 85,
					label: "Too much",
					tone: "red"
				}
			]
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 15,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToggleGroup, {
			deselectable: false,
			"aria-label": "What it does",
			value: doing,
			onValueChange: (next) => next && setDoing(next),
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToggleGroupItem, {
					value: "idle",
					children: "Idle"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 28,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToggleGroupItem, {
					value: "export",
					children: "Export"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 29,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToggleGroupItem, {
					value: "render",
					children: "Render"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 30,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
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
