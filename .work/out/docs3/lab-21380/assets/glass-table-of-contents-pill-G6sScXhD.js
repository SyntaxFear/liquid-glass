import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { t as GlassTableOfContents } from "./glass-table-of-contents-CmpSp8xL.js";
//#region src/docs/demos/glass-table-of-contents-pill.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-table-of-contents-pill.tsx";
var STEPS = [
	{
		title: "The dough",
		text: "Flour, water, salt and a spoon of yoghurt. Knead it for ten minutes, until it stops arguing, and leave it under a cloth for an hour.",
		tone: "bg-amber-200 dark:bg-amber-900"
	},
	{
		title: "The filling",
		text: "Beef and pork, an onion chopped finer than you think, caraway, black pepper. Then water, a little at a time: that is where the soup comes from.",
		tone: "bg-rose-200 dark:bg-rose-900"
	},
	{
		title: "Folding",
		text: "A thin round, a spoon in the middle, and pleats all the way round. Nineteen is the number people quote. Eleven hold just as well.",
		tone: "bg-sky-200 dark:bg-sky-900"
	},
	{
		title: "Boiling",
		text: "Eight at a time in a wide pot, stirred once so that none settles. They come up, and four minutes later they are ready.",
		tone: "bg-teal-200 dark:bg-teal-900"
	},
	{
		title: "Eating",
		text: "With your hands, upside down, by the knot. Bite a corner, drink the soup, then the rest. The knot stays on the plate: it is how you count.",
		tone: "bg-violet-200 dark:bg-violet-900"
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `h-[30rem] w-full max-w-sm overflow-y-auto rounded-[20px] border border-black/10 bg-white px-5 dark:border-white/12 dark:bg-[#1c1d20] ${NO_BARS}`,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableOfContents, {
			from: "#khinkali",
			variant: "pill",
			label: "Steps",
			hash: false
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 20,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("article", {
			id: "khinkali",
			className: "pt-2 pb-16 text-[15px] leading-6 text-pretty text-neutral-700 dark:text-neutral-300",
			children: STEPS.map(({ title, text, tone }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
				className: "mb-8",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", {
						className: "scroll-mt-20 text-xl leading-7 font-semibold text-neutral-900 dark:text-white",
						children: title
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 24,
						columnNumber: 15
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						"aria-hidden": true,
						className: `mt-3 h-28 rounded-2xl ${tone}`
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 25,
						columnNumber: 15
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "mt-3",
						children: text
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 26,
						columnNumber: 15
					}, this)
				]
			}, title, true, {
				fileName: _jsxFileName,
				lineNumber: 23,
				columnNumber: 13
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 21,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 19,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 31,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 18,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
