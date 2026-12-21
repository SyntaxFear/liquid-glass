import { a as __toESM, n as require_react } from "./jsx-dev-runtime-6YsP-MN5.js";
//#region src/components/liquid-glass/glass-roving.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
/** The controls of `row` that match `stops` share one tab stop. If the one with the focus is taken away, the one in its place has it. */
function useRoving(row, stops) {
	(0, import_react.useLayoutEffect)(() => {
		const el = row.current;
		if (!el) return;
		const list = () => [...el.querySelectorAll(stops)];
		let current;
		let at = 0;
		let held = false;
		let left = 0;
		const settle = () => {
			const items = list();
			if (!current || !items.includes(current)) {
				const gone = !!current && !current.isConnected;
				current = items[Math.min(at, items.length - 1)];
				if (gone && held && document.activeElement === document.body) current?.focus();
			}
			at = current ? items.indexOf(current) : 0;
			for (const item of items) item.tabIndex = item === current ? 0 : -1;
		};
		settle();
		const watch = new MutationObserver(settle);
		watch.observe(el, {
			subtree: true,
			childList: true,
			attributeFilter: ["disabled"]
		});
		const onFocusIn = (event) => {
			clearTimeout(left);
			held = true;
			const item = list().find((one) => one === event.target);
			if (!item || item === current) return;
			current = item;
			settle();
		};
		const onFocusOut = () => {
			left = window.setTimeout(() => held = false);
		};
		const onKeyDown = (event) => {
			if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
			const items = list();
			const from = items.indexOf(event.target);
			if (from < 0) return;
			const forward = getComputedStyle(el).direction === "rtl" ? "ArrowLeft" : "ArrowRight";
			const step = event.key === forward ? 1 : event.key === "ArrowLeft" || event.key === "ArrowRight" ? -1 : 0;
			const to = event.key === "Home" ? 0 : event.key === "End" ? items.length - 1 : step ? (from + step + items.length) % items.length : -1;
			if (to < 0) return;
			event.preventDefault();
			items[to].focus();
		};
		el.addEventListener("focusin", onFocusIn);
		el.addEventListener("focusout", onFocusOut);
		el.addEventListener("keydown", onKeyDown);
		return () => {
			clearTimeout(left);
			watch.disconnect();
			el.removeEventListener("focusin", onFocusIn);
			el.removeEventListener("focusout", onFocusOut);
			el.removeEventListener("keydown", onKeyDown);
		};
	}, [row, stops]);
}
//#endregion
export { useRoving as t };
