import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as GlassInput } from "./glass-input-DF8dWODo.js";
import { t as GlassMessage } from "./glass-message-BI6AT6g6.js";
import { t as GlassAudioPlayer } from "./glass-audio-player-CxRm_Ugg.js";
import { t as GlassVoiceInput } from "./glass-voice-input-DPDdi-g9.js";
//#region src/docs/demos/glass-voice-input-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-voice-input-basic.tsx";
function Demo() {
	const [notes, setNotes] = (0, import_react.useState)([]);
	const [speaking, setSpeaking] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-[15rem] w-88 max-w-full flex-col justify-end gap-2",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessage, { children: "Which way is it from the station?" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 18,
				columnNumber: 7
			}, this),
			notes.map(({ id, url, duration }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAudioPlayer, {
				src: url,
				duration,
				label: "Your voice message",
				tone: "current",
				className: "w-72 self-end rounded-[28px] rounded-ee-[6px] bg-[#1e6ef4] text-white"
			}, id, false, {
				fileName: _jsxFileName,
				lineNumber: 20,
				columnNumber: 9
			}, this)),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "mt-2 flex items-center justify-end gap-2",
				children: [!speaking && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInput, {
					"aria-label": "Message",
					placeholder: "Message",
					className: "min-w-0 flex-1"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 23,
					columnNumber: 23
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassVoiceInput, {
					className: "w-full",
					onOpenChange: setSpeaking,
					onSend: ({ blob, duration }) => setNotes((before) => [...before.slice(-1), {
						id: Date.now(),
						url: URL.createObjectURL(blob),
						duration
					}])
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 24,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 22,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 17,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
