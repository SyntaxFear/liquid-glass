import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassTextarea } from "./glass-textarea-CYFx3dBa.js";
import { t as GlassVoiceInput } from "./glass-voice-input-DPDdi-g9.js";
//#region src/docs/demos/glass-voice-input-transcribe.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-voice-input-transcribe.tsx";
function Demo() {
	const [text, setText] = (0, import_react.useState)("");
	const before = (0, import_react.useRef)("");
	const add = (words) => setText([before.current, words].filter(Boolean).join(" "));
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-88 max-w-full flex-col items-end gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTextarea, {
			rows: 3,
			maxRows: 6,
			value: text,
			onValueChange: setText,
			"aria-label": "Note",
			placeholder: "Write a note, or say it",
			className: "w-full"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 15,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassVoiceInput, {
			transcribe: true,
			lang: "en-GB",
			labels: {
				record: "Dictate",
				send: "Done"
			},
			onOpenChange: (open) => open && (before.current = text),
			onTranscript: add,
			onSend: (recording) => recording.text && add(recording.text),
			onCancel: () => setText(before.current)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 16,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 14,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
