import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { t as SmileIcon } from "./SmileIcon-Cup_JUiS.js";
import { n as GlassEmojiPicker } from "./glass-emoji-picker-BMbqTVvB.js";
import { i as useGlassRichTextEditor, n as GlassRichTextEditor, r as GlassRichTextEditorTool, t as GlassRichText } from "./glass-rich-text-editor-B9zS5JcB.js";
import { n as GlassButtonGroup, r as GlassButtonGroupItem } from "./glass-button-group-BhVl92CJ.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
//#region src/docs/demos/glass-rich-text-editor-comment.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-rich-text-editor-comment.tsx";
/** A tool of your own: it writes at the caret, wherever that was. */
function Emoji() {
	const { insertText } = useGlassRichTextEditor();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmojiPicker, {
		asChild: true,
		"aria-label": "Add an emoji",
		finalFocus: "#comment",
		onEmojiSelect: insertText,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroupItem, {
			"aria-label": "Add an emoji",
			className: "w-8 px-0!",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: SmileIcon }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 17,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 16,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 15,
		columnNumber: 5
	}, this);
}
function Demo() {
	const [text, setText] = (0, import_react.useState)("");
	const [posts, setPosts] = (0, import_react.useState)(["<p>The <strong>new map</strong> is up. Tell me what is missing:</p><ul><li>the back gate</li><li>where the bikes go</li></ul>"]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-md flex-col gap-5",
		children: [posts.map((post, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: "flex gap-3 text-neutral-900 dark:text-white",
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
				name: i ? "Noor Haddad" : "Mateus Lima",
				size: "md",
				"aria-hidden": true
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 32,
				columnNumber: 11
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "min-w-0 flex-1 text-sm leading-5",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
					className: "font-semibold",
					children: i ? "Noor Haddad" : "Mateus Lima"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 34,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassRichText, { html: post }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 35,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 33,
				columnNumber: 11
			}, this)]
		}, i, true, {
			fileName: _jsxFileName,
			lineNumber: 31,
			columnNumber: 9
		}, this)), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassRichTextEditor, {
			id: "comment",
			"aria-label": "Comment",
			placeholder: "Write a comment",
			value: text,
			onValueChange: setText,
			maxLength: 280,
			rows: 2,
			toolbar: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroup, {
					"aria-label": "Comment tools",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassRichTextEditorTool, { tool: "bold" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 50,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassRichTextEditorTool, { tool: "italic" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 51,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassRichTextEditorTool, { tool: "bullets" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 52,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassRichTextEditorTool, { tool: "link" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 53,
							columnNumber: 15
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Emoji, {}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 54,
							columnNumber: 15
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 49,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
					disabled: !text,
					onClick: () => {
						setPosts([...posts.slice(-1), text]);
						setText("");
					},
					children: "Post"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 56,
					columnNumber: 13
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 48,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 39,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 29,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
