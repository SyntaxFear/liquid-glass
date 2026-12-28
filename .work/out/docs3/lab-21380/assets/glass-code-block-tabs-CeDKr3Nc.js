import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { o as GlassText } from "./glass-typography-j6ZTqK7y.js";
import { n as GlassInlineCode, t as GlassCodeBlock } from "./glass-code-block-C3IA4XdB.js";
//#region src/docs/demos/glass-code-block-tabs.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-code-block-tabs.tsx";
var add = {
	npm: "npm install",
	pnpm: "pnpm add",
	yarn: "yarn add"
};
var run = {
	npm: "npm run",
	pnpm: "pnpm",
	yarn: "yarn"
};
var files = (of, rest, said = "") => Object.entries(of).map(([name, start]) => ({
	name,
	code: `$ ${start} ${rest}${said}`
}));
function Demo() {
	const [tool, setTool] = (0, import_react.useState)("pnpm");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-md flex-col gap-4 text-neutral-900 dark:text-white",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassText, { children: [
				"Add the package, then start the tides. They listen on ",
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassInlineCode, { children: "localhost:4100" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 17,
					columnNumber: 63
				}, this),
				"."
			] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 16,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCodeBlock, {
				lang: "bash",
				files: files(add, "@tide/core @tide/react"),
				value: tool,
				onValueChange: setTool
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 19,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCodeBlock, {
				lang: "bash",
				files: files(run, "tides --port 4100", "\nready in 212 ms\nhigh water at 14:20"),
				value: tool,
				onValueChange: setTool
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 20,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 15,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
