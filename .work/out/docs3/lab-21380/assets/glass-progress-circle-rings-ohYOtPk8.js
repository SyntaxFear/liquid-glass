import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { n as DropletIcon, t as MountainIcon } from "./MountainIcon-rRK7wcCM.js";
import { i as GlassProgressCircle } from "./glass-progress-circle-DoHthBFM.js";
//#region src/docs/demos/glass-progress-circle-rings.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-progress-circle-rings.tsx";
function Demo() {
	const [glasses, setGlasses] = (0, import_react.useState)(5);
	const goals = [
		{
			label: "Steps",
			value: 14200,
			max: 18e3,
			color: "#3291FF",
			text: "14,200 of 18,000"
		},
		{
			label: "Climb",
			value: 640,
			max: 900,
			color: "#34c759",
			text: "640 of 900 m"
		},
		{
			label: "Water",
			value: glasses,
			max: 8,
			color: "#ff8d28",
			text: `${glasses} of 8 glasses`
		}
	];
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex flex-col items-center gap-7",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex items-center gap-7",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassProgressCircle, {
				size: "lg",
				"aria-label": "Today on the trail",
				rings: goals,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, {
					icon: MountainIcon,
					className: "size-5"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 22,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 21,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
				className: "flex flex-col gap-2.5 text-[13px] leading-5",
				children: goals.map(({ label, color, text }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
					className: "flex items-center gap-2.5",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "size-2 rounded-full",
							style: { background: color }
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 28,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "font-medium text-neutral-900 dark:text-white",
							children: label
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 29,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "text-neutral-600 tabular-nums dark:text-neutral-400",
							children: text
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 30,
							columnNumber: 15
						}, this)
					]
				}, label, true, {
					fileName: _jsxFileName,
					lineNumber: 26,
					columnNumber: 13
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 24,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 20,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: DropletIcon }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 35,
				columnNumber: 26
			}, this),
			iconPosition: "start",
			onClick: () => setGlasses(glasses === 8 ? 0 : glasses + 1),
			children: glasses === 8 ? "Start again" : "Drink a glass"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 35,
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
