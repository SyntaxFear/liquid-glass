import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { c as GlassMenuRadioItem, s as GlassMenuRadioGroup } from "./glass-menu-B3wY9_5Z.js";
import { a as GlassFieldLabel, t as GlassField } from "./glass-field-BgcIQb0E.js";
import { n as GlassInputGroupButton, r as GlassInputGroupInput, t as GlassInputGroup } from "./glass-input-group-C9O75U5H.js";
import { a as GlassDropdownMenuTrigger, n as GlassDropdownMenuContent, t as GlassDropdownMenu } from "./glass-dropdown-menu-P2WMwwjz.js";
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/ArrowDown01Icon.js
var ArrowDown01Icon = [["path", {
	d: "M18 9.00005C18 9.00005 13.5811 15 12 15C10.4188 15 6 9 6 9",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	strokeWidth: "1.5",
	key: "0"
}]];
//#endregion
//#region src/docs/demos/glass-input-group-menu.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-input-group-menu.tsx";
var units = [
	{
		short: "kg",
		name: "Kilograms"
	},
	{
		short: "lb",
		name: "Pounds"
	},
	{
		short: "st",
		name: "Stones"
	}
];
function Demo() {
	const [unit, setUnit] = (0, import_react.useState)(units[0]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex h-72 w-64 max-w-full items-start",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassField, {
			name: "weight",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFieldLabel, { children: "Weight of the parcel" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 23,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDropdownMenu, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroup, {
				size: "lg",
				className: "w-full",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroupInput, {
					inputMode: "decimal",
					defaultValue: "4.2"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 26,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDropdownMenuTrigger, {
					asChild: true,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInputGroupButton, {
						"aria-label": `Unit: ${unit.name}`,
						children: [unit.short, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: ArrowDown01Icon }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 30,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 28,
						columnNumber: 15
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 27,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 25,
				columnNumber: 11
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDropdownMenuContent, {
				align: "end",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuRadioGroup, {
					value: unit.short,
					onValueChange: (next) => setUnit(units.find((u) => u.short === next) ?? units[0]),
					children: units.map((u, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuRadioItem, {
						value: u.short,
						closeOnSelect: true,
						style: { "--glass-i": i },
						children: u.name
					}, u.short, false, {
						fileName: _jsxFileName,
						lineNumber: 38,
						columnNumber: 17
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 35,
					columnNumber: 13
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 34,
				columnNumber: 11
			}, this)] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 24,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 22,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 21,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
