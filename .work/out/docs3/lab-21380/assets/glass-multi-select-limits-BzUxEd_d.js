import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { a as GlassFieldLabel, i as GlassFieldHint, t as GlassField } from "./glass-field-BgcIQb0E.js";
import { t as GlassMultiSelect } from "./glass-multi-select-C2YimAoh.js";
//#region src/docs/demos/glass-multi-select-limits.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-multi-select-limits.tsx";
var stops = [
	{
		value: "kazbegi",
		label: "Kazbegi",
		description: "Mountains, 3 h"
	},
	{
		value: "kutaisi",
		label: "Kutaisi",
		description: "Old town, 3 h"
	},
	{
		value: "mestia",
		label: "Mestia",
		description: "Towers, 8 h"
	},
	{
		value: "sighnaghi",
		label: "Sighnaghi",
		description: "Vineyards, 2 h"
	},
	{
		value: "batumi",
		label: "Batumi",
		description: "Sea, 6 h"
	}
];
var languages = [
	"Arabic",
	"English",
	"French",
	"Georgian",
	"German",
	"Hindi",
	"Italian",
	"Japanese",
	"Spanish"
].map((label) => ({
	value: label,
	label
}));
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex h-[32rem] w-80 max-w-full flex-col gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassField, {
			name: "stops",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldLabel, { children: "Stops" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 19,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMultiSelect, {
				options: stops,
				defaultValue: ["kazbegi", "sighnaghi"],
				max: 3,
				maxLabel: (max) => `A week has room for ${max}`,
				placeholder: "Add a stop",
				className: "w-full"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 20,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 18,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassField, {
			name: "languages",
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldLabel, { children: "Languages of the guide" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 23,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMultiSelect, {
					options: languages,
					defaultValue: [
						"English",
						"Georgian",
						"Italian"
					],
					summary: (count) => `${count} ${count === 1 ? "language" : "languages"}`,
					placeholder: "Any",
					className: "w-full"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 24,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldHint, { children: "One of them is enough." }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 25,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 22,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 17,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
