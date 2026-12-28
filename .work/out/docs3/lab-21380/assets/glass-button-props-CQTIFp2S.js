import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as ArrowLeft02Icon } from "./ArrowLeft02Icon-CTnuhS_6.js";
import { t as ArrowRight02Icon } from "./ArrowRight02Icon-CjOG-QUH.js";
import { t as PlusIcon } from "./PlusIcon-DXMY4SYa.js";
//#region src/docs/demos/glass-button-props.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-button-props.tsx";
function Row({ prop, children }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("code", {
			className: "w-20 shrink-0 font-mono text-xs text-neutral-600 dark:text-neutral-400",
			children: prop
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 12,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "relative isolate flex flex-wrap items-center gap-2.5",
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 13,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 11,
		columnNumber: 5
	}, this);
}
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-xl flex-col gap-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Row, {
				prop: "material",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
						size: "lg",
						children: "Clear"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 23,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
						size: "lg",
						material: "tinted",
						className: "bg-blue-600 text-white",
						children: "Save"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 24,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
						size: "lg",
						material: "tinted",
						className: "bg-rose-600 text-white",
						children: "Delete"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 27,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
						size: "lg",
						material: "tinted",
						className: "border border-black/15 bg-white text-neutral-900",
						children: "Share"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 30,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 22,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Row, {
				prop: "tint",
				children: [
					0,
					.25,
					.5,
					.75,
					1
				].map((tint) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "relative isolate",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"aria-hidden": true,
						className: "absolute top-1/2 left-1/2 -z-10 size-16 -translate-1/2 rounded-full bg-[#ff6b35]"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 40,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
						size: "lg",
						tint,
						className: "w-20 px-0",
						children: tint
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 41,
						columnNumber: 13
					}, this)]
				}, tint, true, {
					fileName: _jsxFileName,
					lineNumber: 39,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 37,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Row, {
				prop: "size",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
						size: "sm",
						material: "tinted",
						className: "bg-emerald-600 text-white",
						children: "sm"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 49,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
						size: "md",
						material: "tinted",
						className: "bg-emerald-600 text-white",
						children: "md"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 52,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
						size: "lg",
						material: "tinted",
						className: "bg-emerald-600 text-white",
						children: "lg"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 55,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
						size: "xl",
						material: "tinted",
						className: "bg-emerald-600 text-white",
						children: "xl"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 58,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 48,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Row, {
				prop: "icon",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
						size: "lg",
						icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: ArrowLeft02Icon }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 65,
							columnNumber: 38
						}, this),
						iconPosition: "start",
						children: "Back"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 65,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
						size: "lg",
						material: "tinted",
						className: "bg-violet-600 text-white",
						icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: ArrowRight02Icon }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 68,
							columnNumber: 93
						}, this),
						children: "Next"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 68,
						columnNumber: 9
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
						size: "lg",
						material: "tinted",
						"aria-label": "Add",
						className: "w-12 bg-amber-500 !px-0 text-neutral-950",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: PlusIcon }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 72,
							columnNumber: 11
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 71,
						columnNumber: 9
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 64,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Row, {
				prop: "pull",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
					size: "lg",
					material: "tinted",
					className: "bg-neutral-900 text-white dark:bg-white dark:text-neutral-900",
					children: "Hold and drag"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 78,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
					size: "lg",
					pull: false,
					children: "Stays put"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 81,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 77,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 20,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
