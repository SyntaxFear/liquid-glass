import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassEmojiPanel } from "./glass-emoji-picker-BMbqTVvB.js";
//#region src/docs/demos/glass-emoji-picker-panel.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-emoji-picker-panel.tsx";
function Demo() {
	const [taken, setTaken] = (0, import_react.useState)([]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full flex-col items-center gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("output", {
			className: "h-8 text-2xl leading-8 text-neutral-900 dark:text-white",
			children: taken.length ? taken.slice(-8).join(" ") : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "text-sm text-neutral-600 dark:text-neutral-400",
				children: "Nothing taken yet"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 10,
				columnNumber: 127
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 10,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmojiPanel, { onEmojiSelect: (emoji) => setTaken((before) => [...before, emoji]) }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 11,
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
