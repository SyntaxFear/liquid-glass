import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { a as GlassFieldLabel, i as GlassFieldHint, n as GlassFieldError, t as GlassField } from "./glass-field-BgcIQb0E.js";
import { i as GlassFormSubmit, n as GlassFormMessage, t as GlassForm } from "./glass-form-BUIfpKNO.js";
import { t as GlassPhoneInput } from "./glass-phone-input-ZR3EJKNO.js";
//#region src/docs/demos/glass-phone-input-form.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-phone-input-form.tsx";
function Demo() {
	const [phone, setPhone] = (0, import_react.useState)("+99555512345");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassForm, {
		className: "min-h-[20rem] max-w-80",
		onSubmit: () => new Promise((done) => setTimeout(done, 900)),
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassField, {
			name: "guide",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldLabel, { children: "Phone of the guide" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 14,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPhoneInput, {
					required: true,
					value: phone,
					onValueChange: setPhone,
					defaultCountry: "GE",
					countries: [
						"AM",
						"AZ",
						"GE",
						"TR"
					],
					className: "w-full"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 15,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldHint, {
					className: "tabular-nums",
					children: phone || "No number yet"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 16,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldError, {
					match: "valueMissing",
					children: "Enter a phone number."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 17,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldError, {
					match: "customError",
					children: "That number is not complete."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 18,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 13,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex items-center gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFormMessage, {
				sent: "The guide will be called.",
				className: "ps-4"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 21,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFormSubmit, {
				pendingLabel: "Saving",
				successLabel: "Saved",
				className: "ms-auto",
				children: "Save"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 22,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 20,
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
