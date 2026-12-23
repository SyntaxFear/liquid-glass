import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassCalendar } from "./glass-calendar-TVFrLGlN.js";
//#region src/docs/demos/glass-calendar-marks.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-calendar-marks.tsx";
var marks = [
	{
		date: "2026-10-05",
		label: "Rent"
	},
	{
		date: "2026-10-14",
		tone: "blue",
		label: "Dentist, 10:30"
	},
	{
		date: "2026-10-22",
		tone: "green",
		label: "Mei lands"
	},
	{
		date: "2026-10-22",
		tone: "red",
		label: "Tax return is due"
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCalendar, {
		mode: "multiple",
		"aria-label": "Days at the office",
		defaultValue: [
			"2026-10-13",
			"2026-10-15",
			"2026-10-20"
		],
		today: "2026-10-12",
		marks,
		weekNumbers: true,
		weekStartsOn: 1,
		unavailable: { weekday: [0, 6] }
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 14,
		columnNumber: 10
	}, this);
}
//#endregion
export { Demo as default };
