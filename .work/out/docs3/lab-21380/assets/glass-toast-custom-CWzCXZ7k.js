import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { s as createToaster } from "./toast-parts-DE_z5IBr.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as Mail01Icon } from "./Mail01Icon-gZU4HED7.js";
import { a as GlassToaster, i as GlassToastTitle, n as GlassToastAction, r as GlassToastDescription, t as GlassToast } from "./glass-toast-C66Q24tQ.js";
//#region src/docs/demos/glass-toast-custom.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-toast-custom.tsx";
var COLS = 13;
var ROWS = 7;
/** 1 around the middle of the grid, falling to 0 at its edge. */
var fade = (col, row) => {
	const distance = Math.hypot((col - 6) / (COLS / 2), (row - 3) / (ROWS / 2));
	return Math.min(1, Math.max(0, (1 - distance) / .45));
};
var MESSAGES = [
	{
		title: "Hollis Grant",
		description: "Can you review the draft before noon?",
		data: {
			initials: "HG",
			color: "#2563eb"
		}
	},
	{
		title: "Inès Moreau",
		description: "The invoice went out this morning.",
		data: {
			initials: "IM",
			color: "#db2777"
		}
	},
	{
		title: "Tomás Rey",
		description: "Lunch at one? The usual place.",
		data: {
			initials: "TR",
			color: "#059669"
		}
	}
];
function Demo() {
	const [toast] = (0, import_react.useState)(() => createToaster({ duration: 8e3 }));
	const [replied, setReplied] = (0, import_react.useState)("");
	const count = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => () => void toast.dismiss(), [toast]);
	const receive = () => {
		const message = MESSAGES[count.current++ % MESSAGES.length];
		toast({
			...message,
			action: {
				label: "Reply",
				onAction: () => setReplied(message.title)
			}
		});
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate flex h-[22rem] w-full max-w-xl flex-col items-center justify-center gap-4",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: "absolute top-1/2 left-1/2 -z-10 grid -translate-x-1/2 -translate-y-1/2 grid-cols-[repeat(13,40px)]",
				children: Array.from({ length: 91 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "relative size-10",
					style: { opacity: fade(i % COLS, Math.floor(i / COLS)) },
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 46,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 47,
						columnNumber: 13
					}, this)]
				}, i, true, {
					fileName: _jsxFileName,
					lineNumber: 45,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 43,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
				size: "lg",
				icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Mail01Icon }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 51,
					columnNumber: 36
				}, this),
				iconPosition: "start",
				onClick: receive,
				children: "New message"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 51,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				"aria-live": "polite",
				className: "h-5 text-sm text-neutral-500 dark:text-neutral-400",
				children: replied && `Replying to ${replied}`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 54,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToaster, {
				toaster: toast,
				side: "bottom",
				align: "center",
				"aria-label": "Messages",
				children: (item) => {
					const sender = item.data;
					return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToast, {
						icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							"aria-hidden": true,
							className: "grid size-9 shrink-0 place-items-center rounded-full text-xs font-semibold text-white",
							style: { background: sender.color },
							children: sender.initials
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 63,
							columnNumber: 17
						}, this),
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "flex min-w-0 flex-1 flex-col gap-0.5",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToastTitle, {}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 69,
								columnNumber: 17
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToastDescription, {}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 70,
								columnNumber: 17
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 68,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToastAction, {}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 72,
							columnNumber: 15
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 61,
						columnNumber: 13
					}, this);
				}
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 57,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 42,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
