import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { t as GlassStatusDot } from "./glass-status-dot-Cxq_n0Y6.js";
//#region src/docs/demos/glass-status-dot-basic.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-status-dot-basic.tsx";
var services = [
	{
		name: "Bookings",
		tone: "green",
		label: "Operational",
		note: "99.98%"
	},
	{
		name: "Payments",
		tone: "orange",
		label: "Slow",
		note: "99.71%"
	},
	{
		name: "Website",
		tone: "blue",
		label: "Deploying",
		note: "100%",
		live: true
	},
	{
		name: "Messages",
		tone: "red",
		label: "Down",
		note: "97.20%",
		live: true
	},
	{
		name: "Old app",
		tone: "neutral",
		label: "Switched off",
		note: ""
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
		className: "w-full max-w-sm",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
			className: "text-sm",
			children: services.map(({ name, tone, label, note, ...service }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
				className: "flex h-12 items-center gap-4 border-b border-current/15 px-4 last:border-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "w-20 font-medium",
						children: name
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 20,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStatusDot, {
						tone,
						label,
						pulse: "live" in service,
						className: "flex-1"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 21,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "tabular-nums opacity-70",
						children: note
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 22,
						columnNumber: 13
					}, this)
				]
			}, name, true, {
				fileName: _jsxFileName,
				lineNumber: 19,
				columnNumber: 11
			}, this))
		}, void 0, false, {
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
