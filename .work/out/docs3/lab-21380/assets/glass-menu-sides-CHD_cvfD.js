import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as ArrowLeft02Icon } from "./ArrowLeft02Icon-CTnuhS_6.js";
import { t as ArrowRight02Icon } from "./ArrowRight02Icon-CjOG-QUH.js";
import { t as ArrowUp02Icon } from "./ArrowUp02Icon-BClBJOyi.js";
import { a as GlassMenuItem, m as GlassMenuTrigger, r as GlassMenuContent, t as GlassMenu } from "./glass-menu-B3wY9_5Z.js";
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/ArrowDown02Icon.js
var ArrowDown02Icon = [["path", {
	d: "M12 18.502V5.00195",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	strokeWidth: "1.5",
	key: "0"
}], ["path", {
	d: "M18 13.002C18 13.002 13.5811 19.0019 12 19.002C10.4188 19.002 6 13.002 6 13.002",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	strokeWidth: "1.5",
	key: "1"
}]];
//#endregion
//#region src/docs/demos/glass-menu-sides.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-menu-sides.tsx";
var COLS = 13;
var ROWS = 11;
/** 1 around the middle of the grid, falling to 0 at its edge. */
var fade = (col, row) => {
	const distance = Math.hypot((col - 6) / (COLS / 2), (row - 5) / (ROWS / 2));
	return Math.min(1, Math.max(0, (1 - distance) / .45));
};
var sides = [
	{
		side: "top",
		label: "Open above",
		icon: ArrowUp02Icon,
		place: "col-start-2 row-start-1"
	},
	{
		side: "left",
		label: "Open to the left",
		icon: ArrowLeft02Icon,
		place: "col-start-1 row-start-2"
	},
	{
		side: "right",
		label: "Open to the right",
		icon: ArrowRight02Icon,
		place: "col-start-3 row-start-2"
	},
	{
		side: "bottom",
		label: "Open below",
		icon: ArrowDown02Icon,
		place: "col-start-2 row-start-3"
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate flex h-[34rem] w-full max-w-xl items-center justify-center",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"aria-hidden": true,
			className: "absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]",
			children: Array.from({ length: 143 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "relative size-10",
				style: { opacity: fade(i % COLS, Math.floor(i / COLS)) },
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 30,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 31,
					columnNumber: 13
				}, this)]
			}, i, true, {
				fileName: _jsxFileName,
				lineNumber: 29,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 27,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "grid grid-cols-3 grid-rows-3 gap-2",
			children: sides.map(({ side, label, icon, place }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: place,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenu, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuTrigger, {
					"aria-label": label,
					className: "w-12 px-0",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 40,
						columnNumber: 17
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 39,
					columnNumber: 15
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuContent, {
					side,
					align: "center",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuItem, { children: "Rename" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 43,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuItem, { children: "Duplicate" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 44,
							columnNumber: 17
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuItem, { children: "Archive" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 45,
							columnNumber: 17
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 42,
					columnNumber: 15
				}, this)] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 38,
					columnNumber: 13
				}, this)
			}, side, false, {
				fileName: _jsxFileName,
				lineNumber: 37,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 35,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 26,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
