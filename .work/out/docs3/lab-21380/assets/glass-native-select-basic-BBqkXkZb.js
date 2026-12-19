import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { a as GlassFieldLabel, t as GlassField } from "./glass-field-BgcIQb0E.js";
import { t as GlassNativeSelect } from "./glass-native-select-DlENNbKZ.js";
//#region src/docs/demos/glass-native-select-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-native-select-basic.tsx";
var cities = [
	{
		value: "Europe/Lisbon",
		label: "Lisbon",
		group: "Europe"
	},
	{
		value: "Europe/Oslo",
		label: "Oslo",
		group: "Europe"
	},
	{
		value: "Europe/Istanbul",
		label: "Istanbul",
		group: "Europe"
	},
	{
		value: "Africa/Accra",
		label: "Accra",
		group: "Africa"
	},
	{
		value: "Africa/Nairobi",
		label: "Nairobi",
		group: "Africa"
	},
	{
		value: "Asia/Tbilisi",
		label: "Tbilisi",
		group: "Asia"
	},
	{
		value: "Asia/Dubai",
		label: "Dubai",
		group: "Asia"
	},
	{
		value: "Asia/Kolkata",
		label: "Mumbai",
		group: "Asia"
	},
	{
		value: "Asia/Tokyo",
		label: "Tokyo",
		group: "Asia"
	},
	{
		value: "America/Mexico_City",
		label: "Mexico City",
		group: "Americas"
	},
	{
		value: "America/New_York",
		label: "New York",
		group: "Americas"
	},
	{
		value: "America/Sao_Paulo",
		label: "São Paulo",
		group: "Americas"
	}
];
var COLS = 13;
var ROWS = 7;
/** 1 around the middle of the grid, falling to 0 at its edge. */
var fade = (col, row) => {
	const distance = Math.hypot((col - 6) / (COLS / 2), (row - 3) / (ROWS / 2));
	return Math.min(1, Math.max(0, (1 - distance) / .45));
};
function Demo() {
	const [city, setCity] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate flex h-[18rem] w-full max-w-xl items-center justify-center",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"aria-hidden": true,
			className: "absolute top-[calc(50%+14px)] left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]",
			children: Array.from({ length: 91 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "relative size-10",
				style: { opacity: fade(i % COLS, Math.floor(i / COLS)) },
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 41,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 42,
					columnNumber: 13
				}, this)]
			}, i, true, {
				fileName: _jsxFileName,
				lineNumber: 40,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 38,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassField, {
			name: "city",
			className: "w-64",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldLabel, { children: "Where you work" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 47,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNativeSelect, {
				size: "lg",
				placeholder: "Choose a city",
				options: cities,
				value: city,
				onValueChange: setCity,
				className: "w-full"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 48,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 46,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 37,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
