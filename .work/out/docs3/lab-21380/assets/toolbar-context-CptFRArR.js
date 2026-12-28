import { a as __toESM, n as require_react } from "./jsx-dev-runtime-6YsP-MN5.js";
import { F as subscribeSkipping, o as reading } from "./use-primitive-DejIAsVb.js";
import { t as select } from "./selects-BpmvYoII.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/focus/roving-scope.js
var memberDisabled = (item) => !!item.props.disabled?.();
var memberFocusable = (item) => item.props.focusable?.() ?? true;
function queued(run) {
	let waiting = false;
	return () => {
		if (waiting) return;
		waiting = true;
		queueMicrotask(() => {
			waiting = false;
			run();
		});
	};
}
var stopOnly = { stop: true };
function followStop(store, key, listener) {
	const cleanups = [
		subscribeSkipping(store, stopOnly, listener),
		select(store, "stop", key, listener),
		select(store, "stop", null, listener)
	];
	return () => cleanups.forEach((cleanup) => cleanup());
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/toolbar-context.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var ToolbarContext = import_react.createContext(null);
var ToolbarGroupContext = import_react.createContext(false);
function useToolbarScope() {
	const toolbar = import_react.useContext(ToolbarContext);
	const groupDisabled = import_react.useContext(ToolbarGroupContext);
	return toolbar ? reading(toolbar, () => toolbar.api.internal.scopeIn(groupDisabled)) : void 0;
}
//#endregion
export { memberDisabled as a, followStop as i, ToolbarGroupContext as n, memberFocusable as o, useToolbarScope as r, queued as s, ToolbarContext as t };
