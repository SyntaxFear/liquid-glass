import { a as __toESM, n as require_react } from "./jsx-dev-runtime-6YsP-MN5.js";
//#region src/components/liquid-glass/glass-side-fade.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
/** How wide the fade is (px). It opens with the first px of the scroll. */
var FADE = 32;
/** Fades the sides of a box that scrolls, and says whether it does, that way or down: then the keyboard must reach it. `over`: how much of its right side something stands on (px): there nothing shows until the end. `wide`: a wider fade, for what stands so far apart that the usual one would fall into a gap and not be seen. */
function useSideFade(box, on = true, over = 0, wide = FADE) {
	const [scrolls, setScrolls] = (0, import_react.useState)(false);
	(0, import_react.useLayoutEffect)(() => {
		const el = box.current;
		if (!on || !el) return;
		let far = 0;
		let way = 1;
		let mask = "";
		const draw = () => {
			const from = Math.min(far, Math.max(0, el.scrollLeft * way));
			const [start, end] = [from, far - from].map((hidden) => Math.min(wide, hidden * wide / FADE));
			const [left, right] = way > 0 ? [start, end] : [end, start];
			const under = over ? `rgb(0 0 0/${1 - right / wide}) calc(100% - ${over}px)` : "transparent";
			const next = left + right < 1 ? "" : `linear-gradient(to right, transparent, #000 ${left}px, #000 calc(100% - ${over + right}px), ${under})`;
			if (next !== mask) el.style.maskImage = mask = next;
		};
		const measure = () => {
			way = getComputedStyle(el).direction === "rtl" ? -1 : 1;
			far = el.scrollWidth - el.clientWidth;
			if (far < 2) far = 0;
			setScrolls(far > 0 || el.scrollHeight > el.clientHeight + 1);
			draw();
		};
		const size = new ResizeObserver(measure);
		size.observe(el);
		const parts = /* @__PURE__ */ new Set();
		const look = () => {
			for (const part of parts) if (part.parentNode !== el) size.unobserve(part), parts.delete(part);
			for (const part of el.children) if (!parts.has(part)) size.observe(part), parts.add(part);
		};
		look();
		const held = new MutationObserver(look);
		held.observe(el, { childList: true });
		el.addEventListener("scroll", draw, { passive: true });
		return () => {
			size.disconnect();
			held.disconnect();
			el.removeEventListener("scroll", draw);
			el.style.maskImage = "";
			setScrolls(false);
		};
	}, [
		box,
		on,
		over,
		wide
	]);
	return scrolls;
}
//#endregion
export { useSideFade as t };
