import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { D as startOfMonth, g as addMonths, h as addDays } from "./glass-dates-CewpiWqR.js";
import { t as GlassDateRangePicker } from "./glass-date-range-picker-CYgG942m.js";
//#region src/docs/demos/glass-date-range-picker-presets.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-date-range-picker-presets.tsx";
var presets = [
	{
		label: "Last 7 days",
		value: (today) => [addDays(today, -6), today]
	},
	{
		label: "Last 30 days",
		value: (today) => [addDays(today, -29), today]
	},
	{
		label: "This month",
		value: (today) => [startOfMonth(today), today]
	},
	{
		label: "Last month",
		value: (today) => [addMonths(startOfMonth(today), -1), addDays(startOfMonth(today), -1)]
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex h-[32rem] w-full max-w-[38rem] items-start justify-center",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDateRangePicker, {
			"aria-label": "Period of the report",
			defaultValue: ["2026-10-06", "2026-10-12"],
			today: "2026-10-12",
			max: "2026-10-12",
			presets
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
