import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { a as GlassMenuItem, l as GlassMenuSeparator } from "./glass-menu-B3wY9_5Z.js";
import { t as RangeSlider } from "./RangeSlider-BmpX-nUk.js";
import { i as GlassMenubarTrigger, n as GlassMenubarContent, r as GlassMenubarMenu, t as GlassMenubar } from "./glass-menubar-CkatFT_v.js";
//#region src/docs/demos/glass-menubar-fold.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-menubar-fold.tsx";
var menus = [
	{
		word: "File",
		items: [
			"New trip",
			"Open…",
			"Print"
		]
	},
	{
		word: "Edit",
		items: [
			"Undo",
			"Redo",
			"Find…"
		]
	},
	{
		word: "View",
		items: [
			"Day by day",
			"Map",
			"Costs"
		]
	},
	{
		word: "Share",
		items: ["Invite someone", "Copy the link"]
	}
];
function Demo() {
	const [width, setWidth] = (0, import_react.useState)(100);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex h-[22rem] w-full max-w-md flex-col items-center gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex-1 self-start overflow-hidden rounded-[20px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]",
			style: { width: `${width}%` },
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenubar, {
				size: "sm",
				"aria-label": "Window",
				className: "bg-sky-300 px-3 pt-3 pb-8 dark:bg-sky-900",
				children: menus.map(({ word, items }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenubarMenu, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenubarTrigger, { children: word }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 25,
					columnNumber: 15
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenubarContent, { children: [
					items.slice(0, 2).map((item) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuItem, { children: item }, item, false, {
						fileName: _jsxFileName,
						lineNumber: 28,
						columnNumber: 19
					}, this)),
					items.length > 2 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuSeparator, {}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 30,
						columnNumber: 38
					}, this),
					items.slice(2).map((item) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuItem, { children: item }, item, false, {
						fileName: _jsxFileName,
						lineNumber: 32,
						columnNumber: 19
					}, this))
				] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 26,
					columnNumber: 15
				}, this)] }, word, true, {
					fileName: _jsxFileName,
					lineNumber: 24,
					columnNumber: 13
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 22,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "p-4 text-neutral-900 dark:text-white",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "text-[15px] font-medium",
					children: "Georgia in May"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 39,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-1 text-sm text-pretty text-neutral-600 dark:text-neutral-400",
					children: "Land in Tbilisi on Monday at 16:40. The baths are booked for Tuesday, and the car for Kazbegi waits on Wednesday morning."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 40,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 38,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 21,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "w-full max-w-64",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(RangeSlider, {
				label: "Width",
				showValue: false,
				min: 45,
				max: 100,
				value: width,
				onChange: setWidth
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 44,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 43,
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
