import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { a as GlassFieldLabel, t as GlassField } from "./glass-field-BgcIQb0E.js";
import { n as GlassCombobox } from "./glass-combobox-Dbpg-BIA.js";
//#region src/docs/demos/glass-combobox-basic.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-combobox-basic.tsx";
var airports = [
	{
		value: "AMS",
		label: "Amsterdam",
		description: "AMS, Schiphol"
	},
	{
		value: "ATH",
		label: "Athens",
		description: "ATH, Eleftherios Venizelos"
	},
	{
		value: "BCN",
		label: "Barcelona",
		description: "BCN, El Prat"
	},
	{
		value: "CPH",
		label: "Copenhagen",
		description: "CPH, Kastrup"
	},
	{
		value: "DUB",
		label: "Dublin",
		description: "DUB, Collinstown"
	},
	{
		value: "HEL",
		label: "Helsinki",
		description: "HEL, Vantaa"
	},
	{
		value: "LIS",
		label: "Lisbon",
		description: "LIS, Humberto Delgado"
	},
	{
		value: "OSL",
		label: "Oslo",
		description: "OSL, Gardermoen"
	},
	{
		value: "TBS",
		label: "Tbilisi",
		description: "TBS, Shota Rustaveli"
	},
	{
		value: "VIE",
		label: "Vienna",
		description: "VIE, Schwechat"
	}
];
var COLS = 13;
var ROWS = 13;
/** 1 around the middle of the grid, falling to 0 at its edge. */
var fade = (col, row) => {
	const distance = Math.hypot((col - 6) / (COLS / 2), (row - 6) / (ROWS / 2));
	return Math.min(1, Math.max(0, (1 - distance) / .45));
};
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate flex h-[30rem] w-full max-w-xl items-start justify-center pt-8",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"aria-hidden": true,
			className: "absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]",
			children: Array.from({ length: 169 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "relative size-10",
				style: { opacity: fade(i % COLS, Math.floor(i / COLS)) },
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 35,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 36,
					columnNumber: 13
				}, this)]
			}, i, true, {
				fileName: _jsxFileName,
				lineNumber: 34,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 32,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassField, {
			name: "to",
			className: "w-72",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldLabel, { children: "Flying to" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 41,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCombobox, {
				size: "lg",
				options: airports,
				placeholder: "City or airport",
				empty: "No airport found",
				clearLabel: "Clear airport",
				className: "w-full"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 42,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 40,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 31,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
