import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { r as createInputController } from "./text-control-BBSaZtON.js";
import { t as GlassMessage } from "./glass-message-BI6AT6g6.js";
import { t as GlassTextarea } from "./glass-textarea-CYFx3dBa.js";
//#region src/docs/demos/glass-textarea-message.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-textarea-message.tsx";
function Demo() {
	const [field] = (0, import_react.useState)(createInputController);
	const [messages, setMessages] = (0, import_react.useState)(["Are we still on for Friday?"]);
	const send = (value) => {
		if (!value.trim()) return;
		setMessages((before) => [...before, value.trim()].slice(-3));
		field.clear();
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-[18rem] w-80 max-w-full flex-col justify-end gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"aria-live": "polite",
			children: messages.map((message, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessage, {
				from: "me",
				children: message
			}, `${i}-${message}`, false, {
				fileName: _jsxFileName,
				lineNumber: 20,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 18,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTextarea, {
			controller: field,
			rows: 1,
			maxRows: 5,
			submitShortcut: "enter",
			onSubmit: send,
			"aria-label": "Message",
			placeholder: "Message",
			className: "w-full"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 25,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 17,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
