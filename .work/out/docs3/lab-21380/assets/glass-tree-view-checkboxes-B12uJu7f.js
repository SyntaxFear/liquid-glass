import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassTreeView } from "./glass-tree-view-D9IJ1QwJ.js";
//#region src/docs/demos/glass-tree-view-checkboxes.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-tree-view-checkboxes.tsx";
var rooms = [
	{
		value: "kitchen",
		label: "Kitchen",
		children: [
			{
				value: "walls",
				label: "Paint the walls",
				trailing: "6 h"
			},
			{
				value: "tiles",
				label: "New tiles",
				trailing: "2 days"
			},
			{
				value: "sink",
				label: "Change the sink",
				trailing: "3 h"
			}
		]
	},
	{
		value: "bathroom",
		label: "Bathroom",
		children: [{
			value: "mirror",
			label: "Hang the mirror",
			trailing: "1 h"
		}, {
			value: "shower",
			label: "Seal the shower",
			trailing: "2 h"
		}]
	},
	{
		value: "balcony",
		label: "Oil the balcony floor",
		trailing: "4 h"
	}
];
function Demo() {
	const [jobs, setJobs] = (0, import_react.useState)([
		"walls",
		"sink",
		"balcony"
	]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-72 flex-col gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTreeView, {
			"aria-label": "Jobs",
			multiple: true,
			checkboxes: true,
			items: rooms,
			value: jobs,
			onValueChange: setJobs,
			defaultExpanded: ["kitchen", "bathroom"]
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 32,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
			"aria-live": "polite",
			className: "px-5 text-[13px] text-neutral-600 dark:text-neutral-400",
			children: jobs.length ? `${jobs.length} ${jobs.length === 1 ? "job" : "jobs"} for this month` : "Nothing for this month"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 33,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 31,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
