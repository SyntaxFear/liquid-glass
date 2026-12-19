import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassTimeline } from "./glass-timeline-ZJgRY1PA.js";
//#region src/docs/demos/glass-timeline-sides.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-timeline-sides.tsx";
var years = [
	{
		id: "1902",
		title: "A ferry, once a day",
		timeLabel: "1902",
		body: "Forty seats, and goats went free."
	},
	{
		id: "1934",
		title: "The lighthouse",
		timeLabel: "1934",
		body: "Seen from nineteen miles. Its keeper, Irakli Lomidze, wrote down every ship."
	},
	{
		id: "1971",
		title: "Electric light in every house",
		timeLabel: "1971"
	},
	{
		id: "2009",
		title: "The school opens again",
		timeLabel: "2009",
		body: "With eleven children."
	},
	{
		id: "2026",
		title: "Fifty-two children",
		timeLabel: "This year",
		tone: "blue"
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTimeline, {
		alternate: true,
		"aria-label": "The island",
		items: years,
		className: "max-w-2xl text-neutral-900 dark:text-white"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 14,
		columnNumber: 10
	}, this);
}
//#endregion
export { Demo as default };
