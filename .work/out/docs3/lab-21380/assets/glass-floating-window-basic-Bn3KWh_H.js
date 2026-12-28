import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { P as PRESS, g as Glyph, u as FOCUS } from "./glass-parts-DyUxHPok.js";
import { t as RangeSlider } from "./RangeSlider-BmpX-nUk.js";
import { t as GlassFloatingWindow } from "./glass-floating-window-A9Dadbty.js";
//#region src/docs/demos/glass-floating-window-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-floating-window-basic.tsx";
var colours = [
	{
		name: "Blue",
		value: "#0a84ff"
	},
	{
		name: "Green",
		value: "#30d158"
	},
	{
		name: "Yellow",
		value: "#ffd60a"
	},
	{
		name: "Orange",
		value: "#ff9f0a"
	},
	{
		name: "Red",
		value: "#ff375f"
	},
	{
		name: "Purple",
		value: "#bf5af2"
	}
];
function Demo() {
	const [colour, setColour] = (0, import_react.useState)(colours[0].value);
	const [size, setSize] = (0, import_react.useState)(56);
	const [corner, setCorner] = (0, import_react.useState)(24);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate h-[30rem] w-full max-w-2xl overflow-clip rounded-[20px] border border-black/10 bg-white text-neutral-900 dark:border-white/12 dark:bg-[#1c1d20] dark:text-white",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: "absolute inset-0 grid grid-cols-6 grid-rows-4 gap-3 p-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "col-span-2 row-span-2 rounded-2xl bg-[#ff6b3d]" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 28,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "col-span-4 rounded-2xl bg-[#ffd60a]" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 29,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "col-span-3 rounded-2xl bg-[#64d2ff]" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 30,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "row-span-3 rounded-2xl bg-[#ff375f]" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 31,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "col-span-3 row-span-2 rounded-2xl bg-[#30d158]" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 32,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "col-span-2 row-span-2 rounded-2xl bg-[#bf5af2]" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 33,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 27,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "absolute inset-0 grid place-items-center",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "transition-[border-radius] duration-150",
					style: {
						width: `${size * 3}px`,
						height: `${size * 2}px`,
						background: colour,
						borderRadius: corner
					}
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 36,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 35,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFloatingWindow, {
				inline: true,
				title: "Shape",
				corner: "top-end",
				width: 260,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "flex flex-col gap-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							role: "group",
							"aria-label": "Colour",
							className: "flex justify-between",
							children: colours.map(({ name, value }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
								type: "button",
								"aria-label": name,
								"aria-pressed": value === colour,
								onClick: () => setColour(value),
								className: `grid size-7 cursor-pointer place-items-center rounded-full text-black forced-color-adjust-none ${PRESS} ${FOCUS}`,
								style: { background: value },
								children: value === colour && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "check" }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 44,
									columnNumber: 38
								}, this)
							}, value, false, {
								fileName: _jsxFileName,
								lineNumber: 43,
								columnNumber: 15
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 40,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(RangeSlider, {
							label: "Size",
							value: size,
							onChange: setSize,
							min: 24,
							max: 100,
							size: "sm"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 48,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(RangeSlider, {
							label: "Corners",
							value: corner,
							onChange: setCorner,
							max: 64,
							size: "sm"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 49,
							columnNumber: 11
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 39,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 38,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 26,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
