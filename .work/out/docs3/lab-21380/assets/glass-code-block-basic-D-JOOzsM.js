import { t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassCodeBlock } from "./glass-code-block-C3IA4XdB.js";
//#region src/docs/demos/glass-code-block-basic.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-code-block-basic.tsx";
var code = `
import { useState } from 'react'

/** The boats that still leave today. */
export function Ferries({ pier = 2 }: { pier?: number }) {
  const [open, setOpen] = useState(false)
  const next = useNextFerry(pier, { every: 20 })

  if (!next) return <p>The last one has gone.</p>
  return <Departure at={next.time} open={open} onOpenChange={setOpen} />
}
`;
function Demo() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCodeBlock, {
		title: "ferries.tsx",
		lang: "tsx",
		code,
		lineNumbers: true,
		marks: "6,8",
		className: "max-w-2xl"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 19,
		columnNumber: 10
	}, this);
}
//#endregion
export { Demo as default };
