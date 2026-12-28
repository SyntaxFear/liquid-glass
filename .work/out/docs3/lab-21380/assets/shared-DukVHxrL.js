import { a as __toESM, n as require_react } from "./jsx-dev-runtime-6YsP-MN5.js";
//#region src/components/liquid-glass/controls/shared.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
function useSyncedState(value, onChange, root, given = true) {
	const [state, setState] = (0, import_react.useState)(value);
	const [from, setFrom] = (0, import_react.useState)(value);
	if (!Object.is(from, value)) {
		setFrom(value);
		setState(value);
	}
	const update = (next) => {
		if (!given || !onChange) setState(next);
		onChange?.(next);
	};
	useReset(root, () => Object.is(state, value) || update(value));
	return [state, update];
}
/** A form that resets puts back what a control in `root` began with (`back`; null where the value is yours alone). UI SDK does it for a value it keeps itself, and not for one that is kept here. */
function useReset(root, back) {
	const latest = (0, import_react.useRef)(back);
	latest.current = back;
	(0, import_react.useEffect)(() => {
		const onReset = (event) => {
			if (event.target !== root.current?.querySelector("input")?.form) return;
			setTimeout(() => event.defaultPrevented || latest.current?.());
		};
		document.addEventListener("reset", onReset, true);
		return () => document.removeEventListener("reset", onReset, true);
	}, [root]);
}
/**
* A pointer that moves the kit's own knob or thumb sets the value past UI SDK, which tells the form
* around the control of every other change. This one tells it too, from the input the form reads:
* `input` as the value changes, `change` once it is let go.
*/
function tellForm(from, ...types) {
	queueMicrotask(() => {
		if (from?.isConnected) for (const type of types) from.dispatchEvent(new Event(type, { bubbles: true }));
	});
}
var focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3291FF]";
function useElementSize() {
	const ref = (0, import_react.useRef)(null);
	const [size, setSize] = (0, import_react.useState)({
		width: 0,
		height: 0
	});
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (!el) return;
		const update = () => setSize({
			width: el.offsetWidth,
			height: el.offsetHeight
		});
		update();
		const observer = new ResizeObserver(update);
		observer.observe(el);
		return () => observer.disconnect();
	}, []);
	return [ref, size];
}
//#endregion
export { useSyncedState as a, useReset as i, tellForm as n, useElementSize as r, focusRing as t };
