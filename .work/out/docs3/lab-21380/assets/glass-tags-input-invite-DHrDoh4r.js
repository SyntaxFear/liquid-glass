import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { a as GlassFieldLabel, i as GlassFieldHint, n as GlassFieldError, t as GlassField } from "./glass-field-BgcIQb0E.js";
import { i as GlassFormSubmit, n as GlassFormMessage, t as GlassForm } from "./glass-form-BUIfpKNO.js";
import { t as GlassTagsInput } from "./glass-tags-input-1fqGHoXk.js";
//#region src/docs/demos/glass-tags-input-invite.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-tags-input-invite.tsx";
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassForm, {
		className: "min-h-[20rem] max-w-80",
		onSubmit: () => new Promise((done) => setTimeout(done, 900)),
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassField, {
			name: "guests",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldLabel, { children: "Guests" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 11,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTagsInput, {
					inputMode: "email",
					required: true,
					max: 5,
					validate: (tag) => /^\S+@\S+\.\S+$/.test(tag) ? void 0 : "That is not an address.",
					defaultValue: ["mina@example.com", "tomas@example.com"],
					placeholder: "Email addresses",
					className: "w-full"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 12,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldHint, { children: "They get the plan of the trip." }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 21,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldError, {
					match: "valueMissing",
					children: "Invite somebody."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 22,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldError, {
					match: "customError",
					children: "Enter a whole address, five at most."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 23,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 10,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex items-center gap-4",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFormMessage, {
				sent: "They are invited.",
				className: "ps-4"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 26,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFormSubmit, {
				pendingLabel: "Inviting",
				successLabel: "Invited",
				className: "ms-auto",
				children: "Invite"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 27,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 25,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 9,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
