import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import "./glass-parts-DyUxHPok.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { n as CompassIcon, t as GlassTour } from "./glass-tour-F_Dv49Hs.js";
import { n as GlassToggleGroupItem, t as GlassToggleGroup } from "./glass-toggle-group-Dv7ZRSdp.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
//#region src/docs/demos/glass-tour-interactive.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-tour-interactive.tsx";
var steps = [{
	target: "#tour-day",
	title: "Choose a day",
	content: "Press one: it works while it is shown.",
	interactive: true
}, {
	target: "#tour-seats",
	title: "Seats on that day",
	content: "They came with the day. Before it was chosen there was nothing here to show."
}];
var days = [
	{
		id: "fri",
		name: "Fri",
		date: 9,
		seats: 6
	},
	{
		id: "sat",
		name: "Sat",
		date: 10,
		seats: 2
	},
	{
		id: "sun",
		name: "Sun",
		date: 11,
		seats: 9
	}
];
function Demo() {
	const [touring, setTouring] = (0, import_react.useState)(false);
	const [step, setStep] = (0, import_react.useState)(0);
	const [day, setDay] = (0, import_react.useState)(null);
	const seats = days.find(({ id }) => id === day)?.seats;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-sm flex-col items-center gap-8 pb-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
				className: "flex h-44 w-full flex-col items-start gap-4 p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h3", {
						className: "ps-1 text-[17px] leading-6 font-semibold",
						children: "Wine in Kakheti"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 33,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToggleGroup, {
						id: "tour-day",
						"aria-label": "Day",
						deselectable: false,
						value: day,
						onValueChange: (next) => {
							setDay(next);
							if (touring && step === 0) setStep(1);
						},
						children: days.map(({ id, name, date }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToggleGroupItem, {
							value: id,
							children: `${name} ${date}`
						}, id, false, {
							fileName: _jsxFileName,
							lineNumber: 45,
							columnNumber: 13
						}, this))
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 34,
						columnNumber: 9
					}, this),
					seats && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						id: "tour-seats",
						className: `rounded-full px-1 text-sm text-neutral-600 dark:text-neutral-400 in-data-[glass-tone]:text-current/70!`,
						children: [seats, " seats left, $140 each"]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 51,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 32,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
				size: "lg",
				icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: CompassIcon }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 58,
					columnNumber: 15
				}, this),
				iconPosition: "start",
				onClick: () => {
					setDay(null);
					setTouring(true);
				},
				children: "How do I book?"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 56,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTour, {
				steps,
				open: touring,
				onOpenChange: setTouring,
				step,
				onStepChange: setStep
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 67,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 31,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
