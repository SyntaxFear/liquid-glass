import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as ArchiveIcon } from "./ArchiveIcon-C3Dg4GND.js";
import { t as Clock01Icon } from "./Clock01Icon-DIlRWCcp.js";
import { t as Delete02Icon } from "./Delete02Icon-Bh7ZzeQT.js";
import { t as Flag02Icon } from "./Flag02Icon-D86tbRc8.js";
import { t as MailOpenIcon } from "./MailOpenIcon-Chb5BbPk.js";
import { t as Tag01Icon } from "./Tag01Icon-En8khjFq.js";
import { t as UserAdd01Icon } from "./UserAdd01Icon-LQYArxm_.js";
import { a as GlassMenuItem } from "./glass-menu-B3wY9_5Z.js";
import { i as GlassToolbarMenu, n as GlassToolbarButton, r as GlassToolbarGroup, t as GlassToolbar } from "./glass-toolbar-BfX83A4S.js";
import { t as RangeSlider } from "./RangeSlider-BmpX-nUk.js";
//#region src/docs/demos/glass-toolbar-fold.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-toolbar-fold.tsx";
function Demo() {
	const [width, setWidth] = (0, import_react.useState)(100);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-[26rem] w-full max-w-xl flex-col items-center gap-6",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex-1 self-start overflow-hidden rounded-[20px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]",
			style: { width: `${width}%` },
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbar, {
				variant: "plain",
				"aria-label": "Message",
				className: "bg-sky-300 px-3 pt-3 pb-8 dark:bg-sky-900",
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarGroup, {
						priority: 3,
						label: "Message",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarButton, {
							label: "Archive",
							icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: ArchiveIcon }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 20,
								columnNumber: 55
							}, this),
							showLabel: true,
							shortcut: "e"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 20,
							columnNumber: 13
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarButton, {
							label: "Delete",
							icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Delete02Icon }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 21,
								columnNumber: 54
							}, this),
							shortcut: "mod+backspace",
							destructive: true
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 21,
							columnNumber: 13
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 19,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarGroup, {
						priority: 1,
						label: "Later",
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarButton, {
								label: "Snooze",
								icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Clock01Icon }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 24,
									columnNumber: 54
								}, this),
								shortcut: "h"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 24,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarButton, {
								label: "Mark as unread",
								icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: MailOpenIcon }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 25,
									columnNumber: 62
								}, this),
								shortcut: "shift+u"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 25,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarButton, {
								label: "Flag",
								icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Flag02Icon }, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 26,
									columnNumber: 52
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 26,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 23,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarMenu, {
						priority: 2,
						label: "Label",
						icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: Tag01Icon }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 28,
							columnNumber: 62
						}, this),
						showLabel: true,
						children: [
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuItem, { children: "Travel" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 29,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuItem, { children: "Receipts" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 30,
								columnNumber: 13
							}, this),
							/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuItem, { children: "Family" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 31,
								columnNumber: 13
							}, this)
						]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 28,
						columnNumber: 11
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarGroup, {
						label: "Share",
						className: "ms-auto",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassToolbarButton, {
							label: "Invite",
							icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: UserAdd01Icon }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 34,
								columnNumber: 54
							}, this),
							showLabel: true
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 34,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 33,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 18,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "p-5 text-neutral-900 dark:text-white",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "text-[15px] font-medium",
					children: "Keys for the flat"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 38,
					columnNumber: 11
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "mt-1 text-sm text-pretty text-neutral-600 dark:text-neutral-400",
					children: "Come any time after four. The keys are with Nino in the shop downstairs, and the heating takes an hour to notice you."
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 39,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 37,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 17,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "w-full max-w-64",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(RangeSlider, {
				label: "Width",
				showValue: false,
				min: 52,
				max: 100,
				value: width,
				onChange: setWidth
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 43,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 42,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 15,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
