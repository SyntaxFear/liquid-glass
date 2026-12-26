import { a as __toESM, n as require_react } from "./jsx-dev-runtime-6YsP-MN5.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/children.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function hasChild(children, type) {
	for (const child of import_react.Children.toArray(children)) if (import_react.isValidElement(child) && (child.type === type || hasChild(child.props.children, type))) return true;
	return false;
}
var PlacedContext = import_react.createContext(null);
function usePlacedContent(wanted) {
	const [count, setCount] = import_react.useState(0);
	const register = import_react.useCallback(() => {
		setCount((count2) => count2 + 1);
		return () => setCount((count2) => count2 - 1);
	}, []);
	return [count > 0, wanted ? register : null];
}
var Placed = PlacedContext.Provider;
function usePlaceContent() {
	const register = import_react.useContext(PlacedContext);
	import_react.useLayoutEffect(() => register?.(), [register]);
}
var notLabelKey = /* @__PURE__ */ Symbol.for("ui-sdk.not-label");
function learnLabels(internal, children, skip) {
	internal.learnLabels((keys) => {
		const found = [];
		const text = (node) => typeof node === "string" || typeof node === "number" ? String(node) : Array.isArray(node) ? node.map(text).join("") : import_react.isValidElement(node) && !skip.has(node.type) && !node.type[notLabelKey] && !node.props["aria-hidden"] ? text(node.props.children) : "";
		const visit = (node) => {
			if (Array.isArray(node)) return node.forEach(visit);
			if (!import_react.isValidElement(node)) return;
			const { value, label, children: children2 } = node.props;
			if (value === void 0 || typeof node.type === "string" || !keys.has(internal.keyOf(value))) return visit(children2);
			const shown = typeof label === "string" ? label : text(children2).replace(/\s+/g, " ").trim();
			if (shown) found.push({
				value,
				label: shown
			});
		};
		visit(children);
		return found;
	});
}
//#endregion
export { usePlacedContent as a, usePlaceContent as i, hasChild as n, learnLabels as r, Placed as t };
