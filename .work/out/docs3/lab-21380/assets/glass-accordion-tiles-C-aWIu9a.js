import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { c as GlassAccordionTrigger, i as GlassAccordionItem, r as GlassAccordionContent, t as GlassAccordion } from "./glass-accordion-DWv1PE-K.js";
//#region src/docs/demos/glass-accordion-tiles.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-accordion-tiles.tsx";
var COLS = 13;
var ROWS = 11;
/** 1 around the middle of the grid, falling to 0 at its edge. */
var fade = (col, row) => {
	const distance = Math.hypot((col - 6) / (COLS / 2), (row - 5) / (ROWS / 2));
	return Math.min(1, Math.max(0, (1 - distance) / .45));
};
var questions = [
	{
		value: "hours",
		question: "When does the fast begin and end?",
		answer: "It begins at dawn, with the call to the fajr prayer, and ends at sunset, with the call to maghrib."
	},
	{
		value: "excused",
		question: "Who may leave the fast?",
		answer: "The sick and the traveller may leave it and make up the days later. Those who cannot fast at all feed a person in need for each day."
	},
	{
		value: "fitr",
		question: "What is zakat al-fitr?",
		answer: "A small charity given for every member of the household before the Eid prayer, so that no one goes without on the day of Eid."
	},
	{
		value: "zakat",
		question: "How is zakat worked out?",
		answer: "One fortieth of the savings above the nisab that have been held for a lunar year."
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate flex h-[30rem] w-full max-w-xl items-center justify-center",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"aria-hidden": true,
			className: "absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]",
			children: Array.from({ length: 143 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "relative size-10",
				style: { opacity: fade(i % COLS, Math.floor(i / COLS)) },
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 45,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 46,
					columnNumber: 13
				}, this)]
			}, i, true, {
				fileName: _jsxFileName,
				lineNumber: 44,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 42,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAccordion, {
			variant: "tiles",
			defaultValue: ["hours"],
			className: "max-w-md",
			children: questions.map((item) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAccordionItem, {
				value: item.value,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAccordionTrigger, { children: item.question }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 53,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAccordionContent, { children: item.answer }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 54,
					columnNumber: 13
				}, this)]
			}, item.value, true, {
				fileName: _jsxFileName,
				lineNumber: 52,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 50,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 41,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
