import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { n as GlassInput } from "./glass-input-DF8dWODo.js";
import { a as GlassFieldLabel, i as GlassFieldHint, n as GlassFieldError, o as GlassFieldRow, t as GlassField } from "./glass-field-BgcIQb0E.js";
//#region src/docs/demos/glass-field-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-field-basic.tsx";
var COLS = 13;
var ROWS = 7;
/** 1 around the middle of the grid, falling to 0 at its edge. */
var fade = (col, row) => {
	const distance = Math.hypot((col - 6) / (COLS / 2), (row - 3) / (ROWS / 2));
	return Math.min(1, Math.max(0, (1 - distance) / .45));
};
function Demo() {
	const [saved, setSaved] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate flex min-h-[26rem] w-full max-w-xl items-center justify-center",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"aria-hidden": true,
			className: "absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]",
			children: Array.from({ length: 91 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "relative size-10",
				style: { opacity: fade(i % COLS, Math.floor(i / COLS)) },
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 28,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 29,
					columnNumber: 13
				}, this)]
			}, i, true, {
				fileName: _jsxFileName,
				lineNumber: 27,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 25,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
			className: "flex w-full max-w-lg flex-col gap-5",
			onInput: () => setSaved(false),
			onSubmit: (event) => {
				event.preventDefault();
				setSaved(true);
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldRow, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassField, {
					name: "first",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldLabel, { children: "First name" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 43,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInput, {
							required: true,
							autoComplete: "given-name",
							clearable: false,
							className: "w-full"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 44,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldError, {
							match: "valueMissing",
							children: "Enter your first name."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 45,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 42,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassField, {
					name: "middle",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldLabel, {
						optional: "Optional",
						children: "Middle name"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 48,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInput, {
						autoComplete: "additional-name",
						clearable: false,
						className: "w-full"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 49,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 47,
					columnNumber: 11
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 41,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassField, {
					name: "email",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldLabel, { children: "Email" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 53,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInput, {
							type: "email",
							required: true,
							autoComplete: "email",
							placeholder: "you@example.com",
							className: "w-full",
							clearLabel: "Clear email"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 54,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldHint, { children: "The boarding pass goes here." }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 55,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldError, {
							match: "valueMissing",
							children: "Enter your email address."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 56,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldError, {
							match: "typeMismatch",
							children: "Enter a whole email address."
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 57,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 52,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
					type: "submit",
					material: "tinted",
					className: "self-end bg-[#0088ff] text-white dark:bg-[#0091ff]",
					children: saved ? "Saved" : "Continue"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 59,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 33,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 24,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
