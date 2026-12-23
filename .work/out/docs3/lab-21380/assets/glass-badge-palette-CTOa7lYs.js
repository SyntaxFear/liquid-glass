import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassBadge } from "./glass-badge-WmGnLJfy.js";
//#region src/docs/demos/glass-badge-palette.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-badge-palette.tsx";
var swatches = [
	{
		label: "Open",
		badge: "bg-emerald-600 text-white",
		dot: "#a7f3d0"
	},
	{
		label: "Sale",
		badge: "bg-rose-600 text-white",
		dot: "#fecdd3"
	},
	{
		label: "Soon",
		badge: "bg-amber-400 text-neutral-900",
		dot: "#78350f"
	},
	{
		label: "Beta",
		badge: "bg-sky-500 text-white",
		dot: "#e0f2fe"
	},
	{
		label: "Pro",
		badge: "bg-violet-600 text-white",
		dot: "#ddd6fe"
	},
	{
		label: "New",
		badge: "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900",
		dot: "#f97316"
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "grid w-full max-w-md grid-cols-3 gap-2",
		children: swatches.map((swatch) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "relative flex flex-col items-center gap-4 rounded-3xl bg-white px-4 py-7 dark:bg-neutral-800",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassBadge, {
				className: swatch.badge,
				dotColor: swatch.dot,
				children: swatch.label
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 19,
				columnNumber: 11
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("code", {
				className: "text-xs text-neutral-600 dark:text-neutral-400",
				children: swatch.badge.split(" ")[0]
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 22,
				columnNumber: 11
			}, this)]
		}, swatch.label, true, {
			fileName: _jsxFileName,
			lineNumber: 18,
			columnNumber: 9
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 16,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
