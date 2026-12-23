import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { a as FieldLabel, t as Field } from "./field-uSuf9HCA.js";
import { l as followGlass } from "./glass-layer-Cyo_Ij7I.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as Mail01Icon } from "./Mail01Icon-gZU4HED7.js";
import { i as GlassInputError, n as GlassInput } from "./glass-input-DF8dWODo.js";
//#region src/docs/demos/glass-input-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-input-basic.tsx";
var COLS = 13;
var ROWS = 7;
/** 1 around the middle of the grid, falling to 0 at its edge. */
var fade = (col, row) => {
	const distance = Math.hypot((col - 6) / (COLS / 2), (row - 3) / (ROWS / 2));
	return Math.min(1, Math.max(0, (1 - distance) / .45));
};
var Grid = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
	"aria-hidden": true,
	className: "absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]",
	children: Array.from({ length: 91 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "relative size-10",
		style: { opacity: fade(i % COLS, Math.floor(i / COLS)) },
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 33,
			columnNumber: 9
		}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 34,
			columnNumber: 9
		}, void 0)]
	}, i, true, {
		fileName: _jsxFileName,
		lineNumber: 32,
		columnNumber: 7
	}, void 0))
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 30,
	columnNumber: 3
}, void 0);
function Demo() {
	const [subscribed, setSubscribed] = (0, import_react.useState)("");
	const [missing, setMissing] = (0, import_react.useState)(false);
	const [mismatch, setMismatch] = (0, import_react.useState)(false);
	const room = missing || mismatch;
	const slot = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		if (slot.current) followGlass(slot.current);
	}, [room]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "@container relative isolate flex h-[24rem] w-full max-w-xl items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
			className: "flex w-full max-w-md flex-col gap-2 @md:flex-row @md:items-center",
			onSubmit: (event) => {
				event.preventDefault();
				setSubscribed(String(new FormData(event.currentTarget).get("email")));
			},
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "relative min-w-0 @md:flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Grid, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 63,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Field, {
					name: "email",
					className: "relative",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(FieldLabel, {
							className: "absolute bottom-full mb-2 px-4 text-sm font-medium text-neutral-900 dark:text-white",
							children: "Email"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 66,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInput, {
							size: "lg",
							type: "email",
							required: true,
							autoComplete: "email",
							placeholder: "you@example.com",
							clearable: false,
							start: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Mail01Icon }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 74,
								columnNumber: 22
							}, this),
							onValueChange: () => setSubscribed(""),
							className: "w-full"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 67,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "absolute inset-x-0 top-full mt-2",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputError, {
								match: "valueMissing",
								onShownChange: setMissing,
								children: "Enter your email address."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 79,
								columnNumber: 15
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputError, {
								match: "typeMismatch",
								onShownChange: setMismatch,
								children: "Enter a valid email address."
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 82,
								columnNumber: 15
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 78,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 65,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 62,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: slot,
				className: `@max-md:self-center transition-transform duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${room ? "@max-md:translate-y-11" : ""}`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
					type: "submit",
					size: "lg",
					material: "tinted",
					className: "bg-[#007AFF] text-white dark:bg-[#0A84FF]",
					children: subscribed ? "Subscribed" : "Subscribe"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 94,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 90,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 55,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 51,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
