import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { t as GlassSeparator } from "./glass-separator-weIM20lh.js";
import { n as GlassCollapsibleContent, r as GlassCollapsibleTrigger, t as GlassCollapsible } from "./glass-collapsible-BhK0caA1.js";
//#region src/docs/demos/glass-collapsible-basic.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-collapsible-basic.tsx";
var costs = [
	{
		what: "3 nights at €120",
		price: "€360"
	},
	{
		what: "Cleaning",
		price: "€45"
	},
	{
		what: "City tax, 2 guests",
		price: "€15"
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "h-72 w-full max-w-sm",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
			className: "p-1.5 text-sm leading-5",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "px-3.5 pt-2 pb-3",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "text-[17px] leading-6 font-semibold",
						children: "Harbour House"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 19,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-0.5 opacity-70",
						children: "12 to 15 June, 2 guests"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 20,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 18,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCollapsible, {
					defaultOpen: true,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCollapsibleTrigger, {
						className: "tabular-nums",
						children: "€420 in all"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 23,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCollapsibleContent, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dl", {
						className: "flex flex-col gap-2 tabular-nums",
						children: costs.map(({ what, price }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex justify-between gap-4",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dt", {
								className: "opacity-70",
								children: what
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 28,
								columnNumber: 19
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("dd", { children: price }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 29,
								columnNumber: 19
							}, this)]
						}, what, true, {
							fileName: _jsxFileName,
							lineNumber: 27,
							columnNumber: 17
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 25,
						columnNumber: 13
					}, this) }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 24,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 22,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSeparator, { className: "mx-3.5 my-2" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 35,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "px-3.5 pt-1 pb-2 opacity-70",
					children: "Free to cancel until 5 June."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 36,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 17,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 16,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
