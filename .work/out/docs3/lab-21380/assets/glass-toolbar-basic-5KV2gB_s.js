import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { d as FOCUS_INSIDE } from "./glass-parts-DyUxHPok.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as Image01Icon } from "./Image01Icon-BG4jeEdv.js";
import { t as Link01Icon } from "./Link01Icon-BcbfYK2d.js";
import { a as TextAlignLeftIcon, i as TextAlignRightIcon, n as TextItalicIcon, o as TextAlignCenterIcon, r as TextBoldIcon, t as TextUnderlineIcon } from "./TextUnderlineIcon-p40qLZHH.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { a as GlassToolbarSelect, n as GlassToolbarButton, o as GlassToolbarToggle, r as GlassToolbarGroup, s as GlassToolbarToggleGroup, t as GlassToolbar } from "./glass-toolbar-BfX83A4S.js";
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/Redo03Icon.js
var Redo03Icon = [["path", {
	d: "M21 8H9C5.68629 8 3 10.6863 3 14C3 17.3137 5.68629 20 9 20H13",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	strokeWidth: "1.5",
	key: "0"
}], ["path", {
	d: "M17 4L18.1538 4.87652C20.0513 6.31801 21 7.03875 21 8C21 8.96125 20.0513 9.68199 18.1538 11.1235L17 12",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	strokeWidth: "1.5",
	key: "1"
}]];
//#endregion
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/Undo03Icon.js
var Undo03Icon = [["path", {
	d: "M3 8H15C18.3137 8 21 10.6863 21 14C21 17.3137 18.3137 20 15 20H11",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	strokeWidth: "1.5",
	key: "0"
}], ["path", {
	d: "M7 4L5.8462 4.87652C3.94873 6.31801 3 7.03875 3 8C3 8.96125 3.94873 9.68199 5.8462 11.1235L7 12",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	strokeWidth: "1.5",
	key: "1"
}]];
//#endregion
//#region src/docs/demos/glass-toolbar-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-toolbar-basic.tsx";
var styles = [
	{
		value: "title",
		label: "Title"
	},
	{
		value: "heading",
		label: "Heading"
	},
	{
		value: "body",
		label: "Body"
	}
];
var SIZE = {
	title: "text-[22px] leading-7 tracking-tight",
	heading: "text-lg leading-6",
	body: "text-[15px] leading-6"
};
var ALIGN = {
	left: "text-left",
	center: "text-center",
	right: "text-right"
};
var lines = [
	"The night train leaves Tbilisi at nine and is by the sea before breakfast. Take the lower berth: the window is yours in the morning.",
	"Amara has the tickets, Joaquín brings the coffee, and the flat on Rustaveli Street has room for five.",
	"On Friday we walk up to the fort. It is an hour each way and there is no shade after ten, so we start early.",
	"The market is on the way back. Aiko wants the sour plums; everybody else wants the bread."
];
function Demo() {
	const [past, setPast] = (0, import_react.useState)([]);
	const [next, setNext] = (0, import_react.useState)([]);
	const [look, setLook] = (0, import_react.useState)({
		style: "body",
		bold: true,
		italic: false,
		underline: false,
		align: "left"
	});
	const change = (part) => {
		setPast([...past, look]);
		setNext([]);
		setLook({
			...look,
			...part
		});
	};
	const undo = () => {
		setNext([look, ...next]);
		setLook(past[past.length - 1]);
		setPast(past.slice(0, -1));
	};
	const redo = () => {
		setPast([...past, look]);
		setLook(next[0]);
		setNext(next.slice(1));
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative h-72 w-full max-w-xl overflow-hidden rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				tabIndex: 0,
				role: "region",
				"aria-label": "Note",
				className: `h-full space-y-4 overflow-y-auto px-6 pt-6 pb-24 text-[15px] leading-6 text-pretty rounded-[19px] ${FOCUS_INSIDE} ${NO_BARS}`,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: `${SIZE[look.style]} ${ALIGN[look.align]} ${look.bold ? "font-semibold" : ""} ${look.italic ? "italic" : ""} ${look.underline ? "underline underline-offset-4" : ""}`,
					children: lines[0]
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 52,
					columnNumber: 9
				}, this), lines.slice(1).map((line) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: line }, line, false, {
					fileName: _jsxFileName,
					lineNumber: 54,
					columnNumber: 11
				}, this))]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 51,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 57,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbar, {
				"aria-label": "Text",
				slack: { y: 64 },
				className: "absolute inset-x-4 bottom-4 w-auto justify-items-center",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarGroup, {
						label: "History",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarButton, {
							label: "Undo",
							icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Undo03Icon }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 60,
								columnNumber: 50
							}, this),
							shortcut: "mod+z",
							disabled: !past.length,
							onSelect: undo
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 60,
							columnNumber: 11
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarButton, {
							label: "Redo",
							icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Redo03Icon }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 61,
								columnNumber: 50
							}, this),
							shortcut: "mod+shift+z",
							disabled: !next.length,
							onSelect: redo
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 61,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 59,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarSelect, {
						priority: 2,
						label: "Style",
						options: styles,
						value: look.style,
						onValueChange: (style) => change({ style })
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 63,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarGroup, {
						priority: 3,
						label: "Letters",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarToggle, {
								label: "Bold",
								icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: TextBoldIcon }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 65,
									columnNumber: 50
								}, this),
								shortcut: "mod+b",
								pressed: look.bold,
								onPressedChange: (bold) => change({ bold })
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 65,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarToggle, {
								label: "Italic",
								icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: TextItalicIcon }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 66,
									columnNumber: 52
								}, this),
								shortcut: "mod+i",
								pressed: look.italic,
								onPressedChange: (italic) => change({ italic })
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 66,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarToggle, {
								label: "Underline",
								icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: TextUnderlineIcon }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 67,
									columnNumber: 55
								}, this),
								shortcut: "mod+u",
								pressed: look.underline,
								onPressedChange: (underline) => change({ underline })
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 67,
								columnNumber: 11
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 64,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarToggleGroup, {
						priority: 1,
						label: "Align",
						deselectable: false,
						value: look.align,
						onValueChange: (align) => align && change({ align }),
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarToggle, {
								value: "left",
								label: "Left",
								icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: TextAlignLeftIcon }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 70,
									columnNumber: 63
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 70,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarToggle, {
								value: "center",
								label: "Centre",
								icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: TextAlignCenterIcon }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 71,
									columnNumber: 67
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 71,
								columnNumber: 11
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarToggle, {
								value: "right",
								label: "Right",
								icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: TextAlignRightIcon }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 72,
									columnNumber: 65
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 72,
								columnNumber: 11
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 69,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarGroup, {
						label: "Insert",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarButton, {
							label: "Link",
							icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Link01Icon }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 75,
								columnNumber: 50
							}, this),
							shortcut: "mod+k"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 75,
							columnNumber: 11
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarButton, {
							label: "Picture",
							icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Image01Icon }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 76,
								columnNumber: 53
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 76,
							columnNumber: 11
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 74,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 58,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 50,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
