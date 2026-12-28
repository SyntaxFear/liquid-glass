import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { a as GlassMenuItem, l as GlassMenuSeparator } from "./glass-menu-B3wY9_5Z.js";
import { n as GlassUserMenuAccounts, t as GlassUserMenu } from "./glass-user-menu-CoN_kWbz.js";
//#region src/docs/demos/glass-user-menu-accounts.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-user-menu-accounts.tsx";
var accounts = [
	{
		value: "studio",
		name: "Mateo Silva",
		email: "mateo@studio.example"
	},
	{
		value: "home",
		name: "Mateo Silva",
		email: "mateo@home.example"
	},
	{
		value: "club",
		name: "Rowing Club",
		email: "boats@club.example"
	}
];
function Demo() {
	const [account, setAccount] = (0, import_react.useState)("studio");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex h-[24rem] w-full items-start justify-center pt-6",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassUserMenu, {
			details: true,
			head: false,
			size: "lg",
			align: "center",
			user: accounts.find(({ value }) => value === account),
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassUserMenuAccounts, {
					accounts,
					value: account,
					onValueChange: setAccount
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 19,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuSeparator, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 20,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuItem, { children: "Add an account" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 21,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuItem, { children: "Sign out" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 22,
					columnNumber: 9
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 18,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 17,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
