import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassStepperPrevious, n as GlassStepperNext, t as GlassStepper } from "./glass-stepper-CzTz1l5L.js";
//#region src/docs/demos/glass-stepper-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-stepper-basic.tsx";
var names = [
	"Address",
	"Delivery",
	"Payment",
	"Review"
];
function Demo() {
	const [step, setStep] = (0, import_react.useState)("Delivery");
	const [placed, setPlaced] = (0, import_react.useState)(false);
	const last = step === "Review";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStepper, {
		"aria-label": "Checkout",
		steps: names.map((name) => ({
			value: name,
			label: name,
			done: placed || void 0
		})),
		value: step,
		onValueChange: (next) => {
			setStep(next);
			setPlaced(false);
		},
		className: "max-w-xl",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "mt-10 flex justify-center gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStepperPrevious, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 26,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStepperNext, {
				onClick: last ? () => setPlaced(true) : void 0,
				children: placed ? "Order placed" : last ? "Place order" : "Next"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 27,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 25,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 15,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
