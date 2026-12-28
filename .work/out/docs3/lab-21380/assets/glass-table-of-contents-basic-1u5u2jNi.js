import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { t as GlassTableOfContents } from "./glass-table-of-contents-CmpSp8xL.js";
//#region src/docs/demos/glass-table-of-contents-basic.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-table-of-contents-basic.tsx";
var PARTS = [
	{
		title: "Getting there",
		text: ["The night train leaves Tbilisi at nine and is by the sea before breakfast. Take the lower berth: the window is yours in the morning.", "By car it is five hours, six with the stop for bread in Surami, which nobody has ever managed to skip."]
	},
	{
		title: "Where to sleep",
		text: ["Two parts of town, and they have little to do with each other. Choose by the hour you get up."]
	},
	{
		title: "In the old town",
		level: 3,
		text: ["Wooden balconies, cats, a bakery under every second window. It is quiet by eleven and awake by six.", "Ask for a room at the back. The front ones look at the square, and the square looks back."]
	},
	{
		title: "By the sea",
		level: 3,
		text: ["New towers with lifts and a view of the open sea. The beach is stones, so bring shoes you can swim in."]
	},
	{
		title: "What to eat",
		text: ["A boat of bread with an egg in it, once. After that, fish: the market behind the port fries what you buy for a few coins.", "The sour plum sauce goes with everything, coffee aside."]
	},
	{
		title: "When it rains",
		text: ["It will. The botanical garden is better in the rain, the cable car is not, and the museum of stones is warm."]
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `h-96 w-full max-w-2xl overflow-y-auto rounded-[20px] border border-black/10 bg-white px-7 dark:border-white/12 dark:bg-[#1c1d20] ${NO_BARS}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex gap-8",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "min-w-0 flex-1",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableOfContents, {
					from: "#batumi",
					variant: "pill",
					hash: false,
					className: "sm:hidden"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 24,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("article", {
					id: "batumi",
					className: "pt-2 pb-10 sm:pt-6 text-[15px] leading-6 text-pretty text-neutral-700 dark:text-neutral-300",
					children: PARTS.map(({ title, level = 2, text }) => {
						return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("section", {
							className: "mb-6",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(level === 2 ? "h2" : "h3", {
								className: `scroll-mt-16 font-semibold text-neutral-900 sm:scroll-mt-6 dark:text-white ${level === 2 ? "text-xl leading-7" : "text-[17px] leading-6"}`,
								children: title
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 30,
								columnNumber: 21
							}, this), text.map((line) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
								className: "mt-2",
								children: line
							}, line, false, {
								fileName: _jsxFileName,
								lineNumber: 34,
								columnNumber: 23
							}, this))]
						}, title, true, {
							fileName: _jsxFileName,
							lineNumber: 29,
							columnNumber: 19
						}, this);
					})
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 25,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 23,
				columnNumber: 11
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTableOfContents, {
				from: "#batumi",
				hash: false,
				className: "w-44 max-sm:hidden"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 43,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 22,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 21,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 46,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 20,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
