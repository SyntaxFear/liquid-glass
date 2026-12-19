import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as GlassInput } from "./glass-input-DF8dWODo.js";
import { a as GlassFieldLabel, n as GlassFieldError, t as GlassField } from "./glass-field-BgcIQb0E.js";
import { t as GlassCardInput } from "./glass-card-input-BP352xCo.js";
import { i as GlassFormSubmit, n as GlassFormMessage, t as GlassForm } from "./glass-form-BUIfpKNO.js";
//#region src/docs/demos/glass-card-input-form.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-card-input-form.tsx";
function Demo() {
	const [card, setCard] = (0, import_react.useState)({
		number: "5555555555554444",
		expiry: "01/24",
		cvc: "321"
	});
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassForm, {
		className: "min-h-[21rem] max-w-80",
		onSubmit: () => new Promise((done) => setTimeout(done, 900)),
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassField, {
				name: "holder",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldLabel, { children: "Name on the card" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 16,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInput, {
						required: true,
						autoComplete: "cc-name",
						defaultValue: "Hollis Reed",
						className: "w-full"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 17,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldError, {
						match: "valueMissing",
						children: "Enter the name on the card."
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 18,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 15,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassField, {
				name: "card",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldLabel, { children: "Card" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 21,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCardInput, {
						required: true,
						value: card,
						onValueChange: setCard,
						brands: ["visa", "mastercard"],
						className: "w-full"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 22,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldError, {
						match: "valueMissing",
						children: "Enter your card."
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 23,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldError, { match: "customError" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 24,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 20,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex items-center gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFormMessage, {
					sent: "Paid. Thank you.",
					className: "ps-4"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 27,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFormSubmit, {
					pendingLabel: "Paying",
					successLabel: "Paid",
					className: "ms-auto",
					children: "Pay $24"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 28,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 26,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 14,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
