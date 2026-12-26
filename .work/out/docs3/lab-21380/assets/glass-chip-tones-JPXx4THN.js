import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as Clock01Icon } from "./Clock01Icon-DIlRWCcp.js";
import { t as Tag01Icon } from "./Tag01Icon-En8khjFq.js";
import { t as GlassChip } from "./glass-chip-D4VuKj53.js";
//#region src/docs/demos/glass-chip-tones.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-chip-tones.tsx";
var orders = [
	{
		id: "#2041",
		chip: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChip, {
			tone: "green",
			dot: true,
			children: "Paid"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 7,
			columnNumber: 24
		}, void 0)
	},
	{
		id: "#2042",
		chip: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChip, {
			tone: "orange",
			icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, {
				icon: Clock01Icon,
				strokeWidth: 2
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 8,
				columnNumber: 55
			}, void 0),
			children: "Waiting"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 8,
			columnNumber: 24
		}, void 0)
	},
	{
		id: "#2043",
		chip: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChip, {
			tone: "red",
			dot: true,
			children: "Refused"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 9,
			columnNumber: 24
		}, void 0)
	},
	{
		id: "#2044",
		chip: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChip, {
			tone: "blue",
			dot: true,
			children: "Sent"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 10,
			columnNumber: 24
		}, void 0)
	},
	{
		id: "#2045",
		chip: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChip, {
			icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, {
				icon: Tag01Icon,
				strokeWidth: 2
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 11,
				columnNumber: 41
			}, void 0),
			children: "Draft"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 11,
			columnNumber: 24
		}, void 0)
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-xs flex-col gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
			className: "flex flex-col gap-2.5",
			children: orders.map(({ id, chip }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
				className: "flex items-center justify-between text-sm text-neutral-900 tabular-nums dark:text-white",
				children: [
					"Order ",
					id,
					chip
				]
			}, id, true, {
				fileName: _jsxFileName,
				lineNumber: 21,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 19,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex items-center justify-center gap-2",
			children: [
				"sm",
				"md",
				"lg"
			].map((size) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChip, {
				size,
				tone: "blue",
				children: {
					sm: "24 px",
					md: "28 px",
					lg: "32 px"
				}[size]
			}, size, false, {
				fileName: _jsxFileName,
				lineNumber: 29,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 27,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 18,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
