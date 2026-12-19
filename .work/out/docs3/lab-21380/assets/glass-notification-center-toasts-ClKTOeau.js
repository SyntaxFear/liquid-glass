import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { s as createToaster } from "./toast-parts-DE_z5IBr.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as SentIcon } from "./SentIcon-B7napcxa.js";
import { r as useToastNotifications, t as GlassNotificationBell } from "./glass-notification-center-DnE-HcMm.js";
import { a as GlassToaster } from "./glass-toast-C66Q24tQ.js";
//#region src/docs/demos/glass-notification-center-toasts.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-notification-center-toasts.tsx";
var COLS = 13;
var ROWS = 9;
/** 1 around the middle of the grid, falling to 0 at its edge. */
var fade = (col, row) => {
	const distance = Math.hypot((col - 6) / (COLS / 2), (row - 4) / (ROWS / 2));
	return Math.min(1, Math.max(0, (1 - distance) / .45));
};
var NEWS = [
	{
		title: "Preview is ready",
		description: "branch new-header",
		type: "success",
		data: "Website"
	},
	{
		title: "Inès Moreau",
		description: "The contract is signed.",
		type: "default",
		data: "Mail"
	},
	{
		title: "The backup did not finish",
		description: "It will try again tonight",
		type: "warning",
		data: "Storage"
	},
	{
		title: "Hollis Grant",
		description: "Photos from Saturday",
		type: "default",
		data: "Mail"
	}
];
function Demo() {
	const [toast] = (0, import_react.useState)(() => createToaster());
	const [news, setNews] = useToastNotifications({
		toaster: toast,
		from: ({ data }) => ({ group: data })
	});
	const count = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => () => void toast.dismiss(), [toast]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate flex h-[28rem] w-full max-w-xl items-start justify-center pt-20",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"aria-hidden": true,
				className: "absolute inset-x-0 top-26 -z-10 flex -translate-y-1/2 justify-center overflow-clip",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "grid shrink-0 grid-cols-[repeat(13,40px)]",
					children: Array.from({ length: 117 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "relative size-10",
						style: { opacity: fade(i % COLS, Math.floor(i / COLS)) },
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 43,
							columnNumber: 15
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 44,
							columnNumber: 15
						}, this)]
					}, i, true, {
						fileName: _jsxFileName,
						lineNumber: 42,
						columnNumber: 13
					}, this))
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 40,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 39,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex items-center gap-4",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
					size: "lg",
					icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: SentIcon }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 50,
						columnNumber: 38
					}, this),
					iconPosition: "start",
					onClick: () => toast(NEWS[count.current++ % NEWS.length]),
					children: "Send"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 50,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNotificationBell, {
					size: "lg",
					align: "center",
					items: news,
					onItemsChange: setNews
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 53,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 49,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToaster, { toaster: toast }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 55,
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
