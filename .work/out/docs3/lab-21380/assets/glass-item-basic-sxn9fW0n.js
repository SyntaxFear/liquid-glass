import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as Delete02Icon } from "./Delete02Icon-Bh7ZzeQT.js";
import { t as Mail01Icon } from "./Mail01Icon-gZU4HED7.js";
import { t as MailOpenIcon } from "./MailOpenIcon-Chb5BbPk.js";
import { n as GlassEmptyStateAction, t as GlassEmptyState } from "./glass-empty-state-B4CdT5wv.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
import { n as GlassItemGroup, t as GlassItem } from "./glass-item-Rmg1cnYV.js";
import { t as GlassStatusDot } from "./glass-status-dot-Cxq_n0Y6.js";
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/Archive02Icon.js
var Archive02Icon = [["path", {
	d: "M3.3902 21H14.7548C16.8059 21 17.8314 21 18.6101 20.449C19.3889 19.898 19.7302 18.931 20.4128 16.9969L21.8783 12.8448L21.8934 12.8015C21.9615 12.6013 21.9974 12.3916 21.9998 12.1802L21.9999 12.1344C21.9999 12.0096 21.9999 11.9472 21.9972 11.8945C21.9432 10.8729 21.127 10.0567 20.1054 10.0028C20.0527 10 19.9903 10 19.8655 10H11.7893C9.49251 10 8.3441 10 7.52307 10.6554C6.70204 11.3107 6.44753 12.4306 5.93851 14.6703L4.74588 19.9179C4.60203 20.5508 4.03931 21 3.3902 21ZM3.3902 21C2.62238 21 1.99994 20.3776 1.99994 19.6097V7C1.99994 5.11438 1.99994 4.17157 2.58573 3.58579C3.17151 3 4.11432 3 5.99994 3H6.51897C6.97961 3 7.20993 3 7.4115 3.09441C7.61307 3.18882 7.76052 3.36576 8.05541 3.71963L9.35603 5.28037C9.65092 5.63424 9.79837 5.81118 9.99994 5.90559C10.2015 6 10.4318 6 10.8925 6H11.1962",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	strokeWidth: "1.5",
	key: "0"
}], ["path", {
	d: "M10.4999 10L11.7199 4.30666C11.8833 3.5445 12.5568 3 13.3363 3C13.4451 3 13.5537 3.01075 13.6604 3.0321L19.7211 4.24423C20.4647 4.39295 20.9999 5.04585 20.9999 5.80416C20.9999 5.93423 20.984 6.06381 20.9524 6.18999L19.9999 10",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	strokeWidth: "1.5",
	key: "1"
}]];
//#endregion
//#region src/docs/demos/glass-item-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-item-basic.tsx";
var all = [
	{
		id: "ana",
		name: "Ana Beridze",
		text: "The jeep leaves at six",
		at: "9:41",
		unread: true
	},
	{
		id: "kwame",
		name: "Kwame Mensah",
		text: "Two beds in the hut are ours",
		at: "8:12",
		unread: true
	},
	{
		id: "yuki",
		name: "Yuki Tanaka",
		text: "I have the map and a torch",
		at: "Tue",
		unread: false
	},
	{
		id: "mateo",
		name: "Mateo Silva",
		text: "Who is bringing the stove?",
		at: "Mon",
		unread: false
	}
];
function Demo() {
	const [messages, setMessages] = (0, import_react.useState)(all);
	const [open, setOpen] = (0, import_react.useState)();
	const mark = (id, unread) => setMessages((rows) => rows.map((row) => row.id === id ? {
		...row,
		unread
	} : row));
	const take = (id) => setMessages((rows) => rows.filter((row) => row.id !== id));
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-[19rem] w-full max-w-md items-center",
		children: messages.length ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassItemGroup, {
			"aria-label": "Messages",
			children: messages.map(({ id, name, text, at, unread }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassItem, {
				media: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
					name,
					size: "lg",
					"aria-hidden": true
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 32,
					columnNumber: 22
				}, this),
				title: name,
				description: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "block truncate",
					children: text
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 34,
					columnNumber: 28
				}, this),
				meta: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [unread && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStatusDot, {
					tone: "blue",
					label: "Unread",
					showLabel: false
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 37,
					columnNumber: 30
				}, this), at] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 36,
					columnNumber: 17
				}, this),
				selected: id === open,
				onClick: () => {
					setOpen(id);
					mark(id, false);
				},
				swipeActions: [
					{
						label: "Archive",
						icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Archive02Icon }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 47,
							columnNumber: 43
						}, this),
						tone: "blue",
						removes: true,
						onSelect: () => take(id)
					},
					{
						label: "Delete",
						icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Delete02Icon }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 48,
							columnNumber: 42
						}, this),
						tone: "red",
						onSelect: () => take(id)
					},
					{
						label: unread ? "Mark as read" : "Mark as unread",
						icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: unread ? MailOpenIcon : Mail01Icon }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 49,
							columnNumber: 76
						}, this),
						onSelect: () => mark(id, !unread)
					}
				]
			}, id, false, {
				fileName: _jsxFileName,
				lineNumber: 30,
				columnNumber: 13
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 28,
			columnNumber: 9
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyState, {
			size: "sm",
			kind: "done",
			title: "All read",
			className: "w-full text-neutral-900 dark:text-white",
			actions: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyStateAction, {
				onClick: () => setMessages(all),
				children: "Bring them back"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 55,
				columnNumber: 126
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 55,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 26,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
