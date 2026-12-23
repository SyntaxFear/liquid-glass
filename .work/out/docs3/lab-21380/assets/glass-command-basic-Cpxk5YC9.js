import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { n as Add01Icon, t as FileExportIcon } from "./FileExportIcon-li54zF-U.js";
import { t as Calendar03Icon } from "./Calendar03Icon-CKM_i-AH.js";
import { t as LanguageCircleIcon } from "./LanguageCircleIcon-BEqi1dIN.js";
import { t as Moon02Icon } from "./Moon02Icon-DUCDJKLn.js";
import { t as Ticket01Icon } from "./Ticket01Icon-ZktNcBPe.js";
import { t as UserAdd01Icon } from "./UserAdd01Icon-LQYArxm_.js";
import { t as GlassCommand } from "./glass-command-Cc0ZNTIw.js";
//#region src/docs/demos/glass-command-basic.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-command-basic.tsx";
var items = [
	{
		value: "new-trip",
		label: "New trip",
		group: "Trips",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Add01Icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 7,
			columnNumber: 65
		}, void 0),
		keywords: ["create"],
		shortcut: "mod+shift+l"
	},
	{
		value: "invite",
		label: "Invite someone",
		group: "Trips",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: UserAdd01Icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 8,
			columnNumber: 69
		}, void 0),
		keywords: ["share", "friend"],
		shortcut: "mod+i"
	},
	{
		value: "bookings",
		label: "Show bookings",
		group: "Trips",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Ticket01Icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 9,
			columnNumber: 70
		}, void 0),
		keywords: ["flights", "hotels"]
	},
	{
		value: "export",
		label: "Export the plan",
		group: "Trips",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: FileExportIcon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 10,
			columnNumber: 70
		}, void 0),
		keywords: ["pdf", "print"],
		shortcut: "mod+shift+e"
	},
	{
		value: "theme",
		label: "Change theme",
		group: "Settings",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Moon02Icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 15,
			columnNumber: 11
		}, void 0),
		placeholder: "Pick a theme",
		keywords: ["dark", "light"],
		items: [
			{
				value: "light",
				label: "Light"
			},
			{
				value: "dark",
				label: "Dark"
			},
			{
				value: "system",
				label: "Same as the system"
			}
		]
	},
	{
		value: "week",
		label: "Start the week on",
		group: "Settings",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Calendar03Icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 28,
			columnNumber: 11
		}, void 0),
		placeholder: "Pick a day",
		items: [
			{
				value: "monday",
				label: "Monday"
			},
			{
				value: "saturday",
				label: "Saturday"
			},
			{
				value: "sunday",
				label: "Sunday"
			}
		]
	},
	{
		value: "language",
		label: "Language",
		group: "Settings",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: LanguageCircleIcon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 40,
			columnNumber: 11
		}, void 0),
		placeholder: "Pick a language",
		items: [
			{
				value: "en",
				label: "English"
			},
			{
				value: "ka",
				label: "Georgian",
				description: "ქართული"
			},
			{
				value: "es",
				label: "Spanish",
				description: "Español"
			}
		]
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex h-[30rem] w-full items-start justify-center",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCommand, {
			items,
			className: "w-full max-w-md"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 56,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 55,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
