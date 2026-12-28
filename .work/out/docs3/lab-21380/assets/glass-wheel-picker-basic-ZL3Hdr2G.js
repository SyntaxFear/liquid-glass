import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { n as GlassWheelPicker, t as GlassWheel } from "./glass-wheel-picker-CE4TkCgM.js";
//#region src/docs/demos/glass-wheel-picker-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-wheel-picker-basic.tsx";
var hours = Array.from({ length: 24 }, (_, i) => i);
var minutes = Array.from({ length: 12 }, (_, i) => i * 5);
var presets = [
	{
		name: "Eggs",
		hour: 0,
		minute: 10
	},
	{
		name: "Bread",
		hour: 0,
		minute: 45
	},
	{
		name: "Roast",
		hour: 2,
		minute: 30
	}
];
function Demo() {
	const [hour, setHour] = (0, import_react.useState)(0);
	const [minute, setMinute] = (0, import_react.useState)(45);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex h-[24rem] w-full max-w-xl flex-col items-center justify-center gap-5",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassWheelPicker, {
			"aria-label": "Cook for",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassWheel, {
				"aria-label": "Hours",
				unit: "h",
				options: hours,
				value: hour,
				onValueChange: setHour
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 23,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassWheel, {
				"aria-label": "Minutes",
				unit: "min",
				loop: true,
				options: minutes,
				value: minute,
				onValueChange: setMinute
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 24,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 22,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex flex-wrap justify-center gap-2",
			children: presets.map(({ name, ...to }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
				size: "sm",
				surface: "liquid",
				onClick: () => {
					setHour(to.hour);
					setMinute(to.minute);
				},
				children: name
			}, name, false, {
				fileName: _jsxFileName,
				lineNumber: 28,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 26,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 21,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
