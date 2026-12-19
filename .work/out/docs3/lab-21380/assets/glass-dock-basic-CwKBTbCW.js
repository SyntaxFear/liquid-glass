import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as Calendar03Icon } from "./Calendar03Icon-CKM_i-AH.js";
import { t as Delete02Icon } from "./Delete02Icon-Bh7ZzeQT.js";
import { t as Mail01Icon } from "./Mail01Icon-gZU4HED7.js";
import { t as MusicNote03Icon } from "./MusicNote03Icon-CX-zI0R-.js";
import { t as Note01Icon } from "./Note01Icon-fecF-q_6.js";
import { n as GlassDockItem, r as GlassDockSeparator, t as GlassDock } from "./glass-dock-CqeWSlNr.js";
//#region src/docs/demos/glass-dock-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-dock-basic.tsx";
var COLS = 13;
var ROWS = 7;
/** 1 around the middle of the grid, falling to 0 at its edge. */
var fade = (col, row) => {
	const distance = Math.hypot((col - 6) / (COLS / 2), (row - 3) / (ROWS / 2));
	return Math.min(1, Math.max(0, (1 - distance) / .45));
};
function Demo() {
	const [notes, setNotes] = (0, import_react.useState)(false);
	const start = async () => {
		if (!notes) await new Promise((done) => setTimeout(done, 1600));
		setNotes(true);
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"aria-hidden": true,
			className: "absolute inset-x-0 top-1/2 -z-10 flex -translate-y-1/2 justify-center overflow-clip",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "grid shrink-0 grid-cols-[repeat(13,40px)]",
				children: Array.from({ length: 91 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "relative size-10",
					style: { opacity: fade(i % COLS, Math.floor(i / COLS)) },
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 32,
						columnNumber: 15
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 33,
						columnNumber: 15
					}, this)]
				}, i, true, {
					fileName: _jsxFileName,
					lineNumber: 31,
					columnNumber: 13
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 29,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 28,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDock, {
			"aria-label": "Apps",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDockItem, {
					label: "Mail",
					icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Mail01Icon }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 39,
						columnNumber: 43
					}, this),
					badge: 3,
					running: true
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 39,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDockItem, {
					label: "Calendar",
					icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Calendar03Icon }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 40,
						columnNumber: 47
					}, this),
					running: true
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 40,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDockItem, {
					label: "Notes",
					icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Note01Icon }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 41,
						columnNumber: 44
					}, this),
					running: notes,
					onSelect: start
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 41,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDockItem, {
					label: "Music",
					icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: MusicNote03Icon }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 42,
						columnNumber: 44
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 42,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDockSeparator, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 43,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDockItem, {
					label: "Bin",
					icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Delete02Icon }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 44,
						columnNumber: 42
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 44,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 38,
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
