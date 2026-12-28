import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassAlertAction, r as GlassAlert } from "./glass-alert-ZK55O8LC.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
//#region src/docs/demos/glass-alert-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-alert-basic.tsx";
var legs = [{
	from: "Tbilisi",
	to: "Kutaisi",
	at: "Fri 8:40"
}, {
	from: "Kutaisi",
	to: "Batumi",
	at: "Sun 14:15"
}];
function Demo() {
	const [moved, setMoved] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex h-72 w-full max-w-md flex-col gap-4 text-neutral-900 dark:text-white",
		children: [moved ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAlert, {
			tone: "green",
			title: "You are on the 9:55",
			dismissible: true,
			children: "The new ticket is in your inbox. The seat is the same."
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 18,
			columnNumber: 9
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAlert, {
			tone: "orange",
			title: "The 8:40 to Kutaisi is cancelled",
			dismissible: true,
			actions: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAlertAction, {
				onClick: () => setMoved(true),
				children: "Move to 9:55"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 22,
				columnNumber: 97
			}, this),
			children: "Snow on the Rikoti pass. The next train leaves an hour and a quarter later."
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 22,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
			className: "px-4 text-sm",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", { children: legs.map(({ from, to, at }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
				className: "flex h-12 items-center justify-between gap-4 border-b border-current/15 last:border-0",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "font-medium",
					children: [
						from,
						" to ",
						to
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 30,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "tabular-nums opacity-70",
					children: at === "Fri 8:40" && moved ? "Fri 9:55" : at
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 33,
					columnNumber: 13
				}, this)]
			}, to, true, {
				fileName: _jsxFileName,
				lineNumber: 29,
				columnNumber: 11
			}, this)) }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 27,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 26,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 16,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
