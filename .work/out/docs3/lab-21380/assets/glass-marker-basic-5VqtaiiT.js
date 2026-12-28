import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as GlassMarker, r as GlassMarkerAction } from "./glass-marker-DSKW7aV5.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
import { t as GlassMessage } from "./glass-message-BI6AT6g6.js";
//#region src/docs/demos/glass-marker-basic.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-marker-basic.tsx";
var lena = {
	name: "Lena Fischer",
	avatar: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
		name: "Lena Fischer",
		"aria-hidden": true
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 5,
		columnNumber: 46
	}, void 0)
};
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "w-full max-w-md",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessage, {
				...lena,
				time: "21:12",
				children: "The room by the harbour is free again"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 12,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMarker, { children: "Today" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 15,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessage, {
				from: "me",
				time: "8:05",
				status: "read",
				children: "Take it, please."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 16,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMarker, {
				variant: "plain",
				action: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMarkerAction, { children: "Say hello" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 19,
					columnNumber: 44
				}, this),
				children: "Aylin joined the trip"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 19,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMarker, {
				tone: "blue",
				children: "2 new messages"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 22,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessage, {
				...lena,
				children: "It is ours until Sunday."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 23,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessage, {
				...lena,
				time: "8:20",
				children: "Breakfast is in it"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 24,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 11,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
