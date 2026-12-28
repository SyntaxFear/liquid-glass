import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { n as GlassChoiceCard, r as GlassChoiceCardGroup } from "./glass-choice-card-CYTxGDIj.js";
//#region src/docs/demos/glass-choice-card-multiple.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-choice-card-multiple.tsx";
var extras = [
	{
		value: "guide",
		title: "A guide",
		price: 90,
		description: "All day, in English or Georgian.",
		parts: ["Up to six people", "Knows the snow"]
	},
	{
		value: "horse",
		title: "A horse",
		price: 60,
		description: "For the bags, or for tired legs.",
		parts: ["Carries 60 kg", "With its owner"]
	},
	{
		value: "lunch",
		title: "Lunch at the hut",
		price: 18,
		description: "Khachapuri, soup and tea at noon.",
		parts: ["Without meat too"]
	},
	{
		value: "drone",
		title: "A drone",
		price: 40,
		description: "Not flying until the wind drops.",
		parts: ["Back on Saturday"],
		disabled: true
	}
];
function Demo() {
	const [chosen, setChosen] = (0, import_react.useState)(["guide"]);
	const total = extras.reduce((sum, { value, price }) => sum + (chosen.includes(value) ? price : 0), 0);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-xl flex-col gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChoiceCardGroup, {
			multiple: true,
			"aria-label": "Extras for the walk",
			name: "extras",
			value: chosen,
			onValueChange: setChosen,
			children: extras.map(({ value, title, price, description, parts, disabled }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChoiceCard, {
				value,
				title,
				trailing: `$${price}`,
				description,
				disabled,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
					className: "mt-3 list-disc space-y-1 ps-4 text-[13px] leading-5",
					children: parts.map((part) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: part }, part, false, {
						fileName: _jsxFileName,
						lineNumber: 25,
						columnNumber: 17
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 23,
					columnNumber: 13
				}, this)
			}, value, false, {
				fileName: _jsxFileName,
				lineNumber: 22,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 20,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex items-center justify-between gap-4 ps-4",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-live": "polite",
				className: "text-sm font-medium text-neutral-900 tabular-nums dark:text-white",
				children: [
					"$",
					total,
					" more"
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 32,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
				material: "tinted",
				className: "bg-[#0088ff] text-white dark:bg-[#0091ff]",
				children: "Add to the trip"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 35,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 31,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 19,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
