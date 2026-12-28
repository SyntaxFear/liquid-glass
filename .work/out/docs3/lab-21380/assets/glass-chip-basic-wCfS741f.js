import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as GlassChipGroup, t as GlassChip } from "./glass-chip-D4VuKj53.js";
//#region src/docs/demos/glass-chip-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-chip-basic.tsx";
var stays = [
	{
		name: "Harbour House",
		has: [
			"By the water",
			"Breakfast",
			"Parking"
		]
	},
	{
		name: "Pine Lodge",
		has: [
			"Dogs welcome",
			"Parking",
			"Fireplace"
		]
	},
	{
		name: "The Old Mill",
		has: [
			"By the water",
			"Dogs welcome",
			"Breakfast",
			"Fireplace"
		]
	},
	{
		name: "Studio Nine",
		has: ["Breakfast", "Late check-in"]
	},
	{
		name: "Cliff Cabin",
		has: [
			"By the water",
			"Dogs welcome",
			"Late check-in",
			"Parking"
		]
	}
];
var filters = [
	"By the water",
	"Dogs welcome",
	"Breakfast",
	"Parking",
	"Fireplace",
	"Late check-in"
];
function Demo() {
	const [chosen, setChosen] = (0, import_react.useState)(["By the water"]);
	const found = stays.filter((stay) => chosen.every((filter) => stay.has.includes(filter)));
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-sm flex-col gap-5",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChipGroup, {
			"aria-label": "Filter the stays",
			size: "lg",
			children: filters.map((filter) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChip, {
				pressed: chosen.includes(filter),
				onPressedChange: (on) => setChosen((was) => on ? [...was, filter] : was.filter((other) => other !== filter)),
				children: filter
			}, filter, false, {
				fileName: _jsxFileName,
				lineNumber: 24,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 22,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "min-h-16 text-sm leading-5",
			"aria-live": "polite",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "font-medium text-neutral-900 dark:text-white",
				children: [
					found.length,
					" of ",
					stays.length,
					" stays"
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 30,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "mt-0.5 text-neutral-600 dark:text-neutral-400",
				children: found.map((stay) => stay.name).join(", ") || "None has all of these."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 33,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 29,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 21,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
