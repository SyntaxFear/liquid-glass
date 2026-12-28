import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as PlusIcon } from "./PlusIcon-DXMY4SYa.js";
import { t as GlassActionButton } from "./glass-action-button-RQO8gAzq.js";
//#region src/docs/demos/glass-action-button-reset.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-action-button-reset.tsx";
var wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex flex-wrap items-center justify-center gap-x-8 gap-y-5",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassActionButton, {
			size: "lg",
			material: "tinted",
			className: "bg-blue-600 text-white",
			icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: PlusIcon }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 18,
				columnNumber: 15
			}, this),
			pendingLabel: "Adding",
			successLabel: "Added",
			resetAfter: 2400,
			onAction: () => wait(900),
			children: "Add to cart"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 14,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassActionButton, {
			size: "lg",
			material: "tinted",
			className: "bg-rose-600 text-white",
			pendingLabel: "Sending",
			errorLabel: "Not sent, retry",
			onAction: () => wait(900).then(() => Promise.reject(/* @__PURE__ */ new Error("Offline"))),
			onActionError: (error) => console.warn(error),
			children: "Send (fails)"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 26,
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
