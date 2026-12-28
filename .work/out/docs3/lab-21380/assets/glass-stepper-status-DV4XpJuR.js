import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassStepper } from "./glass-stepper-CzTz1l5L.js";
//#region src/docs/demos/glass-stepper-status.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-stepper-status.tsx";
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-lg flex-col gap-12",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStepper, {
			"aria-label": "Order 4118",
			value: "way",
			color: "#34a853",
			steps: [
				{
					value: "packed",
					label: "Packed",
					description: "Mon 9:12"
				},
				{
					value: "way",
					label: "On its way",
					description: "With Kwame"
				},
				{
					value: "home",
					label: "At the door",
					description: "Today by 6"
				}
			]
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 8,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStepper, {
			"aria-label": "Order 4121",
			size: "sm",
			value: "customs",
			steps: [
				{
					value: "packed",
					label: "Packed"
				},
				{
					value: "customs",
					label: "Customs",
					description: "A form is missing",
					error: true
				},
				{
					value: "way",
					label: "On its way"
				},
				{
					value: "home",
					label: "At the door"
				}
			]
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 18,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 7,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
