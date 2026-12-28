import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassSlideToConfirm } from "./glass-slide-to-confirm-m6eQAUut.js";
//#region src/docs/demos/glass-slide-to-confirm-compact.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-slide-to-confirm-compact.tsx";
var wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSlideToConfirm, {
		className: "max-w-64",
		size: "xl",
		pendingLabel: "Sending",
		successLabel: "Sent",
		resetAfter: 2600,
		onConfirm: () => wait(1400),
		children: "Send"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 8,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
