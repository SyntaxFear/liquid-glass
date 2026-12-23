import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as GlassNumberTicker } from "./glass-number-ticker-BmdVI6Z8.js";
//#region src/docs/demos/glass-number-ticker-formats.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-number-ticker-formats.tsx";
var number = "block text-[28px] leading-9 font-semibold tracking-tight text-neutral-900 dark:text-white";
function Demo() {
	const [turn, setTurn] = (0, import_react.useState)(0);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-md flex-col items-center gap-8",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dl", {
			className: "grid w-full grid-cols-2 gap-x-8 gap-y-6 text-sm text-neutral-600 dark:text-neutral-400",
			children: [
				{
					name: "Shared with partners",
					ticker: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNumberTicker, {
						value: 1284e3,
						compact: true,
						format: {
							style: "currency",
							currency: "EUR"
						}
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 16,
						columnNumber: 51
					}, this)
				},
				{
					name: "Would come again",
					ticker: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNumberTicker, {
						value: .986,
						from: .5,
						format: {
							style: "percent",
							minimumFractionDigits: 1
						}
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 17,
						columnNumber: 47
					}, this)
				},
				{
					name: "Rating of guides",
					ticker: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNumberTicker, {
						value: 4.92,
						suffix: " of 5"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 18,
						columnNumber: 47
					}, this)
				},
				{
					name: "To plan a trip",
					ticker: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNumberTicker, {
						value: 12,
						from: 48,
						format: {
							style: "unit",
							unit: "hour",
							unitDisplay: "long"
						}
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 19,
						columnNumber: 45
					}, this)
				}
			].map(({ name, ticker }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex flex-col-reverse",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dt", { children: name }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 22,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dd", {
					className: number,
					children: ticker
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 23,
					columnNumber: 13
				}, this)]
			}, name, true, {
				fileName: _jsxFileName,
				lineNumber: 21,
				columnNumber: 11
			}, this))
		}, turn, false, {
			fileName: _jsxFileName,
			lineNumber: 14,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			size: "sm",
			onClick: () => setTurn(turn + 1),
			children: "Count again"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 27,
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
