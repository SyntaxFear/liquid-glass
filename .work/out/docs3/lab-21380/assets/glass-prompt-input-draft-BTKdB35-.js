import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassPromptInput } from "./glass-prompt-input-C4xORxYu.js";
import { o as GlassTabs } from "./glass-tabs-D7UXpsOF.js";
//#region src/docs/demos/glass-prompt-input-draft.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-prompt-input-draft.tsx";
var talks = [
	"Kazbek",
	"Budget",
	"Kofi"
];
function Demo() {
	const [talk, setTalk] = (0, import_react.useState)("Kazbek");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-[16rem] w-full max-w-md flex-col items-center justify-end gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTabs, {
			"aria-label": "Conversation",
			options: talks.map((name) => ({
				value: name,
				label: name
			})),
			value: talk,
			onValueChange: setTalk
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 14,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPromptInput, {
			placeholder: `Write in ${talk}`,
			storageKey: `liquid-glass-draft:${talk}`
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 15,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 13,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
