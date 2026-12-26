import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassCardStack } from "./glass-card-stack-y_et1SPX.js";
//#region src/docs/demos/glass-card-stack-basic.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-card-stack-basic.tsx";
var tips = [
	{
		title: "Pack the tent last",
		text: "It is the first thing you want when it rains, so it goes on top of all the rest."
	},
	{
		title: "Eat before you are hungry",
		text: "A handful of nuts every hour keeps the legs going. A large lunch does not."
	},
	{
		title: "Turn back at two",
		text: "Whatever the top looks like by then. The way down takes longer than it seems."
	},
	{
		title: "Ask at the last house",
		text: "They know if the bridge is still there. The map was drawn before the winter."
	},
	{
		title: "Dry one pair of socks",
		text: "Keep them at the bottom of the sleeping bag, and never walk in them."
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCardStack, {
		"aria-label": "Tips for the hike",
		className: "max-w-72",
		children: tips.map(({ title, text }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("article", {
			className: "flex h-36 flex-col gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
				className: "text-[17px] leading-6 font-semibold",
				children: title
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 19,
				columnNumber: 11
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "text-sm leading-6 opacity-70",
				children: text
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 20,
				columnNumber: 11
			}, this)]
		}, title, true, {
			fileName: _jsxFileName,
			lineNumber: 18,
			columnNumber: 9
		}, this))
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 16,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
