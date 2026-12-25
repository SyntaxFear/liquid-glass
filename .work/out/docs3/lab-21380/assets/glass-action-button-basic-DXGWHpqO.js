import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as RotateCcwIcon } from "./RotateCcwIcon-D5_O5ACG.js";
import { t as GlassActionButton } from "./glass-action-button-RQO8gAzq.js";
//#region src/docs/demos/glass-action-button-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-action-button-basic.tsx";
var wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
var BLUE = [
	"#0b3fb8",
	"#0a6cff",
	"#5aa9ff",
	"#d6e9ff"
];
function Demo() {
	const [run, setRun] = (0, import_react.useState)(0);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex flex-col items-center gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassActionButton, {
			resetKey: run,
			size: "lg",
			material: "tinted",
			className: "bg-[#0a6cff] text-white",
			pendingLabel: "Deploying",
			successLabel: "Deployed",
			onAction: () => wait(1400),
			sweep: {
				from: "center",
				colors: BLUE
			},
			children: "Deploy to production"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 23,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
			type: "button",
			onClick: () => setRun((n) => n + 1),
			className: "flex cursor-pointer items-center gap-1.5 text-sm text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, {
				icon: RotateCcwIcon,
				className: "size-3.5"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 40,
				columnNumber: 9
			}, this), "Start over"]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 35,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 22,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
