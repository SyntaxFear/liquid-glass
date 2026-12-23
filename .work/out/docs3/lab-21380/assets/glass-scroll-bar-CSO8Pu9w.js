import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
//#region src/components/liquid-glass/glass-scroll-bar.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-scroll-bar.tsx";
/** For the box: the browser's own bars out of sight. */
var NO_BARS = "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden";
/**
* Whether the words in a box have less room than they need (`cut`): only then is it to be a box that scrolls, since one
* cuts what stands out over its edge, as the focus ring of a link does. `least`: a box that gives way to what
* is beside it, down to so much of its words (px). `given` is the `ref` somebody else has for the same box.
*/
function useCut(given, least) {
	const box = (0, import_react.useRef)(null);
	const [cut, setCut] = (0, import_react.useState)(false);
	const measure = (0, import_react.useCallback)(() => {
		const el = box.current;
		if (!el) return;
		if (least !== void 0) {
			el.style.minHeight = "0px";
			el.style.minHeight = `${Math.min(least, el.scrollHeight - 1)}px`;
		}
		setCut(el.scrollHeight > el.clientHeight + 1);
	}, [least]);
	(0, import_react.useLayoutEffect)(measure);
	return {
		ref: (0, import_react.useCallback)((el) => {
			box.current = el;
			const theirs = typeof given === "function" ? given(el) : given && void (given.current = el);
			const size = new ResizeObserver(measure);
			if (el) size.observe(el);
			return () => {
				size.disconnect();
				box.current = null;
				if (typeof theirs === "function") theirs();
				else if (typeof given === "function") given(null);
				else if (given) given.current = null;
			};
		}, [given, measure]),
		cut
	};
}
/** What is seen of a thumb, here and in GlassScrollArea: drawn at the outer side of the 14 px that can be held. */
var SCROLL_THUMB = {
	look: "before:absolute before:rounded-full before:bg-current/50 before:shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.4)] before:transition-[width,height,background-color] before:content-[''] group-hover/bar:before:bg-current/65 group-data-dragging/bar:before:bg-current/65 dark:before:shadow-[inset_0_0_0_0.5px_rgb(255_255_255/0.2)] before:duration-[250ms] before:ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:before:transition-none",
	y: "before:inset-y-0 before:end-[3px] before:w-[5px] group-hover/bar:before:w-2 group-data-dragging/bar:before:w-2",
	x: "before:inset-x-0 before:bottom-[3px] before:h-[5px] group-hover/bar:before:h-2 group-data-dragging/bar:before:h-2"
};
/** How wide the bar is, how far its thumb stays from the box's ends, and the least a thumb is long (px). */
var BAR = {
	wide: 14,
	inset: 4,
	least: 28
};
/** So little past the box is a width or a height that was rounded, and nothing to scroll to (px). */
var ROUNDED = 2;
/** What rises into its place reaches past the box for a moment: there is a bar once it has reached as far past it for so long (ms). */
var STILL = 200;
/** And through so many frames: a slow machine draws two in that time, and what rises has not moved yet. */
var FRAMES = 6;
/** How long it stays when nothing scrolls any more and the pointer has gone (ms): UI SDK's own time for GlassScrollArea. */
var STAYS = 600;
/** And how long it shows itself in a menu or a list that has just opened (ms): as long as a glance takes. */
var SAYS = 1200;
var OPENS = "[data-glass-popup],[popover]";
function GlassScrollBar({ axis = "y", of, className = "" }) {
	const bar = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		const el = bar.current;
		const thumb = el.firstElementChild;
		let before = el.previousElementSibling;
		while (before?.matches("[data-glass-scroll-bar],[aria-hidden=true]:is(input,textarea,select)")) before = before.previousElementSibling;
		const box = of?.current ?? before;
		if (!box) return;
		const upright = axis === "y";
		const life = new AbortController();
		let frame = 0;
		let past = 0;
		let since = 0;
		let frames = 0;
		let says = 0;
		let ready = false;
		let over = false;
		let lately = false;
		let timer = 0;
		let held = null;
		let way = 0;
		let far = 0;
		const show = () => el.toggleAttribute("data-visible", ready && (over || lately || held !== null));
		const leave = (after = STAYS) => {
			clearTimeout(timer);
			timer = window.setTimeout(() => {
				lately = false;
				show();
			}, after);
		};
		const place = () => {
			const style = getComputedStyle(box);
			far = !/auto|scroll/.test(upright ? style.overflowY : style.overflowX) ? 0 : upright ? box.scrollHeight - box.clientHeight : box.scrollWidth - box.clientWidth;
			if (far <= ROUNDED) {
				el.style[upright ? "height" : "width"] = thumb.style[upright ? "height" : "width"] = "0px";
				thumb.style.translate = "none";
				return;
			}
			const rtl = style.direction === "rtl";
			const seen = upright ? box.clientHeight : box.clientWidth;
			const corner = Math.min(parseFloat(style.borderEndEndRadius) || 0, seen / 2);
			const inset = Math.max(BAR.inset, corner > 3 ? corner - Math.sqrt(corner ** 2 - (corner - 3) ** 2) : 0);
			const at = box.getBoundingClientRect();
			const own = el.getBoundingClientRect();
			const k = at.width / box.offsetWidth || 1;
			const x = upright && !rtl ? at.right - box.clientLeft * k - BAR.wide * k : at.left + box.clientLeft * k;
			const y = upright ? at.top + box.clientTop * k : at.bottom - box.clientTop * k - BAR.wide * k;
			el.style.left = `${(parseFloat(el.style.left) || 0) + (x - own.left) / k}px`;
			el.style.top = `${(parseFloat(el.style.top) || 0) + (y - own.top) / k}px`;
			el.style[upright ? "height" : "width"] = `${seen}px`;
			const room = seen - 2 * inset;
			const long = Math.min(room, Math.max(BAR.least, room * seen / (seen + far)));
			way = room - long;
			thumb.style[upright ? "height" : "width"] = `${long}px`;
			const share = Math.min(1, Math.max(0, Math.abs(upright ? box.scrollTop : box.scrollLeft) / far));
			const to = inset + way * (upright || !rtl ? share : 1 - share);
			thumb.style.translate = upright ? `0 ${to}px` : `${to}px 0`;
		};
		const look = (now) => {
			frame = 0;
			const popup = box.closest("[data-glass-popup]");
			if (popup?.matches(":not([data-glass-off],[data-glass-arrived])")) {
				if (popup.hasAttribute("data-open")) return wake();
				ready = false;
				return show();
			}
			place();
			if (far <= ROUNDED) ready = false;
			else if (!ready) {
				if (Math.abs(far - past) > .5) [past, since, frames] = [
					far,
					now,
					0
				];
				ready = ++frames > FRAMES && now - since >= STILL;
				if (!ready) frame = requestAnimationFrame(look);
				else if (box.closest(OPENS)) {
					lately = true;
					leave(SAYS);
					says = now + SAYS;
				}
			}
			show();
			if (now < says) wake();
		};
		const wake = () => {
			if (!frame) frame = requestAnimationFrame(look);
		};
		const size = new ResizeObserver(wake);
		const watch = () => {
			size.disconnect();
			size.observe(box);
			if (el.parentElement) size.observe(el.parentElement);
			for (const part of [...box.children].slice(0, 40)) size.observe(part);
			wake();
		};
		const content = new MutationObserver((all) => all.some((one) => one.target === box) ? watch() : wake());
		content.observe(box, {
			childList: true,
			subtree: true,
			characterData: true
		});
		watch();
		const { signal } = life;
		const passive = {
			passive: true,
			signal
		};
		const onScroll = () => {
			lately = true;
			leave();
			if (!ready) return wake();
			place();
			show();
		};
		box.addEventListener("scroll", onScroll, passive);
		for (const part of [box, el]) {
			part.addEventListener("pointerenter", (event) => {
				if (event.pointerType !== "mouse") return;
				over = true;
				wake();
			}, passive);
			part.addEventListener("pointerleave", () => {
				over = false;
				lately = true;
				leave();
			}, passive);
		}
		box.addEventListener("input", wake, passive);
		const along = (event) => {
			const own = el.getBoundingClientRect();
			return upright ? (event.clientY - own.top) * el.offsetHeight / own.height : (event.clientX - own.left) * el.offsetWidth / own.width;
		};
		const go = (px) => {
			box[upright ? "scrollTop" : "scrollLeft"] = px;
		};
		const down = (event) => {
			if (event.button !== 0) return;
			event.preventDefault();
			event.stopPropagation();
			place();
			if (!thumb.contains(event.target)) {
				const own = thumb.getBoundingClientRect();
				const middle = upright ? own.top + own.height / 2 - event.clientY : own.left + own.width / 2 - event.clientX;
				go((upright ? box.scrollTop : box.scrollLeft) - middle * far / (way || 1));
			}
			el.setPointerCapture(event.pointerId);
			el.setAttribute("data-dragging", "");
			held = {
				pointer: event.pointerId,
				from: along(event),
				at: upright ? box.scrollTop : box.scrollLeft
			};
		};
		const move = (event) => {
			if (held?.pointer !== event.pointerId) return;
			event.stopPropagation();
			go(held.at + (along(event) - held.from) * far / (way || 1));
		};
		const up = (event) => {
			if (held?.pointer !== event.pointerId) return;
			held = null;
			el.removeAttribute("data-dragging");
			lately = true;
			leave();
		};
		const quiet = (event) => {
			event.preventDefault();
			event.stopPropagation();
		};
		el.addEventListener("pointerdown", down, { signal });
		el.addEventListener("pointermove", move, { signal });
		el.addEventListener("lostpointercapture", up, { signal });
		el.addEventListener("mousedown", quiet, { signal });
		el.addEventListener("click", quiet, { signal });
		el.addEventListener("wheel", (event) => box.scrollBy({
			top: event.deltaY,
			left: event.deltaX
		}), passive);
		return () => {
			life.abort();
			cancelAnimationFrame(frame);
			clearTimeout(timer);
			size.disconnect();
			content.disconnect();
		};
	}, [axis, of]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: bar,
		"aria-hidden": true,
		"data-glass-skip": "",
		"data-glass-scroll-bar": "",
		className: `group/bar pointer-events-none absolute top-0 left-0 z-2 m-0! opacity-0 transition-opacity duration-150 select-none data-visible:pointer-events-auto data-visible:opacity-100 pointer-coarse:pointer-events-none! ${axis === "y" ? "w-3.5" : "h-3.5"} ${className}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { className: `absolute top-0 left-0 ${SCROLL_THUMB.look} ${axis === "y" ? `w-full ${SCROLL_THUMB.y}` : `h-full ${SCROLL_THUMB.x}`}` }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 295,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 287,
		columnNumber: 5
	}, this);
}
//#endregion
export { useCut as i, NO_BARS as n, SCROLL_THUMB as r, GlassScrollBar as t };
