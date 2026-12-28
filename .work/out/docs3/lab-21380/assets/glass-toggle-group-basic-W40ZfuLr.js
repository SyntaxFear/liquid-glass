import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { a as TextAlignLeftIcon, i as TextAlignRightIcon, n as TextItalicIcon, o as TextAlignCenterIcon, r as TextBoldIcon, t as TextUnderlineIcon } from "./TextUnderlineIcon-p40qLZHH.js";
import { n as GlassToggleGroupItem, t as GlassToggleGroup } from "./glass-toggle-group-Dv7ZRSdp.js";
//#region src/docs/demos/glass-toggle-group-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-toggle-group-basic.tsx";
var ALIGN = {
	left: "text-left",
	center: "text-center",
	right: "text-right"
};
function Demo() {
	const [style, setStyle] = (0, import_react.useState)(["bold"]);
	const [align, setAlign] = (0, import_react.useState)("left");
	const has = (name) => style.includes(name);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-md flex-col items-center gap-8",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
			className: `w-full text-lg leading-7 text-pretty text-neutral-900 dark:text-white ${has("bold") ? "font-semibold" : ""} ${has("italic") ? "italic" : ""} ${has("underline") ? "underline underline-offset-4" : ""} ${align ? ALIGN[align] : "text-justify"}`,
			children: "Meet at the east gate at half past seven. Amara has the tickets, Joaquín brings the rope, and the bus back leaves at five."
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 17,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex flex-wrap items-center justify-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToggleGroup, {
				multiple: true,
				size: "lg",
				"aria-label": "Style",
				value: style,
				onValueChange: setStyle,
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToggleGroupItem, {
						value: "bold",
						"aria-label": "Bold",
						icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: TextBoldIcon }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 24,
							columnNumber: 70
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 24,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToggleGroupItem, {
						value: "italic",
						"aria-label": "Italic",
						icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: TextItalicIcon }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 25,
							columnNumber: 74
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 25,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToggleGroupItem, {
						value: "underline",
						"aria-label": "Underline",
						icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: TextUnderlineIcon }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 26,
							columnNumber: 80
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 26,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 23,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToggleGroup, {
				size: "lg",
				"aria-label": "Align",
				value: align,
				onValueChange: setAlign,
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToggleGroupItem, {
						value: "left",
						"aria-label": "Left",
						icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: TextAlignLeftIcon }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 29,
							columnNumber: 70
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 29,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToggleGroupItem, {
						value: "center",
						"aria-label": "Centre",
						icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: TextAlignCenterIcon }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 30,
							columnNumber: 74
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 30,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToggleGroupItem, {
						value: "right",
						"aria-label": "Right",
						icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: TextAlignRightIcon }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 31,
							columnNumber: 72
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 31,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 28,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 22,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 16,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
