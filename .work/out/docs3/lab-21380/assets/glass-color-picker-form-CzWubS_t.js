import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as GlassColorPicker } from "./glass-color-picker-CFKy7Gfj.js";
import { a as GlassFieldLabel, t as GlassField } from "./glass-field-BgcIQb0E.js";
//#region src/docs/demos/glass-color-picker-form.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-color-picker-form.tsx";
var parts = [
	{
		name: "paper",
		label: "Paper",
		at: "#fdf3e1"
	},
	{
		name: "ribbon",
		label: "Ribbon",
		at: "#ff8d28"
	},
	{
		name: "ink",
		label: "Ink",
		at: "#40231a"
	}
];
function Demo() {
	const [colors, setColors] = (0, import_react.useState)(Object.fromEntries(parts.map(({ name, at }) => [name, at])));
	const [saved, setSaved] = (0, import_react.useState)(0);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("form", {
		className: "flex w-full max-w-lg flex-col items-center gap-8 sm:flex-row sm:gap-12",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "relative flex h-48 w-64 shrink-0 flex-col items-center justify-center gap-1 overflow-hidden rounded-3xl",
			style: {
				backgroundColor: colors.paper,
				color: colors.ink
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-hidden": true,
					className: "absolute inset-y-0 start-8 w-4",
					style: { backgroundColor: colors.ribbon }
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 20,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "ps-8 text-xl font-semibold",
					children: "Mei turns forty"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 21,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "ps-8 text-sm font-medium",
					children: "Saturday, 7 pm"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 22,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 19,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex w-full max-w-56 flex-col gap-3",
			children: [parts.map(({ name, label }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassField, {
				name,
				orientation: "horizontal",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldLabel, { children: label }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 27,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassColorPicker, {
					showValue: false,
					chooseLabel: label,
					value: colors[name],
					onValueChange: (next) => setColors((all) => ({
						...all,
						[name]: next
					})),
					onValueCommit: () => setSaved((n) => n + 1)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 28,
					columnNumber: 13
				}, this)]
			}, name, true, {
				fileName: _jsxFileName,
				lineNumber: 26,
				columnNumber: 11
			}, this)), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				"aria-live": "polite",
				className: "text-[13px] text-neutral-600 dark:text-neutral-400",
				children: saved ? `Saved, ${saved === 1 ? "once" : `${saved} times`}` : "Nothing changed yet"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 31,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 24,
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
