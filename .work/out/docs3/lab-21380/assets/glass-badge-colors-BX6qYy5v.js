import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassBadge } from "./glass-badge-WmGnLJfy.js";
//#region src/docs/demos/glass-badge-colors.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-badge-colors.tsx";
var apps = [
	{
		name: "Notes",
		tile: "bg-[#ffd60a]",
		badge: "bg-neutral-900 text-white",
		dot: "#ffd60a",
		label: "Beta"
	},
	{
		name: "Radio",
		tile: "bg-[#ff375f]",
		badge: "bg-white text-neutral-900",
		dot: "#ff375f",
		label: "Live"
	},
	{
		name: "Studio",
		tile: "bg-[#0a84ff]",
		badge: "bg-amber-400 text-neutral-900",
		dot: "#ffffff",
		label: "Pro"
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex flex-wrap items-start justify-center gap-10",
		children: apps.map((app) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex flex-col items-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: `relative size-28 rounded-[30px] ${app.tile}`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBadge, {
					className: `absolute -top-2 -right-3 ${app.badge}`,
					dotColor: app.dot,
					children: app.label
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 17,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 16,
				columnNumber: 11
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "text-sm font-medium text-neutral-900 dark:text-white",
				children: app.name
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 21,
				columnNumber: 11
			}, this)]
		}, app.name, true, {
			fileName: _jsxFileName,
			lineNumber: 15,
			columnNumber: 9
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 13,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
