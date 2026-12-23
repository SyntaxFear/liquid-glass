import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { G as TONE, g as Glyph } from "./glass-parts-DyUxHPok.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { n as GlassSpinner } from "./glass-spinner-CrhSBxxL.js";
//#region src/docs/demos/glass-spinner-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-spinner-basic.tsx";
var files = [
	"Contract, signed.pdf",
	"Kazbegi, day 3.jpg",
	"Budget 2027.numbers"
];
function Demo() {
	const [sent, setSent] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (sent === files.length) return;
		const id = setTimeout(() => setSent(sent + 1), sent ? 1400 : 2600);
		return () => clearTimeout(id);
	}, [sent]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-xs flex-col items-center gap-7",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
			className: "w-full px-4 text-sm font-medium",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", { children: files.map((name, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
				className: "flex h-11 items-center justify-between gap-4 border-b border-current/15 last:border-0",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "truncate",
					children: name
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 25,
					columnNumber: 15
				}, this), i < sent ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: TONE.green.text,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
						name: "check",
						className: "size-5"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 28,
						columnNumber: 19
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "sr-only",
						children: "Sent"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 29,
						columnNumber: 19
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 27,
					columnNumber: 17
				}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSpinner, {
					label: `Sending ${name}`,
					className: "opacity-70"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 32,
					columnNumber: 17
				}, this)]
			}, name, true, {
				fileName: _jsxFileName,
				lineNumber: 24,
				columnNumber: 13
			}, this)) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 22,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 21,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			size: "sm",
			onClick: () => setSent(0),
			children: "Send again"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 38,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 20,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
