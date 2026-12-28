import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { n as GlassRichTextEditor } from "./glass-rich-text-editor-B9zS5JcB.js";
import { n as NO_BARS, t as GlassScrollBar } from "./glass-scroll-bar-CSO8Pu9w.js";
//#region src/docs/demos/glass-rich-text-editor-page.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-rich-text-editor-page.tsx";
var report = `<h1>What we heard in spring</h1>
<p>We spoke with <strong>24 people</strong> who run small kitchens, in Oslo, Accra and Osaka. Most of them plan the week on paper, and lose the paper by Wednesday.</p>
<h2>What they asked for</h2>
<ol>
  <li>One list for the whole team
    <ul>
      <li>on the wall, and on every phone</li>
      <li>that still opens with no signal in the cold room</li>
    </ul>
  </li>
  <li>Orders that repeat, with the one line that changes</li>
  <li>A way to say <em>we are out of it</em> in one press</li>
</ol>
<blockquote><p>I do not need another app. I need Tuesday to be over.</p><p>Kwame, Accra</p></blockquote>
<h2>What we do next</h2>
<p>Yuki draws the shared list first. Nothing else starts before <a href="https://example.com/kitchens">the three kitchens</a> have used it for a week.</p>
<h3>Not now</h3>
<p>Prices, suppliers and <code>CSV</code> files. They came up twice, both times from us.</p>`;
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: `h-[28rem] w-full max-w-2xl overflow-y-auto rounded-[20px] border border-black/10 bg-white px-5 pt-3 pb-10 sm:px-12 dark:border-white/12 dark:bg-[#1c1d20] ${NO_BARS}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassRichTextEditor, {
			variant: "plain",
			size: "lg",
			"aria-label": "Report",
			defaultValue: report,
			placeholder: "Start with what you found out"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 30,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 29,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassScrollBar, {}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 32,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 27,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
