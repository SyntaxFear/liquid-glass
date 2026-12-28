import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassPromptInput } from "./glass-prompt-input-C4xORxYu.js";
//#region src/docs/demos/glass-prompt-input-lists.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-prompt-input-lists.tsx";
var people = [
	{
		value: "ana",
		label: "Ana Beridze",
		description: "Mountain guide"
	},
	{
		value: "kofi",
		label: "Kofi Mensah",
		description: "Cook"
	},
	{
		value: "yuki",
		label: "Yuki Tanaka",
		description: "Photographer"
	}
];
function Demo() {
	const [sent, setSent] = (0, import_react.useState)("");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-[24rem] w-full max-w-md flex-col justify-end gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
			role: "status",
			className: "px-2 text-sm text-neutral-600 dark:text-neutral-400",
			children: sent
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 23,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPromptInput, {
			placeholder: "Type / or @",
			commands: [
				{
					value: "plan",
					label: "/plan",
					description: "Make a plan, day by day"
				},
				{
					value: "pack",
					label: "/pack",
					description: "What to take along"
				},
				{
					value: "clear",
					label: "/clear",
					description: "Begin anew",
					onSelect: () => setSent("")
				}
			],
			mentions: people,
			onSend: ({ text, mentions }) => setSent(`${text}${mentions.length ? ` (to ${mentions.join(" and ")})` : ""}`)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 26,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 22,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
