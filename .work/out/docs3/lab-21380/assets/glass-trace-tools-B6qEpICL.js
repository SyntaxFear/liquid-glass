import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassCodeBlock } from "./glass-code-block-C3IA4XdB.js";
import { r as GlassTrace } from "./glass-trace-OhHH2Cqr.js";
//#region src/docs/demos/glass-trace-tools.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-trace-tools.tsx";
var call = JSON.stringify({
	from: "Tbilisi",
	to: "Stepantsminda",
	date: "2026-10-30",
	seats: 3
}, null, 2);
var steps = [
	{
		id: "think",
		kind: "think",
		title: "Thought about who drives",
		duration: 2100,
		detail: "Three people and skis: the small car will not do. A van from the station, or a jeep with a driver."
	},
	{
		id: "vans",
		kind: "tool",
		title: "find_vans",
		status: "failed",
		duration: 5e3,
		detail: "The timetable did not answer within 5 seconds."
	},
	{
		id: "jeeps",
		kind: "tool",
		title: "find_jeeps",
		duration: 840,
		detail: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCodeBlock, {
			size: "sm",
			lang: "json",
			code: call
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 9,
			columnNumber: 76
		}, void 0)
	},
	{
		id: "compare",
		title: "Compared 4 offers",
		duration: 3300
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-[24rem] w-full max-w-md flex-col gap-4 text-[15px] leading-6 text-neutral-900 dark:text-white",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTrace, {
			defaultOpen: true,
			steps,
			duration: 11240
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 18,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: "Nino has a jeep with room for three and the skis: 180 ₾ there and back." }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 19,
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
