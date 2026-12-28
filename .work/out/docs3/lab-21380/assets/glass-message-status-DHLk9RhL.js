import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassMessage } from "./glass-message-BI6AT6g6.js";
//#region src/docs/demos/glass-message-status.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-message-status.tsx";
var sent = [
	{
		id: 1,
		text: "Landed. The bags took an hour.",
		status: "read",
		time: "18:20"
	},
	{
		id: 2,
		text: "I am in the taxi now",
		status: "sent",
		time: "18:34"
	},
	{
		id: 3,
		text: "Is the key still under the blue pot?",
		status: "failed"
	}
];
function Demo() {
	const [messages, setMessages] = (0, import_react.useState)(sent);
	const timers = (0, import_react.useRef)([]);
	(0, import_react.useEffect)(() => () => timers.current.forEach(clearTimeout), []);
	const send = (id) => {
		const set = (status, time) => setMessages((all) => all.map((one) => one.id === id ? {
			...one,
			status,
			time
		} : one));
		set("sending");
		timers.current = [window.setTimeout(set, 1200, "sent", "18:41"), window.setTimeout(set, 2800, "read", "18:42")];
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "w-full max-w-sm",
		children: messages.map(({ id, text, ...message }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessage, {
			from: "me",
			...message,
			onRetry: () => send(id),
			children: text
		}, id, false, {
			fileName: _jsxFileName,
			lineNumber: 25,
			columnNumber: 9
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 23,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
