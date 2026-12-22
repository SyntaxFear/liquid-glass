import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as RadioGroup } from "./RadioGroup-XZu-XlG3.js";
//#region src/docs/demos/radio-group-row.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/radio-group-row.tsx";
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex flex-col gap-7",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(RadioGroup, {
			label: "Repeat",
			direction: "horizontal",
			color: "#34c759",
			value: "weekly",
			options: [
				{
					value: "daily",
					label: "Daily"
				},
				{
					value: "weekly",
					label: "Weekly"
				},
				{
					value: "monthly",
					label: "Monthly"
				}
			]
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 7,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(RadioGroup, {
			label: "Delivery",
			direction: "horizontal",
			color: "#ff9500",
			value: "standard",
			options: [
				{
					value: "standard",
					label: "Standard"
				},
				{
					value: "express",
					label: "Express"
				},
				{
					value: "pickup",
					label: "Pickup",
					disabled: true
				}
			]
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 18,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 6,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
