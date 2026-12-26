import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as RadioGroup } from "./RadioGroup-XZu-XlG3.js";
//#region src/docs/demos/radio-group.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/radio-group.tsx";
function Demo() {
	const [plan, setPlan] = (0, import_react.useState)("pro");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(RadioGroup, {
		label: "Plan",
		value: plan,
		onChange: setPlan,
		options: [
			{
				value: "free",
				label: "Free",
				description: "For personal projects"
			},
			{
				value: "pro",
				label: "Pro",
				description: "For a small team"
			},
			{
				value: "studio",
				label: "Studio",
				description: "For everyone you work with"
			}
		]
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 8,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
