import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as GlassNumberTicker } from "./glass-number-ticker-BmdVI6Z8.js";
//#region src/docs/demos/glass-number-ticker-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-number-ticker-basic.tsx";
function Demo() {
	const [turn, setTurn] = (0, import_react.useState)(0);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex flex-col items-center gap-8 text-center",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
			className: "text-neutral-900 dark:text-white",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNumberTicker, {
				value: 12480,
				suffix: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "ms-2 text-2xl font-medium tracking-normal text-neutral-600 dark:text-neutral-400",
					children: "nights"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 14,
					columnNumber: 61
				}, this),
				className: "text-6xl font-semibold tracking-tight"
			}, turn, false, {
				fileName: _jsxFileName,
				lineNumber: 14,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "mt-2 block text-sm text-neutral-600 dark:text-neutral-400",
				children: "slept in the mountains, one hut at a time"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 15,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 13,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			size: "sm",
			onClick: () => setTurn(turn + 1),
			children: "Count again"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 17,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 12,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
