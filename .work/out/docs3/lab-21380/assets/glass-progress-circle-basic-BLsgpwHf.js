import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { i as GlassProgressCircle } from "./glass-progress-circle-DoHthBFM.js";
//#region src/docs/demos/glass-progress-circle-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-progress-circle-basic.tsx";
function Demo() {
	const [sent, setSent] = (0, import_react.useState)(64);
	(0, import_react.useEffect)(() => {
		if (sent === 100 || sent === 64) return;
		const id = setTimeout(() => setSent(sent === null ? 12 : Math.min(100, sent + 11 + Math.round(Math.random() * 22))), sent === null ? 2200 : 620);
		return () => clearTimeout(id);
	}, [sent]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex flex-col items-center gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassProgressCircle, {
			size: "lg",
			celebrate: true,
			indeterminate: sent === null,
			value: sent ?? 0,
			label: sent === null ? "Preparing" : sent === 100 ? "Uploaded" : "Uploading"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 18,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			onClick: () => setSent(null),
			children: sent === 100 ? "Upload again" : "Upload"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 19,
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
