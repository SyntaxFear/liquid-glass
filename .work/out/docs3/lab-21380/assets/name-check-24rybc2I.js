import { nt as warn } from "./use-primitive-DejIAsVb.js";
import { n as hasAccessibleName } from "./accessible-name-BgDdTzkx.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/text/name-check.js
var namers = /* @__PURE__ */ new WeakMap();
function nameFrom(el, names) {
	namers.set(el, names);
	return () => {
		if (namers.get(el) === names) namers.delete(el);
	};
}
function checkName(el, part, from) {
	if (typeof document === "undefined") return;
	setTimeout(() => {
		if (el.isConnected && !hasAccessibleName(el) && !namers.get(el)?.()) warn(`${part} has no accessible name. Add text or an aria-label.`, from);
	});
}
//#endregion
export { nameFrom as n, checkName as t };
