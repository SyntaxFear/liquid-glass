import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { O as onProps, U as createController, V as deriveFromOptions, f as usePart, m as require_jsx_runtime, n as createParts, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { a as ahead, n as on, s as registerUninherited } from "./events-CO15QhpM.js";
import { r as live } from "./live-DZF8lU4H.js";
import { i as orientationOf } from "./collection-C1b1s1N_.js";
import { r as isRTL } from "./env-BNJVh5id.js";
import { f as prefersReducedMotion } from "./platform-CvsGJywT.js";
import { t as bindTabStop } from "./tabbable-CcuqwzWl.js";
import { a as repeatWhileHeld, n as createDragSession } from "./pointer-YFuS2H-L.js";
import { C as LINE, g as Glyph, st as inPlace } from "./glass-parts-DyUxHPok.js";
import { i as GlassButton, r as BUTTON_SQUARE } from "./glass-button-CZIWlU7M.js";
import { t as css } from "./inline-style-D5z9WZdd.js";
import { n as NO_BARS, r as SCROLL_THUMB } from "./glass-scroll-bar-CSO8Pu9w.js";
var pageFraction = .875;
function mainAxis({ overflowX, overflowY }) {
	return overflowX && !overflowY ? "x" : "y";
}
function maxScroll({ client, scroll }) {
	return Math.max(0, scroll - client);
}
function overflows(metrics) {
	return maxScroll(metrics) >= 1;
}
function clampedPosition(metrics) {
	return Math.min(Math.max(metrics.position, 0), maxScroll(metrics));
}
function edgesOf(metrics) {
	const max = maxScroll(metrics);
	const position = clampedPosition(metrics);
	const before = max < 1 ? 0 : position;
	const after = max < 1 ? 0 : max - position;
	return {
		before,
		after,
		atStart: before < 1,
		atEnd: after < 1,
		progress: max < 1 ? 0 : position / max
	};
}
function thumbGeometry(metrics, track) {
	if (track <= 0 || metrics.scroll <= 0) return {
		size: 0,
		offset: 0
	};
	const size = Math.min(track, Math.max(16, track * metrics.client / metrics.scroll));
	const max = maxScroll(metrics);
	return {
		size,
		offset: max <= 0 ? 0 : (track - size) * clampedPosition(metrics) / max
	};
}
function draggedPosition(start, delta, metrics, track) {
	const { size } = thumbGeometry(metrics, track);
	const travel = track - size;
	if (travel <= 0) return start;
	const max = maxScroll(metrics);
	return Math.min(Math.max(start + delta / travel * max, 0), max);
}
function positionAt(point, metrics, track) {
	const { size } = thumbGeometry(metrics, track);
	const travel = track - size;
	if (travel <= 0) return 0;
	return Math.min(Math.max((point - size / 2) / travel, 0), 1) * maxScroll(metrics);
}
function pageDirection(point, thumb) {
	if (point < thumb.offset) return -1;
	if (point > thumb.offset + thumb.size) return 1;
	return 0;
}
function pageLength(client) {
	return Math.max(1, Math.round(client * pageFraction));
}
function wheelPixels(delta, mode, lineHeight, page) {
	if (mode === 1) return delta * lineHeight;
	if (mode === 2) return delta * page;
	return delta;
}
function scrollbarShown(type, signals) {
	if (type === "always") return true;
	if (!signals.overflow) return false;
	if (type === "auto" || signals.dragging || signals.scrolling) return true;
	return type === "hover" && signals.hovering;
}
function followsEnd(following, scroll) {
	const atEnd = scroll.after < 1;
	if (following) return atEnd || scroll.delta >= 0;
	return atEnd && scroll.delta > 0;
}
var startwardKeys = /* @__PURE__ */ new Set([
	"ArrowUp",
	"PageUp",
	"Home"
]);
function scrollsTowardStart(key, shiftKey, editing) {
	if (editing) return false;
	return startwardKeys.has(key) || key === " " && shiftKey;
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/scroll-area/scroll-area-pointer.js
var lineHeight = 16;
function createScrollbarInput(host) {
	const thumbs = /* @__PURE__ */ new Map();
	const drags = createDragSession();
	let holder;
	const endPress = (el) => {
		if (holder !== el) return;
		holder = void 0;
		drags.cancel();
	};
	function forwardWheel(event) {
		if (!host.viewport() || event.ctrlKey) return;
		if (event.deltaX !== 0) host.readDirection();
		host.measure();
		const dx = wheelPixels(event.deltaX, event.deltaMode, lineHeight, host.metrics.x.client);
		const dy = wheelPixels(event.deltaY, event.deltaMode, lineHeight, host.metrics.y.client);
		const canScroll = (delta, axis) => {
			const toward = axis === "x" && host.rtl() ? -delta : delta;
			if (toward < 0) return host.metrics[axis].position > 0;
			return toward > 0 && maxScroll(host.metrics[axis]) - host.metrics[axis].position >= 1;
		};
		if (!canScroll(dx, "x") && !canScroll(dy, "y")) return;
		event.preventDefault();
		if (dy < 0) host.release();
		else host.stopEasing();
		host.viewport().scrollBy({
			left: dx,
			top: dy,
			behavior: "instant"
		});
	}
	function bindThumb(el, axis) {
		thumbs.set(axis, el);
		const off = on(el, "pointerdown", (event) => {
			if (!host.viewport() || !drags.accepts(event)) return;
			event.stopPropagation();
			event.preventDefault();
			if (axis === "x") host.readDirection();
			host.measure();
			drag(el, event, axis, host.metrics[axis].position);
		});
		return () => {
			off();
			endPress(el);
			if (thumbs.get(axis) === el) thumbs.delete(axis);
		};
	}
	function drag(el, down, axis, start) {
		const from = axis === "y" ? down.clientY : down.clientX;
		const scale = scaleOf(el, axis);
		const restoreSnap = suspendSnap(host.viewport());
		host.stopEasing();
		host.setDragging(axis);
		holder = el;
		drags.start(el, down, {
			cancelOnEscape: true,
			onMove: (sample) => {
				const distance = ((axis === "y" ? sample.y : sample.x) - from) / scale;
				const delta = axis === "x" && host.rtl() ? -distance : distance;
				host.scrollTo(axis, draggedPosition(start, delta, host.metrics[axis], host.track[axis]));
			},
			onEnd: (end, canceled) => {
				if (canceled && holder === el && end.type === "pointermove") host.scrollTo(axis, start);
				holder = void 0;
				restoreSnap();
				host.setDragging(null);
			}
		});
	}
	function pressTrack(event, el, axis) {
		if (!host.viewport() || !drags.accepts(event)) return;
		event.preventDefault();
		if (axis === "x") host.readDirection();
		host.measure();
		let point = trackPoint(el, axis, event);
		if (event.altKey) {
			const position = positionAt(point, host.metrics[axis], host.track[axis]);
			host.scrollTo(axis, position);
			const thumb = thumbs.get(axis);
			if (thumb) drag(thumb, event, axis, position);
			return;
		}
		const direction = pageDirection(point, thumbGeometry(host.metrics[axis], host.track[axis]));
		if (direction === 0) return;
		if (axis === "y" && direction < 0) host.release();
		const page = pageLength(host.metrics[axis].client);
		const max = maxScroll(host.metrics[axis]);
		let target = host.metrics[axis].position;
		const stopRepeat = repeatWhileHeld(() => {
			const thumb = thumbGeometry({
				...host.metrics[axis],
				position: target
			}, host.track[axis]);
			if (pageDirection(point, thumb) !== direction) return false;
			target = Math.min(Math.max(target + direction * page, 0), max);
			host.scrollTo(axis, target, "auto");
			return target > 0 && target < max;
		});
		holder = el;
		drags.start(el, event, {
			onMove: (sample) => point = trackPoint(el, axis, sample.event),
			onEnd: () => {
				holder = void 0;
				stopRepeat();
			}
		});
	}
	return {
		forwardWheel,
		bindThumb,
		pressTrack,
		endPress
	};
}
function suspendSnap(el) {
	const saved = el.style.scrollSnapType;
	el.style.scrollSnapType = "none";
	return () => {
		el.style.scrollSnapType = saved;
	};
}
function trackPoint(el, axis, event) {
	const rect = el.getBoundingClientRect();
	const style = getComputedStyle(el);
	const px = (value) => Number.parseFloat(value) || 0;
	const scale = scaleOf(el, axis);
	if (axis === "y") return (event.clientY - rect.top) / scale - px(style.borderTopWidth) - px(style.paddingTop);
	if (style.direction === "rtl") return (rect.right - event.clientX) / scale - px(style.borderRightWidth) - px(style.paddingRight);
	return (event.clientX - rect.left) / scale - px(style.borderLeftWidth) - px(style.paddingLeft);
}
function scaleOf(el, axis) {
	const rect = el.getBoundingClientRect();
	const layout = axis === "y" ? el.offsetHeight : el.offsetWidth;
	const screen = axis === "y" ? rect.height : rect.width;
	return layout > 0 && screen > 0 ? screen / layout : 1;
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/scroll-area/scroll-area-view.js
var liveKeys = [
	"atXStart",
	"atXEnd",
	"atYStart",
	"atYEnd",
	"scrollingX",
	"scrollingY",
	"hovering",
	"visibleX",
	"visibleY",
	"dragging",
	"sticking"
];
var scrollEndDelay = 150;
var axes = ["x", "y"];
var names = {
	x: {
		overflow: "overflowX",
		atStart: "atXStart",
		atEnd: "atXEnd",
		scrolling: "scrollingX",
		visible: "visibleX",
		thumbSize: "--scroll-area-thumb-width",
		before: "--scroll-area-overflow-x-start",
		after: "--scroll-area-overflow-x-end",
		progress: "--scroll-area-progress-x"
	},
	y: {
		overflow: "overflowY",
		atStart: "atYStart",
		atEnd: "atYEnd",
		scrolling: "scrollingY",
		visible: "visibleY",
		thumbSize: "--scroll-area-thumb-height",
		before: "--scroll-area-overflow-y-start",
		after: "--scroll-area-overflow-y-end",
		progress: "--scroll-area-progress-y"
	}
};
var frameVariables = axes.flatMap((axis) => [
	names[axis].before,
	names[axis].after,
	names[axis].progress
]);
function createScrollView(store) {
	let root;
	let viewport;
	const host = () => viewport?.ownerDocument.defaultView ?? window;
	const scrollbars = /* @__PURE__ */ new Set();
	const track = {
		x: 0,
		y: 0
	};
	const thickness = {
		x: 0,
		y: 0
	};
	let rtl = false;
	const metrics = {
		x: {
			position: 0,
			client: 0,
			scroll: 0
		},
		y: {
			position: 0,
			client: 0,
			scroll: 0
		}
	};
	const previous = {
		x: NaN,
		y: NaN
	};
	const written = /* @__PURE__ */ new WeakMap();
	let frame = 0;
	let stuckTo = NaN;
	let touchY = null;
	let pressed = false;
	let easing = 0;
	const scrollEnds = {
		x: 0,
		y: 0
	};
	const lastScroll = {
		x: 0,
		y: 0
	};
	const hideTimers = {
		x: 0,
		y: 0
	};
	function measure() {
		const el = viewport;
		metrics.y.position = el.scrollTop;
		metrics.y.client = el.clientHeight;
		metrics.y.scroll = el.scrollHeight;
		const left = el.scrollLeft;
		if (left !== 0 && left < 0 !== rtl) rtl = isRTL(el);
		metrics.x.position = rtl ? -left : left;
		metrics.x.client = el.clientWidth;
		metrics.x.scroll = el.scrollWidth;
	}
	function write(el, property, value, unit = "px") {
		let values = written.get(el);
		if (!values) written.set(el, values = {});
		const rounded = Math.round(value * 100) / 100;
		if (values[property] === rounded) return;
		values[property] = rounded;
		el.style.setProperty(property, `${rounded}${unit}`);
	}
	function setFlag(key, value) {
		if (store.get()[key] !== value) store.set({ [key]: value });
	}
	function update({ resized = false } = {}) {
		frame = 0;
		if (!viewport) return;
		measure();
		if (resized) follow();
		const state = store.get();
		let patch;
		const set = (key, value) => {
			if (state[key] !== value) (patch ??= {})[key] = value;
		};
		for (const axis of axes) {
			const axisMetrics = metrics[axis];
			const name = names[axis];
			const delta = Number.isNaN(previous[axis]) ? 0 : axisMetrics.position - previous[axis];
			previous[axis] = axisMetrics.position;
			const edges = edgesOf(axisMetrics);
			set(name.overflow, overflows(axisMetrics));
			set(name.atStart, edges.atStart);
			set(name.atEnd, edges.atEnd);
			if (root) {
				registerUninherited(frameVariables);
				write(root, name.before, edges.before);
				write(root, name.after, edges.after);
				write(root, name.progress, edges.progress, "");
			}
			writeThumb(axis);
			if (delta === 0) continue;
			if (!(axis === "y" && Math.abs(axisMetrics.position - stuckTo) < 1)) {
				lastScroll[axis] = performance.now();
				set(name.scrolling, true);
				scrollEnds[axis] ||= host().setTimeout(() => endScroll(axis), scrollEndDelay);
			}
			if (axis === "y" && state.stickToEnd) set("sticking", followsEnd(state.sticking, {
				delta,
				after: edges.after
			}));
		}
		writeCorner(patch?.overflowX ?? state.overflowX, patch?.overflowY ?? state.overflowY);
		if (patch) store.set(patch);
		if (patch || resized) refreshVisibility();
	}
	function writeThumb(axis) {
		const geometry = thumbGeometry(metrics[axis], track[axis]);
		for (const scrollbar of scrollbars) {
			if (scrollbar.axis !== axis) continue;
			write(scrollbar.el, names[axis].thumbSize, geometry.size);
			write(scrollbar.el, "--scroll-area-thumb-offset", axis === "x" && rtl ? -geometry.offset : geometry.offset);
		}
	}
	function writeCorner(overflowX, overflowY) {
		if (!root) return;
		const state = store.get();
		const both = overflowX && overflowY && state.scrollbarsX > 0 && state.scrollbarsY > 0;
		write(root, "--scroll-area-corner-width", both ? thickness.y : 0);
		write(root, "--scroll-area-corner-height", both ? thickness.x : 0);
	}
	function schedule() {
		if (frame || !viewport) return;
		frame = host().requestAnimationFrame(() => update());
	}
	function endScroll(axis) {
		const elapsed = performance.now() - lastScroll[axis];
		if (elapsed < scrollEndDelay) {
			scrollEnds[axis] = host().setTimeout(() => endScroll(axis), scrollEndDelay - elapsed);
			return;
		}
		scrollEnds[axis] = 0;
		setFlag(names[axis].scrolling, false);
		refreshVisibility();
	}
	function refreshVisibility() {
		const state = store.get();
		for (const axis of axes) {
			const name = names[axis];
			if (scrollbarShown(state.type, {
				overflow: state[name.overflow],
				hovering: state.hovering,
				scrolling: state[name.scrolling],
				dragging: state.dragging === axis
			})) {
				host().clearTimeout(hideTimers[axis]);
				hideTimers[axis] = 0;
				setFlag(name.visible, true);
				continue;
			}
			if (!state[name.visible] || hideTimers[axis]) continue;
			const delay = state.type === "scroll" || state.type === "hover" ? state.scrollHideDelay : 0;
			if (delay <= 0) setFlag(name.visible, false);
			else hideTimers[axis] = host().setTimeout(() => {
				hideTimers[axis] = 0;
				setFlag(name.visible, false);
				refreshVisibility();
			}, delay);
		}
	}
	function follow() {
		const state = store.get();
		if (!state.stickToEnd || !state.sticking || state.dragging || pressed || touchY !== null || easing) return;
		const max = maxScroll(metrics.y);
		if (max - metrics.y.position < 1) return;
		stuckTo = max;
		viewport.scrollTo({
			top: max,
			behavior: "instant"
		});
		metrics.y.position = viewport.scrollTop;
	}
	function scrollTo(axis, position, behavior = "instant") {
		if (!viewport) return;
		if (axis === "y") viewport.scrollTo({
			top: position,
			behavior
		});
		else viewport.scrollTo({
			left: rtl ? -position : position,
			behavior
		});
	}
	function release() {
		stopEasing();
		if (store.get().sticking && metrics.y.position > 0) store.set({ sticking: false });
	}
	function stopEasing() {
		if (!easing) return;
		host().cancelAnimationFrame(easing);
		easing = 0;
	}
	function easeToEnd() {
		const step = () => {
			easing = 0;
			if (!viewport) return;
			measure();
			const gap = maxScroll(metrics.y) - metrics.y.position;
			if (gap < 1) return update();
			scrollTo("y", metrics.y.position + Math.max(1, gap * .2));
			easing = host().requestAnimationFrame(step);
		};
		easing = host().requestAnimationFrame(step);
	}
	function scrollToEdge(edge, { behavior = "smooth" } = {}) {
		if (!viewport) return;
		const axis = mainAxis(store.get());
		if (axis === "x") rtl = isRTL(viewport);
		measure();
		const smooth = behavior === "smooth" && !prefersReducedMotion();
		stopEasing();
		if (edge === "end" && axis === "y" && store.get().stickToEnd) setFlag("sticking", true);
		if (edge === "end" && axis === "y" && smooth) return easeToEnd();
		scrollTo(axis, edge === "start" ? 0 : maxScroll(metrics[axis]), smooth ? "smooth" : "instant");
	}
	function bindViewport(el) {
		viewport = el;
		const view = el.ownerDocument.defaultView ?? window;
		let counted = false;
		const resize = new ResizeObserver(() => {
			rtl = isRTL(el);
			if (!counted && viewport === el) {
				counted = true;
				update({ resized: true });
				store.set({ counted: true });
			}
			measure();
			follow();
			schedule();
		});
		const observeChildren = () => {
			resize.observe(el);
			for (const child of Array.from(el.children)) resize.observe(child);
		};
		observeChildren();
		const children = new MutationObserver(() => {
			observeChildren();
			update({ resized: true });
		});
		children.observe(el, { childList: true });
		const scrollable = () => store.get().overflowX || store.get().overflowY;
		const tabStop = bindTabStop(el, scrollable);
		let wasScrollable = scrollable();
		const unsubscribe = store.subscribe(() => {
			if (scrollable() === wasScrollable) return;
			wasScrollable = scrollable();
			tabStop.check();
		});
		const lift = () => {
			pressed = false;
			view.removeEventListener("pointerup", lift, true);
			view.removeEventListener("pointercancel", lift, true);
			update({ resized: true });
		};
		const endTouch = () => {
			touchY = null;
			update({ resized: true });
		};
		const cleanups = [
			() => resize.disconnect(),
			() => children.disconnect(),
			tabStop.stop,
			unsubscribe,
			on(el, "scroll", schedule, { passive: true }),
			on(el, "wheel", (event) => {
				if (event.deltaY >= 0) stopEasing();
				else if (!scrollsInside(event.target, el)) release();
			}, { passive: true }),
			on(el, "keydown", (event) => {
				if (event.defaultPrevented || !scrollsTowardStart(event.key, event.shiftKey, isEditing(event.target))) return;
				if (!scrollsInside(event.target, el)) release();
			}),
			on(el, "touchstart", (event) => touchY = event.touches[0]?.clientY ?? null, { passive: true }),
			on(el, "touchmove", (event) => {
				const y = event.touches[0]?.clientY;
				if (y === void 0) return;
				if (touchY !== null && y > touchY && !scrollsInside(event.target, el)) release();
				touchY = y;
			}, { passive: true }),
			on(el, "touchend", endTouch, { passive: true }),
			on(el, "touchcancel", endTouch, { passive: true }),
			on(el, "pointerdown", (event) => {
				if (event.pointerType === "touch" || event.button !== 0) return;
				pressed = true;
				stopEasing();
				view.addEventListener("pointerup", lift, true);
				view.addEventListener("pointercancel", lift, true);
			})
		];
		return () => {
			cleanups.forEach((cleanup) => cleanup());
			view.removeEventListener("pointerup", lift, true);
			view.removeEventListener("pointercancel", lift, true);
			if (frame) view.cancelAnimationFrame(frame);
			frame = 0;
			stopEasing();
			for (const axis of axes) {
				view.clearTimeout(scrollEnds[axis]);
				view.clearTimeout(hideTimers[axis]);
				scrollEnds[axis] = hideTimers[axis] = 0;
			}
			if (viewport === el) viewport = void 0;
		};
	}
	function bindRoot(el) {
		ahead(() => registerUninherited(frameVariables));
		root = el;
		queueMicrotask(() => {
			if (root === el && el.isConnected && el.matches(":hover")) setFlag("hovering", true);
		});
		const hover = (hovering) => (event) => {
			if (event.pointerType === "touch") return;
			setFlag("hovering", hovering);
			refreshVisibility();
		};
		const cleanups = [on(el, "pointerenter", hover(true)), on(el, "pointerleave", hover(false))];
		return () => {
			cleanups.forEach((cleanup) => cleanup());
			if (root === el) root = void 0;
		};
	}
	const input = createScrollbarInput({
		viewport: () => viewport,
		metrics,
		track,
		rtl: () => rtl,
		measure,
		readDirection: () => {
			rtl = isRTL(viewport);
		},
		scrollTo,
		release,
		stopEasing,
		setDragging
	});
	function bindScrollbar(el, axis) {
		const part = {
			el,
			axis
		};
		scrollbars.add(part);
		queueMicrotask(countScrollbars);
		const resize = new ResizeObserver(([entry]) => {
			const box = entry.borderBoxSize?.[0];
			const length = axis === "y" ? entry.contentRect.height : entry.contentRect.width;
			const appeared = track[axis] === 0 && length > 0;
			track[axis] = length;
			thickness[axis] = (axis === "y" ? box?.inlineSize : box?.blockSize) ?? 0;
			if (appeared && viewport) {
				measure();
				writeThumb(axis);
			}
			schedule();
		});
		resize.observe(el);
		schedule();
		const cleanups = [
			() => resize.disconnect(),
			on(el, "wheel", input.forwardWheel, { passive: false }),
			on(el, "mousedown", (event) => event.preventDefault()),
			on(el, "pointerdown", (event) => input.pressTrack(event, el, axis))
		];
		return () => {
			cleanups.forEach((cleanup) => cleanup());
			input.endPress(el);
			scrollbars.delete(part);
			countScrollbars();
			for (const property in written.get(el)) el.style.removeProperty(property);
			written.delete(el);
		};
	}
	function countScrollbars() {
		let x = 0;
		let y = 0;
		for (const part of scrollbars) if (part.axis === "x") x++;
		else y++;
		store.set({
			scrollbarsX: x,
			scrollbarsY: y
		});
	}
	function setDragging(dragging) {
		store.set({ dragging });
		refreshVisibility();
	}
	return {
		bindRoot,
		bindViewport,
		bindScrollbar,
		bindThumb: input.bindThumb,
		scrollToEdge,
		isAt(edge) {
			if (!viewport?.isConnected) return;
			measure();
			const axis = mainAxis({
				overflowX: overflows(metrics.x),
				overflowY: overflows(metrics.y)
			});
			const edges = edgesOf(metrics[axis]);
			return edge === "start" ? edges.atStart : edges.atEnd;
		},
		focusViewport() {
			const el = viewport;
			if (!el) return;
			if (!el.hasAttribute("tabindex")) {
				el.setAttribute("tabindex", "-1");
				const restore = () => el.getAttribute("tabindex") === "-1" && el.removeAttribute("tabindex");
				el.addEventListener("blur", restore, { once: true });
			}
			el.focus({ preventScroll: true });
		},
		refresh() {
			if (viewport?.isConnected) update({ resized: true });
			refreshVisibility();
		}
	};
}
function isEditing(target) {
	if (!(target instanceof HTMLElement)) return false;
	return target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName);
}
function scrollsInside(target, viewport) {
	for (let el = target instanceof Element ? target : null; el && el !== viewport; el = el.parentElement) {
		if (el.scrollTop <= 0 || el.scrollHeight <= el.clientHeight) continue;
		const { overflowY } = getComputedStyle(el);
		if (overflowY === "auto" || overflowY === "scroll") return true;
	}
	return false;
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/scroll-area/scroll-area.js
function createScrollAreaController() {
	return createController();
}
var axisOf = (orientation) => orientation === "horizontal" ? "x" : "y";
function alongAxis(part, bindAxis) {
	let axis = axisOf(part.props.orientation);
	let unbind = bindAxis(axis);
	const unwatch = onProps(part, () => {
		if (axisOf(part.props.orientation) === axis) return;
		unbind();
		axis = axisOf(part.props.orientation);
		unbind = bindAxis(axis);
	});
	return () => {
		unwatch();
		unbind();
	};
}
var atStart = (state) => mainAxis(state) === "x" ? state.atXStart : state.atYStart;
var atEnd = (state) => mainAxis(state) === "x" ? state.atXEnd : state.atYEnd;
var hasScrollbars = (state) => state.scrollbarsX + state.scrollbarsY > 0;
var endButtonShown = (state) => !atEnd(state) && !(state.stickToEnd && state.sticking);
var flag = (value) => value ? "" : void 0;
var areaState = (state) => ({
	overflowX: state.overflowX,
	overflowY: state.overflowY,
	atStart: atStart(state),
	atEnd: atEnd(state),
	scrolling: state.scrollingX || state.scrollingY,
	hovering: state.hovering,
	sticking: state.stickToEnd && state.sticking
});
var overflowAttrs = (state) => ({
	"data-overflow-x": flag(state.overflowX),
	"data-overflow-y": flag(state.overflowY)
});
var scrollAttrs = (state) => ({
	"data-at-start": flag(atStart(state)),
	"data-at-end": flag(atEnd(state)),
	"data-at-x-start": flag(state.atXStart),
	"data-at-x-end": flag(state.atXEnd),
	"data-at-y-start": flag(state.atYStart),
	"data-at-y-end": flag(state.atYEnd),
	"data-scrolling": flag(state.scrollingX || state.scrollingY),
	"data-hovering": flag(state.hovering),
	"data-sticking": flag(state.stickToEnd && state.sticking)
});
var contentShield = Object.fromEntries(["x", "y"].flatMap((axis) => [
	"overflow-" + axis + "-start",
	"overflow-" + axis + "-end",
	"progress-" + axis
].map((name) => [`--scroll-area-${name}`, "initial"])));
var settings = (options) => ({
	type: options.type ?? "hover",
	scrollHideDelay: options.scrollHideDelay ?? 600,
	stickToEnd: options.stickToEnd ?? false
});
var scrollArea = /* @__PURE__ */ definePrimitive({
	name: "scroll-area",
	options: {
		type: "string",
		scrollHideDelay: "number",
		stickToEnd: "boolean",
		controller: "value"
	},
	state: (options) => ({
		...settings(options),
		scrollbarsX: 0,
		scrollbarsY: 0,
		counted: false,
		overflowX: false,
		overflowY: false,
		atXStart: true,
		atXEnd: true,
		atYStart: true,
		atYEnd: true,
		scrollingX: false,
		scrollingY: false,
		hovering: false,
		visibleX: false,
		visibleY: false,
		dragging: null,
		sticking: !!options.stickToEnd
	}),
	live: liveKeys,
	sync: settings,
	controlled: [],
	api: (context) => {
		const { store, onDestroy } = context;
		const view = createScrollView(store);
		deriveFromOptions(context, ["sticking"], (synced, state) => synced.stickToEnd === void 0 || synced.stickToEnd === state.stickToEnd ? void 0 : { sticking: synced.stickToEnd });
		let { stickToEnd, type, scrollHideDelay } = store.get();
		let destroyed = false;
		onDestroy(() => destroyed = true);
		onDestroy(store.subscribe(() => {
			const state = store.get();
			if (state.stickToEnd === stickToEnd && state.type === type && state.scrollHideDelay === scrollHideDelay) return;
			({stickToEnd, type, scrollHideDelay} = state);
			queueMicrotask(() => destroyed || view.refresh());
		}));
		return {
			scrollToEnd: (options) => view.scrollToEdge("end", options),
			scrollToStart: (options) => view.scrollToEdge("start", options),
			isAtEnd: () => view.isAt("end") ?? atEnd(store.get()),
			isAtStart: () => view.isAt("start") ?? atStart(store.get()),
			isSticking: () => store.get().stickToEnd && store.get().sticking,
			internal: view
		};
	},
	slots: (slot) => ({
		root: slot({
			state: areaState,
			attrs: (state) => ({
				...overflowAttrs(state),
				style: "position:relative"
			}),
			live: live(scrollAttrs),
			bind: (el, { api }) => api.internal.bindRoot(el)
		}),
		viewport: slot({
			state: areaState,
			attrs: (state) => ({
				...overflowAttrs(state),
				style: css({
					overflow: "auto",
					"scrollbar-width": !state.counted || hasScrollbars(state) ? "none" : void 0
				})
			}),
			live: live(scrollAttrs),
			bind: (el, { api }) => api.internal.bindViewport(el)
		}),
		content: slot({
			state: areaState,
			attrs: (state) => ({
				...overflowAttrs(state),
				style: css({
					"min-width": state.scrollbarsX > 0 ? "fit-content" : void 0,
					...contentShield
				})
			}),
			live: live(scrollAttrs)
		}),
		scrollbar: slot({
			props: { orientation: "string" },
			state: (state, { props }) => {
				const axis = axisOf(props.orientation);
				return {
					orientation: orientationOf(props.orientation, "vertical"),
					visible: axis === "x" ? state.visibleX : state.visibleY,
					scrolling: axis === "x" ? state.scrollingX : state.scrollingY,
					hovering: state.hovering,
					dragging: state.dragging === axis
				};
			},
			attrs: (state, { props }) => {
				const axis = axisOf(props.orientation);
				const overflow = axis === "x" ? state.overflowX : state.overflowY;
				return {
					"aria-hidden": "true",
					"data-orientation": orientationOf(props.orientation, "vertical"),
					...overflowAttrs(state),
					style: css({
						position: "absolute",
						"touch-action": "none",
						"user-select": "none",
						"-webkit-user-select": "none",
						...axis === "y" ? {
							top: 0,
							bottom: "var(--scroll-area-corner-height,0px)",
							"inset-inline-end": 0
						} : {
							bottom: 0,
							"inset-inline-start": 0,
							"inset-inline-end": "var(--scroll-area-corner-width,0px)"
						},
						display: overflow || state.type === "always" ? void 0 : "none"
					})
				};
			},
			live: live((state, { props }) => {
				const axis = axisOf(props.orientation);
				const visible = axis === "x" ? state.visibleX : state.visibleY;
				return {
					"data-visible": flag(visible),
					"data-scrolling": flag(axis === "x" ? state.scrollingX : state.scrollingY),
					"data-hovering": flag(state.hovering),
					"data-dragging": flag(state.dragging === axis),
					style: visible ? void 0 : "pointer-events:none"
				};
			}),
			bind: (el, part) => alongAxis(part, (axis) => part.api.internal.bindScrollbar(el, axis))
		}),
		thumb: slot({
			props: { orientation: {
				kind: "string",
				from: "scrollbar"
			} },
			state: (state, { props }) => ({
				orientation: orientationOf(props.orientation, "vertical"),
				dragging: state.dragging === axisOf(props.orientation)
			}),
			attrs: (state, { props }) => {
				const axis = axisOf(props.orientation);
				const overflow = axis === "x" ? state.overflowX : state.overflowY;
				return {
					"data-orientation": orientationOf(props.orientation, "vertical"),
					style: css(axis === "y" ? {
						height: "var(--scroll-area-thumb-height)",
						transform: "translate3d(0,var(--scroll-area-thumb-offset,0px),0)",
						display: overflow ? void 0 : "none"
					} : {
						width: "var(--scroll-area-thumb-width)",
						transform: "translate3d(var(--scroll-area-thumb-offset,0px),0,0)",
						display: overflow ? void 0 : "none"
					})
				};
			},
			live: live((state, { props }) => ({ "data-dragging": flag(state.dragging === axisOf(props.orientation)) })),
			bind: (el, part) => alongAxis(part, (axis) => part.api.internal.bindThumb(el, axis))
		}),
		corner: slot({ attrs: (state) => ({
			"aria-hidden": "true",
			style: css({
				position: "absolute",
				bottom: 0,
				"inset-inline-end": 0,
				width: "var(--scroll-area-corner-width)",
				height: "var(--scroll-area-corner-height)",
				display: state.overflowX && state.overflowY && state.scrollbarsX > 0 && state.scrollbarsY > 0 ? void 0 : "none"
			})
		}) }),
		"scroll-to-end": slot({
			state: (state) => ({ visible: endButtonShown(state) }),
			attrs: () => ({ type: "button" }),
			live: live((state) => ({
				"data-visible": flag(endButtonShown(state)),
				inert: flag(!endButtonShown(state))
			})),
			press: ({ api, el }, event) => {
				if (el && el.ownerDocument.activeElement === el) api.internal.focusViewport();
				api.scrollToEnd();
				event?.preventDefault();
			}
		})
	})
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/scroll-area.js
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var parts = createParts(scrollArea, {
	root: "div",
	viewport: "div",
	content: "div",
	corner: "div",
	"scroll-to-end": "button"
});
var OrientationContext = import_react.createContext("vertical");
var ScrollArea = parts.Root;
var ScrollAreaViewport = parts.Viewport;
var ScrollAreaContent = parts.Content;
function ScrollAreaScrollbar({ orientation = "vertical", ...props }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(OrientationContext.Provider, {
		value: orientation,
		children: usePart(scrollArea, "scrollbar", {
			id: orientation,
			orientation
		}, props)
	});
}
function ScrollAreaThumb(props) {
	const orientation = import_react.useContext(OrientationContext);
	return usePart(scrollArea, "thumb", {
		id: orientation,
		orientation
	}, props);
}
parts.Corner;
parts.ScrollToEnd;
//#endregion
//#region src/components/liquid-glass/glass-scroll-area.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-scroll-area.tsx";
/** How wide a fade is at a side that has more to show (px): Table's. It opens with the first px of the scroll. Under a button it is wider. */
var FADE = 32;
var FADE_ARROWS = 56;
/** What reaches past the box and has not moved for this long (ms) is not on its way in. */
var STILL = 400;
/** UI SDK writes how much there is before and after (px) on the root. (A mask, so it needs no colour of the page behind it. gradient-ok.) */
var more = (axis, side, size) => `min(${size}px,var(--scroll-area-overflow-${axis}-${side},0px))`;
var fadeOf = (axis, size) => `linear-gradient(${axis === "y" ? "to bottom" : "var(--glass-scroll-way)"},transparent,#000 ${more(axis, "start", size)},#000 calc(100% - ${more(axis, "end", size)}),transparent)`;
/** The out-of-focus edge: three frosts one over the other, each reaching less far in (px, and from where to where it comes in). */
var BLUR = [
	{
		blur: 1,
		from: 0,
		to: 40
	},
	{
		blur: 2,
		from: 30,
		to: 70
	},
	{
		blur: 4,
		from: 60,
		to: 100
	}
];
/** Where a side is, which way out it looks, and when it has nothing more to show. (An element of the root's own: another scroll area around this one says nothing about it.) */
var SIDES = {
	"y-start": {
		place: "inset-x-0 top-0",
		band: "h-8",
		line: "h-px",
		out: "to top",
		gone: "[[data-at-y-start]>&]:opacity-0"
	},
	"y-end": {
		place: "inset-x-0 bottom-0",
		band: "h-8",
		line: "h-px",
		out: "to bottom",
		gone: "[[data-at-y-end]>&]:opacity-0"
	},
	"x-start": {
		place: "inset-y-0 start-0",
		band: "w-8",
		line: "w-px",
		out: "var(--glass-scroll-back)",
		gone: "[[data-at-x-start]>&]:opacity-0"
	},
	"x-end": {
		place: "inset-y-0 end-0",
		band: "w-8",
		line: "w-px",
		out: "var(--glass-scroll-way)",
		gone: "[[data-at-x-end]>&]:opacity-0"
	}
};
function Edge({ axis, end, blur }) {
	const { place, band, line, out, gone } = SIDES[`${axis}-${end ? "end" : "start"}`];
	const base = `pointer-events-none absolute z-1 transition-opacity duration-150 ${place} ${gone}`;
	if (!blur) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		className: `${base} ${line} ${LINE}`
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 83,
		columnNumber: 21
	}, this);
	return BLUR.map(({ blur: px, from, to }) => {
		const mask = `linear-gradient(${out},transparent ${from}%,#000 ${to}%)`;
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": true,
			"data-glass-skip": "",
			className: `max-sm:hidden ${base} ${band}`,
			style: {
				backdropFilter: `blur(${px}px)`,
				WebkitBackdropFilter: `blur(${px}px)`,
				maskImage: mask,
				WebkitMaskImage: mask
			}
		}, px, false, {
			fileName: _jsxFileName,
			lineNumber: 87,
			columnNumber: 12
		}, this);
	});
}
function Bar({ axis, inset }) {
	const upright = axis === "y";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ScrollAreaScrollbar, {
		orientation: upright ? "vertical" : "horizontal",
		className: `group/bar z-2 opacity-0 transition-opacity duration-150 data-visible:opacity-100 [[data-arriving]>&]:pointer-events-none [[data-arriving]>&]:opacity-0 ${upright ? `w-3.5 ${inset}` : `h-3.5 ${inset}`}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ScrollAreaThumb, { className: `relative ${SCROLL_THUMB.look} ${upright ? `w-full ${SCROLL_THUMB.y}` : `h-full ${SCROLL_THUMB.x}`}` }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 99,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 94,
		columnNumber: 5
	}, this);
}
function GlassScrollArea({ children, orientation = "vertical", edges = "fade", snap, arrows = false, previousLabel = "Previous", nextLabel = "Next", className = "", contentClassName = "", "aria-label": label, "aria-labelledby": labelledBy, onScroll, ...rest }) {
	const viewport = (0, import_react.useRef)(null);
	const axes = orientation === "both" ? ["x", "y"] : [orientation === "vertical" ? "y" : "x"];
	const buttons = arrows && orientation === "horizontal";
	const fade = buttons ? FADE_ARROWS : FADE;
	const fades = edges === "fade" || edges === "blur";
	(0, import_react.useLayoutEffect)(() => {
		const el = viewport.current;
		const content = el?.firstElementChild;
		if (!el || !content) return;
		const { paddingTop, paddingRight, paddingBottom, paddingLeft } = getComputedStyle(content);
		const least = (px) => `${Math.max(fades ? fade : 0, parseFloat(px))}px`;
		el.style.scrollPaddingBlock = orientation === "horizontal" ? "" : `${least(paddingTop)} ${least(paddingBottom)}`;
		el.style.scrollPaddingInline = orientation === "vertical" ? "" : `${least(paddingLeft)} ${least(paddingRight)}`;
	}, [
		orientation,
		fades,
		fade,
		contentClassName
	]);
	(0, import_react.useLayoutEffect)(() => {
		const el = viewport.current;
		const root = el?.parentElement;
		const content = el?.firstElementChild;
		if (!el || !root || !content) return;
		const upright = orientation !== "horizontal";
		const excess = () => upright ? el.scrollHeight - el.clientHeight : el.scrollWidth - el.clientWidth;
		const fits = () => upright ? content.offsetHeight <= el.clientHeight : content.offsetWidth <= el.clientWidth;
		let frame = 0;
		let last = 0;
		let since = 0;
		const look = (now) => {
			const past = excess();
			if (past !== last) [last, since] = [past, now];
			if (fits() && now - since < STILL) return void (frame = requestAnimationFrame(look));
			frame = 0;
			root.removeAttribute("data-arriving");
			el.dispatchEvent(new Event("scroll"));
		};
		const observer = new ResizeObserver(() => {
			if (frame || !fits()) return;
			root.setAttribute("data-arriving", "");
			last = excess();
			since = performance.now();
			frame = requestAnimationFrame(look);
		});
		observer.observe(el);
		observer.observe(content);
		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
			root.removeAttribute("data-arriving");
		};
	}, [orientation]);
	const goal = (0, import_react.useRef)(null);
	const go = (way) => {
		const el = viewport.current;
		const now = performance.now();
		const from = goal.current && now < goal.current.until ? goal.current.left : el.scrollLeft;
		const far = Math.max(el.clientWidth - 2 * fade, el.clientWidth / 2);
		const most = el.scrollWidth - el.clientWidth;
		const rtl = getComputedStyle(el).direction === "rtl";
		const left = Math.min(rtl ? 0 : most, Math.max(rtl ? -most : 0, from + far * (rtl ? -way : way)));
		goal.current = {
			left,
			until: now + 500
		};
		el.scrollTo({
			left,
			behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth"
		});
	};
	const mask = fades ? axes.map((axis) => fadeOf(axis, fade)).join() : void 0;
	const named = label || labelledBy ? {
		role: "region",
		"aria-label": label,
		"aria-labelledby": labelledBy
	} : {};
	const inset = /(^|\s)!?rounded-/.test(className) ? {
		y: "py-2.5",
		x: "px-2.5"
	} : {
		y: "py-1",
		x: "px-1"
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ScrollArea, {
		className: `isolate flex ${inPlace(className)} min-w-0 flex-col [--glass-scroll-back:to_left] [--glass-scroll-way:to_right] has-[>:focus-visible]:outline-2 has-[>:focus-visible]:outline-offset-2 has-[>:focus-visible]:outline-[#3291FF] rtl:[--glass-scroll-back:to_right] rtl:[--glass-scroll-way:to_left] ${className}`,
		...rest,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ScrollAreaViewport, {
				ref: viewport,
				...named,
				onScroll,
				className: `min-h-0 grow ${orientation === "vertical" ? "overflow-x-hidden!" : orientation === "horizontal" ? "overflow-y-hidden!" : ""} overscroll-x-contain rounded-[inherit] outline-none ${NO_BARS} ${snap ? `${orientation === "both" ? "snap-both" : orientation === "vertical" ? "snap-y" : "snap-x"} snap-mandatory` : ""}`,
				style: {
					maskImage: mask,
					WebkitMaskImage: mask,
					maskComposite: axes.length > 1 ? "intersect" : void 0,
					WebkitMaskComposite: axes.length > 1 ? "source-in" : void 0,
					...fades && Object.fromEntries(axes.flatMap((axis) => ["start", "end"].map((side) => [`--scroll-area-overflow-${axis}-${side}`, "inherit"])))
				},
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ScrollAreaContent, {
					className: `${orientation === "vertical" ? "" : "w-max min-w-full"} ${orientation === "horizontal" ? "flex *:shrink-0" : ""} ${snap === "start" ? "*:snap-start" : snap === "center" ? "*:snap-center" : ""} ${contentClassName}`,
					children
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 219,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 201,
				columnNumber: 7
			}, this),
			(edges === "blur" || edges === "line") && axes.flatMap((axis) => [false, true].map((end) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Edge, {
				axis,
				end,
				blur: edges === "blur"
			}, `${axis}${end}`, false, {
				fileName: _jsxFileName,
				lineNumber: 221,
				columnNumber: 100
			}, this))),
			!buttons && axes.map((axis) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Bar, {
				axis,
				inset: inset[axis]
			}, axis, false, {
				fileName: _jsxFileName,
				lineNumber: 222,
				columnNumber: 39
			}, this)),
			buttons && [-1, 1].map((way) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `pointer-events-none absolute inset-y-0 z-2 flex items-center transition-[opacity,visibility] duration-150 [@media(hover:none)]:hidden ${way < 0 ? "start-2 [[data-at-x-start]>&]:invisible [[data-at-x-start]>&]:opacity-0" : "end-2 [[data-at-x-end]>&]:invisible [[data-at-x-end]>&]:opacity-0"}`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
					size: "md",
					tabIndex: -1,
					"aria-label": way < 0 ? previousLabel : nextLabel,
					className: `pointer-events-auto ${BUTTON_SQUARE.md}`,
					onMouseDown: (event) => event.preventDefault(),
					onClick: () => go(way),
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: way < 0 ? "chevron-left" : "chevron-right" }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 231,
						columnNumber: 15
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 230,
					columnNumber: 13
				}, this)
			}, way, false, {
				fileName: _jsxFileName,
				lineNumber: 225,
				columnNumber: 11
			}, this))
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 197,
		columnNumber: 5
	}, this);
}
//#endregion
export { createScrollAreaController as n, GlassScrollArea as t };
