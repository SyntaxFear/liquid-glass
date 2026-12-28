import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { n as DropletIcon, t as MountainIcon } from "./MountainIcon-rRK7wcCM.js";
import { n as GlassStatGroup, t as GlassStat } from "./glass-stat-CKB5z2j2.js";
//#region src/docs/demos/glass-stat-glass.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-stat-glass.tsx";
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative flex h-80 w-full max-w-2xl items-end overflow-hidden rounded-[28px] bg-[#7dd3fc] p-3",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: "absolute top-8 right-20 size-20 rounded-full bg-[#fde68a]"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 11,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: "absolute -bottom-44 -left-10 size-96 rounded-full bg-[#0f766e]"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 12,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: "absolute -right-16 -bottom-56 size-[28rem] rounded-full bg-[#134e4a]"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 13,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStatGroup, {
				variant: "glass",
				size: "sm",
				"aria-label": "Yesterday on the trail",
				className: "relative",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStat, {
						label: "Walked",
						value: 18.4,
						format: {
							style: "unit",
							unit: "kilometer"
						},
						change: .09
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 15,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStat, {
						icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: MountainIcon }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 16,
							columnNumber: 26
						}, this),
						label: "Climbed",
						value: 940,
						format: {
							style: "unit",
							unit: "meter"
						},
						change: .22
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 16,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStat, {
						icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: DropletIcon }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 17,
							columnNumber: 26
						}, this),
						label: "Water",
						value: 1.8,
						format: {
							style: "unit",
							unit: "liter"
						},
						change: -.14
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 17,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStat, {
						label: "Resting pulse",
						value: 58,
						change: -.03,
						goodWhen: "down"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 18,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 14,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 10,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
