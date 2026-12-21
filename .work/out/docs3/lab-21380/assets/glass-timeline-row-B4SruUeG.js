import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as GlassTimeline } from "./glass-timeline-ZJgRY1PA.js";
//#region src/docs/demos/glass-timeline-row.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-timeline-row.tsx";
var stages = [
	{
		id: "plan",
		title: "Drawn",
		timeLabel: "March",
		body: "Four floors, one garden"
	},
	{
		id: "ground",
		title: "Ground broken",
		timeLabel: "May"
	},
	{
		id: "frame",
		title: "Frame up",
		timeLabel: "August",
		body: "Larch from Tusheti"
	},
	{
		id: "roof",
		title: "Roof on",
		timeLabel: "October"
	},
	{
		id: "keys",
		title: "Keys",
		timeLabel: "December",
		body: "Ten families move in"
	}
];
function Demo() {
	const [at, setAt] = (0, import_react.useState)(1);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-2xl flex-col items-start gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTimeline, {
			orientation: "horizontal",
			size: "sm",
			"aria-label": "The house",
			items: stages.map((stage, i) => ({
				...stage,
				active: i === at
			})),
			className: "text-neutral-900 dark:text-white"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 20,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			size: "sm",
			onClick: () => setAt((at + 1) % stages.length),
			children: at === stages.length - 1 ? "From the start" : "Next"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 21,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 19,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
