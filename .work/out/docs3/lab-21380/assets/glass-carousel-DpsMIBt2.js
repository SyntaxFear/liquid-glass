import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { T as stepSpring, _ as getGlassEngine, p as SPRINGS, t as BUD } from "./engine-BkCMjP0V.js";
import { I as afterBind, U as createController, _ as renderElement, d as useNearest, f as usePart, m as require_jsx_runtime, n as createParts, p as usePrimitive, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { n as on } from "./events-CO15QhpM.js";
import { n as idPart } from "./attrs-0kpTBztJ.js";
import { r as live } from "./live-DZF8lU4H.js";
import { n as createChange, o as isFocusFromKeyboard } from "./input-source-DasRPhVJ.js";
import { a as radioStep, c as stepFor, i as orientationOf, r as moveIndex } from "./collection-C1b1s1N_.js";
import { r as isRTL } from "./env-BNJVh5id.js";
import { f as prefersReducedMotion } from "./platform-CvsGJywT.js";
import { t as bindTabStop } from "./tabbable-CcuqwzWl.js";
import { t as elements } from "./elements-DkA-jPD9.js";
import { t as checkName } from "./name-check-24rybc2I.js";
import { o as swallowNextClick } from "./pointer-YFuS2H-L.js";
import { o as opensElsewhere } from "./button-w9aM5w-I.js";
import { t as clamp } from "./steps-DfgwMQZX.js";
import { Q as fills } from "./glass-parts-DyUxHPok.js";
import { l as followGlass, r as GlassLayer, w as drawDom } from "./glass-layer-Cyo_Ij7I.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { n as createRovingFocus } from "./roving-focus-CLWauBOg.js";
import { d as createVelocityTracker, i as next, n as initialState, o as settleTime, s as solveSpring, t as sheetPhysics, u as projectDistance } from "./physics-BSgFjEJG.js";
import { t as useControllerEntry } from "./controller-target-D3hAtaFL.js";
import { t as Connected } from "./popup-2_P_2ocO.js";
import { n as NO_BARS } from "./glass-scroll-bar-CSO8Pu9w.js";
import { n as layoutOrigin, r as layoutSize } from "./layout-CXXX7JPy.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/carousel/carousel-autoplay.js
function createAutoplay(options) {
	const now = options.now ?? (() => performance.now());
	const pauses = /* @__PURE__ */ new Set();
	let running = false;
	let timer;
	let remaining = 0;
	let startedAt = 0;
	const isPaused = () => running && pauses.size > 0;
	function arm() {
		clearTimeout(timer);
		timer = void 0;
		if (!running || pauses.size > 0) return;
		startedAt = now();
		timer = setTimeout(tick, remaining);
	}
	function tick() {
		timer = void 0;
		remaining = options.interval();
		options.onTick();
		arm();
	}
	function setPaused(cause, paused) {
		const was = isPaused();
		if (paused === pauses.has(cause)) return;
		if (paused) {
			if (pauses.size === 0 && running && timer) remaining = Math.max(0, remaining - (now() - startedAt));
			pauses.add(cause);
			clearTimeout(timer);
			timer = void 0;
		} else {
			pauses.delete(cause);
			arm();
		}
		if (isPaused() !== was) options.onPausedChange(isPaused());
	}
	return {
		/** Starts or stops rotating. Starting gives the current page a full interval. */
		setRunning(value) {
			if (value === running) return;
			const was = isPaused();
			running = value;
			remaining = options.interval();
			arm();
			if (isPaused() !== was) options.onPausedChange(isPaused());
		},
		/** The page changed: it gets a full interval from now. */
		restart() {
			remaining = options.interval();
			arm();
		},
		setPaused,
		isPaused,
		destroy() {
			running = false;
			clearTimeout(timer);
		}
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/carousel/carousel-dom.js
var px = (value) => parseFloat(value) || 0;
function readCarouselLayout(viewport, slides, axis) {
	const { vertical, rtl } = axis;
	const style = getComputedStyle(viewport);
	const size = vertical ? viewport.clientHeight : viewport.clientWidth;
	const origin = layoutOrigin(viewport);
	return {
		slides: slides.map(({ el, key }) => {
			const at = layoutOrigin(el);
			const box = layoutSize(el);
			const left = at.x - origin.x - viewport.clientLeft;
			const top = at.y - origin.y - viewport.clientTop;
			if (vertical) return {
				key,
				box: {
					start: top,
					size: box.height
				}
			};
			return {
				key,
				box: {
					start: rtl ? size - left - box.width : left,
					size: box.width
				}
			};
		}),
		viewportSize: size,
		maxScroll: Math.max(0, (vertical ? viewport.scrollHeight : viewport.scrollWidth) - size),
		paddingStart: px(vertical ? style.scrollPaddingTop : rtl ? style.scrollPaddingRight : style.scrollPaddingLeft),
		paddingEnd: px(vertical ? style.scrollPaddingBottom : rtl ? style.scrollPaddingLeft : style.scrollPaddingRight)
	};
}
function writeSlideOrder(slides, first) {
	slides.forEach(({ el }, index) => {
		const order = (index - first + slides.length) % slides.length;
		if (order) el.style.order = String(order);
		else el.style.removeProperty("order");
	});
}
function clearSlideOrder(slides) {
	for (const { el } of slides) el.style.removeProperty("order");
}
function writeSnapAreas(slides, pages, vertical) {
	const [marginProperty, crossProperty] = vertical ? snapMargins : [snapMargins[1], snapMargins[0]];
	const leaders = new Map(pages.map((page) => [page.leader, page.margin]));
	slides.forEach(({ el }, index) => {
		el.style.removeProperty(crossProperty);
		const margin = leaders.get(index);
		if (margin === void 0) {
			el.style.setProperty("scroll-snap-align", "none");
			el.style.removeProperty(marginProperty);
			return;
		}
		el.style.setProperty("scroll-snap-align", "start");
		el.style.setProperty(marginProperty, `${Math.round(margin * 100) / 100}px`);
	});
}
var snapMargins = ["scroll-margin-block-start", "scroll-margin-inline-start"];
function clearSnapAreas(slides, align) {
	for (const { el } of slides) {
		el.style.setProperty("scroll-snap-align", align);
		for (const property of snapMargins) el.style.removeProperty(property);
	}
}
var ownLabels = /* @__PURE__ */ new WeakMap();
function labelSlide(el, key, store) {
	const own = ownLabels.get(el);
	if (el.hasAttribute("aria-labelledby") || el.hasAttribute("aria-label") && el.getAttribute("aria-label") !== own) return () => {};
	let labelled;
	const label = () => {
		const { order } = store.get();
		if (order === labelled) return;
		labelled = order;
		const index = order.indexOf(key);
		if (index < 0) return;
		const text = `${index + 1} of ${order.length}`;
		ownLabels.set(el, text);
		if (el.getAttribute("aria-label") !== text) el.setAttribute("aria-label", text);
	};
	label();
	return store.subscribe(label);
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/carousel/carousel-indicators.js
function carouselIndicators(context, go) {
	const { id, store, element } = context;
	function indicatorPage(state, key, props) {
		if (props?.page !== void 0) return props.page;
		return state.indicators.indexOf(key) + 1;
	}
	const roving = createRovingFocus(context, {
		slot: "indicator",
		key: "stop",
		remember: false,
		focusable: (item) => !element("indicator", item.key)?.hidden,
		preferred: (item) => indicatorPage(store.get(), item.key, item.props) === store.get().page,
		claims(state, item) {
			const page = indicatorPage(state, item.key, item.props);
			return page === 0 || page === state.page;
		},
		move(event, { from, items, rtl }) {
			if (event.ctrlKey || event.metaKey || event.shiftKey) return;
			const step = event.key === "Home" ? "first" : event.key === "End" ? "last" : radioStep(event.key, rtl);
			if (step !== void 0) return items[moveIndex(items.indexOf(from), step, items.length, true)].key;
		},
		onItemsChange() {
			store.set({ indicators: elements(context, "indicator").map((entry) => entry.key) });
			roving.check();
		}
	});
	return {
		indicatorPage,
		roving,
		bindIndicator(el, part) {
			queueMicrotask(() => el.isConnected && checkName(el, "CarouselIndicator", {
				component: "carousel",
				id
			}));
			return roving.bind(el, part);
		},
		pressIndicator(el, key, props, event) {
			if (opensElsewhere(event, el)) return;
			const page = indicatorPage(store.get(), key, props);
			if (el && document.activeElement !== el) el.focus({ preventScroll: true });
			if (page > 0) go(page, "item-press", event);
		},
		onIndicatorKeyDown(event) {
			const moved = roving.keydown(event, event.target);
			if (!moved || moved.key === moved.from) return;
			const next = element("indicator", moved.key);
			if (next?.matches("a[href]")) return next.click();
			const page = indicatorPage(store.get(), moved.key, context.props("indicator", moved.key));
			if (page > 0) go(page, "list-navigation", event);
		}
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/carousel/carousel-layout.js
var mergeDistance = 1;
function groupSlides(slides, snapport, count) {
	const groups = [];
	if (count !== "auto") {
		const size = Math.max(1, Math.floor(count));
		for (let index = 0; index < slides.length; index += size) groups.push(slides.slice(index, index + size).map((_, offset) => index + offset));
		return groups;
	}
	for (let index = 0; index < slides.length; index++) {
		const group = groups[groups.length - 1];
		const first = group && slides[group[0]];
		const end = slides[index].start + slides[index].size;
		if (first && end - first.start <= snapport + .5) group.push(index);
		else groups.push([index]);
	}
	return groups;
}
function alignOffset(align, snapport, size) {
	if (align === "start") return 0;
	return align === "center" ? (snapport - size) / 2 : snapport - size;
}
function carouselPages(geometry, options) {
	const { slides, snapport, paddingStart, maxScroll } = geometry;
	const pages = [];
	for (const group of groupSlides(slides, snapport, options.slidesPerPage)) {
		const first = slides[group[0]];
		const last = slides[group[group.length - 1]];
		const margin = alignOffset(options.align, snapport, last.start + last.size - first.start);
		const position = clamp(first.start - margin - paddingStart, 0, maxScroll);
		const previous = pages[pages.length - 1];
		if (previous && Math.abs(position - previous.position) < mergeDistance) {
			previous.slides.push(...group);
			continue;
		}
		pages.push({
			slides: [...group],
			position,
			leader: group[0],
			margin
		});
	}
	return pages;
}
function measureTrack(slides, first) {
	if (slides.length < 2 || !slides[first]) return null;
	const lead = slides[first];
	const next = slides[(first + 1) % slides.length];
	const track = {
		sizes: slides.map((slide) => slide.size),
		gap: next.start - lead.start - lead.size,
		start: lead.start
	};
	return placeSlides(track, first).every((box, index) => Math.abs(box.start - slides[index].start) < 1) ? track : null;
}
function placeSlides(track, first) {
	const count = track.sizes.length;
	const boxes = new Array(count);
	let at = track.start;
	for (let step = 0; step < count; step++) {
		const index = (first + step) % count;
		boxes[index] = {
			start: at,
			size: track.sizes[index]
		};
		at += track.sizes[index] + track.gap;
	}
	return boxes;
}
function loopGroups(track, view) {
	return groupSlides(placeSlides(track, 0), view.snapport, view.slidesPerPage);
}
function loopPage(boxes, group, view) {
	const first = boxes[group[0]];
	const last = boxes[group[group.length - 1]];
	const margin = alignOffset(view.align, view.snapport, last.start + last.size - first.start);
	return {
		slides: [...group],
		position: first.start - margin - view.paddingStart,
		leader: group[0],
		margin
	};
}
function canLoop(track, view) {
	const groups = loopGroups(track, view);
	if (groups.length < 2) return false;
	const boxes = placeSlides(track, 0);
	const length = track.sizes.reduce((sum, size) => sum + size + track.gap, 0);
	let step = 0;
	groups.forEach((group, index) => {
		const next = groups[(index + 1) % groups.length];
		step = Math.max(step, (boxes[next[0]].start - boxes[group[0]].start + length) % length);
	});
	return view.maxScroll >= 2 * step - 1;
}
function loopPages(track, view, first) {
	const boxes = placeSlides(track, first);
	return loopGroups(track, view).map((group) => loopPage(boxes, group, view));
}
function loopRotation(track, view, at, to, { lazy = false } = {}) {
	const groups = loopGroups(track, view);
	const now = placeSlides(track, at.first);
	const edge = at.position + view.paddingStart;
	let anchor = at.first;
	now.forEach((box, index) => {
		if (box.start <= edge + .5 && box.start > now[anchor].start) anchor = index;
	});
	const leaders = groups.map((group) => group[0]);
	if (leaders.includes(at.first)) leaders.unshift(at.first);
	let best = null;
	for (const first of leaders) {
		const boxes = first === at.first ? now : placeSlides(track, first);
		const delta = boxes[anchor].start - now[anchor].start;
		const position = at.position + delta;
		let room = Math.min(position, view.maxScroll - position);
		if (to) {
			const target = loopPage(boxes, groups[to.page], view).position;
			if ((target - position) * to.heading < -.5) continue;
			room = Math.min(room, target, view.maxScroll - target);
		}
		if (room < -.5) continue;
		if (!best || room > best.room + .5) best = {
			first,
			delta,
			room
		};
		if (lazy && first === at.first) break;
	}
	return best && {
		first: best.first,
		delta: best.delta
	};
}
function nearestPage(pages, position) {
	let best = -1;
	for (let index = 0; index < pages.length; index++) if (best === -1 || Math.abs(pages[index].position - position) < Math.abs(pages[best].position - position)) best = index;
	return best;
}
function isSlideInView(slide, position, viewport) {
	return Math.min(slide.start + slide.size, position + viewport) - Math.max(slide.start, position) >= Math.min(slide.size, viewport) / 2 - .5;
}
function stepPage(page, by, count, loop) {
	const next = page + by;
	if (next >= 1 && next <= count) return next;
	if (!loop || count < 2) return page;
	return next < 1 ? count : 1;
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/carousel/carousel-keyboard.js
var keepsArrows = "input, textarea, select, [contenteditable]:not([contenteditable=\"false\"]), [role=\"slider\"], [role=\"spinbutton\"], [role=\"listbox\"], [role=\"grid\"], [role=\"tablist\"], [role=\"menu\"], [role=\"menubar\"], [role=\"radiogroup\"], [role=\"tree\"], [role=\"toolbar\"]";
function carouselKeys(context, go, readDirection) {
	const { store } = context;
	return function onViewportKeyDown(event) {
		if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
		const target = event.target;
		if (target.closest(keepsArrows)) return;
		const { page, orientation, loop, pageCount: count } = store.get();
		const step = stepFor(event.key, orientation, readDirection());
		if (step === void 0 || count === null) return;
		event.preventDefault();
		const next = step === "first" ? 1 : step === "last" ? count : stepPage(page, step === 1 ? 1 : -1, count, loop);
		const slide = elements(context, "item").find(({ el: el2 }) => el2.contains(target));
		if (!go(next, "list-navigation", event, step === 1 || step === -1 ? step : void 0) || !slide) return;
		const first = store.get().pages[store.get().page - 1]?.[0];
		if (!first || first === slide.key) return;
		const el = context.element("item", first);
		if (!el) return;
		if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
		store.set({ focused: first });
		el.focus({ preventScroll: true });
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/carousel/carousel-loop.js
function createCarouselLoop(options) {
	let track = null;
	let view;
	let firstKey = null;
	let ordered = false;
	let rotating = false;
	let unsupported = false;
	const shownFirst = (slides) => Math.max(0, slides.findIndex((slide) => slide.key === firstKey));
	function reset(slides) {
		firstKey = null;
		if (!ordered) return;
		ordered = false;
		clearSlideOrder(slides);
	}
	function rotate(to, { lazy = false } = {}) {
		const motion = options.motion();
		if (!track || !view || !motion || motion.isHeld()) return;
		const slides = options.slides();
		const first = shownFirst(slides);
		const position = motion.position();
		const pick = loopRotation(track, view, {
			position,
			first
		}, to, { lazy });
		if (!pick || pick.first === first) return;
		const before = options.visual();
		const key = slides[pick.first].key;
		firstKey = key;
		rotating = true;
		try {
			options.measure();
		} finally {
			rotating = false;
		}
		if (firstKey !== key) return;
		const after = options.visual();
		motion.shift(position, pick.delta, (index) => index < 0 ? index : after.indexOf(before[index]));
	}
	return {
		/** Whether the carousel loops seamlessly now. */
		isActive: () => track !== null,
		/** Whether a rotation is measuring, which keeps the scroll position for it. */
		isRotating: () => rotating,
		/**
		* Writes the slides' order for the current rotation before a measure, and
		* returns the slide shown first, or undefined when it doesn't loop.
		*/
		prepare(slides, loops) {
			if (!loops || unsupported) {
				reset(slides);
				return;
			}
			const first = shownFirst(slides);
			if (first > 0) {
				writeSlideOrder(slides, first);
				ordered = true;
			} else if (ordered) {
				ordered = false;
				clearSlideOrder(slides);
			}
			return first;
		},
		/**
		* A looping carousel's pages from measured slides, with `first` shown
		* first, or null when it can't loop seamlessly and rewinds instead.
		*/
		layout(boxes, next, first) {
			view = next;
			track = first === void 0 ? null : measureTrack(boxes, first);
			if (first && !track) unsupported = true;
			if (track && !canLoop(track, view)) track = null;
			if (first && !track) firstKey = null;
			return track && loopPages(track, view, first ?? 0);
		},
		/** Clears the rotation, when the viewport goes. */
		reset(slides) {
			reset(slides);
			unsupported = false;
		},
		/**
		* Rotates, if it must, so the page at `index` lies ahead the way the
		* carousel heads: `heading`, the step's way, or else the short way round.
		*/
		rotateToward(index, heading) {
			const motion = options.motion();
			if (!track || !motion) return;
			const pages = options.pages();
			const at = motion.position();
			const ahead = (index - nearestPage(pages, at) + pages.length) % pages.length;
			rotate({
				page: index,
				heading: (ahead === 0 ? Math.sign(pages[index].position - at) : heading ?? (ahead <= pages.length / 2 ? 1 : -1)) < 0 ? -1 : 1
			}, { lazy: true });
		},
		/** Rotates at rest, so the current page sits mid-track. */
		recenter() {
			if (track && !rotating && !options.motion()?.isMoving()) rotate();
		}
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/carousel/carousel-motion.js
var ignoredTargets = "input, textarea, select, [contenteditable]:not([contenteditable=\"false\"]), [data-carousel-no-drag]";
var restTimeout = 120;
var freeDecelerationRate = .998;
function createCarouselMotion(options) {
	const { viewport } = options;
	const doc = viewport.ownerDocument;
	const view = doc.defaultView ?? window;
	let state = initialState(0, 0);
	let spring = null;
	let pendingPosition = null;
	let moveFrame = 0;
	let overshoot = 0;
	let written = null;
	let touching = false;
	let touched = false;
	let userScrolled = false;
	let restMissed = false;
	let restTimer = 0;
	let pointerId = null;
	let dragging = false;
	let mouseDragged = false;
	let offPointer = [];
	let lastScrollEvent;
	let destroyed = false;
	const point = {
		x: 0,
		y: 0
	};
	const tracker = createVelocityTracker();
	const supportsScrollEnd = "onscrollend" in viewport;
	const offs = [
		on(viewport, "scroll", onScroll, { passive: true }),
		...supportsScrollEnd ? [on(viewport, "scrollend", (event) => onRest(event))] : [],
		on(viewport, "touchstart", onTouchStart, { passive: true }),
		on(viewport, "touchend", onTouchEnd, { passive: true }),
		on(viewport, "touchcancel", onTouchEnd, { passive: true }),
		on(viewport, "pointerdown", onPointerDown),
		on(viewport, "dragstart", (event) => {
			if (options.canDrag()) event.preventDefault();
		})
	];
	function position() {
		const { vertical, rtl } = options.axis();
		if (vertical) return viewport.scrollTop;
		return rtl ? -viewport.scrollLeft : viewport.scrollLeft;
	}
	function write(target) {
		if (destroyed) return;
		const { vertical, rtl } = options.axis();
		const scroll = clamp(target, 0, options.maxScroll());
		written = scroll;
		if (vertical) viewport.scrollTop = scroll;
		else viewport.scrollLeft = rtl ? -scroll : scroll;
		writeOvershoot(target - scroll);
		options.onScroll();
	}
	function writeOvershoot(amount) {
		const content = options.content();
		if (!content || amount === 0 && overshoot === 0) return;
		overshoot = amount;
		if (amount === 0) return content.style.removeProperty("translate");
		const { vertical, rtl } = options.axis();
		const offset = `${Math.round(-amount * (rtl && !vertical ? -1 : 1) * 100) / 100}px`;
		content.style.translate = vertical ? `0 ${offset}` : `${offset} 0`;
	}
	function config() {
		return {
			snapPoints: options.positions().map((extent, index) => ({
				id: String(index),
				extent
			})),
			dimension: options.viewportSize(),
			dismissible: false,
			expandOnScroll: false,
			physics: options.physics()
		};
	}
	function restHere() {
		const at = position();
		state = initialState(at, Math.max(0, nearestPage(pagesAt(), at)));
	}
	const pagesAt = () => options.positions().map((position2) => ({ position: position2 }));
	function dispatch(event, source) {
		if (destroyed || options.positions().length === 0) return;
		const result = next(state, event, config());
		state = result.state;
		setDragging(state.phase === "dragging");
		const time = "time" in event ? event.time : performance.now();
		for (const effect of result.effects) run(effect, time, source);
	}
	function setDragging(value) {
		if (value === dragging) return;
		dragging = value;
		options.onDragChange(value);
	}
	function run(effect, time, source) {
		if (effect.type === "move") {
			if (spring) {
				stopSpring();
				return write(effect.extent);
			}
			options.setSnapping(false);
			pendingPosition = effect.extent;
			moveFrame ||= view.requestAnimationFrame(flushMove);
			return;
		}
		if (effect.type === "settle") return startSpring(effect, time);
		if (effect.type === "snap" && effect.reason === "swipe" && source instanceof PointerEvent) options.onRelease(Number(effect.id), source);
	}
	function flushMove() {
		moveFrame = 0;
		if (pendingPosition === null) return;
		write(pendingPosition);
		pendingPosition = null;
	}
	function startSpring(effect, startTime) {
		stopSpring();
		pendingPosition = null;
		const { from, to, velocity } = effect;
		if (Math.abs(to - from) < .5 && Math.abs(velocity) < .01 || options.reducedMotion()) {
			write(to);
			return finishSpring();
		}
		options.setSnapping(false);
		const solver = solveSpring(effect.response, effect.dampingRatio, from - to, velocity);
		const duration = settleTime(solver);
		const running = {
			frame: 0,
			to
		};
		const step = (now) => {
			if (spring !== running) return;
			const elapsed = now - startTime;
			if (elapsed >= duration) {
				write(running.to);
				return finishSpring();
			}
			write(running.to + solver.position(Math.max(0, elapsed)));
			running.frame = view.requestAnimationFrame(step);
		};
		spring = running;
		running.frame = view.requestAnimationFrame(step);
	}
	function stopSpring() {
		if (spring) view.cancelAnimationFrame(spring.frame);
		spring = null;
	}
	function finishSpring() {
		spring = null;
		dispatch({ type: "settled" });
		if (state.phase !== "idle") return;
		if (!options.dragFree() || isOnPage()) options.setSnapping(true);
		options.onSettle();
	}
	function isOnPage() {
		const at = position();
		return options.positions().some((position2) => Math.abs(position2 - at) < 1);
	}
	function onScroll(event) {
		const at = position();
		const isOwn = written !== null && Math.abs(at - written) < 1;
		written = null;
		if (spring || dragging || isOwn) return;
		userScrolled = true;
		lastScrollEvent = event;
		options.onScroll();
		if (supportsScrollEnd) return;
		view.clearTimeout(restTimer);
		restTimer = view.setTimeout(() => onRest(event), restTimeout);
	}
	function onRest(event) {
		if (spring || dragging || !userScrolled) return;
		if (touching) {
			restMissed = true;
			return;
		}
		userScrolled = false;
		const touch = touched;
		touched = false;
		restHere();
		options.onScrollRest(position(), {
			touch,
			event: event ?? lastScrollEvent
		});
	}
	function onTouchStart() {
		touching = true;
		touched = true;
		restMissed = false;
		if (spring) {
			stopSpring();
			restHere();
			userScrolled = true;
		}
	}
	function onTouchEnd() {
		touching = false;
		if (restMissed) {
			restMissed = false;
			onRest();
		}
	}
	function isHeld() {
		return touching || dragging || userScrolled || pointerId !== null;
	}
	function isIgnored(target) {
		return target instanceof Element && target.closest(ignoredTargets) !== null;
	}
	function axisPoint(clientX, clientY) {
		const { vertical, rtl } = options.axis();
		point.y = vertical ? clientY : rtl ? -clientX : clientX;
		point.x = vertical ? clientX : clientY;
		return point;
	}
	function onPointerDown(event) {
		if (event.pointerType === "touch" || event.button !== 0 || pointerId !== null) return;
		if (!options.canDrag() || isIgnored(event.target)) return;
		if (state.phase === "idle") restHere();
		pointerId = event.pointerId;
		mouseDragged = false;
		viewport.style.userSelect = "none";
		tracker.reset();
		axisPoint(event.clientX, event.clientY);
		tracker.add(event.timeStamp, point.y);
		offPointer = [
			on(doc, "pointermove", onPointerMove, { capture: true }),
			on(doc, "pointerup", onPointerUp, { capture: true }),
			on(doc, "pointercancel", onPointerUp, { capture: true })
		];
		const pointer = event.pointerType === "pen" ? "pen" : "mouse";
		dispatch({
			type: "down",
			time: event.timeStamp,
			x: point.x,
			y: point.y,
			pointer
		}, event);
	}
	function onPointerMove(event) {
		if (event.pointerId !== pointerId) return;
		const coalesced = event.getCoalescedEvents?.();
		for (const sample of coalesced?.length ? coalesced : [event]) tracker.add(sample.timeStamp, axisPoint(sample.clientX, sample.clientY).y);
		axisPoint(event.clientX, event.clientY);
		dispatch({
			type: "move",
			time: event.timeStamp,
			x: point.x,
			y: point.y,
			scroll: null
		}, event);
		if (state.phase !== "dragging" || mouseDragged) return;
		mouseDragged = true;
		doc.getSelection()?.removeAllRanges();
		try {
			viewport.setPointerCapture(event.pointerId);
		} catch {}
	}
	function onPointerUp(event) {
		if (event.pointerId !== pointerId) return;
		pointerId = null;
		offPointer.forEach((off) => off());
		offPointer = [];
		viewport.style.removeProperty("user-select");
		const velocity = event.type === "pointercancel" ? 0 : tracker.velocity(event.timeStamp);
		if (state.phase === "dragging" && options.dragFree()) releaseFree(event, velocity);
		else dispatch({
			type: "up",
			time: event.timeStamp,
			velocity
		}, event);
		if (mouseDragged) swallowNextClick(doc);
	}
	function releaseFree(event, fingerVelocity) {
		if (state.phase !== "dragging") return;
		const velocity = -fingerVelocity;
		const target = clamp(state.extent + projectDistance(velocity, freeDecelerationRate), 0, options.maxScroll());
		const physics = options.physics();
		const index = Math.max(0, nearestPage(pagesAt(), target));
		state = {
			phase: "settling",
			extent: state.extent,
			restingIndex: state.restingIndex,
			targetIndex: index,
			from: state.extent,
			to: target,
			velocity,
			response: physics.response,
			dampingRatio: 1,
			startTime: event.timeStamp
		};
		setDragging(false);
		startSpring({
			type: "settle",
			...state
		}, event.timeStamp);
		options.onRelease(index, event);
	}
	return {
		position,
		/** Whether the user holds or scrolls it: a finger, a drag, or a scroll that hasn't come to rest. */
		isHeld,
		/** Whether it's held, or a spring is moving it, so new layout shouldn't jump it. */
		isMoving: () => isHeld() || spring !== null,
		/** Moves to a page index: springs there from wherever it is, or jumps without `animate`. */
		moveTo(index, { animate = true } = {}) {
			const positions = options.positions();
			if (destroyed || index < 0 || index >= positions.length) return;
			if (touching || dragging || pointerId !== null) return;
			if (!animate) {
				stopSpring();
				write(positions[index]);
				state = initialState(positions[index], index);
				options.setSnapping(true);
				return;
			}
			if (state.phase === "idle") restHere();
			dispatch({
				type: "snap-to",
				time: performance.now(),
				id: String(index),
				reason: "imperative"
			});
		},
		/**
		* Moves the scroll position from `from` by `delta` after a looping track
		* rotated by as much, so the same slides stay in view, along with a
		* running spring. `from` is read before the rotation, since the browser
		* may snap the moved slides on its own. `remap` turns the old page
		* indexes into the new ones.
		*/
		shift(from, delta, remap) {
			if (destroyed) return;
			if (spring) spring.to += delta;
			if (state.phase === "settling") state = {
				...state,
				extent: state.extent + delta,
				from: state.from + delta,
				to: state.to + delta,
				restingIndex: remap(state.restingIndex),
				targetIndex: remap(state.targetIndex)
			};
			write(from + delta);
			if (state.phase === "idle") restHere();
		},
		destroy() {
			destroyed = true;
			stopSpring();
			if (moveFrame) view.cancelAnimationFrame(moveFrame);
			view.clearTimeout(restTimer);
			offs.forEach((off) => off());
			offPointer.forEach((off) => off());
			if (dragging) options.onDragChange(false);
			viewport.style.removeProperty("user-select");
			options.content()?.style.removeProperty("translate");
		}
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/carousel/carousel-api.js
var userReasons = /* @__PURE__ */ new Set([
	"previous-press",
	"next-press",
	"item-press",
	"list-navigation",
	"swipe",
	"scroll"
]);
var physics = {
	...sheetPhysics.ios,
	rubberBand: .55,
	rubberBandDimension: null
};
function onVisibilityChange(doc, listener) {
	doc.addEventListener("visibilitychange", listener);
	return () => doc.removeEventListener("visibilitychange", listener);
}
function snapType(state, snapping) {
	if (!snapping || state.dragFree) return "none";
	return `${state.orientation === "vertical" ? "y" : "x"} mandatory`;
}
function carouselApiBody(context) {
	const { id, store, options, element, onDestroy } = context;
	const change = createChange(context);
	let layout = [];
	let visual = [];
	let boxes = [];
	let maxScroll = 0;
	let viewportSize = 0;
	let measured = false;
	let measureQueued = false;
	let resizeObserver;
	let isRtl = false;
	let motion;
	let heading;
	const readDirection = () => isRtl = isRTL(element("viewport") ?? element("root"));
	const turned = () => measured && isRtl !== isRTL(element("viewport") ?? element("root"));
	const followDirection = () => {
		if (turned()) measure();
		return isRtl;
	};
	const axis = () => ({
		vertical: store.get().orientation === "vertical",
		rtl: isRtl
	});
	const loop = createCarouselLoop({
		slides: () => elements(context, "item"),
		motion: () => motion,
		pages: () => layout,
		visual: () => visual,
		measure
	});
	const autoplay = createAutoplay({
		interval: () => store.get().interval,
		onTick: () => {
			const { page, pageCount: pageCount2 } = store.get();
			if (pageCount2) go(stepPage(page, 1, pageCount2, true), "timeout", void 0, 1);
		},
		onPausedChange: (paused) => store.set({ paused })
	});
	onDestroy(autoplay.destroy);
	const pageCount = () => store.get().pageCount;
	const canStep = (by) => {
		const { page, loop: loop2 } = store.get();
		const count = pageCount();
		if (count === null) return by === 1 || page > 1;
		return stepPage(page, by, count, loop2) !== page;
	};
	function step(by, { reason = "imperative", event } = {}) {
		const { page, loop: loop2 } = store.get();
		const count = pageCount();
		const target = count === null ? page + by : stepPage(page, by, count, loop2);
		return target !== page && target >= 1 && go(target, reason, event, by);
	}
	function go(page, reason, event, by) {
		followDirection();
		const count = pageCount();
		const target = count === null ? Math.max(1, page) : Math.min(Math.max(1, page), count);
		if (userReasons.has(reason) && store.get().playing) change("playing", false, {
			reason,
			event
		});
		if (target === store.get().page) return false;
		heading = by;
		const changed = change("page", target, {
			reason,
			event
		});
		heading = void 0;
		if (!changed || store.get().page !== target) queueMicrotask(followPage);
		return changed;
	}
	function setPlaying(playing, { reason = "imperative", event } = {}) {
		return change("playing", playing, {
			reason,
			event
		});
	}
	function followPage({ animate = true } = {}) {
		if (loop.isRotating() || !motion || !measured || motion.isHeld() || !animate && motion.isMoving()) return;
		const index = store.get().page - 1;
		if (!layout[index]) return;
		if (animate) loop.rotateToward(index, heading);
		const position = clamp(layout[index].position, 0, maxScroll);
		if (Math.abs(motion.position() - position) >= 1 || !store.get().snapping) motion.moveTo(visual.indexOf(index), { animate });
	}
	let snapAreas = false;
	function measure() {
		measureQueued = false;
		const viewport = element("viewport");
		const slides = elements(context, "item");
		if (!viewport || !viewport.isConnected) return;
		for (const { el } of slides) resizeObserver?.observe(el);
		readDirection();
		const first = loop.prepare(slides, store.get().loop && slides.length > 1 && motion !== void 0);
		applyLayout({
			...readCarouselLayout(viewport, slides, axis()),
			first
		});
		if (first && !loop.isActive()) return measure();
		if (store.get().slidesPerPage !== 1) {
			writeSnapAreas(slides, layout, axis().vertical);
			snapAreas = true;
		} else if (snapAreas) {
			clearSnapAreas(slides, store.get().align);
			snapAreas = false;
		}
		loop.recenter();
	}
	function applyLayout(measure2) {
		const { paddingStart = 0, paddingEnd = 0, first } = measure2;
		viewportSize = measure2.viewportSize;
		maxScroll = measure2.maxScroll;
		boxes = measure2.slides.map((slide) => slide.box);
		const { align, slidesPerPage } = store.get();
		const snapport = viewportSize - paddingStart - paddingEnd;
		layout = loop.layout(boxes, {
			snapport,
			paddingStart,
			maxScroll,
			align,
			slidesPerPage
		}, first) ?? carouselPages({
			slides: boxes,
			snapport,
			paddingStart,
			maxScroll
		}, {
			align,
			slidesPerPage
		});
		visual = layout.map((_, index) => index).sort((a, b) => layout[a].position - layout[b].position);
		const keys = measure2.slides.map((slide) => slide.key);
		store.set({
			pageCount: layout.length || null,
			order: keys,
			pages: layout.map((page2) => page2.slides.map((index) => keys[index]))
		});
		const { page } = store.get();
		if (layout.length && page > layout.length) {
			if (measured) go(layout.length, "content-resize");
			else store.set({ page: layout.length });
		}
		measured = layout.length > 0;
		if (loop.isRotating()) return;
		followPage({ animate: false });
		updateInView();
	}
	function queueMeasure() {
		if (measureQueued) return;
		measureQueued = true;
		afterBind(measure);
	}
	function updateInView() {
		if (!motion) return;
		const at = motion.position();
		const { order } = store.get();
		const inView = order.filter((_, index) => boxes[index] && isSlideInView(boxes[index], at, viewportSize));
		store.set({ inView });
		writeProgress();
	}
	function progress() {
		if (!motion || !layout.length) return 0;
		const at = motion.position();
		if (!loop.isActive()) return maxScroll > 0 ? clamp(at / maxScroll, 0, 1) : 0;
		let step2 = 0;
		while (step2 < visual.length - 1 && layout[visual[step2 + 1]].position <= at + .5) step2++;
		const from = layout[visual[step2]].position;
		const to = step2 < visual.length - 1 ? layout[visual[step2 + 1]].position : from;
		const fraction = to > from ? clamp((at - from) / (to - from), 0, 1) : 0;
		return (visual[step2] + fraction) / layout.length % 1;
	}
	let writtenProgress = -1;
	function writeProgress() {
		const root = element("root");
		if (!root) return;
		const value = Math.round(progress() * 1e4);
		if (value === writtenProgress) return;
		writtenProgress = value;
		root.style.setProperty("--carousel-progress", (value / 1e4).toFixed(4));
	}
	function rested() {
		if (!motion || motion.isMoving()) return;
		loop.recenter();
		options().onPageChangeComplete?.(store.get().page);
	}
	function onScrollRest(position, cause) {
		const wasRtl = isRtl;
		if (followDirection() !== wasRtl && motion) position = motion.position();
		updateInView();
		const index = nearestPage(layout, position);
		if (index === -1) return;
		const reason = cause.touch ? "swipe" : "scroll";
		if (index + 1 !== store.get().page) go(index + 1, reason, cause.event);
		if (!store.get().dragFree) followPage();
		rested();
	}
	function bindViewport(viewport) {
		const cleanups = [];
		const viewportMotion = createCarouselMotion({
			viewport,
			content: () => element("content"),
			axis,
			positions: () => visual.map((index) => clamp(layout[index].position, 0, maxScroll)),
			maxScroll: () => maxScroll,
			viewportSize: () => viewportSize,
			physics: () => ({
				...physics,
				skipSnapPoints: store.get().skipSnaps
			}),
			canDrag: () => store.get().drag,
			dragFree: () => store.get().dragFree,
			reducedMotion: prefersReducedMotion,
			setSnapping: (snapping) => {
				viewport.style.setProperty("scroll-snap-type", snapType(store.get(), snapping));
				store.set({ snapping });
			},
			onRelease: (index, event) => go(visual[index] + 1, "swipe", event),
			onScrollRest,
			onSettle: () => {
				if (!store.get().dragFree) followPage();
				rested();
			},
			onDragChange: (dragging) => {
				store.set({ dragging });
				autoplay.setPaused("drag", dragging);
			},
			onScroll: updateInView
		});
		motion = viewportMotion;
		cleanups.push(viewportMotion.destroy, () => {
			if (motion === viewportMotion) motion = void 0;
			loop.reset(elements(context, "item"));
		});
		cleanups.push(on(viewport, "pointerdown", followDirection, { capture: true }));
		cleanups.push(on(viewport, "touchstart", () => autoplay.setPaused("touch", true), { passive: true }), on(viewport, "touchend", () => autoplay.setPaused("touch", false), { passive: true }), on(viewport, "touchcancel", () => autoplay.setPaused("touch", false), { passive: true }));
		if (typeof ResizeObserver !== "undefined") {
			const observer = new ResizeObserver(queueMeasure);
			observer.observe(viewport);
			resizeObserver = observer;
			cleanups.push(() => {
				observer.disconnect();
				if (resizeObserver === observer) resizeObserver = void 0;
			});
		}
		const tabStop = bindTabStop(viewport, () => true, { skipWhenHolding: true });
		cleanups.push(tabStop.stop);
		measured = false;
		queueMeasure();
		return () => cleanups.forEach((cleanup) => cleanup());
	}
	function writeInterval(root = element("root")) {
		root?.style.setProperty("--carousel-interval", `${store.get().interval}ms`);
	}
	function bindRoot(root) {
		writeInterval(root);
		queueMicrotask(() => root.isConnected && checkName(root, "Carousel", {
			component: "carousel",
			id
		}));
		const cleanups = [
			on(root, "pointerenter", (event) => {
				if (event.pointerType === "mouse") autoplay.setPaused("hover", true);
			}),
			on(root, "pointerleave", (event) => {
				if (event.pointerType === "mouse") autoplay.setPaused("hover", false);
			}),
			on(root, "focusin", (event) => {
				const from = event.relatedTarget;
				if (store.get().playing && isFocusFromKeyboard() && !(from && root.contains(from))) setPlaying(false, {
					reason: "focus-in",
					event
				});
			}),
			onVisibilityChange(root.ownerDocument, () => autoplay.setPaused("hidden", root.ownerDocument.visibilityState === "hidden"))
		];
		if (typeof IntersectionObserver !== "undefined") {
			const observer = new IntersectionObserver((entries) => {
				const entry = entries[entries.length - 1];
				if (entry) autoplay.setPaused("offscreen", !entry.isIntersecting);
			});
			observer.observe(root);
			cleanups.push(() => observer.disconnect());
		}
		cleanups.push(runRotation(prefersReducedMotion()));
		return () => cleanups.forEach((cleanup) => cleanup());
	}
	function runRotation(reducedMotion) {
		if (store.get().playing && options().playing === void 0 && reducedMotion) store.set({ playing: false });
		autoplay.setRunning(store.get().playing);
		return () => autoplay.setRunning(false);
	}
	let previous = store.get();
	store.subscribe(() => {
		const state = store.get();
		const before = previous;
		previous = state;
		if (state.playing !== before.playing) autoplay.setRunning(state.playing);
		if (state.interval !== before.interval) writeInterval();
		if (state.page !== before.page) {
			autoplay.restart();
			if (turned()) queueMeasure();
			else followPage();
		}
		if (state.slidesPerPage !== before.slidesPerPage || state.align !== before.align) queueMeasure();
		if (state.orientation !== before.orientation || state.loop !== before.loop) queueMeasure();
	});
	const indicators = carouselIndicators(context, go);
	const onViewportKeyDown = carouselKeys(context, go, followDirection);
	return {
		getPage: () => store.get().page,
		getPageCount: pageCount,
		setPage: (page, { reason = "imperative", event } = {}) => go(page, reason, event),
		next: (options2) => step(1, options2),
		canNext: () => canStep(1),
		canPrevious: () => canStep(-1),
		getProgress: progress,
		previous: (options2) => step(-1, options2),
		isPlaying: () => store.get().playing,
		setPlaying: (playing, options2) => setPlaying(playing, options2),
		play: (options2) => setPlaying(true, options2),
		pause: (options2) => setPlaying(false, options2),
		internal: {
			id,
			canStep,
			...indicators,
			bindRoot,
			bindViewport,
			onViewportKeyDown,
			bindItem(el, key) {
				resizeObserver?.observe(el);
				queueMeasure();
				const cleanups = [
					labelSlide(el, key, store),
					on(el, "focusin", () => store.set({ focused: key })),
					on(el, "focusout", (event) => {
						if (!el.contains(event.relatedTarget) && store.get().focused === key) store.set({ focused: null });
					})
				];
				return () => {
					cleanups.forEach((cleanup) => cleanup());
					resizeObserver?.unobserve(el);
					if (store.get().focused === key) store.set({ focused: null });
					queueMeasure();
				};
			}
		}
	};
}
var carouselApi = carouselApiBody;
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/carousel/carousel.js
function createCarouselController() {
	return createController();
}
function slidesPerPageAttribute(attribute) {
	if (attribute === null) return;
	return attribute === "auto" ? "auto" : Number(attribute);
}
var checkPartName = (part) => (el, { id }) => {
	queueMicrotask(() => el.isConnected && checkName(el, part, {
		component: "carousel",
		id
	}));
};
function viewportStyle(state) {
	const vertical = state.orientation === "vertical";
	const overflow = state.drag ? "auto" : "hidden";
	return [
		"position:relative",
		`overflow-x:${vertical ? "hidden" : overflow}`,
		`overflow-y:${vertical ? overflow : "hidden"}`,
		`scroll-snap-type:${snapType(state, state.snapping)}`,
		`overscroll-behavior-${vertical ? "y" : "x"}:contain`
	].join(";");
}
function itemStyle(state) {
	const declarations = ["flex-shrink:0"];
	if (state.slidesPerPage === 1) declarations.push(`scroll-snap-align:${state.align}`);
	if (!state.skipSnaps) declarations.push("scroll-snap-stop:always");
	return declarations.join(";");
}
var contentId = (id) => `${id}-content`;
var slideId = (id, key) => `${id}-slide-${idPart(key)}`;
var stepAttrs = (disabled, id) => ({
	type: "button",
	"aria-controls": contentId(id),
	"aria-disabled": disabled ? "true" : void 0,
	"data-disabled": disabled ? "" : void 0
});
var carousel = /* @__PURE__ */ definePrimitive({
	name: "carousel",
	options: {
		page: "number",
		defaultPage: "number",
		onPageChange: "callback",
		onPageChangeComplete: "callback",
		playing: "boolean",
		defaultPlaying: "boolean",
		onPlayingChange: "callback",
		interval: "number",
		orientation: "string",
		align: "string",
		slidesPerPage: slidesPerPageAttribute,
		loop: "boolean",
		skipSnaps: "boolean",
		dragFree: "boolean",
		drag: "boolean",
		controller: "value"
	},
	state: (options) => ({
		page: Math.max(1, Math.floor(options.defaultPage ?? 1)),
		playing: options.defaultPlaying ?? false,
		orientation: "horizontal",
		align: "start",
		slidesPerPage: 1,
		loop: false,
		skipSnaps: false,
		dragFree: false,
		drag: true,
		interval: 5e3,
		pageCount: null,
		snapping: true,
		indicators: [],
		stop: null,
		pages: [],
		order: [],
		inView: [],
		focused: null,
		dragging: false,
		paused: false
	}),
	live: [
		"pages",
		"order",
		"inView",
		"focused",
		"dragging",
		"paused"
	],
	controlled: ["page", "playing"],
	sync: (options) => ({
		orientation: orientationOf(options.orientation, "horizontal"),
		align: options.align ?? "start",
		slidesPerPage: options.slidesPerPage ?? 1,
		loop: options.loop ?? false,
		skipSnaps: options.skipSnaps ?? false,
		dragFree: options.dragFree ?? false,
		drag: options.drag ?? true,
		interval: options.interval ?? 5e3,
		...options.page === void 0 ? {} : { page: options.page },
		...options.playing === void 0 ? {} : { playing: options.playing }
	}),
	api: carouselApi,
	slots: (slot) => ({
		root: slot({
			role: "region",
			state: (state) => ({
				page: state.page,
				pageCount: state.pageCount,
				playing: state.playing,
				orientation: state.orientation
			}),
			attrs: (state) => ({
				"aria-roledescription": "carousel",
				"data-orientation": state.orientation,
				"data-playing": state.playing ? "" : void 0
			}),
			live: live((state) => ({ "data-paused": state.playing && state.paused ? "" : void 0 })),
			bind: (el, { api }) => api.internal.bindRoot(el)
		}),
		viewport: slot({
			state: (state) => ({
				orientation: state.orientation,
				dragging: state.dragging
			}),
			attrs: (state) => ({
				"data-orientation": state.orientation,
				style: viewportStyle(state)
			}),
			live: live((state) => ({ "data-dragging": state.dragging ? "" : void 0 })),
			on: { keydown: (event, { api }) => api.internal.onViewportKeyDown(event) },
			bind: (el, { api }) => api.internal.bindViewport(el)
		}),
		content: slot({
			state: (state) => ({ orientation: state.orientation }),
			attrs: (state, { id }) => ({
				id: contentId(id),
				"aria-live": state.playing ? "off" : "polite",
				"aria-atomic": "false",
				"data-orientation": state.orientation,
				style: state.orientation === "vertical" ? "display:flex;flex-direction:column" : "display:flex"
			})
		}),
		item: slot({
			role: "group",
			props: { id: "id" },
			state: (state, { key }) => ({
				index: state.order.indexOf(key),
				active: !!state.pages[state.page - 1]?.includes(key),
				inView: state.inView.includes(key)
			}),
			attrs: (state, { id, key }) => ({
				id: slideId(id, key),
				"aria-roledescription": "slide",
				"data-orientation": state.orientation,
				style: itemStyle(state)
			}),
			live: live((state, { key }) => {
				const hidden = state.pageCount !== null && !state.inView.includes(key) && state.focused !== key;
				return {
					inert: hidden ? "" : void 0,
					"aria-hidden": hidden ? "true" : void 0,
					"data-active": state.pages[state.page - 1]?.includes(key) ? "" : void 0,
					"data-in-view": state.inView.includes(key) ? "" : void 0
				};
			}),
			bind: (el, { api, key }) => api.internal.bindItem(el, key)
		}),
		previous: slot({
			state: (state, { api }) => ({ disabled: !api.internal.canStep(-1) }),
			attrs: (state, { id, api }) => stepAttrs(!api.internal.canStep(-1), id),
			press: ({ api }, event) => {
				api.previous({
					reason: "previous-press",
					event
				});
			},
			bind: checkPartName("CarouselPrevious")
		}),
		next: slot({
			state: (state, { api }) => ({ disabled: !api.internal.canStep(1) }),
			attrs: (state, { id, api }) => stepAttrs(!api.internal.canStep(1), id),
			press: ({ api }, event) => {
				api.next({
					reason: "next-press",
					event
				});
			},
			bind: checkPartName("CarouselNext")
		}),
		"indicator-group": slot({
			role: "tablist",
			keys: [
				"ArrowUp",
				"ArrowDown",
				"ArrowLeft",
				"ArrowRight",
				"Home",
				"End"
			],
			state: (state) => ({
				page: state.page,
				pageCount: state.pageCount
			}),
			on: { keydown: (event, { api }) => api.internal.onIndicatorKeyDown(event) }
		}),
		indicator: slot({
			role: "tab",
			focus: "roving",
			props: {
				page: "number",
				id: "id"
			},
			state: (state, { key, props, api }) => {
				const page = api.internal.indicatorPage(state, key, props);
				return {
					page,
					selected: page === state.page
				};
			},
			attrs: (state, { id, key, props, api }) => {
				const page = api.internal.indicatorPage(state, key, props);
				const selected = page > 0 && page === state.page;
				return {
					id: `${id}-indicator-${idPart(key)}`,
					type: "button",
					tabindex: api.internal.roving.tabIndex(state, {
						key,
						props
					}),
					"aria-selected": String(selected),
					"data-selected": selected ? "" : void 0,
					hidden: state.pageCount !== null && page > state.pageCount ? "" : void 0
				};
			},
			live: live((state, { id, key, props, api }) => {
				const page = api.internal.indicatorPage(state, key, props);
				return { "aria-controls": state.pages[page - 1]?.map((slide) => slideId(id, slide)).join(" ") || void 0 };
			}),
			press: ({ api, el, key, props }, event) => api.internal.pressIndicator(el, key, props, event),
			bind: (el, part) => part.api.internal.bindIndicator(el, part)
		}),
		"play-toggle": slot({
			state: (state) => ({
				playing: state.playing,
				paused: state.paused
			}),
			attrs: (state, { id }) => ({
				type: "button",
				"aria-controls": contentId(id),
				"data-playing": state.playing ? "" : void 0
			}),
			live: live((state) => ({ "data-paused": state.playing && state.paused ? "" : void 0 })),
			press: ({ api, store }, event) => {
				api.setPlaying(!store.get().playing, {
					reason: "toggle-press",
					event
				});
			},
			bind: checkPartName("CarouselPlayToggle")
		})
	}),
	agent: { actions: [
		"setPage",
		"next",
		"previous",
		"setPlaying",
		"play",
		"pause"
	] }
});
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/carousel.js
var import_jsx_runtime = require_jsx_runtime();
var parts = createParts(carousel, {
	viewport: "div",
	content: "div",
	item: "div",
	previous: "button",
	next: "button",
	"indicator-group": "div",
	indicator: "button",
	"play-toggle": "button"
});
function Carousel({ page, defaultPage, onPageChange, onPageChangeComplete, playing, defaultPlaying, onPlayingChange, interval, orientation, align, slidesPerPage, loop, skipSnaps, dragFree, drag, controller, debug, ...props }) {
	const handle = usePrimitive(carousel, {
		page,
		defaultPage,
		onPageChange,
		onPageChangeComplete,
		playing,
		defaultPlaying,
		onPlayingChange,
		interval,
		orientation,
		align,
		slidesPerPage,
		loop,
		skipSnaps,
		dragFree,
		drag,
		controller,
		debug
	});
	useControllerEntry(controller, handle);
	return usePart(handle, "root", {}, props);
}
var CarouselViewport = parts.Viewport;
var CarouselContent = parts.Content;
var CarouselItem = parts.Item;
var unconnected = { disabled: true };
function connectedStep(Step) {
	return function CarouselStep({ controller, ...props }) {
		const { render, ...rest } = props;
		return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Connected, {
			primitive: carousel,
			controller,
			fallback: () => renderElement("button", {
				type: "button",
				...rest
			}, render, unconnected),
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Step, { ...props })
		});
	};
}
var CarouselPrevious = connectedStep(parts.Previous);
var CarouselNext = connectedStep(parts.Next);
function CarouselIndicatorGroup({ controller, ...props }) {
	const { render, ...rest } = props;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Connected, {
		primitive: carousel,
		controller,
		fallback: () => renderElement("div", rest, render, {
			page: 1,
			pageCount: null
		}),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(parts.IndicatorGroup, { ...props })
	});
}
function CarouselIndicator(props) {
	if (!useNearest(carousel)) {
		const { page, render, ...rest } = props;
		return renderElement("button", {
			type: "button",
			...rest
		}, render, {
			page: page ?? 0,
			selected: false
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(parts.Indicator, { ...props });
}
function CarouselPlayToggle({ controller, ...props }) {
	const { render, ...rest } = props;
	const unconnectedState = {
		playing: false,
		paused: false
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Connected, {
		primitive: carousel,
		controller,
		fallback: () => renderElement("button", {
			type: "button",
			...rest
		}, render, unconnectedState),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(parts.PlayToggle, { ...props })
	});
}
//#endregion
//#region src/components/liquid-glass/glass-carousel.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-carousel.tsx";
/** The look, in numbers (Arc UI's Carousel). */
var CAROUSEL = {
	/** A slide one whole step from the middle: its scale and its opacity. Further ones stay there. */
	scale: .9,
	dim: .5,
	/** A dot and the current one's bar: their width (px), and how long and on what curve one becomes the other (Chánh Đại's Apple Carousel). */
	dot: 8,
	bar: 24,
	/** The same where the controls are 32 px and not 48: under a carousel too narrow for the row at 48 px, and beside a vertical one shorter than `narrow` (px). */
	small: {
		dot: 6,
		bar: 18
	},
	narrow: 420,
	/** A vertical carousel narrower than this (px) has the 32 px controls too: they stand on its two sides, and at 48 px would leave the column of slides too little of a phone's width. */
	slim: 340,
	/** How many frames ahead the glass on the ends draws the slides under a finger, whose scroll the browser shows before a frame of ours can. */
	lead: 1,
	morph: "400ms cubic-bezier(0.645, 0.045, 0.355, 1)",
	/** A press that moves less than this (px) is a tap: on a neighbour, it brings that slide to the middle. */
	slop: 6,
	/** The ends of the window, where the slides blur and fade: how wide each is, the blur at the very edge (px), and in how many layers it gets there. (`fade` on GlassCarouselSlides takes the first two in an object; tried out in /carousel-lab.) */
	edge: "min(20cqw, 240px)",
	blur: 16,
	layers: 4,
	/**
	* The glass on the ends (`bend`), in shares of a slide's width. The law is that of HorizonX's
	* Glass Edge Slider; the numbers are ours, set in /carousel-lab on 2026-12-10 (theirs: push
	* 0.38, reach 0.132, swell 0.31, swellReach 0.157, bow 0.04, and no split): a long, soft push,
	* a little stronger along the middle line, a lighter swell over a longer way, and the colours parted a quarter wider than the push.
	* How far the edge pushes what is under it towards the middle (`push`) and over what length that
	* falls to 1/e (`reach`); how much taller a slide is at the very edge (`swell`) and that one's
	* length (`swellReach`); how much stronger the push is along the middle line than at the slides'
	* top and bottom (`bow`); and how deep the glass is, in reaches (`depth`): there the bend is
	* nothing. A window with less room beside its middle slide than
	* that gets a shallower glass of the same shape. `split` is ours: how far the glass parts the
	* colours, as a share of the push (red is pushed that much more, blue that much less; 0: not at
	* all). Tuned in /carousel-lab.
	*/
	bend: {
		push: 2,
		reach: 2,
		swell: .095,
		swellReach: .89,
		bow: .31,
		depth: 3.15,
		split: 1.255
	},
	/** How long the slides go on being read after the last time they were seen to move (ms): a spring's slow end falls within it. */
	watch: 240,
	/**
	* How softly the row comes to a slide it was sent to (a dot, a neighbour tapped, an arrow key,
	* the rotation): a critically damped spring of this many rad/s, which is the step of HorizonX's
	* Glass Edge Slider, read off its running preview on 2026-12-10 (the place it hands its shader,
	* frame by frame over three steps: 5.0 fits it to 0.0004 of a card). UI SDK's own spring to a
	* slide is 18.5 (a response of 0.34 s) and is not ours to set, so the row is only shown gliding: see GlassCarouselSlides.
	* A drag let go keeps UI SDK's spring.
	*/
	glide: 5,
	/**
	* How the play button and the pill of dots arrive, the first time the carousel is seen: one
	* body, from `rise` px below, on `spring`; once that has `part` of its way left (0–1), the
	* button buds off the pill's end. That part is GlassSearch's, to the number: the
	* engine's BUD and SPRINGS.bud*, and how the icon comes with the droplet (`icon`: it begins
	* when the droplet is `from` of the way out and is all there at `to`, fading up, growing from
	* `scale` × its size and clearing out of `blur` px).
	*/
	arrive: {
		rise: 40,
		spring: {
			omega: 10,
			zeta: .8
		},
		part: .15,
		icon: {
			from: .7,
			to: .99,
			scale: .4,
			blur: 7
		}
	}
};
/** What the parts under a carousel need of it. */
/** What the pill of dots does with the play button over it while the two arrive (GlassCarouselControls): nothing, one body with it, or letting it go. */
var Arrival = (0, import_react.createContext)("none");
var Shared = (0, import_react.createContext)({
	controller: null,
	rotates: false,
	vertical: false
});
/** The window fades to nothing over each end, `edge` wide (the top and the bottom of a vertical one). */
var fadeOf = (edge, vertical) => `linear-gradient(to ${vertical ? "bottom" : "right"}, transparent, black ${edge}, black calc(100% - ${edge}), transparent)`;
var UPRIGHT = "[data-glass-carousel][data-orientation=vertical]";
var UPRIGHT_CSS = `[data-glass-carousel-bent]>[data-glass-carousel-window][data-orientation=vertical]{-webkit-mask-image:linear-gradient(to bottom,transparent var(--b),black var(--m),black calc(100% - var(--m)),transparent calc(100% - var(--b)));mask-image:linear-gradient(to bottom,transparent var(--b),black var(--m),black calc(100% - var(--m)),transparent calc(100% - var(--b)))}
${UPRIGHT} [data-glass-carousel-dot]>span{width:${CAROUSEL.dot}px;height:${CAROUSEL.dot}px;transition-property:height,background-color}
${UPRIGHT} [data-glass-carousel-dot][data-selected]>span{width:${CAROUSEL.dot}px;height:${CAROUSEL.bar}px}
@container (max-height:${CAROUSEL.narrow}px) or (max-width:${CAROUSEL.slim}px){${UPRIGHT} [data-glass-carousel-dot]>span{width:${CAROUSEL.small.dot}px;height:${CAROUSEL.small.dot}px}${UPRIGHT} [data-glass-carousel-dot][data-selected]>span{width:${CAROUSEL.small.dot}px;height:${CAROUSEL.small.bar}px}}
${UPRIGHT} [data-glass-carousel-fill]{transform:scaleY(0);transform-origin:50% 0}
${UPRIGHT} [data-glass-carousel-dot][data-selected] [data-glass-carousel-fill]{transform:scaleY(1)}
@keyframes glass-carousel-fill-down{from{transform:scaleY(0)}}
${UPRIGHT}[data-playing] [data-glass-carousel-dot][data-selected] [data-glass-carousel-fill]{animation-name:glass-carousel-fill-down}
[data-glass-carousel-arriving]{opacity:0}
[data-glass-carousel-buds=dots] [data-glass-carousel-play],[data-glass-carousel-buds=steps] [data-glass-carousel-step]{opacity:0}
[data-glass-carousel]:not([data-playing]) [data-glass-carousel-bud-pause],[data-glass-carousel][data-playing] [data-glass-carousel-bud-play]{display:none}
@media (prefers-reduced-motion:reduce){${UPRIGHT} [data-glass-carousel-dot]>span{transition-property:background-color}}
`;
var CAROUSEL_CSS = `
[data-glass-carousel-face]{transform-origin:50% 50%;will-change:scale,opacity}
[data-glass-carousel-item]:not([data-active])>[data-glass-carousel-face]{scale:${CAROUSEL.scale};opacity:${CAROUSEL.dim}}
[data-glass-carousel-item] img{-webkit-user-drag:none}
[data-glass-carousel-bent]>[data-glass-carousel-window]{--b:var(--glass-carousel-bend);--m:var(--glass-carousel-meet);-webkit-mask-image:linear-gradient(to right,transparent var(--b),black var(--m),black calc(100% - var(--m)),transparent calc(100% - var(--b)));mask-image:linear-gradient(to right,transparent var(--b),black var(--m),black calc(100% - var(--m)),transparent calc(100% - var(--b)))}
[data-glass-carousel-glass]{visibility:hidden}
[data-glass-carousel-bent]>[data-glass-carousel-glass]{visibility:visible}
[data-glass-carousel-dot]>span{width:${CAROUSEL.dot}px;transition:width ${CAROUSEL.morph},background-color 150ms ease}
[data-glass-carousel-dot][data-selected]>span{width:${CAROUSEL.bar}px}
[data-glass-carousel-tight] [data-glass-carousel-dot]>span{width:${CAROUSEL.small.dot}px}[data-glass-carousel-tight] [data-glass-carousel-dot][data-selected]>span{width:${CAROUSEL.small.bar}px}
[data-glass-carousel-fill]{transform:scaleX(0);transform-origin:0 50%}
[dir=rtl] [data-glass-carousel-fill]{transform-origin:100% 50%}
[data-glass-carousel-dot][data-selected] [data-glass-carousel-fill]{transform:scaleX(1)}
@keyframes glass-carousel-fill{from{transform:scaleX(0)}}
[data-glass-carousel][data-playing] [data-glass-carousel-dot][data-selected] [data-glass-carousel-fill]{animation:glass-carousel-fill var(--carousel-interval,5000ms) linear both}
[data-glass-carousel][data-paused] [data-glass-carousel-fill]{animation-play-state:paused!important}
@media (prefers-reduced-motion:reduce){[data-glass-carousel-fill]{animation:none!important}[data-glass-carousel-dot]>span{transition:background-color 150ms ease}}
${UPRIGHT_CSS}`;
/** The side room that puts a slide in the middle of the carousel; the controls line up with that slide's edges. */
var ROOM = "px-[calc((100cqw-var(--glass-carousel-slide))/2)]";
/** The same above and below, in a vertical carousel. */
var ROOM_UPRIGHT = "py-[calc((100cqh-var(--glass-carousel-slide))/2)]";
function GlassCarousel({ children, className = "", orientation = "horizontal", slideSize, height = "32rem", controller, style, ...rest }) {
	const [own] = (0, import_react.useState)(createCarouselController);
	const vertical = orientation === "vertical";
	const wide = fills(className);
	const shared = {
		controller: controller ?? own,
		rotates: rest.interval !== void 0 || rest.playing !== void 0 || !!rest.defaultPlaying,
		vertical
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Shared.Provider, {
		value: shared,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("style", {
			href: "liquid-glass-carousel",
			precedence: "default",
			children: CAROUSEL_CSS
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 304,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Carousel, {
			"data-glass-carousel": "",
			align: "center",
			orientation,
			controller: shared.controller,
			className: vertical ? `flex ${wide} min-w-0 gap-4 [container-type:size] ${className}` : `@container grid ${wide} min-w-0 grid-cols-[minmax(0,1fr)] gap-4 ${className}`,
			style: {
				...vertical ? { height } : null,
				...style,
				["--glass-carousel-slide"]: slideSize ?? (vertical ? "min(60cqh, 308px)" : "min(72cqw, 308px)")
			},
			...rest,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 307,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 303,
		columnNumber: 5
	}, this);
}
/**
* The window onto the slides, and the row inside it. It reads where the slides are while they
* move and writes each one's size and dimness from that.
*/
/** One end's blur: every layer shows in its own band, and blurs twice as much as the one inside it. */
function Blur({ side, edge, blur, ref }) {
	const upright = side === "top" || side === "bottom";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref,
		"aria-hidden": true,
		"data-glass-carousel-blur": "",
		className: `pointer-events-none absolute ${upright ? "inset-x-0" : "inset-y-0"} select-none`,
		style: {
			[side]: 0,
			[upright ? "height" : "width"]: edge
		},
		children: Array.from({ length: CAROUSEL.layers }, (_, i) => {
			const mask = `linear-gradient(to ${side}, transparent ${i / CAROUSEL.layers * 100}%, black ${(i + 1) / CAROUSEL.layers * 100}%)`;
			const filter = `blur(${blur / 2 ** (CAROUSEL.layers - 1 - i)}px)`;
			return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "absolute inset-0 hidden sm:block",
				style: {
					maskImage: mask,
					WebkitMaskImage: mask,
					backdropFilter: filter,
					WebkitBackdropFilter: filter
				}
			}, i, false, {
				fileName: _jsxFileName,
				lineNumber: 338,
				columnNumber: 16
			}, this);
		})
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 334,
		columnNumber: 5
	}, this);
}
/** The most slides the glass at the ends draws (a uniform array's length). */
var BENT = 16;
/** Clear room around a slide's picture among the others (device px), so one never shows in its neighbour's blur. */
var GUTTER = 8;
/**
* The blur the glass draws, where the page's own is not there (a phone). A point is the weighted
* mean of TAPS points around it, on a sunflower's spiral out to REACH times the blur's radius,
* weighted as a Gaussian of that radius; each is read from the mip of the slides' pictures that
* is as coarse as the points are apart (SPREAD of the radius), so nothing between two of them is
* missed and no grain shows. STRENGTH brings what that gives to what the four layers of
* backdrop-filter give at the same place.
* Set aside for now (`on: false`, 2026-12-12: the look on a phone was not liked): the ends of a
* phone only fade, as they did. All of it stays here to come back improved; `on: true` is the switch.
*/
var SOFT = {
	on: false,
	taps: 16,
	reach: 2,
	strength: 1.1
};
var SOFT_SPREAD = Math.sqrt(Math.PI / SOFT.taps) * SOFT.reach;
var SOFT_TAPS = (() => {
	const all = Array.from({ length: SOFT.taps }, (_, k) => {
		const f = (k + .5) / SOFT.taps;
		const turn = k * Math.PI * (3 - Math.sqrt(5));
		return {
			x: SOFT.reach * Math.sqrt(f) * Math.cos(turn),
			y: SOFT.reach * Math.sqrt(f) * Math.sin(turn),
			w: Math.exp(-SOFT.reach * SOFT.reach * f / 2)
		};
	});
	const sum = all.reduce((a, t) => a + t.w, 0);
	return all.map((t) => `vec3(${t.x.toFixed(5)},${t.y.toFixed(5)},${(t.w / sum).toFixed(6)})`).join(",");
})();
var BEND_VERTEX = `#version 300 es
in vec2 p;
void main(){gl_Position=vec4(p,0.,1.);}`;
var BEND_FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uOrigin,uWindow,uAtlas,uCell;
uniform float uRatio,uCanvas,uDepth,uMeet,uPush,uReach,uSwell,uSwellReach,uBow,uCols,uSplit,uTurn;
uniform int uCount;
uniform vec4 uBox[${BENT}];
uniform vec2 uLook[${BENT}];
uniform sampler2D uPictures;
out vec4 o;
float fall(float d,float l){float e=exp(-uDepth/l);return max(0.,(exp(-d/l)-e)/(1.-e));}
vec4 slide(vec2 s,vec2 gx,vec2 gy){
for(int i=0;i<${BENT};i++){
if(i>=uCount)break;
vec4 b=uBox[i];
vec2 l=(s-b.xy)/b.zw;
if(abs(l.x)<1.&&abs(l.y)<1.){
float n=uLook[i].y;
vec2 cell=vec2(mod(n,uCols),floor(n/uCols))*(uCell+16.)+${GUTTER}.;
vec2 k=uCell/(2.*b.zw)/uAtlas;
return textureGrad(uPictures,(cell+(l*.5+.5)*uCell)/uAtlas,gx*k,gy*k)*uLook[i].x;}}
return vec4(0.);}
vec2 turn(vec2 a){return uTurn>.5?a.yx:a;}
void main(){
vec2 at=turn(uOrigin+vec2(gl_FragCoord.x,uCanvas-gl_FragCoord.y)/uRatio);
float left=at.x,right=uWindow.x-at.x,mid=uWindow.y*.5;
float yn=clamp((at.y-mid)/(mid*1.3),-1.,1.);
float push=uPush*(1.+uBow*(1.-yn*yn))*(fall(left,uReach)-fall(right,uReach));
float swell=1.+uSwell*(fall(left,uSwellReach)+fall(right,uSwellReach));
vec2 s=turn(vec2(at.x+push,mid+(at.y-mid)/swell));
vec2 gx=dFdx(s),gy=dFdy(s);
vec4 c=slide(s,gx,gy);
if(uSplit>0.){
// (Each colour from its own place: red pushed further, blue less. Only where there is a slide
// at the point itself, and as solid as it is there: a colour that finds no slide at its own
// place keeps the point's, so no patch of one colour lies on the page beside a slide.)
vec2 far=turn(vec2(push*uSplit,0.));
vec4 r=slide(s+far,gx,gy),b=slide(s-far,gx,gy);
if(c.a>0.)c=vec4(r.a>0.?r.r/r.a*c.a:c.r,c.g,b.a>0.?b.b/b.a*c.a:c.b,c.a);}
// Past where the bend ends the glass hands over to the page: the slides come in under it (a mask,
// m) and the glass goes out by as much as keeps the two together exactly as solid as a slide is.
float m=clamp((min(left,right)-uDepth)/max(uMeet-uDepth,1.),0.,1.);
c*=(1.-m)/max(1.-c.a*m,1e-4);
o=c;}`;
var SOFT_FRAGMENT = `#version 300 es
precision highp float;
uniform vec2 uOrigin,uWindow,uAtlas,uCell;
uniform float uRatio,uCanvas,uDepth,uHand,uMeet,uPush,uReach,uSwell,uSwellReach,uBow,uCols,uSplit,uTurn,uGutter,uSpread,uBlur,uEdge;
uniform int uCount;
uniform vec4 uBox[${BENT}];
uniform vec2 uLook[${BENT}];
uniform sampler2D uPictures;
out vec4 o;
float fall(float d,float l){float e=exp(-uDepth/l);return max(0.,(exp(-d/l)-e)/(1.-e));}
const vec3 TAPS[${SOFT.taps}]=vec3[](${SOFT_TAPS});
// (Under a blur a slide is read a little past its own edge too, into the clear room around its
// picture (uSpread), where a coarse mip of it goes softly to nothing: two slides may then be at
// one point, and both count. With no blur the first slide found is the only one.)
vec4 slide(vec2 s,vec2 gx,vec2 gy){
vec4 c=vec4(0.);
vec2 e=1.+uSpread*2./uCell;
for(int i=0;i<${BENT};i++){
if(i>=uCount)break;
vec4 b=uBox[i];
vec2 l=(s-b.xy)/b.zw;
if(abs(l.x)<e.x&&abs(l.y)<e.y){
float n=uLook[i].y;
vec2 cell=vec2(mod(n,uCols),floor(n/uCols))*(uCell+uGutter*2.)+uGutter;
vec2 k=uCell/(2.*b.zw)/uAtlas;
c+=textureGrad(uPictures,(cell+(l*.5+.5)*uCell)/uAtlas,gx*k,gy*k)*uLook[i].x;
if(uSpread==0.)break;}}
return c;}
// The slides at a point, out of focus by a radius of g (px; under a quarter of a device pixel: as they are).
vec4 look(vec2 s,vec2 gx,vec2 gy,float g){
if(g*uRatio<=.25)return slide(s,gx,gy);
float far=max(1.,${SOFT_SPREAD.toFixed(4)}*g*uRatio);
vec4 c=vec4(0.);
for(int k=0;k<${SOFT.taps};k++)c+=TAPS[k].z*slide(s+g*TAPS[k].xy,gx*far,gy*far);
return c;}
vec2 turn(vec2 a){return uTurn>.5?a.yx:a;}
void main(){
vec2 at=turn(uOrigin+vec2(gl_FragCoord.x,uCanvas-gl_FragCoord.y)/uRatio);
float left=at.x,right=uWindow.x-at.x,mid=uWindow.y*.5;
float yn=clamp((at.y-mid)/(mid*1.3),-1.,1.);
float push=uPush*(1.+uBow*(1.-yn*yn))*(fall(left,uReach)-fall(right,uReach));
float swell=1.+uSwell*(fall(left,uSwellReach)+fall(right,uSwellReach));
vec2 s=turn(vec2(at.x+push,mid+(at.y-mid)/swell));
vec2 gx=dFdx(s),gy=dFdy(s);
// The blur at this point: that of the layers of backdrop-filter that would lie over it, each
// twice the one inside it and coming in over its own band of the end (uEdge), as one radius.
float g=0.;
if(uBlur>0.){
float t=clamp(1.-min(left,right)/uEdge,0.,1.),v=0.;
for(int i=0;i<${CAROUSEL.layers};i++){float r=uBlur/exp2(float(${CAROUSEL.layers - 1}-i));v+=r*r*clamp(t*${CAROUSEL.layers}.-float(i),0.,1.);}
g=sqrt(v)*${SOFT.strength.toFixed(3)};}
vec4 c=look(s,gx,gy,g);
if(uSplit>0.){
// (Each colour from its own place: red pushed further, blue less. Only where there is a slide
// at the point itself, and as solid as it is there: a colour that finds no slide at its own
// place keeps the point's, so no patch of one colour lies on the page beside a slide.)
vec2 far=turn(vec2(push*uSplit,0.));
vec4 r=look(s+far,gx,gy,g),b=look(s-far,gx,gy,g);
if(c.a>0.)c=vec4(r.a>0.?r.r/r.a*c.a:c.r,c.g,b.a>0.?b.b/b.a*c.a:c.b,c.a);}
// Past where the bend ends the glass hands over to the page: the slides come in under it (a mask,
// m) and the glass goes out by as much as keeps the two together exactly as solid as a slide is.
float m=clamp((min(left,right)-uHand)/max(uMeet-uHand,1.),0.,1.);
c*=(1.-m)/max(1.-c.a*m,1e-4);
o=c;}`;
/** What the shader is handed at every draw, by name: each one's place in the program is looked up once. */
var BEND_UNIFORMS = [
	"uOrigin",
	"uWindow",
	"uAtlas",
	"uCell",
	"uRatio",
	"uCanvas",
	"uDepth",
	"uHand",
	"uMeet",
	"uGutter",
	"uSpread",
	"uBlur",
	"uEdge",
	"uPush",
	"uReach",
	"uSwell",
	"uSwellReach",
	"uBow",
	"uSplit",
	"uTurn",
	"uCols",
	"uCount",
	"uBox",
	"uLook"
];
/** One end's program (the one that also blurs, with `soft`), and the texture the slides' pictures go to, on that end's context. */
function buildBend(gl, soft = false) {
	const program = gl.createProgram();
	for (const [type, source] of [[gl.VERTEX_SHADER, BEND_VERTEX], [gl.FRAGMENT_SHADER, soft ? SOFT_FRAGMENT : BEND_FRAGMENT]]) {
		const shader = gl.createShader(type);
		if (!shader) return null;
		gl.shaderSource(shader, source);
		gl.compileShader(shader);
		gl.attachShader(program, shader);
		gl.deleteShader(shader);
	}
	gl.linkProgram(program);
	if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
		gl.deleteProgram(program);
		return null;
	}
	gl.useProgram(program);
	const buffer = gl.createBuffer();
	gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
	gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
		-1,
		-1,
		3,
		-1,
		-1,
		3
	]), gl.STATIC_DRAW);
	gl.enableVertexAttribArray(0);
	gl.bindAttribLocation(program, 0, "p");
	gl.vertexAttribPointer(gl.getAttribLocation(program, "p"), 2, gl.FLOAT, false, 0, 0);
	const texture = gl.createTexture();
	gl.bindTexture(gl.TEXTURE_2D, texture);
	gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
	gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
	const at = {};
	for (const name of BEND_UNIFORMS) at[name] = gl.getUniformLocation(program, name);
	return {
		program,
		buffer,
		texture,
		at,
		soft
	};
}
/** Lets the browser hand back a context it took. (One function: adding it to a canvas again adds nothing.) */
var handBack = (e) => e.preventDefault();
/**
* The glass on the window's two ends: the slides' pictures, and a canvas over each end that
* draws them bent. `draw` is called with where the slides are, in the frame they are written.
* `again` asks for a draw when nothing has moved: a picture inside a slide has arrived, or the
* browser has handed back a context it took. In a `vertical` carousel the two ends are the top
* and the bottom, and what is said of a slide's width below is said of its height.
* `tuned` says what the glass does now: bend (its numbers, or null) and blur (`soft`: the blur at
* the very edge and how wide an end is, in px, or null where the page blurs the ends itself).
*/
function createBend(frame, viewport, canvases, tuned, again, vertical) {
	const sheet = document.createElement("canvas");
	const pen = sheet.getContext("2d");
	if (!pen) return null;
	const sides = [];
	/** Gives back what an end holds. The canvases are React's: one that has left the page gives its context back too, since a page may only hold so many. One that stays (this effect only runs again: React's StrictMode, a hot update) keeps it, because a canvas whose context was given back never gets another, and the glass would be gone until the page is loaded again. */
	const free = () => {
		for (const { canvas, gl, made } of sides) {
			if (made) {
				gl.deleteProgram(made.program);
				gl.deleteBuffer(made.buffer);
				gl.deleteTexture(made.texture);
			}
			if (!canvas.isConnected) gl.getExtension("WEBGL_lose_context")?.loseContext();
		}
	};
	for (const canvas of canvases) {
		const gl = canvas.getContext("webgl2", {
			premultipliedAlpha: true,
			antialias: false,
			depth: false,
			stencil: false
		});
		if (!gl) {
			free();
			return null;
		}
		canvas.addEventListener("webglcontextlost", handBack);
		const made = gl.isContextLost() ? null : buildBend(gl);
		sides.push({
			canvas,
			gl,
			made,
			version: -1
		});
		if (!made && !gl.isContextLost()) {
			free();
			return null;
		}
	}
	let ratio = 1;
	let cell = {
		w: 0,
		h: 0
	};
	let cols = 1;
	let gutter = GUTTER;
	let version = 0;
	let stale = true;
	let cut = "";
	let ready = false;
	let dead = false;
	const late = () => {
		if (dead) return;
		stale = true;
		again();
	};
	/** Every slide's picture, side by side on one sheet, each at the size it has in the middle. */
	const picture = (items, room) => {
		const first = items[0].getBoundingClientRect();
		ratio = Math.min(2, window.devicePixelRatio || 1);
		gutter = room;
		cell = {
			w: Math.ceil(first.width * ratio),
			h: Math.ceil(first.height * ratio)
		};
		if (!cell.w || !cell.h) return false;
		cols = Math.max(1, Math.min(items.length, Math.floor(4096 / (cell.w + gutter * 2))));
		sheet.width = cols * (cell.w + gutter * 2);
		sheet.height = Math.ceil(items.length / cols) * (cell.h + gutter * 2);
		items.forEach((item, i) => {
			const face = item.firstElementChild;
			const was = face ? [
				face.style.scale,
				face.style.opacity,
				face.style.translate
			] : null;
			if (face) [face.style.scale, face.style.opacity, face.style.translate] = [
				"1",
				"1",
				"none"
			];
			const x = i % cols * (cell.w + gutter * 2) + gutter;
			const y = Math.floor(i / cols) * (cell.h + gutter * 2) + gutter;
			pen.save();
			pen.setTransform(1, 0, 0, 1, 0, 0);
			pen.beginPath();
			pen.rect(x, y, cell.w, cell.h);
			pen.clip();
			pen.setTransform(ratio, 0, 0, ratio, x, y);
			drawDom(pen, item, {
				origin: item.getBoundingClientRect(),
				onStale: late
			});
			pen.restore();
			if (face && was) [face.style.scale, face.style.opacity, face.style.translate] = was;
		});
		version++;
		stale = false;
		return true;
	};
	/** The window is cut for the glass, and the glass shown, only while the glass has drawn what is there now. */
	const show = (on) => {
		if (on === ready) return;
		ready = on;
		frame.toggleAttribute("data-glass-carousel-bent", on);
	};
	const gone = () => {
		for (const side of sides) if (side.gl.isContextLost()) side.made = null;
		show(false);
	};
	const back = () => {
		for (const side of sides) {
			if (side.made || side.gl.isContextLost()) continue;
			side.made = buildBend(side.gl);
			side.version = -1;
		}
		stale = true;
		again();
	};
	for (const { canvas } of sides) {
		canvas.addEventListener("webglcontextlost", gone);
		canvas.addEventListener("webglcontextrestored", back);
	}
	const paint = (items, slides) => {
		if (dead || sides.some((side) => !side.made)) return false;
		if (!items.length || items.length > BENT) return false;
		const box = viewport.getBoundingClientRect();
		const outer = frame.getBoundingClientRect();
		const slide = slides[0];
		const [along, across, length] = vertical ? [
			box.height,
			box.width,
			slide?.h
		] : [
			box.width,
			box.height,
			slide?.w
		];
		if (!along || !length) return false;
		const { bend, soft } = tuned();
		const far = soft ? soft.blur * Math.sqrt((1 - .25 ** CAROUSEL.layers) / .75) * SOFT.strength : 0;
		const clear = soft ? Math.min(64, Math.max(GUTTER, Math.ceil(SOFT_SPREAD * far * Math.min(2, window.devicePixelRatio || 1)))) : GUTTER;
		if (clear !== gutter) stale = true;
		if (stale && !picture(items, clear)) return false;
		const { push, reach, swell, swellReach, bow, depth: reaches, split } = bend ?? CAROUSEL.bend;
		const full = Math.max(1, reach * reaches * length);
		const room = Math.max(0, Math.floor((along - length) / 2));
		const thick = bend ? Math.min(Math.round(full), room) : 0;
		const glass = thick >= 8 ? thick : 0;
		const end = soft ? Math.min(Math.round(soft.edge), room) : 0;
		const now = Math.max(glass, end);
		if (now < 8) return false;
		const bent = Math.round(glass * .6);
		const by = bent / full;
		const hand = soft ? Math.max(bent, now - Math.max(glass - bent, Math.round(end / CAROUSEL.layers))) : bent;
		const tall = Math.max(16, Math.ceil(across * swell / 2) + 2);
		const pad = soft ? Math.max(glass ? tall : 0, Math.ceil(soft.blur * 2.5)) : tall;
		const key = `${hand} ${now} ${tall}`;
		if (key !== cut || !ready) {
			cut = key;
			frame.style.setProperty("--glass-carousel-bend", `${hand}px`);
			frame.style.setProperty("--glass-carousel-meet", `${now}px`);
			frame.style.setProperty("--glass-carousel-pad", `${tall}px`);
		}
		sides.forEach((side, n) => {
			const { canvas, gl } = side;
			if (side.made && side.made.soft !== !!soft) {
				gl.deleteProgram(side.made.program);
				gl.deleteBuffer(side.made.buffer);
				gl.deleteTexture(side.made.texture);
				side.made = buildBend(gl, !!soft);
				side.version = -1;
			}
			const { made } = side;
			if (!made) return;
			const { at } = made;
			const deep = Math.round(now * ratio);
			const wide = Math.round((across + pad * 2) * ratio);
			const [w, h] = vertical ? [wide, deep] : [deep, wide];
			if (canvas.width !== w || canvas.height !== h) {
				canvas.width = w;
				canvas.height = h;
				canvas.style.width = `${w / ratio}px`;
				canvas.style.height = `${h / ratio}px`;
			}
			gl.viewport(0, 0, w, h);
			const x = n === 0 ? 0 : along - now;
			const [left, top] = vertical ? [-pad, x] : [x, -pad];
			canvas.style.left = `${box.left - outer.left + left}px`;
			canvas.style.top = `${box.top - outer.top + top}px`;
			if (side.version !== version) {
				side.version = version;
				gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sheet);
				gl.generateMipmap(gl.TEXTURE_2D);
			}
			gl.uniform2f(at.uOrigin, left, top);
			gl.uniform2f(at.uWindow, along, across);
			gl.uniform1f(at.uTurn, vertical ? 1 : 0);
			gl.uniform2f(at.uAtlas, sheet.width, sheet.height);
			gl.uniform2f(at.uCell, cell.w, cell.h);
			gl.uniform1f(at.uRatio, ratio);
			gl.uniform1f(at.uCanvas, h);
			gl.uniform1f(at.uDepth, glass ? bent : 1);
			gl.uniform1f(at.uHand, hand);
			gl.uniform1f(at.uMeet, now);
			gl.uniform1f(at.uPush, glass ? push * length * by : 0);
			gl.uniform1f(at.uReach, glass ? reach * length * by : 1);
			gl.uniform1f(at.uSwell, glass ? swell : 0);
			gl.uniform1f(at.uSwellReach, glass ? swellReach * length * by : 1);
			gl.uniform1f(at.uBow, bow);
			gl.uniform1f(at.uSplit, glass ? split : 0);
			gl.uniform1f(at.uGutter, gutter);
			gl.uniform1f(at.uSpread, soft ? gutter : 0);
			gl.uniform1f(at.uBlur, soft ? soft.blur : 0);
			gl.uniform1f(at.uEdge, Math.max(1, end));
			gl.uniform1f(at.uCols, cols);
			gl.uniform1i(at.uCount, slides.length);
			gl.uniform4fv(at.uBox, slides.flatMap((b) => [
				b.x + b.w / 2 - box.left,
				b.y + b.h / 2 - box.top,
				b.w * b.scale / 2,
				b.h * b.scale / 2
			]));
			gl.uniform2fv(at.uLook, slides.flatMap((b, i) => [b.opacity, i]));
			gl.clearColor(0, 0, 0, 0);
			gl.clear(gl.COLOR_BUFFER_BIT);
			gl.drawArrays(gl.TRIANGLES, 0, 3);
		});
		return true;
	};
	return {
		/** What the slides show may have changed: picture them again at the next draw. */
		retake: () => stale = true,
		/** Draws the ends, or shows the slides themselves there when it cannot (no room for the glass, more slides than it draws, a context the browser took). */
		draw(items, slides) {
			const drawn = paint(items, slides);
			show(drawn);
			return drawn;
		},
		remove() {
			show(false);
			dead = true;
			for (const { canvas } of sides) {
				canvas.removeEventListener("webglcontextlost", gone);
				canvas.removeEventListener("webglcontextrestored", back);
			}
			free();
		}
	};
}
function GlassCarouselSlides({ children, className = "", contentClassName = "", fade = false, bend = false, ...rest }) {
	const viewportRef = (0, import_react.useRef)(null);
	const contentRef = (0, import_react.useRef)(null);
	const frameRef = (0, import_react.useRef)(null);
	const startRef = (0, import_react.useRef)(null);
	const endRef = (0, import_react.useRef)(null);
	const tuned = (0, import_react.useRef)(CAROUSEL.bend);
	tuned.current = typeof bend === "object" ? {
		...CAROUSEL.bend,
		...bend
	} : CAROUSEL.bend;
	const redraw = (0, import_react.useRef)(null);
	const bent = !!bend;
	const blurRef = (0, import_react.useRef)(null);
	const [bare, setBare] = (0, import_react.useState)(false);
	const ends = fade && typeof fade === "object" ? fade : null;
	const { controller, vertical } = (0, import_react.useContext)(Shared);
	const edge = ends?.edge || (vertical ? CAROUSEL.edge.replace(/cqw/g, "cqh") : CAROUSEL.edge);
	const blur = typeof ends?.blur === "number" ? Math.max(0, ends.blur) : CAROUSEL.blur;
	const soft = !!fade && blur > 0;
	(0, import_react.useLayoutEffect)(() => {
		if (!soft) return;
		const read = () => {
			const layer = blurRef.current?.firstElementChild;
			setBare(!!layer && getComputedStyle(layer).display === "none");
		};
		read();
		window.addEventListener("resize", read);
		return () => window.removeEventListener("resize", read);
	}, [soft]);
	const drawn = bent || SOFT.on && soft && bare;
	const softRef = (0, import_react.useRef)(0);
	softRef.current = SOFT.on && soft && bare ? blur : 0;
	const numbers = JSON.stringify([
		tuned.current,
		softRef.current,
		edge
	]);
	(0, import_react.useEffect)(() => redraw.current?.(), [numbers]);
	(0, import_react.useEffect)(() => {
		const viewport = viewportRef.current;
		const content = contentRef.current;
		const root = viewport?.closest("[data-glass-carousel]");
		if (!viewport || !content || !root) return;
		let frame = 0;
		let until = 0;
		let live = true;
		let down = null;
		/** The glass's bend and blur as they are now; an end is as wide as the page's own blur would be (read from where that stands). */
		const look = () => {
			const end = softRef.current ? blurRef.current?.getBoundingClientRect() : null;
			return {
				bend: bent ? tuned.current : null,
				soft: end ? {
					blur: softRef.current,
					edge: vertical ? end.height : end.width
				} : null
			};
		};
		const glass = drawn && frameRef.current && startRef.current && endRef.current ? createBend(frameRef.current, viewport, [startRef.current, endRef.current], look, () => touch(), vertical) : null;
		const slides = () => Array.from(content.querySelectorAll(":scope > [data-glass-carousel-item]"));
		let shift = 0;
		let shiftSpeed = 0;
		let gap = 0;
		let gapSpeed = 0;
		let gliding = false;
		let aim = -1;
		let before = [];
		let wasMode = "rest";
		let pressed = false;
		let dragged = false;
		let last = 0;
		const free = viewport.style.scrollSnapType === "none";
		/** A critically damped spring to nothing, `dt` seconds on. */
		const ease = (x, v, dt) => {
			const w = CAROUSEL.glide;
			const c = v + w * x;
			const fall = Math.exp(-w * dt);
			return [(x + c * dt) * fall, (v - w * c * dt) * fall];
		};
		/** Works out this frame's shift from where the slides are (`boxes`, as the page has them). */
		const glide = (boxes, middle) => {
			const now = performance.now();
			const dt = last ? Math.min(.1, (now - last) / 1e3) : 0;
			last = now;
			const holding = pressed || viewport.hasAttribute("data-dragging");
			if (viewport.hasAttribute("data-dragging")) dragged = true;
			const mode = holding ? "held" : !free && viewport.style.scrollSnapType === "none" ? "spring" : "rest";
			const offs = boxes.map((r) => (vertical ? r.top + r.height / 2 : r.left + r.width / 2) - middle);
			const page = controller.getPage() - 1;
			const off = offs[page] ?? 0;
			if (mode === "spring" && (wasMode !== "spring" || page !== aim)) {
				if (wasMode !== "spring") gliding = wasMode === "rest" || !dragged;
				gap = (before[page] ?? off) + shift;
				gapSpeed = shiftSpeed;
				aim = page;
			}
			before = offs;
			if (mode === "held" && wasMode !== "held") dragged = false;
			if (mode === "held") shiftSpeed = 0;
			else if (mode === "spring" && gliding) {
				[gap, gapSpeed] = ease(gap, gapSpeed, dt);
				shift = gap - off;
				shiftSpeed = gapSpeed;
			} else {
				[shift, shiftSpeed] = ease(shift, shiftSpeed, dt);
				if (Math.abs(shift) < .05 && Math.abs(shiftSpeed) < 1) shift = shiftSpeed = 0;
			}
			if (mode === "rest" && shift === 0) last = 0;
			wasMode = mode;
			return shift;
		};
		let fingered = false;
		let was = 0;
		let seen = 0;
		/** Whether the glide still has somewhere to go, so the slides are read on. */
		const glides = () => shift !== 0 || shiftSpeed !== 0;
		const place = () => {
			const items = slides();
			if (!items.length) return;
			const box = viewport.getBoundingClientRect();
			if (!(vertical ? box.height : box.width)) return;
			const middle = vertical ? box.top + box.height / 2 : box.left + box.width / 2;
			const gaps = getComputedStyle(content);
			const between = parseFloat(vertical ? gaps.rowGap : gaps.columnGap) || 0;
			const boxes = items.map((item) => item.getBoundingClientRect());
			const by = glide(boxes, middle);
			const bent = boxes.map((r) => {
				const [from, size] = vertical ? [r.top, r.height] : [r.left, r.width];
				const far = Math.min(1, Math.abs((from + by + size / 2 - middle) / (size + between || 1)));
				return {
					x: vertical ? r.left : r.left + by,
					y: vertical ? r.top + by : r.top,
					w: r.width,
					h: r.height,
					scale: 1 - (1 - CAROUSEL.scale) * far,
					opacity: 1 - (1 - CAROUSEL.dim) * far
				};
			});
			const slid = by ? vertical ? `0 ${by.toFixed(2)}px` : `${by.toFixed(2)}px 0` : "";
			items.forEach((item, i) => {
				const face = item.firstElementChild;
				if (!face) return;
				face.style.scale = bent[i].scale.toFixed(4);
				face.style.opacity = bent[i].opacity.toFixed(4);
				if (face.style.translate !== slid) face.style.translate = slid;
			});
			const at = vertical ? viewport.scrollTop : viewport.scrollLeft;
			const now = performance.now();
			const went = fingered && seen ? at - was : 0;
			const span = now - seen;
			const lead = went && span > 0 && span < 100 && Math.abs(went) < 160 ? -(went / span) * Math.min(span, 1e3 / 60) * CAROUSEL.lead : 0;
			was = at;
			seen = now;
			glass?.draw(items, lead ? bent.map((b) => vertical ? {
				...b,
				y: b.y + lead
			} : {
				...b,
				x: b.x + lead
			}) : bent);
		};
		const step = () => {
			place();
			frame = performance.now() < until || glides() ? requestAnimationFrame(step) : 0;
			if (!frame) fingered = false;
		};
		/** The slides moved, or may be about to: read them for a while. */
		const touch = () => {
			if (!live) return;
			until = performance.now() + CAROUSEL.watch;
			if (!frame) frame = requestAnimationFrame(step);
		};
		const onDown = (e) => {
			down = {
				x: e.clientX,
				y: e.clientY
			};
			pressed = true;
			touch();
		};
		const onUp = () => {
			pressed = false;
			touch();
		};
		const onMove = (e) => {
			if (e.buttons) touch();
		};
		const onClick = (e) => {
			const from = down;
			down = null;
			if (!from || Math.hypot(e.clientX - from.x, e.clientY - from.y) > CAROUSEL.slop) return;
			const hit = slides().findIndex((item) => {
				const r = item.getBoundingClientRect();
				return vertical ? e.clientY >= r.top + shift && e.clientY <= r.bottom + shift : e.clientX >= r.left + shift && e.clientX <= r.right + shift;
			});
			if (hit >= 0 && hit + 1 !== controller.getPage()) controller.setPage(hit + 1);
		};
		const onFinger = () => {
			fingered = true;
			seen = 0;
		};
		viewport.addEventListener("touchstart", onFinger, { passive: true });
		viewport.addEventListener("scroll", touch, { passive: true });
		viewport.addEventListener("pointerdown", onDown, { passive: true });
		viewport.addEventListener("pointermove", onMove, { passive: true });
		viewport.addEventListener("click", onClick);
		window.addEventListener("pointerup", onUp, { passive: true });
		window.addEventListener("pointercancel", onUp, { passive: true });
		const moved = new MutationObserver(() => {
			place();
			touch();
		});
		moved.observe(root, {
			attributes: true,
			attributeFilter: ["style"]
		});
		moved.observe(content, {
			attributes: true,
			attributeFilter: ["style"]
		});
		const grown = new MutationObserver(() => {
			glass?.retake();
			touch();
		});
		grown.observe(content, {
			childList: true,
			subtree: true
		});
		const sizeOf = () => {
			return `${viewport.clientWidth} ${viewport.clientHeight}`;
		};
		let size = sizeOf();
		const sized = new ResizeObserver(() => {
			const next = sizeOf();
			if (next === size) return;
			size = next;
			glass?.retake();
			touch();
		});
		sized.observe(viewport);
		const turning = (event) => {
			if (event.target === viewport && sizeOf() !== size) event.stopPropagation();
		};
		const frameOf = viewport.parentElement;
		frameOf?.addEventListener("scroll", turning, {
			capture: true,
			passive: true
		});
		const turned = () => {
			glass?.retake();
			touch();
		};
		const written = new MutationObserver(turned);
		const dark = matchMedia("(prefers-color-scheme: dark)");
		if (glass) {
			written.observe(content, {
				characterData: true,
				subtree: true
			});
			written.observe(document.documentElement, {
				attributes: true,
				attributeFilter: [
					"class",
					"style",
					"data-theme",
					"data-mode"
				]
			});
			dark.addEventListener("change", turned);
			if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => {
				glass.retake();
				touch();
			});
		}
		place();
		touch();
		redraw.current = () => {
			place();
			touch();
		};
		return () => {
			live = false;
			redraw.current = null;
			cancelAnimationFrame(frame);
			viewport.removeEventListener("touchstart", onFinger);
			viewport.removeEventListener("scroll", touch);
			viewport.removeEventListener("pointerdown", onDown);
			viewport.removeEventListener("pointermove", onMove);
			viewport.removeEventListener("click", onClick);
			window.removeEventListener("pointerup", onUp);
			window.removeEventListener("pointercancel", onUp);
			moved.disconnect();
			grown.disconnect();
			sized.disconnect();
			frameOf?.removeEventListener("scroll", turning, { capture: true });
			written.disconnect();
			dark.removeEventListener("change", turned);
			glass?.remove();
		};
	}, [
		controller,
		bent,
		drawn,
		vertical
	]);
	const pad = bent ? "var(--glass-carousel-pad, 1rem)" : "1rem";
	const room = fade && blur > 0 ? `max(${pad}, ${Math.ceil(blur * 2.5)}px)` : pad;
	const roomy = !!fade || bent;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: frameRef,
		"data-glass-carousel-frame": "",
		className: `relative min-w-0 ${vertical ? "h-full flex-1" : ""} ${roomy ? "pointer-events-none" : ""}`,
		style: roomy ? {
			...fade ? {
				maskImage: fadeOf(edge, vertical),
				WebkitMaskImage: fadeOf(edge, vertical)
			} : null,
			...vertical ? {
				marginInline: `calc(${room} * -1)`,
				paddingInline: room
			} : {
				marginBlock: `calc(${room} * -1)`,
				paddingBlock: room
			}
		} : void 0,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CarouselViewport, {
				ref: viewportRef,
				"data-glass-carousel-window": drawn ? "" : void 0,
				role: "group",
				"aria-label": "Slides",
				className: `pointer-events-auto relative outline-none focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-[#3291FF] min-w-0 cursor-grab rounded-[20px] [scrollbar-width:none] data-dragging:cursor-grabbing [&::-webkit-scrollbar]:hidden ${vertical ? "h-full" : ""} ${className}`,
				...rest,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CarouselContent, {
					ref: contentRef,
					className: `flex gap-4 select-none ${vertical ? `w-full flex-col ${ROOM_UPRIGHT}` : `w-max ${ROOM}`} ${contentClassName}`,
					children
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1129,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1120,
				columnNumber: 7
			}, this),
			drawn && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("canvas", {
				ref: startRef,
				"aria-hidden": true,
				"data-glass-carousel-glass": "",
				className: "pointer-events-none absolute",
				style: { maxWidth: "none" }
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1133,
				columnNumber: 17
			}, this),
			drawn && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("canvas", {
				ref: endRef,
				"aria-hidden": true,
				"data-glass-carousel-glass": "",
				className: "pointer-events-none absolute",
				style: { maxWidth: "none" }
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1134,
				columnNumber: 17
			}, this),
			soft && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Blur, {
				ref: blurRef,
				side: vertical ? "top" : "left",
				edge,
				blur
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1135,
				columnNumber: 16
			}, this),
			soft && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Blur, {
				side: vertical ? "bottom" : "right",
				edge,
				blur
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1136,
				columnNumber: 16
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1110,
		columnNumber: 5
	}, this);
}
/** One slide. What it shows is its children, held in the one face that shrinks and dims. */
function GlassCarouselItem({ children, className = "", ...rest }) {
	const { vertical } = (0, import_react.useContext)(Shared);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CarouselItem, {
		"data-glass-carousel-item": "",
		className: `${vertical ? "h-(--glass-carousel-slide) min-h-0" : "w-(--glass-carousel-slide) min-w-0"} shrink-0 grow-0 basis-(--glass-carousel-slide) ${className}`,
		...rest,
		children: (state) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"data-glass-carousel-face": "",
			className: "size-full",
			children: typeof children === "function" ? children(state) : children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1148,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 1145,
		columnNumber: 5
	}, this);
}
/**
* The row under the slides, as wide as the slide in the middle: play, the dots, and previous and next
* at its end. Where the controls need more than the slide's width (many dots under a narrow slide)
* the row is as wide as they are, as far out on one side of the slide as on the other.
* Beside a vertical carousel the controls are columns at the middle of its height, what is in
* one as near the next as in the row: with nothing in it, play over the dots at the slides'
* start and up over down at their end. With children it is
* one such column, on the side you write it on: before the slides at their start, after them at
* their end.
*/
var COLUMN = "relative z-[1] flex max-h-full shrink-0 flex-col items-center justify-center gap-2 self-center [@container(max-height:340px)]:gap-1";
/**
* Whether the row fits. The controls are 48 px wherever the row they make fits in the carousel,
* a phone's included; where it does not (many dots, and previous and next, under a narrow
* carousel) the carousel is marked `data-glass-carousel-tight` and they are 32 px. Read as the
* row is laid out, again when the carousel's width changes or what is in the row does.
*/
function Fit() {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		const row = ref.current?.closest("[data-glass-carousel-controls]");
		const root = row?.closest("[data-glass-carousel]");
		if (!row || !root) return;
		let width = -1;
		const fit = () => {
			width = root.clientWidth;
			root.removeAttribute("data-glass-carousel-tight");
			const [w, m] = [row.style.width, row.style.maxWidth];
			row.style.width = "max-content";
			row.style.maxWidth = "none";
			const lacks = [...row.querySelectorAll("[data-glass-carousel-dot]")].reduce((sum, dot) => sum + (dot.hasAttribute("data-selected") ? CAROUSEL.bar : CAROUSEL.dot) - parseFloat(getComputedStyle(dot.firstElementChild).width), 0);
			const needs = row.offsetWidth + lacks;
			row.style.width = w;
			row.style.maxWidth = m;
			root.toggleAttribute("data-glass-carousel-tight", needs > width + .5);
		};
		fit();
		const sized = new ResizeObserver(() => root.clientWidth !== width && fit());
		sized.observe(root);
		const grown = new MutationObserver(fit);
		grown.observe(row, {
			childList: true,
			subtree: true
		});
		return () => {
			sized.disconnect();
			grown.disconnect();
			root.removeAttribute("data-glass-carousel-tight");
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		ref,
		hidden: true
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 1208,
		columnNumber: 10
	}, this);
}
function GlassCarouselControls({ children, className = "", ...rest }) {
	const { rotates, vertical } = (0, import_react.useContext)(Shared);
	if (vertical && children != null) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Arrives, {
		vertical: true,
		"data-glass-carousel-controls": "",
		className: `${COLUMN} ${className}`,
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 1216,
		columnNumber: 7
	}, this);
	if (vertical) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Arrives, {
		vertical: true,
		"data-glass-carousel-controls": "",
		className: `${COLUMN} -order-1 ${className}`,
		...rest,
		children: [rotates && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCarouselPlay, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1224,
			columnNumber: 23
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCarouselIndicators, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1225,
			columnNumber: 11
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1223,
		columnNumber: 9
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Arrives, {
		vertical: true,
		steps: true,
		"data-glass-carousel-controls": "",
		className: `${COLUMN} ${className}`,
		...rest,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCarouselPrevious, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1228,
			columnNumber: 11
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCarouselNext, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1229,
			columnNumber: 11
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1227,
		columnNumber: 9
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1222,
		columnNumber: 7
	}, this);
	const row = `relative z-[1] mx-auto flex w-fit max-w-full min-w-[var(--glass-carousel-slide)] items-center gap-2 @max-[340px]:min-w-[min(100cqw,calc(var(--glass-carousel-slide)+16px))] @max-[340px]:gap-1 ${className}`;
	if (children != null) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Arrives, {
		"data-glass-carousel-controls": "",
		className: row,
		...rest,
		children: [children, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Fit, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1239,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1237,
		columnNumber: 7
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"data-glass-carousel-controls": "",
		className: row,
		...rest,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Arrives, {
				className: "flex min-w-0 items-center gap-2 @max-[340px]:gap-1",
				children: [rotates && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCarouselPlay, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1245,
					columnNumber: 21
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCarouselIndicators, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1246,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 1244,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Arrives, {
				steps: true,
				className: "relative ms-auto flex shrink-0 gap-2 @max-[340px]:gap-1",
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCarouselPrevious, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1249,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCarouselNext, {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1250,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 1248,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Fit, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1252,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1243,
		columnNumber: 5
	}, this);
}
/**
* Controls that arrive: the row under a carousel or the column beside a vertical one when you
* write what is in it, and in the ones the kit fills, the part that holds play and the dots.
* They are not there until they are first seen; then they come up from below (CAROUSEL.arrive),
* written on the engine's frame, so the glass is drawn where its host is. Where a play button
* stands right before the pill of dots, the two come as one body of glass and the button buds
* off the pill's end (its top, in a column) as a layer buds off GlassSearch's field. The bud is
* the pill's own glass: while the two arrive the pill holds a stand-in for the button, which its
* glass draws as a droplet (GlassCarouselIndicators), and the button waits unseen in its place
* (GlassCarouselPlay). When the droplet has come to rest the stand-in goes and the button shows,
* on one frame: its glass is then where the droplet was. With reduced motion, or without
* WebGL2, the controls only fade in.
*
* `steps` is the pair the kit fills in, previous and next: they arrive the same way, as one body
* that the first of them buds off. Neither is a body that could draw the other, so while they
* arrive a glass of their own stands over the second (Twin), with a stand-in for the first.
*/
function Arrives({ vertical = false, steps = false, children, ...rest }) {
	const ref = (0, import_react.useRef)(null);
	const [stage, setStage] = (0, import_react.useState)("merged");
	const BODY = steps ? "[data-glass-carousel-twin]" : "[role=tablist][data-glass-host]";
	const [buds, setBuds] = (0, import_react.useState)(true);
	const budding = (0, import_react.useRef)(buds);
	(0, import_react.useLayoutEffect)(() => {
		const before = ref.current?.querySelector("[role=tablist][data-glass-host]")?.previousElementSibling;
		budding.current = steps ? ref.current?.querySelectorAll("[data-glass-carousel-step]").length === 2 : !!before?.hasAttribute("data-glass-carousel-play");
		setBuds(budding.current);
	});
	const over = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		const column = ref.current;
		if (!column || over.current) return;
		let stop;
		let timer = 0;
		let begun = false;
		const clear = () => {
			column.style.translate = column.style.opacity = column.style.transition = "";
		};
		const done = () => {
			over.current = true;
			clear();
			column.removeAttribute("data-glass-carousel-arriving");
			const pill = column.querySelector(BODY);
			const drop = pill?.querySelector(":scope > [data-glass-drop]");
			if (steps && pill) pill.style.visibility = "hidden";
			if (drop) drop.style.visibility = "hidden";
			drop?.removeAttribute("data-glass-drop");
			column.removeAttribute("data-glass-carousel-buds");
			for (const host of column.querySelectorAll("[data-glass-host]")) host.dispatchEvent(new Event("glass-measure"));
			setStage("done");
			window.clearTimeout(timer);
			const tell = (more) => {
				for (const host of column.querySelectorAll("[data-glass-host]")) host.dispatchEvent(new Event("glass-measure"));
				if (more > 0) timer = window.setTimeout(tell, 240, more - 1);
			};
			timer = window.setTimeout(tell, 240, 1);
		};
		const begin = () => {
			if (begun) return;
			begun = true;
			seen.disconnect();
			const engine = getGlassEngine();
			if (!engine || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
				setStage("done");
				column.style.transition = "opacity 300ms ease";
				column.style.opacity = "1";
				timer = window.setTimeout(done, 320);
				return;
			}
			const { rise, spring, part } = CAROUSEL.arrive;
			const bud = budding.current;
			const up = {
				x: 1,
				v: 0
			};
			const body = {
				x: 0,
				v: 0
			};
			const out = {
				x: 0,
				v: 0
			};
			let parted = !bud;
			let clock = 0;
			let rested = 0;
			const write = () => {
				column.style.translate = `0 ${(up.x * rise).toFixed(2)}px`;
				column.style.opacity = Math.min(1, Math.max(0, (1 - up.x) / .6)).toFixed(3);
			};
			write();
			stop = engine.drive((dt) => {
				stepSpring(up, 0, spring, dt);
				write();
				if (!parted && Math.abs(up.x) < part) {
					parted = true;
					setStage("apart");
				}
				if (parted && bud) {
					clock += dt;
					stepSpring(body, 1, SPRINGS.budBody, dt);
					if (clock >= BUD.wait) stepSpring(out, 1, SPRINGS.budOut, dt);
				}
				const still = (s, to) => Math.abs(s.x - to) < .002 && Math.abs(s.v) < .02;
				rested = still(up, 0) && parted && (!bud || still(body, 1) && still(out, 1)) ? rested + dt : 0;
				if (rested < .1) return true;
				done();
				return false;
			});
			followGlass(column);
		};
		const seen = new IntersectionObserver((entries) => entries.some((e) => e.isIntersecting) && begin(), { threshold: .6 });
		seen.observe(column);
		return () => {
			seen.disconnect();
			stop?.();
			window.clearTimeout(timer);
			clear();
		};
	}, []);
	(0, import_react.useLayoutEffect)(() => {
		const column = ref.current;
		const pill = column?.querySelector(BODY);
		const drop = pill?.querySelector(":scope > [data-glass-drop]");
		const marked = column?.querySelectorAll("[data-glass-carousel-step]");
		if (steps && column && pill && marked?.length === 2) {
			const [from, at] = [column.getBoundingClientRect(), marked[1].getBoundingClientRect()];
			pill.style.left = `${at.left - from.left - column.clientLeft}px`;
			pill.style.top = `${at.top - from.top - column.clientTop}px`;
			pill.style.width = `${at.width}px`;
			pill.style.height = `${at.height}px`;
		}
		const button = steps ? marked?.[0] : pill?.previousElementSibling;
		if (pill && drop && button) {
			const [from, at] = [pill.getBoundingClientRect(), button.getBoundingClientRect()];
			drop.style.left = `${at.left - from.left - pill.clientLeft}px`;
			drop.style.top = `${at.top - from.top - pill.clientTop}px`;
			drop.style.width = `${at.width}px`;
			drop.style.height = `${at.height}px`;
		}
		pill?.dispatchEvent(new Event("glass-measure"));
	}, [stage, buds]);
	const budsNow = buds && stage !== "done";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref,
		"data-glass-carousel-arriving": stage === "done" ? void 0 : "",
		"data-glass-carousel-buds": budsNow ? steps ? "steps" : "dots" : void 0,
		...rest,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Arrival.Provider, {
			value: budsNow && !steps ? stage : "none",
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1417,
			columnNumber: 7
		}, this), budsNow && steps && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Twin, {
			vertical,
			droplet: stage
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1418,
			columnNumber: 28
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1416,
		columnNumber: 5
	}, this);
}
/**
* The glass of previous and next while the two arrive (Arrives): the buttons' own glass, held
* still, over the second of them, with a stand-in for the first as its droplet. Where it stands
* is written by Arrives, from where the buttons are. No glass pictures it: the buttons lie
* right under it.
*/
function Twin({ vertical, droplet }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		"data-glass-host": "",
		"data-glass-skip": "",
		"data-glass-carousel-twin": "",
		className: `pointer-events-none absolute grid place-items-center rounded-full text-neutral-900 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900 ${vertical ? "[@container_(max-height:420px)_or_(max-width:340px)]:[&_svg]:size-3.5" : "[[data-glass-carousel-tight]_&]:[&_svg]:size-3.5"}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
				swell: false,
				droplet
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1439,
				columnNumber: 7
			}, this),
			chevron(vertical, true),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"data-glass-drop": vertical ? "above" : "beside",
				className: "absolute grid place-items-center rounded-full",
				style: { scale: "var(--glass-drop-size, 1)" },
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "grid place-items-center",
					style: rides(),
					children: chevron(vertical, false)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 1442,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1441,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1431,
		columnNumber: 5
	}, this);
}
var PILL = "border border-black/10 bg-white/60 text-neutral-900 shadow-sm backdrop-blur-md dark:border-white/15 dark:bg-white/10 dark:text-white data-[glass-tone=dark]:text-white data-[glass-tone=light]:text-neutral-900";
/** How far the dots fade out where there are more of them (px): as wide as every fade at a side in the kit. */
var FADE = 32;
/**
* More dots than there is room for, even small: the pill is then as long as its room, and its dots
* scroll in it, with the current one in the middle and a fade where there are more. All of them are
* there for a finger, the arrow keys and a screen reader. Where they fit nothing of this shows.
*/
function useCrowd(vertical) {
	const ref = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		const box = ref.current;
		if (!box) return;
		const [top, scroll, client, offset] = vertical ? [
			"top",
			"scrollHeight",
			"clientHeight",
			"offsetHeight"
		] : [
			"left",
			"scrollWidth",
			"clientWidth",
			"offsetWidth"
		];
		let mask = "";
		let glides = false;
		const fade = () => {
			const more = box[scroll] - box[client];
			const from = Math.abs(vertical ? box.scrollTop : box.scrollLeft);
			const [start, end] = [from, more - from].map((hidden) => Math.min(FADE, box[client] / 3, Math.max(0, hidden)));
			const way = vertical ? "to bottom" : getComputedStyle(box).direction === "rtl" ? "to left" : "to right";
			const next = more < 2 ? "" : `linear-gradient(${way}, transparent, #000 ${start}px, #000 calc(100% - ${end}px), transparent)`;
			if (next !== mask) box.style.maskImage = mask = next;
		};
		const centre = (glide) => {
			const crowded = box[scroll] - box[client] > 1;
			if (crowded) box.tabIndex = -1;
			else box.removeAttribute("tabindex");
			const dots = [...box.querySelectorAll("[data-glass-carousel-dot]")];
			const at = dots.findIndex((dot) => dot.hasAttribute("data-selected"));
			if (crowded && at >= 0) {
				const dot = Math.min(...dots.map((el) => el[offset]));
				const bar = box[scroll] - (dots.length - 1) * dot;
				const to = at * dot + (bar - box[client]) / 2;
				const rtl = !vertical && getComputedStyle(box).direction === "rtl";
				box.scrollTo({
					[top]: rtl ? -to : to,
					behavior: glide && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "instant"
				});
			}
			fade();
		};
		const sized = new ResizeObserver(() => {
			centre(false);
			glides = true;
		});
		sized.observe(box);
		const chosen = new MutationObserver(() => centre(glides));
		chosen.observe(box, {
			childList: true,
			subtree: true,
			attributeFilter: ["data-selected"]
		});
		const fitted = new MutationObserver(() => centre(false));
		const root = box.closest("[data-glass-carousel]");
		if (root) fitted.observe(root, { attributeFilter: ["data-glass-carousel-tight"] });
		const arrived = ({ propertyName }) => propertyName === (vertical ? "height" : "width") && centre(true);
		box.addEventListener("transitionend", arrived);
		box.addEventListener("scroll", fade, { passive: true });
		return () => {
			sized.disconnect();
			chosen.disconnect();
			fitted.disconnect();
			box.removeEventListener("transitionend", arrived);
			box.removeEventListener("scroll", fade);
			box.style.maskImage = "";
		};
	}, [vertical]);
	return ref;
}
/**
* The pill of dots, one for each slide: a tablist with one tab stop, arrows between the dots, Home
* and End for the ends. The pill is the glass of the buttons beside it, as a surface: it does not
* swell, and a dot pressed in it lights the glass around it. The dots take the glass's own tone.
*/
function GlassCarouselIndicators({ className = "", material = "clear", tint, count, label = (slide) => `Slide ${slide}`, ...rest }) {
	const { vertical } = (0, import_react.useContext)(Shared);
	const pillRef = (0, import_react.useRef)(null);
	const crowd = useCrowd(vertical);
	const arrival = (0, import_react.useContext)(Arrival);
	const [wide, setWide] = (0, import_react.useState)(48);
	(0, import_react.useEffect)(() => {
		const el = pillRef.current;
		if (!vertical || !el) return;
		const read = () => setWide(el.offsetWidth || 48);
		read();
		const sized = new ResizeObserver(read);
		sized.observe(el);
		return () => sized.disconnect();
	}, [vertical]);
	const pill = vertical ? "w-12 flex-col py-3 [@container_(max-height:420px)_or_(max-width:340px)]:w-8 [@container_(max-height:420px)_or_(max-width:340px)]:py-2 [@container(max-height:340px)]:py-1.5" : "h-12 px-3 [[data-glass-carousel-tight]_&]:h-8 [[data-glass-carousel-tight]_&]:px-2 @max-[340px]:px-1.5";
	const dot = vertical ? "w-12 py-2 [@container_(max-height:420px)_or_(max-width:340px)]:w-8 [@container_(max-height:420px)_or_(max-width:340px)]:py-1.5 [@container(max-height:340px)]:py-1" : "h-12 px-2 [[data-glass-carousel-tight]_&]:h-8 [[data-glass-carousel-tight]_&]:px-1.5 @max-[340px]:px-1";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CarouselIndicatorGroup, {
		ref: pillRef,
		"data-glass-host": "",
		"aria-orientation": vertical ? "vertical" : void 0,
		className: `flex min-h-0 min-w-0 items-center rounded-full ${pill} ${material === "clear" ? PILL : ""} ${className}`,
		...rest,
		children: (state) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
				material,
				tint,
				swell: false,
				droplet: arrival,
				restHeight: vertical ? wide : void 0
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1554,
				columnNumber: 11
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				ref: crowd,
				className: `flex min-h-0 min-w-0 items-center outline-none ${vertical ? "flex-col overflow-x-hidden overflow-y-auto" : "overflow-x-auto overflow-y-hidden"} ${NO_BARS}`,
				children: Array.from({ length: state.pageCount ?? count ?? 0 }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CarouselIndicator, {
					page: i + 1,
					"aria-label": label(i + 1),
					"data-glass-carousel-dot": "",
					"data-glass-item": "",
					className: `group/glass-carousel-dot grid shrink-0 cursor-pointer place-items-center rounded-full outline-none [-webkit-tap-highlight-color:transparent] focus-visible:ring-2 focus-visible:ring-[#3291FF] focus-visible:ring-inset ${dot}`,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"aria-hidden": true,
						className: `relative block overflow-hidden rounded-full bg-current/35 forced-colors:border group-hover/glass-carousel-dot:bg-current/60 ${vertical ? "" : "h-2 [[data-glass-carousel-tight]_&]:h-1.5"}`,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							"data-glass-carousel-fill": "",
							className: "absolute inset-0 rounded-[inherit] bg-current forced-colors:bg-[Highlight]!"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 1566,
							columnNumber: 19
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1565,
						columnNumber: 17
					}, this)
				}, i, false, {
					fileName: _jsxFileName,
					lineNumber: 1557,
					columnNumber: 15
				}, this))
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1555,
				columnNumber: 11
			}, this),
			arrival !== "none" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				"data-glass-skip": "",
				"data-glass-drop": vertical ? "above" : "beside",
				className: `pointer-events-none absolute grid place-items-center rounded-full ${vertical ? "[@container_(max-height:420px)_or_(max-width:340px)]:[&_svg]:size-3.5" : "[[data-glass-carousel-tight]_&]:[&_svg]:size-3.5"}`,
				style: { scale: "var(--glass-drop-size, 1)" },
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: "grid place-items-center",
					style: rides(),
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"data-glass-carousel-bud-play": "",
						children: glyph(PLAY, 18)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1583,
						columnNumber: 17
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"data-glass-carousel-bud-pause": "",
						children: glyph(PAUSE, 18)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 1584,
						columnNumber: 17
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 1582,
					columnNumber: 15
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 1574,
				columnNumber: 13
			}, this)
		] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 1552,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 1550,
		columnNumber: 5
	}, this);
}
/** A control: the kit's GlassButton, `lg`, as a 48 px disc (32 px in a carousel the row would not fit in at 48: `Fit` marks it). */
var DISC = "size-12! px-0! [[data-glass-carousel-tight]_&]:size-8! [[data-glass-carousel-tight]_&]:[&_svg]:size-3.5 [-webkit-tap-highlight-color:transparent]";
/** The same beside a vertical carousel, where it is height the column may be short of: 32 px in a carousel under 420 px tall, and in one under 340 px wide (`slim`), whose slides the two columns would squeeze. */
var DISC_UPRIGHT = "size-12! px-0! [@container_(max-height:420px)_or_(max-width:340px)]:size-8! [@container_(max-height:420px)_or_(max-width:340px)]:[&_svg]:size-3.5 [-webkit-tap-highlight-color:transparent]";
var icon = (path, size) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	"aria-hidden": true,
	viewBox: "0 0 24 24",
	width: size,
	height: size,
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 1.75,
	strokeLinecap: "round",
	strokeLinejoin: "round",
	style: {
		width: size,
		height: size
	},
	className: "pointer-events-none",
	children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: path }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 1601,
		columnNumber: 5
	}, void 0)
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 1600,
	columnNumber: 3
}, void 0);
/** The arrow of a step: to the slide before or the one after, up and down in a vertical carousel. */
var chevron = (vertical, after) => vertical ? icon(after ? "m6 9 6 6 6-6" : "m18 15-6-6-6 6", 18) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
	className: "inline-flex rtl:-scale-x-100",
	children: icon(after ? "m9 18 6-6-6-6" : "m15 18-6-6 6-6", 18)
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 1607,
	columnNumber: 68
}, void 0);
var OVER = "z-[1]";
/**
* How an icon comes with its droplet, as GlassSearch's do: `--glass-drop-out` is how far out the
* droplet is, written by the glass on the droplet's element (CAROUSEL.arrive.icon).
*/
var rides = () => {
	const { from, to, scale, blur } = CAROUSEL.arrive.icon;
	const focus = `clamp(0, (var(--glass-drop-out, 1) - ${from}) / ${to - from}, 1)`;
	return {
		opacity: focus,
		scale: `calc(${scale} + ${1 - scale} * ${focus})`,
		filter: `blur(calc((1 - ${focus}) * ${blur}px))`
	};
};
var PLAY = ["M18.8906 12.846C18.5371 14.189 16.8667 15.138 13.5257 17.0361C10.296 18.8709 8.6812 19.7884 7.37983 19.4196C6.8418 19.2671 6.35159 18.9776 5.95624 18.5787C5 17.6139 5 15.7426 5 12C5 8.2574 5 6.3861 5.95624 5.42132C6.35159 5.02245 6.8418 4.73288 7.37983 4.58042C8.6812 4.21165 10.296 5.12907 13.5257 6.96393C16.8667 8.86197 18.5371 9.811 18.8906 11.154C19.0365 11.7084 19.0365 12.2916 18.8906 12.846Z"];
var PAUSE = ["M4 7C4 5.58579 4 4.87868 4.43934 4.43934C4.87868 4 5.58579 4 7 4C8.41421 4 9.12132 4 9.56066 4.43934C10 4.87868 10 5.58579 10 7V17C10 18.4142 10 19.1213 9.56066 19.5607C9.12132 20 8.41421 20 7 20C5.58579 20 4.87868 20 4.43934 19.5607C4 19.1213 4 18.4142 4 17V7Z", "M14 7C14 5.58579 14 4.87868 14.4393 4.43934C14.8787 4 15.5858 4 17 4C18.4142 4 19.1213 4 19.5607 4.43934C20 4.87868 20 5.58579 20 7V17C20 18.4142 20 19.1213 19.5607 19.5607C19.1213 20 18.4142 20 17 20C15.5858 20 14.8787 20 14.4393 19.5607C14 19.1213 14 18.4142 14 17V7Z"];
var glyph = (paths, size) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	"aria-hidden": true,
	viewBox: "0 0 24 24",
	width: size,
	height: size,
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 1.5,
	strokeLinejoin: "round",
	style: {
		width: size,
		height: size
	},
	className: "pointer-events-none",
	children: paths.map((d) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d }, d, false, {
		fileName: _jsxFileName,
		lineNumber: 1632,
		columnNumber: 23
	}, void 0))
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 1631,
	columnNumber: 3
}, void 0);
/** Starts and stops the carousel turning by itself. Its icon changes as every glass button's does (GlassSwap). */
function GlassCarouselPlay({ className = "", material, tint, labels = {
	play: "Start slide rotation",
	pause: "Pause slide rotation"
}, ...rest }) {
	const { vertical } = (0, import_react.useContext)(Shared);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CarouselPlayToggle, {
		...rest,
		render: (props, state) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			...props,
			"data-glass-carousel-play": "",
			size: "lg",
			material,
			tint,
			"aria-label": state.playing ? labels.pause : labels.play,
			className: `${vertical ? `${DISC_UPRIGHT} ${OVER}` : DISC} ${className}`,
			children: state.playing ? glyph(PAUSE, 18) : glyph(PLAY, 18)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1645,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 1642,
		columnNumber: 5
	}, this);
}
/** Shows the slide before (the one above, in a vertical carousel, where its arrow points up). At the first one it stays focusable and does nothing, unless the carousel loops. `children` replaces the icon. */
function GlassCarouselPrevious({ children, className = "", material, tint, ...rest }) {
	const { vertical } = (0, import_react.useContext)(Shared);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CarouselPrevious, {
		"aria-label": "Previous slide",
		...rest,
		render: (props) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			...props,
			"data-glass-carousel-step": "",
			size: "lg",
			material,
			tint,
			className: `${vertical ? `${DISC_UPRIGHT} ${OVER}` : DISC} ${className}`,
			children: children ?? chevron(vertical, false)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1669,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 1665,
		columnNumber: 5
	}, this);
}
/** Shows the slide after (the one below, in a vertical carousel, where its arrow points down). At the last one it stays focusable and does nothing, unless the carousel loops. `children` replaces the icon. */
function GlassCarouselNext({ children, className = "", material, tint, ...rest }) {
	const { vertical } = (0, import_react.useContext)(Shared);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(CarouselNext, {
		"aria-label": "Next slide",
		...rest,
		render: (props) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
			...props,
			"data-glass-carousel-step": "",
			size: "lg",
			material,
			tint,
			className: `${vertical ? DISC_UPRIGHT : DISC} ${className}`,
			children: children ?? chevron(vertical, true)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1685,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 1681,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassCarouselPlay as a, GlassCarouselItem as i, GlassCarouselControls as n, GlassCarouselSlides as o, GlassCarouselIndicators as r, GlassCarousel as t };
