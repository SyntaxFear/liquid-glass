import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as Clock01Icon } from "./Clock01Icon-DIlRWCcp.js";
import { t as MusicNote03Icon } from "./MusicNote03Icon-CX-zI0R-.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { a as GlassPopoverTitle, i as GlassPopoverDescription } from "./glass-popover-DKfIDNEr.js";
import { t as GlassDynamicIsland } from "./glass-dynamic-island-CNnapcx_.js";
//#region src/docs/demos/glass-dynamic-island-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-dynamic-island-basic.tsx";
var COLS = 13;
var ROWS = 4;
/** 1 around the middle of the grid, falling to 0 at its edge. */
var fade = (col, row) => {
	const distance = Math.hypot((col - 6) / (COLS / 2), (row - 3 / 2) / (ROWS / 2));
	return Math.min(1, Math.max(0, (1 - distance) / .45));
};
function Demo() {
	const [timer, setTimer] = (0, import_react.useState)(true);
	const [song, setSong] = (0, import_react.useState)(false);
	const [minutes, setMinutes] = (0, import_react.useState)(8);
	const activities = [];
	if (timer) activities.push({
		id: "timer",
		label: "Pasta timer",
		leading: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Clock01Icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 32,
			columnNumber: 16
		}, this),
		trailing: `${minutes} min`,
		content: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopoverTitle, { children: "Pasta" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 36,
				columnNumber: 11
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopoverDescription, { children: `Ready in ${minutes} minutes. The water boils already.` }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 37,
				columnNumber: 11
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "grid grid-cols-2 gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
					size: "lg",
					onClick: () => setMinutes(minutes + 5),
					children: "5 minutes more"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 39,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
					size: "lg",
					onClick: () => setTimer(false),
					children: "Stop"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 42,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 38,
				columnNumber: 11
			}, this)
		] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 35,
			columnNumber: 9
		}, this)
	});
	if (song) activities.push({
		id: "song",
		label: "Now playing",
		leading: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: MusicNote03Icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 53,
			columnNumber: 16
		}, this),
		trailing: "Side B",
		content: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopoverTitle, { children: "Side B, third song" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 57,
				columnNumber: 11
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopoverDescription, { children: "In the kitchen, quietly." }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 58,
				columnNumber: 11
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
				size: "lg",
				onClick: () => setSong(false),
				children: "Stop"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 59,
				columnNumber: 11
			}, this)
		] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 56,
			columnNumber: 9
		}, this)
	});
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate flex h-[20rem] w-full max-w-xl flex-col items-center justify-between pt-6",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: "absolute inset-x-0 top-11 -z-10 flex -translate-y-1/2 justify-center overflow-clip",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "grid shrink-0 grid-cols-[repeat(13,40px)]",
					children: Array.from({ length: 52 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "relative size-10",
						style: { opacity: fade(i % COLS, Math.floor(i / COLS)) },
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 71,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 72,
							columnNumber: 15
						}, this)]
					}, i, true, {
						fileName: _jsxFileName,
						lineNumber: 70,
						columnNumber: 13
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 68,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 67,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDynamicIsland, { activities }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 77,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex gap-3",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
					size: "sm",
					onClick: () => setTimer(!timer),
					children: timer ? "Stop the timer" : "Start a timer"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 79,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
					size: "sm",
					onClick: () => setSong(!song),
					children: song ? "Stop the song" : "Play a song"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 82,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 78,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 66,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
