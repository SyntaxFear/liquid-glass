import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { n as Call02Icon, t as CallEnd01Icon } from "./CallEnd01Icon-D6PVPdSs.js";
import { t as Mic01Icon } from "./Mic01Icon-CjtdtdCb.js";
import { t as MicOff01Icon } from "./MicOff01Icon-DH73rS83.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { t as GlassFloatingWindow } from "./glass-floating-window-A9Dadbty.js";
//#region src/docs/demos/glass-floating-window-call.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-floating-window-call.tsx";
/** Where you would have the other side's `<video>`: Amina, in flat shapes. */
function Face() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
		viewBox: "0 0 160 100",
		role: "img",
		"aria-label": "Amina",
		className: "block w-full",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				fill: "#7fb7be",
				d: "M0 0h160v100H0z"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 13,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				fill: "#d3f3ee",
				d: "M104 10h44v48h-44z"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 14,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				fill: "#7fb7be",
				d: "M124 10h4v48h-4zm-20 22h44v4h-44z"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 15,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				fill: "#dacc3e",
				d: "M34 100c0-20 14-30 34-30s34 10 34 30z"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 16,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				fill: "#3b2a26",
				d: "M44 48c0-18 10-28 24-28s24 10 24 28v22c0 6-48 6-48 0z"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 17,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				fill: "#b9785a",
				d: "M61 60h14v14c0 6-14 6-14 0z"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 18,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				fill: "#cf8d6c",
				d: "M54 44c0-10 5-14 14-14s14 4 14 14c0 14-5 23-14 23s-14-9-14-23z"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 19,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				fill: "#3b2a26",
				d: "M52 44c0-12 6-18 16-18s16 6 16 18c-6-2-12-6-15-11-3 5-10 9-17 11z"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 20,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", {
				fill: "none",
				stroke: "#7d4a35",
				strokeWidth: "1.6",
				strokeLinecap: "round",
				d: "M63 56c3 3 7 3 10 0"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 21,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 12,
		columnNumber: 5
	}, this);
}
var time = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
function Demo() {
	const [open, setOpen] = (0, import_react.useState)(false);
	const [muted, setMuted] = (0, import_react.useState)(false);
	const [seconds, setSeconds] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		if (!open) return setSeconds(0);
		const timer = setInterval(() => setSeconds((was) => was + 1), 1e3);
		return () => clearInterval(timer);
	}, [open]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex h-40 items-center justify-center",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			size: "lg",
			icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Call02Icon }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 42,
				columnNumber: 36
			}, this),
			iconPosition: "start",
			disabled: open,
			onClick: () => setOpen(true),
			children: "Call Amina"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 42,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFloatingWindow, {
			open,
			onOpenChange: setOpen,
			title: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: ["Amina ", /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "ms-1 font-normal tabular-nums opacity-70",
				children: time(seconds)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 50,
				columnNumber: 19
			}, this)] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 49,
				columnNumber: 11
			}, this),
			snap: true,
			resizable: false,
			width: 280,
			storageKey: "call-window",
			closeLabel: "Hang up",
			bodyClassName: "p-0",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Face, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 60,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex justify-center gap-3 py-3",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
					size: "xl",
					iconOnly: true,
					"aria-label": "Microphone",
					"aria-pressed": !muted,
					onClick: () => setMuted(!muted),
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: muted ? MicOff01Icon : Mic01Icon }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 63,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 62,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
					size: "xl",
					variant: "destructive",
					iconOnly: true,
					"aria-label": "End call",
					onClick: () => setOpen(false),
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: CallEnd01Icon }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 66,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 65,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 61,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 45,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 41,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
