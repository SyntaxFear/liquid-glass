import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassPromptInput } from "./glass-prompt-input-C4xORxYu.js";
//#region src/docs/demos/glass-prompt-input-suggestions.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-prompt-input-suggestions.tsx";
var suggestions = [
	{
		label: "Three days in Svaneti",
		text: "Plan three days in Svaneti for two people who like to walk, but not all day."
	},
	{
		label: "What to pack for October",
		text: "What should I pack for the mountains in October?"
	},
	{
		label: "Dinner for eight",
		text: "Find a place in Tbilisi with a table for eight on Friday at "
	}
];
function Demo() {
	const [asked, setAsked] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-[20rem] w-full max-w-xl flex-col items-start justify-center gap-5 text-neutral-900 dark:text-white",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
			className: "px-1 text-[22px] leading-7 font-semibold text-balance",
			children: asked ? "And after that?" : "Good evening, Yuki. Where to?"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 17,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPromptInput, {
			placeholder: "Ask about your trip",
			suggestions,
			onSend: ({ text }) => setAsked(text)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 18,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 16,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
