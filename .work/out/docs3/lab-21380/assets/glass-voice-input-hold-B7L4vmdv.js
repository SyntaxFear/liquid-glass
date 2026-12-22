import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassVoiceInput } from "./glass-voice-input-DPDdi-g9.js";
//#region src/docs/demos/glass-voice-input-hold.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-voice-input-hold.tsx";
function Demo() {
	const [said, setSaid] = (0, import_react.useState)("Hold to talk");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex h-44 w-72 max-w-full flex-col items-center justify-center gap-5",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassVoiceInput, {
			mode: "hold",
			size: "lg",
			maxDuration: 60,
			onSend: ({ duration }) => setSaid(`Sent, ${Math.max(1, Math.round(duration))} s`),
			onCancel: () => setSaid("Thrown away")
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 11,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
			className: "text-sm text-neutral-600 dark:text-neutral-400",
			children: said
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 12,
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
