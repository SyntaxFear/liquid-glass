import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { t as GlassKnob } from "./glass-knob-dZk4N-Tp.js";
//#region src/docs/demos/glass-knob-row.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-knob-row.tsx";
var start = {
	gain: 62,
	bass: 45,
	mid: 50,
	treble: 55,
	echo: 20
};
var knobs = [
	{
		key: "gain",
		label: "Gain"
	},
	{
		key: "bass",
		label: "Bass"
	},
	{
		key: "mid",
		label: "Mid"
	},
	{
		key: "treble",
		label: "Treble"
	},
	{
		key: "echo",
		label: "Echo"
	}
];
function Demo() {
	const [last, setLast] = (0, import_react.useState)("Nothing changed yet");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
		className: "flex w-full max-w-lg flex-col gap-5 p-6",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex flex-wrap justify-center gap-x-6 gap-y-5",
			children: knobs.map(({ key, label }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassKnob, {
				size: "sm",
				label,
				defaultValue: start[key],
				onValueCommit: (value) => setLast(`${label} at ${value}`)
			}, key, false, {
				fileName: _jsxFileName,
				lineNumber: 23,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 21,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
			"aria-live": "polite",
			className: "text-center text-[13px] leading-5 opacity-70",
			children: last
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 26,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 20,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
