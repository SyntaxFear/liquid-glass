import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as GlassWheelPicker } from "./glass-wheel-picker-CE4TkCgM.js";
//#region src/docs/demos/glass-wheel-picker-options.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-wheel-picker-options.tsx";
var flavours = [
	{
		value: "vanilla",
		label: "Vanilla"
	},
	{
		value: "chocolate",
		label: "Chocolate"
	},
	{
		value: "strawberry",
		label: "Strawberry",
		disabled: true
	},
	{
		value: "pistachio",
		label: "Pistachio"
	},
	{
		value: "lemon",
		label: "Lemon"
	},
	{
		value: "hazelnut",
		label: "Hazelnut",
		disabled: true
	},
	{
		value: "mango",
		label: "Mango"
	},
	{
		value: "coconut",
		label: "Coconut"
	}
];
function Demo() {
	const [flavour, setFlavour] = (0, import_react.useState)("pistachio");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex flex-col items-center gap-4",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassWheelPicker, {
			"aria-label": "Flavour",
			loop: true,
			options: flavours,
			value: flavour,
			onValueChange: setFlavour,
			className: "w-56"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 22,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
			"aria-live": "polite",
			className: "text-sm text-neutral-600 dark:text-neutral-400",
			children: ["One scoop of ", flavours.find((one) => one.value === flavour)?.label.toLowerCase()]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 23,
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
