import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as ArchiveIcon } from "./ArchiveIcon-C3Dg4GND.js";
import { t as Delete02Icon } from "./Delete02Icon-Bh7ZzeQT.js";
import { t as InboxIcon } from "./InboxIcon-Co30LIwK.js";
import { t as PencilEdit02Icon } from "./PencilEdit02Icon-CUYO-Kdi.js";
import { t as SentIcon } from "./SentIcon-B7napcxa.js";
import { t as GlassListbox } from "./glass-listbox-DnQ1YnyE.js";
//#region src/docs/demos/glass-listbox-basic.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-listbox-basic.tsx";
var folders = [
	{
		value: "inbox",
		label: "Inbox",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: InboxIcon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 7,
			columnNumber: 43
		}, void 0),
		trailing: 12,
		group: "Mail"
	},
	{
		value: "drafts",
		label: "Drafts",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: PencilEdit02Icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 8,
			columnNumber: 45
		}, void 0),
		trailing: 3,
		group: "Mail"
	},
	{
		value: "sent",
		label: "Sent",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: SentIcon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 9,
			columnNumber: 41
		}, void 0),
		group: "Mail"
	},
	{
		value: "archive",
		label: "Archive",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: ArchiveIcon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 10,
			columnNumber: 47
		}, void 0),
		group: "Mail"
	},
	{
		value: "trash",
		label: "Trash",
		icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Delete02Icon }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 11,
			columnNumber: 43
		}, void 0),
		group: "Mail"
	},
	{
		value: "family",
		label: "Family",
		group: "Labels"
	},
	{
		value: "invoices",
		label: "Invoices",
		trailing: 1,
		group: "Labels"
	},
	{
		value: "school",
		label: "School",
		group: "Labels"
	},
	{
		value: "trips",
		label: "Trips",
		trailing: 4,
		group: "Labels"
	}
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassListbox, {
		"aria-label": "Folders",
		options: folders,
		defaultValue: "inbox",
		className: "h-[306px] w-64"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 21,
		columnNumber: 10
	}, this);
}
//#endregion
export { Demo as default };
