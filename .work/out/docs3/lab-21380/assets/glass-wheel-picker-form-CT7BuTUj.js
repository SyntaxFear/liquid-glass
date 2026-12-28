import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { a as GlassFieldLabel, n as GlassFieldError, t as GlassField } from "./glass-field-BgcIQb0E.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { n as GlassWheelPicker } from "./glass-wheel-picker-CE4TkCgM.js";
//#region src/docs/demos/glass-wheel-picker-form.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-wheel-picker-form.tsx";
var sizes = [
	"Extra small",
	"Small",
	"Medium",
	"Large",
	"Extra large"
];
function Demo() {
	const [sent, setSent] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
		className: "w-full max-w-72",
		onSubmit: (event) => {
			event.preventDefault();
			setSent(String(new FormData(event.currentTarget).get("size")));
		},
		onReset: () => setSent(""),
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
			className: "flex flex-col gap-4 p-5",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassField, {
				name: "size",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldLabel, { children: "Shirt size" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 26,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassWheelPicker, {
						options: sizes,
						defaultValue: null,
						required: true,
						className: "w-full"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 27,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldError, {
						match: "valueMissing",
						children: "Choose a size."
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 28,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 25,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
				type: "submit",
				className: "w-full",
				children: sent ? `Saved: ${sent}` : "Save"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 30,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 24,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 16,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
