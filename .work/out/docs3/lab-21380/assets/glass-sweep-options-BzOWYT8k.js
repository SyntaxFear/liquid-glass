import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as require_react_dom } from "./index-D1FPASuO.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { n as sweepPage, t as sweepFrom } from "./glass-sweep-Dn4GXKW_.js";
import { o as GlassTabs } from "./glass-tabs-D7UXpsOF.js";
//#region src/docs/demos/glass-sweep-options.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_react_dom = require_react_dom();
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-sweep-options.tsx";
var SETS = [
	{
		name: "Kit",
		colors: null
	},
	{
		name: "Green",
		colors: [
			"#0d4d1e",
			"#3fae2a",
			"#86d44a",
			"#e4f5dc"
		]
	},
	{
		name: "Ocean",
		colors: [
			"#18c8ff",
			"#2f6bff",
			"#5b3dff",
			"#19e0c4"
		]
	},
	{
		name: "Sunset",
		colors: [
			"#ffc233",
			"#ff7a2f",
			"#ff3d6e",
			"#b45cff"
		]
	},
	{
		name: "Candy",
		colors: [
			"#ff5ac8",
			"#ffc233",
			"#30d5ff",
			"#8a5cff"
		]
	},
	{
		name: "Mono",
		colors: [
			"#f0f0f5",
			"#b9bcc8",
			"#f0f0f5",
			"#8f93a3"
		]
	}
];
/** What the four fields show while the kit's palette is on: its own colours, near enough. */
var KIT = [
	"#35d6f2",
	"#2f7dff",
	"#5a4bff",
	"#9a4dff"
];
var same = (a, b) => a && b ? a.join() === b.join() : a === b;
var COLS = 13;
var ROWS = 9;
/** 1 around the middle of the grid, falling to 0 at its edge. */
var fade = (col, row) => {
	const distance = Math.hypot((col - 6) / (COLS / 2), (row - 4) / (ROWS / 2));
	return Math.min(1, Math.max(0, (1 - distance) / .45));
};
function Demo() {
	const [from, setFrom] = (0, import_react.useState)("top");
	const [colors, setColors] = (0, import_react.useState)(SETS[2].colors);
	const [turned, setTurned] = (0, import_react.useState)(false);
	const turning = (0, import_react.useRef)(false);
	const play = (button) => {
		if (turning.current) return;
		turning.current = true;
		const work = new Promise((done) => setTimeout(done, 300));
		const change = () => {
			turning.current = false;
			(0, import_react_dom.flushSync)(() => setTurned((was) => !was));
		};
		if (!sweepPage({
			...sweepFrom(button, from),
			colors,
			work,
			change
		})) work.then(change);
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate grid h-[27rem] w-full max-w-xl grid-cols-1 grid-rows-[1fr_auto_1fr] justify-items-center text-neutral-900 dark:text-white",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: "absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]",
				children: Array.from({ length: 117 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "relative size-10",
					style: { opacity: fade(i % COLS, Math.floor(i / COLS)) },
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 64,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 65,
						columnNumber: 13
					}, this)]
				}, i, true, {
					fileName: _jsxFileName,
					lineNumber: 63,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 61,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex flex-col items-center justify-end gap-3 pb-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTabs, {
						"aria-label": "Where the wave comes from",
						size: "sm",
						value: from,
						onValueChange: setFrom,
						options: [
							{
								value: "top",
								label: "Top"
							},
							{
								value: "bottom",
								label: "Bottom"
							},
							{
								value: "left",
								label: "Left"
							},
							{
								value: "right",
								label: "Right"
							},
							{
								value: "center",
								label: "Button"
							}
						]
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 70,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						role: "group",
						"aria-label": "Colours",
						className: "flex max-w-[13rem] flex-wrap justify-center gap-1 sm:max-w-none",
						children: SETS.map((set) => {
							const on = same(colors, set.colors);
							return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								"aria-pressed": on,
								onClick: () => setColors(set.colors),
								className: `h-7 rounded-full px-3 text-xs font-medium transition-colors ${on ? "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900" : "bg-black/[0.05] text-neutral-600 hover:text-neutral-900 dark:bg-white/[0.08] dark:text-neutral-400 dark:hover:text-white"}`,
								children: set.name
							}, set.name, false, {
								fileName: _jsxFileName,
								lineNumber: 87,
								columnNumber: 15
							}, this);
						})
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 83,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex h-9 items-center gap-2",
						children: (colors ?? KIT).map((color, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
							type: "color",
							"aria-label": `Colour ${i + 1}`,
							value: color,
							onChange: (event) => setColors((colors ?? KIT).map((was, j) => j === i ? event.target.value : was)),
							className: "size-9 cursor-pointer rounded-full border-0 bg-transparent p-0 [&::-moz-color-swatch]:rounded-full [&::-moz-color-swatch]:border-0 [&::-webkit-color-swatch]:rounded-full [&::-webkit-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0"
						}, i, false, {
							fileName: _jsxFileName,
							lineNumber: 102,
							columnNumber: 13
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 100,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 69,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
				size: "lg",
				onClick: (event) => play(event.currentTarget),
				children: turned ? "Play it back" : "Play"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 113,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex flex-col items-center gap-3 px-4 pt-6 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "text-sm font-medium",
					children: turned ? "Page two" : "Page one"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 117,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("code", {
					className: "max-w-full font-mono text-xs break-words text-neutral-600 dark:text-neutral-400",
					children: [
						"sweepPage(",
						"{",
						" ...sweepFrom(button, '",
						from,
						"'), colors: ",
						colors ? `['${colors.join("', '")}']` : "null",
						", work, change ",
						"}",
						")"
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 118,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 116,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 60,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
