import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as PencilEdit02Icon } from "./PencilEdit02Icon-CUYO-Kdi.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { t as GlassFloatingActionButton } from "./glass-floating-action-button-B6iwqGvY.js";
//#region src/docs/demos/glass-floating-action-button-extended.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-floating-action-button-extended.tsx";
var mail = [
	[
		"Ibrahim Sesay",
		"The boat is ready",
		"New rope, new lamp, and she no longer leaks."
	],
	[
		"Mei Tanaka",
		"Photos from Sunday",
		"Two hundred of them. Take the ones you like."
	],
	[
		"Library",
		"Your book is due",
		"Bring it back by Friday, or renew it once more."
	],
	[
		"Oskar Lind",
		"Keys",
		"They were in the other coat."
	],
	[
		"Farah Haddad",
		"Menu for the 14th",
		"Lentils first, then the fish. Is anyone allergic?"
	],
	[
		"Town hall",
		"Water off on Tuesday",
		"From nine to noon, the whole street."
	],
	[
		"Joaquín Ruiz",
		"Rope",
		"Sixty metres will do, the thin one."
	],
	[
		"Amara Obi",
		"Tickets",
		"I have all five. Meet at the east gate."
	],
	[
		"Lucía Prado",
		"Re: Kitchen",
		"The green one, then. I will call the painter."
	]
];
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPanel, {
		className: "w-full max-w-sm overflow-clip",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", {
				tabIndex: 0,
				"aria-label": "Inbox",
				className: `h-[24rem] overflow-y-auto py-2 outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:-outline-offset-2 focus-visible:outline-[#3291FF] ${NO_BARS}`,
				children: mail.map(([from, subject, text]) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", {
					className: "px-5 py-3 text-sm leading-5",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "block text-base leading-6 font-semibold",
							children: from
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 28,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "block",
							children: subject
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 29,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "block truncate opacity-70",
							children: text
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 30,
							columnNumber: 13
						}, this)
					]
				}, from, true, {
					fileName: _jsxFileName,
					lineNumber: 27,
					columnNumber: 11
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 25,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 34,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassFloatingActionButton, {
				extended: true,
				label: "Write",
				icon: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: PencilEdit02Icon }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 35,
					columnNumber: 63
				}, this),
				className: "absolute",
				material: "tinted",
				buttonClassName: "bg-[#0088ff] text-white dark:bg-[#0091ff]"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 35,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 24,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
