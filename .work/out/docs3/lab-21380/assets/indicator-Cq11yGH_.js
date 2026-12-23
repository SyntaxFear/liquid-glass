import { t as layoutBox } from "./layout-CXXX7JPy.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/selection/indicator.js
function bindIndicator(options) {
	const update = () => {
		const list = options.list();
		const item = options.active();
		options.write(item && list ? layoutBox(item, list) : void 0);
	};
	const observer = typeof ResizeObserver === "undefined" ? void 0 : new ResizeObserver(update);
	const observed = /* @__PURE__ */ new Set();
	const remeasure = () => {
		const list = options.list();
		const targets = new Set(list ? [list, ...list.querySelectorAll(options.itemSelector)] : []);
		for (const target of observed) if (!targets.has(target)) {
			observed.delete(target);
			observer?.unobserve(target);
		}
		for (const target of targets) {
			if (observed.has(target)) continue;
			observed.add(target);
			observer?.observe(target);
		}
		update();
	};
	const unsubscribe = options.subscribe(remeasure);
	queueMicrotask(remeasure);
	return () => {
		unsubscribe();
		observer?.disconnect();
	};
}
function directionBetween(from, to, orientation) {
	if (!from || !to) return "none";
	const [a, b] = orientation === "vertical" ? [from.top, to.top] : [from.left, to.left];
	if (b === a) return "none";
	if (orientation === "vertical") return b > a ? "down" : "up";
	return b > a ? "right" : "left";
}
//#endregion
export { directionBetween as n, bindIndicator as t };
