import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { a as GlassAccordionList, c as GlassAccordionTrigger, i as GlassAccordionItem, n as GlassAccordionClose, o as GlassAccordionNext, r as GlassAccordionContent, s as GlassAccordionPrevious, t as GlassAccordion } from "./glass-accordion-DWv1PE-K.js";
//#region src/docs/demos/glass-accordion-basic.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-accordion-basic.tsx";
var COLS = 15;
var ROWS = 13;
/** 1 around the middle of the grid, falling to 0 at its edge. */
var fade = (col, row) => {
	const distance = Math.hypot((col - 7) / (COLS / 2), (row - 6) / (ROWS / 2));
	return Math.min(1, Math.max(0, (1 - distance) / .45));
};
var pillars = [
	{
		value: "shahada",
		title: "Shahada",
		text: "The testimony that there is no god but Allah, and that Muhammad is His messenger."
	},
	{
		value: "salah",
		title: "Salah",
		text: "Five prayers a day, at dawn, noon, afternoon, sunset and night, facing the Kaaba."
	},
	{
		value: "zakat",
		title: "Zakat",
		text: "One fortieth of the savings held for a year, given to those in need."
	},
	{
		value: "sawm",
		title: "Sawm",
		text: "The fast of Ramadan: no food or drink from dawn until sunset, for a month."
	},
	{
		value: "hajj",
		title: "Hajj",
		text: "The pilgrimage to Mecca, once in a lifetime for those who are able to make it."
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAccordion, {
		className: "flex h-[34rem] max-w-xl items-center gap-4 px-4 sm:gap-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: "absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(15,40px)]",
				children: Array.from({ length: 195 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "relative size-10",
					style: { opacity: fade(i % COLS, Math.floor(i / COLS)) },
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 39,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 40,
						columnNumber: 13
					}, this)]
				}, i, true, {
					fileName: _jsxFileName,
					lineNumber: 38,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 36,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex flex-col gap-5",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAccordionPrevious, { "aria-label": "Previous pillar" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 45,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAccordionNext, { "aria-label": "Next pillar" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 46,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 44,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAccordionList, {
				"aria-label": "The five pillars of Islam",
				children: pillars.map((pillar) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAccordionItem, {
					value: pillar.value,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAccordionTrigger, { children: pillar.title }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 51,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAccordionContent, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "font-medium",
							children: [pillar.title, "."]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 54,
							columnNumber: 17
						}, this),
						" ",
						pillar.text
					] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 53,
						columnNumber: 15
					}, this) }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 52,
						columnNumber: 13
					}, this)]
				}, pillar.value, true, {
					fileName: _jsxFileName,
					lineNumber: 50,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 48,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAccordionClose, {
				"aria-label": "Close",
				className: "absolute end-4 top-4"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 60,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 35,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
