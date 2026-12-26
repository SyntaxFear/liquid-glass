import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { t as GlassCopyButton } from "./glass-copy-button-BTKpyTWR.js";
//#region src/docs/demos/glass-copy-button-places.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-copy-button-places.tsx";
var steps = "ssh deck@harbour.local\ncd ~/tides && git pull\npnpm start --port 4100";
/** Stands in for a request that is turned down. */
var invite = () => new Promise((_, refuse) => setTimeout(() => refuse(/* @__PURE__ */ new Error("403")), 900));
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-md flex-col gap-6 text-neutral-900 dark:text-white",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, { children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex items-center justify-between py-2 ps-4 pe-2",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "text-[13px] font-medium opacity-70",
						children: "start.sh"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 18,
						columnNumber: 11
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCopyButton, {
						variant: "soft",
						size: "sm",
						value: steps
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 19,
						columnNumber: 11
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 17,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("pre", {
					dir: "ltr",
					className: `overflow-x-auto px-4 pb-4 font-mono text-[13px] leading-6 ${NO_BARS}`,
					children: steps
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 21,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, { axis: "x" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 22,
					columnNumber: 9
				}, this)
			] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 16,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "text-[15px] leading-6 text-pretty",
				children: [
					"Your booking is ",
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCopyButton, {
						variant: "text",
						value: "NX-4821",
						className: "font-mono"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 25,
						columnNumber: 25
					}, this),
					". Show it to Eleni at the blue door, or give her your phone number, ",
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCopyButton, {
						variant: "text",
						value: "+306900000000",
						children: "690 000 0000"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 25,
						columnNumber: 165
					}, this),
					"."
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 24,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex items-center justify-between gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "text-[15px]",
					children: "Invite for a guest"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 28,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCopyButton, {
					value: invite,
					label: "Copy invite",
					errorLabel: "Not allowed"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 29,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 27,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 15,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
