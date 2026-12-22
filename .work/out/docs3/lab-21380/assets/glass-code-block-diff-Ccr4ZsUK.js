import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassCodeBlock } from "./glass-code-block-C3IA4XdB.js";
//#region src/docs/demos/glass-code-block-diff.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-code-block-diff.tsx";
var change = `
 export async function book(seat: Seat) {
-  const res = await fetch('/api/book?seat=' + seat.id)
+  const res = await fetch('/api/book', {
+    method: 'POST',
+    body: JSON.stringify({ seat: seat.id }),
+  })
   if (!res.ok) throw new Error('Not booked')
   return res.json()
 }
`;
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCodeBlock, {
		title: "book.ts",
		lang: "ts",
		diff: true,
		code: change,
		className: "max-w-xl"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 18,
		columnNumber: 10
	}, this);
}
//#endregion
export { Demo as default };
