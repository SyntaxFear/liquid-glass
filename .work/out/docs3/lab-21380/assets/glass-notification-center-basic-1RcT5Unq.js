import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as Calendar03Icon } from "./Calendar03Icon-CKM_i-AH.js";
import { t as GitBranchIcon } from "./GitBranchIcon-nFnvgY5y.js";
import { t as Mail01Icon } from "./Mail01Icon-gZU4HED7.js";
import { n as GlassNotificationCenter } from "./glass-notification-center-DnE-HcMm.js";
//#region src/docs/demos/glass-notification-center-basic.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-notification-center-basic.tsx";
var COLS = 13;
var ROWS = 11;
/** 1 around the middle of the grid, falling to 0 at its edge. */
var fade = (col, row) => {
	const distance = Math.hypot((col - 6) / (COLS / 2), (row - 5) / (ROWS / 2));
	return Math.min(1, Math.max(0, (1 - distance) / .45));
};
var ago = (minutes) => Date.now() - minutes * 6e4;
var mail = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Mail01Icon }, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 16,
	columnNumber: 14
}, void 0);
var calendar = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Calendar03Icon }, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 17,
	columnNumber: 18
}, void 0);
var branch = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: GitBranchIcon }, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 18,
	columnNumber: 16
}, void 0);
var NEWS = [
	{
		id: "contract",
		group: "Mail",
		title: "Inès Moreau",
		description: "The contract is signed. Thank you both!",
		media: mail,
		time: ago(2)
	},
	{
		id: "photos",
		group: "Mail",
		title: "Hollis Grant",
		description: "Photos from Saturday",
		media: mail,
		time: ago(48)
	},
	{
		id: "invoice",
		group: "Mail",
		title: "Studio North",
		description: "Invoice 214 is ready",
		media: mail,
		time: ago(180),
		read: true
	},
	{
		id: "train",
		group: "Mail",
		title: "Rail Europe",
		description: "Your seats to Lyon",
		media: mail,
		time: ago(1500),
		read: true
	},
	{
		id: "review",
		group: "Calendar",
		title: "Design review",
		description: "In ten minutes, Room 2",
		media: calendar,
		time: ago(5)
	},
	{
		id: "build",
		group: "Website",
		title: "Preview is ready",
		description: "branch new-header",
		media: branch,
		time: ago(260),
		read: true
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative isolate flex min-h-[34rem] w-full max-w-xl items-center justify-center",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"aria-hidden": true,
			className: "absolute inset-x-0 top-1/2 -z-10 flex -translate-y-1/2 justify-center overflow-clip",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "grid shrink-0 grid-cols-[repeat(13,40px)]",
				children: Array.from({ length: 143 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "relative size-10",
					style: { opacity: fade(i % COLS, Math.floor(i / COLS)) },
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-x-0 top-0 h-px bg-black/10 dark:bg-white/10" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 41,
						columnNumber: 15
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-y-0 left-0 w-px bg-black/10 dark:bg-white/10" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 42,
						columnNumber: 15
					}, this)]
				}, i, true, {
					fileName: _jsxFileName,
					lineNumber: 40,
					columnNumber: 13
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 38,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 37,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNotificationCenter, {
			defaultItems: NEWS,
			maxVisible: 2
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 47,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 36,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
