import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { n as Add01Icon, t as FileExportIcon } from "./FileExportIcon-li54zF-U.js";
import { t as Search01Icon } from "./Search01Icon-D1CiSBc5.js";
import { t as Ticket01Icon } from "./Ticket01Icon-ZktNcBPe.js";
import { t as UserAdd01Icon } from "./UserAdd01Icon-LQYArxm_.js";
import { t as Wallet01Icon } from "./Wallet01Icon-BTEsOU7U.js";
import { c as GlassDialogTrigger } from "./glass-dialog-BFibqQsu.js";
import { t as GlassKbd } from "./glass-kbd-BgZvBAUZ.js";
import { n as GlassCommandDialog } from "./glass-command-Cc0ZNTIw.js";
//#region src/docs/demos/glass-command-dialog.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-command-dialog.tsx";
var wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
var items = [
	{
		value: "new-trip",
		label: "New trip",
		group: "Trips",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Add01Icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 12,
			columnNumber: 65
		}, void 0)
	},
	{
		value: "invite",
		label: "Invite someone",
		group: "Trips",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: UserAdd01Icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 13,
			columnNumber: 69
		}, void 0)
	},
	{
		value: "bookings",
		label: "Show bookings",
		group: "Trips",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Ticket01Icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 14,
			columnNumber: 70
		}, void 0)
	},
	{
		value: "split",
		label: "Split the costs",
		description: "Between everyone on the trip",
		group: "Money",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Wallet01Icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 15,
			columnNumber: 114
		}, void 0)
	},
	{
		value: "export",
		label: "Export the plan",
		description: "Takes a moment",
		group: "Money",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: FileExportIcon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 16,
			columnNumber: 101
		}, void 0),
		onSelect: () => wait(1500)
	}
];
function Demo() {
	const [recent, setRecent] = (0, import_react.useState)([]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex h-60 items-center justify-center",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCommandDialog, {
			items,
			recent,
			onAction: (item) => setRecent((last) => [item.value, ...last.filter((value) => value !== item.value)].slice(0, 2)),
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassDialogTrigger, {
				size: "lg",
				icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Search01Icon }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 31,
					columnNumber: 45
				}, this),
				iconPosition: "start",
				children: ["Search commands ", /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassKbd, {
					keys: "mod+k",
					size: "sm",
					className: "ms-2"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 32,
					columnNumber: 27
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 31,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 26,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 25,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
