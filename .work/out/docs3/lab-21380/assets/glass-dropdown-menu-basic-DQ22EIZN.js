import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { n as ChevronDownIcon, t as CopyIcon } from "./CopyIcon-MAZ7CzrB.js";
import { t as Delete02Icon } from "./Delete02Icon-Bh7ZzeQT.js";
import { t as PencilIcon } from "./PencilIcon-BtpUQ5qP.js";
import { t as Share08Icon } from "./Share08Icon-Basx4nEM.js";
import { a as GlassDropdownMenuTrigger, i as GlassDropdownMenuSeparator, n as GlassDropdownMenuContent, r as GlassDropdownMenuItem, t as GlassDropdownMenu } from "./glass-dropdown-menu-P2WMwwjz.js";
//#region src/docs/demos/glass-dropdown-menu-basic.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-dropdown-menu-basic.tsx";
var COLS = 13;
var ROWS = 7;
/** 1 around the middle of the grid, falling to 0 at its edge. */
var fade = (col, row) => {
	const distance = Math.hypot((col - 6) / (COLS / 2), (row - 3) / (ROWS / 2));
	return Math.min(1, Math.max(0, (1 - distance) / .45));
};
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate flex h-96 w-full max-w-xl items-center justify-center",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"aria-hidden": true,
			className: "absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]",
			children: Array.from({ length: 91 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "relative size-10",
				style: { opacity: fade(i % COLS, Math.floor(i / COLS)) },
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 31,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 32,
					columnNumber: 13
				}, this)]
			}, i, true, {
				fileName: _jsxFileName,
				lineNumber: 30,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 28,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDropdownMenu, {
			over: "center",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDropdownMenuTrigger, {
				className: "h-12 px-6 text-[15px]",
				children: ["Options", /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, {
					icon: ChevronDownIcon,
					className: "opacity-60"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 39,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 37,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDropdownMenuContent, { children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDropdownMenuItem, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: PencilIcon }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 43,
					columnNumber: 13
				}, this), "Rename"] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 42,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDropdownMenuItem, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: CopyIcon }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 47,
					columnNumber: 13
				}, this), "Duplicate"] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 46,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDropdownMenuItem, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Share08Icon }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 51,
					columnNumber: 13
				}, this), "Share"] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 50,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDropdownMenuSeparator, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 54,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDropdownMenuItem, {
					destructive: true,
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Delete02Icon }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 56,
						columnNumber: 13
					}, this), "Delete"]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 55,
					columnNumber: 11
				}, this)
			] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 41,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 36,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 27,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
