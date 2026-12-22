import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as Compass01Icon } from "./Compass01Icon-DYG7b0fP.js";
import { a as GlassMenuItem, l as GlassMenuSeparator } from "./glass-menu-B3wY9_5Z.js";
import { i as GlassNavbarBrand, r as GlassNavbarActions, t as GlassNavbar } from "./glass-navbar-BlfBV5Dg.js";
import { t as GlassUserMenu } from "./glass-user-menu-CoN_kWbz.js";
//#region src/docs/demos/glass-user-menu-navbar.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-user-menu-navbar.tsx";
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "relative h-[24rem] w-full max-w-xl overflow-hidden rounded-[20px] border border-black/10 bg-white dark:border-white/12 dark:bg-[#1c1d20]",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbar, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbarBrand, {
			href: "#top",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, {
				icon: Compass01Icon,
				strokeWidth: 2
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 16,
				columnNumber: 11
			}, this), "Wayfare"]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 15,
			columnNumber: 9
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassNavbarActions, { children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassUserMenu, {
			variant: "plain",
			user: {
				name: "Yuki Tanaka",
				email: "yuki@example.com"
			},
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuItem, { children: "Your trips" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 21,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuItem, { children: "Settings" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 22,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuSeparator, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 23,
					columnNumber: 13
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuItem, { children: "Sign out" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 24,
					columnNumber: 13
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 20,
			columnNumber: 11
		}, this) }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 19,
			columnNumber: 9
		}, this)] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 14,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "grid grid-cols-3 gap-3 p-5",
			children: [
				"#0f766e",
				"#0a5fd6",
				"#b45309",
				"#be123c",
				"#7e22ce",
				"#15803d"
			].map((colour) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "h-32 rounded-2xl",
				style: { background: colour }
			}, colour, false, {
				fileName: _jsxFileName,
				lineNumber: 30,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 28,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 13,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
