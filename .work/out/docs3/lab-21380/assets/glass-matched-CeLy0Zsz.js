import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { c as matchRanges, l as matchSegments } from "./typeahead-Beddo79X.js";
//#region src/components/liquid-glass/glass-matched.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-matched.tsx";
/** `fuzzy`: letters with others between them match too, as in GlassCommand. */
function matched(text, query, how = "contains") {
	const ranges = query.trim() ? matchRanges(text, query, how) : [];
	return ranges.length ? matchSegments(text, ranges).map((part, i) => part.match ? part.text : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: "opacity-60",
		children: part.text
	}, i, false, {
		fileName: _jsxFileName,
		lineNumber: 17,
		columnNumber: 97
	}, this)) : text;
}
//#endregion
export { matched as t };
