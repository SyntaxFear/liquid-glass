import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassFileUpload } from "./glass-file-upload-zDR2Gc2g.js";
import { a as GlassFieldLabel, i as GlassFieldHint, n as GlassFieldError, t as GlassField } from "./glass-field-BgcIQb0E.js";
import { i as GlassFormSubmit, n as GlassFormMessage, t as GlassForm } from "./glass-form-BUIfpKNO.js";
//#region src/docs/demos/glass-file-upload-form.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-file-upload-form.tsx";
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassForm, {
		className: "max-w-96",
		onSubmit: async ({ papers }) => {
			await new Promise((done) => setTimeout(done, 400 * [papers].flat().length));
		},
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassField, {
			name: "papers",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldLabel, { children: "Papers for the guide" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 18,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFileUpload, {
					size: "sm",
					multiple: true,
					required: true,
					accept: ".pdf,image/*",
					maxFiles: 3,
					maxSize: 2e6,
					hint: "PDF or pictures, up to 2 MB",
					className: "w-full"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 19,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldHint, { children: "Passports, insurance, the booking: three at most." }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 20,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldError, {
					match: "valueMissing",
					children: "Add one paper at least."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 21,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 17,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex items-center gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFormMessage, {
				sent: "Sent. Kofi has them now.",
				className: "ps-4"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 24,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFormSubmit, {
				className: "ms-auto",
				children: "Send"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 25,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 23,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 10,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
