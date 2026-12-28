import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as RangeSlider } from "./RangeSlider-BmpX-nUk.js";
//#region src/docs/demos/range-slider.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/range-slider.tsx";
function Demo() {
	const [brightness, setBrightness] = (0, import_react.useState)(40);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "w-full max-w-sm",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(RangeSlider, {
			label: "Brightness",
			value: brightness,
			onChange: setBrightness,
			startIcon: "moon",
			endIcon: "sun"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 9,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 8,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
