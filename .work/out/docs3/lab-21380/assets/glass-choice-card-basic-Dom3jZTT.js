import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as GlassChoiceCard, r as GlassChoiceCardGroup } from "./glass-choice-card-CYTxGDIj.js";
//#region src/docs/demos/glass-choice-card-basic.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-choice-card-basic.tsx";
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChoiceCardGroup, {
		"aria-label": "Delivery",
		defaultValue: "standard",
		className: "max-w-2xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChoiceCard, {
				value: "standard",
				title: "Standard",
				trailing: "Free",
				description: "With you on Thursday or Friday."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 8,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChoiceCard, {
				value: "express",
				title: "Express",
				trailing: "$12",
				description: "Tomorrow before noon, with a text on the way."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 9,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassChoiceCard, {
				value: "pickup",
				title: "Pick up",
				trailing: "Free",
				description: "Today from five, at the shop on Kiacheli Street."
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 10,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 7,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
