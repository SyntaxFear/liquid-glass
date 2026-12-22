import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassHeatmap } from "./glass-heatmap-BTnX5qDD.js";
//#region src/docs/demos/glass-heatmap-basic.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-heatmap-basic.tsx";
var days = [
	"Mon",
	"Tue",
	"Wed",
	"Thu",
	"Fri",
	"Sat",
	"Sun"
];
var hours = Array.from({ length: 14 }, (_, i) => `${i + 9}:00`);
/** Guests in a museum: a little rush at noon, a larger one in the afternoon, more at the weekend. It is shut on Monday, and closes early on Sunday. */
var guests = days.map((_, day) => hours.map((_, i) => {
	if (day === 0 || day === 6 && i > 9) return null;
	const rush = 60 * Math.exp(-((i - 3) ** 2) / 4) + 95 * Math.exp(-((i - 7) ** 2) / 8);
	return Math.max(0, Math.round(rush * (day > 4 ? 1.6 : 1) + 9 * Math.sin(day * 2.3 + i * 1.7) - 3));
}));
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-2xl flex-col gap-5",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
			className: "text-[17px] leading-6 font-semibold",
			children: "Guests by the hour"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 21,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassHeatmap, {
			"aria-label": "Guests by the hour",
			rows: days,
			columns: hours,
			data: guests,
			emptyLabel: "Closed"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 22,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 20,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
