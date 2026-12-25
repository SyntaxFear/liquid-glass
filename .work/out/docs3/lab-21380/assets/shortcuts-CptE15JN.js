import { a as __toESM, n as require_react } from "./jsx-dev-runtime-6YsP-MN5.js";
import { c as initialApple, l as isApple, n as ariaKeyshortcuts, o as formatShortcut } from "./platform-CvsGJywT.js";
import { n as shortcuts } from "./shortcuts-CwaLSYDH.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/shortcuts.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function useShortcut(keys, handler, options = {}) {
	const latest = import_react.useRef({
		handler,
		options
	});
	import_react.useLayoutEffect(() => {
		latest.current = {
			handler,
			options
		};
	});
	const { scope, allowInInput, repeat, description } = options;
	const conditional = !!options.when;
	const layered = !!options.layer;
	import_react.useEffect(() => {
		if (!keys) return;
		return shortcuts.register(keys, (event) => latest.current.handler(event), {
			scope,
			allowInInput,
			repeat,
			description,
			when: conditional ? () => latest.current.options.when?.() ?? true : void 0,
			layer: layered ? () => {
				const layer = latest.current.options.layer;
				if (!layer) return null;
				if (typeof layer === "function") return layer();
				return "current" in layer ? layer.current : layer;
			} : void 0
		});
	}, [
		keys,
		scope,
		allowInInput,
		repeat,
		description,
		layered,
		conditional
	]);
}
function useShortcutHint(keys) {
	const [apple, setApple] = import_react.useState(initialApple);
	import_react.useEffect(() => setApple(isApple()), []);
	return {
		text: formatShortcut(keys, apple),
		ariaKeyshortcuts: ariaKeyshortcuts(keys, apple)
	};
}
//#endregion
export { useShortcutHint as n, useShortcut as t };
