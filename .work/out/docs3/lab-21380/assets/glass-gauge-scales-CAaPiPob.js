import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as GlassGauge } from "./glass-gauge-B3UhcwJt.js";
//#region src/docs/demos/glass-gauge-scales.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-gauge-scales.tsx";
function Demo() {
	const [oven, setOven] = (0, import_react.useState)(120);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex flex-col items-center gap-8",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex flex-wrap justify-center gap-x-8 gap-y-6",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassGauge, {
					label: "Outside",
					min: -20,
					max: 40,
					value: -6,
					format: {
						style: "unit",
						unit: "celsius"
					},
					color: "#34c759",
					showRange: true
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 14,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassGauge, {
					label: "Oven",
					min: 50,
					max: 250,
					value: oven,
					target: 200,
					format: (value) => `${value}°`,
					color: "#ff8d28",
					showRange: true
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 15,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassGauge, {
					label: "Tank",
					max: 60,
					value: 38,
					format: {
						style: "unit",
						unit: "liter"
					},
					showRange: true
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 16,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 13,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			onClick: () => setOven(oven >= 200 ? 50 : oven + 40),
			children: oven >= 200 ? "Let it cool" : "Heat"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 18,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 12,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
