import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassKnob } from "./glass-knob-dZk4N-Tp.js";
//#region src/docs/demos/glass-knob-marks.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-knob-marks.tsx";
var speeds = [
	"Off",
	"Low",
	"Mid",
	"High"
];
function Demo() {
	const [heat, setHeat] = (0, import_react.useState)(180);
	const [fan, setFan] = (0, import_react.useState)(1);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex flex-wrap items-start justify-center gap-x-12 gap-y-8",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassKnob, {
			size: "lg",
			label: "Oven",
			gesture: "around",
			min: 50,
			max: 250,
			step: 5,
			marks: [
				100,
				180,
				220
			],
			format: (value) => `${value}°`,
			color: "#ff8d28",
			value: heat,
			onValueChange: setHeat
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 15,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassKnob, {
			size: "lg",
			label: "Fan",
			gesture: "around",
			min: 0,
			max: 3,
			marks: [
				0,
				1,
				2,
				3
			],
			format: (value) => speeds[value],
			value: fan,
			onValueChange: setFan
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 16,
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
