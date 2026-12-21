import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassStatusDot } from "./glass-status-dot-Cxq_n0Y6.js";
//#region src/docs/demos/glass-status-dot-shapes.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-status-dot-shapes.tsx";
var tones = [
	"green",
	"blue",
	"orange",
	"red",
	"neutral"
];
var word = {
	green: "On time",
	blue: "Boarding",
	orange: "Late",
	red: "Cancelled",
	neutral: "Not today"
};
var trains = [
	{
		to: "Batumi",
		week: [
			"green",
			"green",
			"orange",
			"green",
			"red",
			"green",
			"blue"
		]
	},
	{
		to: "Zugdidi",
		week: [
			"green",
			"orange",
			"orange",
			"green",
			"green",
			"neutral",
			"neutral"
		]
	},
	{
		to: "Gori",
		week: [
			"green",
			"green",
			"green",
			"green",
			"green",
			"green",
			"green"
		]
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-sm flex-col gap-6 text-neutral-900 dark:text-white",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
			className: "flex flex-col gap-3 text-sm",
			children: trains.map(({ to, week }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
				className: "flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "font-medium",
					children: to
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 19,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "flex gap-5",
					children: week.map((tone, day) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStatusDot, {
						size: "lg",
						shapes: true,
						tone,
						label: word[tone],
						showLabel: false
					}, day, false, {
						fileName: _jsxFileName,
						lineNumber: 22,
						columnNumber: 17
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 20,
					columnNumber: 13
				}, this)]
			}, to, true, {
				fileName: _jsxFileName,
				lineNumber: 18,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 16,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex flex-wrap gap-x-4 gap-y-2 border-t border-current/15 pt-5",
			children: tones.map((tone) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStatusDot, {
				size: "sm",
				shapes: true,
				tone,
				label: word[tone],
				className: "text-neutral-600 dark:text-neutral-400"
			}, tone, false, {
				fileName: _jsxFileName,
				lineNumber: 30,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 28,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 15,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
