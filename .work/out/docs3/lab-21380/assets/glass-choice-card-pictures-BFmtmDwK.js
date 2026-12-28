import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { a as GlassFieldLabel, t as GlassField } from "./glass-field-BgcIQb0E.js";
import { n as GlassChoiceCard, r as GlassChoiceCardGroup } from "./glass-choice-card-CYTxGDIj.js";
//#region src/docs/demos/glass-choice-card-pictures.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-choice-card-pictures.tsx";
var line = "rounded-full bg-current/15";
var block = "rounded-[8px] bg-[#8ec5ff] dark:bg-[#1d4f86]";
var layouts = [
	{
		value: "cover",
		title: "Cover",
		description: "One large picture first",
		picture: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `h-14 ${block}` }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 14,
				columnNumber: 9
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `h-1.5 w-3/5 ${line}` }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 15,
				columnNumber: 9
			}, void 0),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `h-1.5 w-2/5 ${line}` }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 16,
				columnNumber: 9
			}, void 0)
		] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 13,
			columnNumber: 7
		}, void 0)
	},
	{
		value: "columns",
		title: "Columns",
		description: "Text beside pictures",
		picture: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "grid flex-1 grid-cols-2 gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "flex flex-col gap-2 pt-1",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `h-1.5 ${line}` }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 27,
						columnNumber: 11
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `h-1.5 w-4/5 ${line}` }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 28,
						columnNumber: 11
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `h-1.5 ${line}` }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 29,
						columnNumber: 11
					}, void 0),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `h-1.5 w-3/5 ${line}` }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 30,
						columnNumber: 11
					}, void 0)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 26,
				columnNumber: 9
			}, void 0), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: block }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 32,
				columnNumber: 9
			}, void 0)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 25,
			columnNumber: 7
		}, void 0)
	},
	{
		value: "grid",
		title: "Grid",
		description: "Many pictures, few words",
		picture: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "grid flex-1 grid-cols-3 gap-2",
			children: Array.from({ length: 6 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: block }, i, false, {
				fileName: _jsxFileName,
				lineNumber: 43,
				columnNumber: 11
			}, void 0))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 41,
			columnNumber: 7
		}, void 0)
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassField, {
		name: "layout",
		className: "max-w-2xl",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldLabel, { children: "Start your journal with" }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 55,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChoiceCardGroup, {
			defaultValue: "cover",
			children: layouts.map(({ picture, ...layout }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChoiceCard, {
				...layout,
				media: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex h-28 flex-col gap-2 border-b border-current/15 bg-current/5 p-4",
					children: picture
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 58,
					columnNumber: 66
				}, this)
			}, layout.value, false, {
				fileName: _jsxFileName,
				lineNumber: 58,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 56,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 54,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
