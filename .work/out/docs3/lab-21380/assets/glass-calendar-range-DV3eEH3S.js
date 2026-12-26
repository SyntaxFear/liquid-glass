import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassCalendar } from "./glass-calendar-TVFrLGlN.js";
//#region src/docs/demos/glass-calendar-range.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-calendar-range.tsx";
function Demo() {
	const [stay, setStay] = (0, import_react.useState)(["2027-05-27", "2027-06-02"]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCalendar, {
		mode: "range",
		months: 2,
		"aria-label": "Your stay",
		value: stay,
		onValueChange: setStay,
		minDays: 3,
		unavailable: [{
			from: "2027-05-11",
			to: "2027-05-14"
		}, "2027-06-19"]
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 10,
		columnNumber: 10
	}, this);
}
//#endregion
export { Demo as default };
