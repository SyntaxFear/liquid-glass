import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as AlarmClockIcon } from "./AlarmClockIcon-D4Vfp_oq.js";
import { t as BellOffIcon } from "./BellOffIcon-B1OofL3r.js";
import { t as SentIcon } from "./SentIcon-B7napcxa.js";
import { t as GlassSplitButton } from "./glass-split-button-GX1Fp0La.js";
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/EyeIcon.js
var EyeIcon = [
	["path", {
		d: "M2 8C2 8 6.47715 3 12 3C17.5228 3 22 8 22 8",
		stroke: "currentColor",
		strokeLinecap: "round",
		strokeWidth: "1.5",
		key: "0"
	}],
	["path", {
		d: "M21.544 13.045C21.848 13.4713 22 13.6845 22 14C22 14.3155 21.848 14.5287 21.544 14.955C20.1779 16.8706 16.6892 21 12 21C7.31078 21 3.8221 16.8706 2.45604 14.955C2.15201 14.5287 2 14.3155 2 14C2 13.6845 2.15201 13.4713 2.45604 13.045C3.8221 11.1294 7.31078 7 12 7C16.6892 7 20.1779 11.1294 21.544 13.045Z",
		stroke: "currentColor",
		strokeWidth: "1.5",
		key: "1"
	}],
	["path", {
		d: "M15 14C15 12.3431 13.6569 11 12 11C10.3431 11 9 12.3431 9 14C9 15.6569 10.3431 17 12 17C13.6569 17 15 15.6569 15 14Z",
		stroke: "currentColor",
		strokeWidth: "1.5",
		key: "2"
	}]
];
//#endregion
//#region src/docs/demos/glass-split-button-basic.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-split-button-basic.tsx";
var actions = [
	{
		value: "now",
		label: "Send",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: SentIcon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 7,
			columnNumber: 40
		}, void 0)
	},
	{
		value: "morning",
		label: "Send tomorrow at 9:00",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: AlarmClockIcon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 8,
			columnNumber: 61
		}, void 0)
	},
	{
		value: "quiet",
		label: "Send without a sound",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: BellOffIcon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 9,
			columnNumber: 58
		}, void 0)
	},
	{
		value: "receipt",
		label: "Send and ask for a receipt",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: EyeIcon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 10,
			columnNumber: 66
		}, void 0)
	}
];
var COLS = 13;
var ROWS = 7;
/** 1 around the middle of the grid, falling to 0 at its edge. */
var fade = (col, row) => {
	const distance = Math.hypot((col - 6) / (COLS / 2), (row - 3) / (ROWS / 2));
	return Math.min(1, Math.max(0, (1 - distance) / .45));
};
/** Stands in for your request. */
var send = () => new Promise((done) => setTimeout(done, 1600));
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate flex h-[21rem] w-full max-w-xl justify-center pt-16",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"aria-hidden": true,
			className: "absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]",
			children: Array.from({ length: 91 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "relative size-10",
				style: { opacity: fade(i % COLS, Math.floor(i / COLS)) },
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 35,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 36,
					columnNumber: 13
				}, this)]
			}, i, true, {
				fileName: _jsxFileName,
				lineNumber: 34,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 32,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSplitButton, {
			size: "lg",
			"aria-label": "Send",
			className: "self-start",
			actions,
			onAction: send,
			pendingLabel: "Sending",
			menuLabel: "Other ways to send"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 40,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 31,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
