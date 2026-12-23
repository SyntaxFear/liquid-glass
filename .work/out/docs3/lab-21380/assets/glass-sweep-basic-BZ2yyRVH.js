import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as ArrowUp02Icon } from "./ArrowUp02Icon-BClBJOyi.js";
import { t as GlassActionButton } from "./glass-action-button-RQO8gAzq.js";
//#region src/docs/demos/glass-sweep-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-sweep-basic.tsx";
var GREEN = [
	"#009646",
	"#35ba00",
	"#8ceb5a",
	"#c4ff78"
];
var COLS = 13;
var ROWS = 7;
/** 1 around the middle of the grid, falling to 0 at its edge. */
var fade = (col, row) => {
	const distance = Math.hypot((col - 6) / (COLS / 2), (row - 3) / (ROWS / 2));
	return Math.min(1, Math.max(0, (1 - distance) / .45));
};
function Demo() {
	const [paid, setPaid] = (0, import_react.useState)(false);
	const [order, setOrder] = (0, import_react.useState)(0);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate flex h-[22rem] w-full max-w-xl flex-col items-center justify-center gap-6 text-center",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: "absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]",
				children: Array.from({ length: 91 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "relative size-10",
					style: { opacity: fade(i % COLS, Math.floor(i / COLS)) },
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 42,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 43,
						columnNumber: 13
					}, this)]
				}, i, true, {
					fileName: _jsxFileName,
					lineNumber: 41,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 39,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "flex h-10 items-end text-4xl font-semibold tracking-tight text-neutral-900 tabular-nums dark:text-white",
				children: paid ? "Paid" : "$48.00"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 48,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassActionButton, {
				resetKey: order,
				size: "lg",
				material: "tinted",
				className: "bg-neutral-900 text-white transition-colors duration-300 data-[state=success]:bg-[#30d158] data-[state=success]:text-neutral-950 dark:bg-white dark:text-neutral-900 dark:data-[state=success]:bg-[#30d158] dark:data-[state=success]:text-neutral-950",
				pendingLabel: "Paying",
				successLabel: "Paid",
				onAction: () => new Promise((done) => setTimeout(done, 600)),
				icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, {
					icon: ArrowUp02Icon,
					strokeWidth: 2
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 57,
					columnNumber: 15
				}, this),
				sweep: {
					from: "center",
					colors: GREEN,
					change: () => setPaid(true)
				},
				children: "Pay now"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 49,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				className: "h-10 text-sm text-neutral-600 dark:text-neutral-400",
				children: paid ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
					type: "button",
					onClick: () => {
						setPaid(false);
						setOrder((n) => n + 1);
					},
					className: "cursor-pointer underline underline-offset-4 hover:text-neutral-900 dark:hover:text-white",
					children: "Back to the order"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 64,
					columnNumber: 11
				}, this) : "Two tickets, Friday at 20:00"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 62,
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
