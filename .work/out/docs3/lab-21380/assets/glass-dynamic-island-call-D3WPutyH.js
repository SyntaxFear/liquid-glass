import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { n as Call02Icon, t as CallEnd01Icon } from "./CallEnd01Icon-D6PVPdSs.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
import { t as GlassDynamicIsland } from "./glass-dynamic-island-CNnapcx_.js";
//#region src/docs/demos/glass-dynamic-island-call.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-dynamic-island-call.tsx";
var clock = (seconds) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
function Demo() {
	const [call, setCall] = (0, import_react.useState)("none");
	const [seconds, setSeconds] = (0, import_react.useState)(0);
	const [expanded, setExpanded] = (0, import_react.useState)(null);
	(0, import_react.useEffect)(() => {
		if (call !== "runs") return;
		const tick = setInterval(() => setSeconds((was) => was + 1), 1e3);
		return () => clearInterval(tick);
	}, [call]);
	const ring = () => {
		setSeconds(0);
		setCall("rings");
		setExpanded("call");
	};
	const answer = () => {
		setCall("runs");
		setExpanded(null);
	};
	const end = () => {
		setCall("none");
		setExpanded(null);
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate flex h-[24rem] w-full max-w-sm flex-col items-center justify-between overflow-clip rounded-[28px] bg-[#bfe3d0] p-4 dark:bg-[#173a2c]",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: "absolute -bottom-20 -left-20 -z-10 size-64 rounded-full bg-[#4fa97f]"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 39,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: "absolute -top-16 -right-12 -z-10 size-56 rounded-full bg-[#f3c969] dark:bg-[#9a7420]"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 40,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDynamicIsland, {
				size: "lg",
				expanded,
				onExpandedChange: setExpanded,
				activities: call === "none" ? [] : [{
					id: "call",
					label: call === "rings" ? "Mina Okafor is calling" : "Call with Mina Okafor",
					leading: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Call02Icon }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 52,
						columnNumber: 28
					}, this),
					trailing: call === "rings" ? "Mina" : clock(seconds),
					content: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "flex items-center gap-3",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
								name: "Mina Okafor",
								size: "lg"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 56,
								columnNumber: 23
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								className: "min-w-0 flex-1",
								children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "truncate font-semibold",
									children: "Mina Okafor"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 58,
									columnNumber: 25
								}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
									className: "text-sm tabular-nums opacity-70",
									children: call === "rings" ? "Calling from work" : clock(seconds)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 59,
									columnNumber: 25
								}, this)]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 57,
								columnNumber: 23
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
								iconOnly: true,
								size: "lg",
								variant: "destructive",
								"aria-label": call === "rings" ? "Decline" : "Hang up",
								onClick: end,
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: CallEnd01Icon }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 62,
									columnNumber: 25
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 61,
								columnNumber: 23
							}, this),
							call === "rings" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
								iconOnly: true,
								size: "lg",
								variant: "solid",
								"aria-label": "Answer",
								onClick: answer,
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Call02Icon }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 66,
									columnNumber: 27
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 65,
								columnNumber: 25
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 55,
						columnNumber: 21
					}, this)
				}]
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 41,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
				onClick: ring,
				children: "Let Mina call"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 75,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 38,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
