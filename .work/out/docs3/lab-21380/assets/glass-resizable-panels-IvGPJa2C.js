import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { _ as getGlassEngine } from "./engine-BkCMjP0V.js";
import { H as deriveState, O as onProps, U as createController, n as createParts, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { l as writeStyle } from "./events-CO15QhpM.js";
import { n as selects } from "./selects-BpmvYoII.js";
import { C as watchFormDisabled, p as isDisabled } from "./form-BsPiX7lj.js";
import { a as isAfter } from "./trusted-fmhufAZS.js";
import { r as live } from "./live-DZF8lU4H.js";
import { n as createChange, r as createCommit } from "./input-source-DasRPhVJ.js";
import { i as orientationOf } from "./collection-C1b1s1N_.js";
import { r as isRTL } from "./env-BNJVh5id.js";
import { t as pressedScrollbar } from "./scrollbar-Bi5TZMnF.js";
import { t as elements } from "./elements-DkA-jPD9.js";
import { o as swallowNextClick, t as bindDrag } from "./pointer-YFuS2H-L.js";
import { t as clamp } from "./steps-DfgwMQZX.js";
import { Ht as useWritten, Q as fills, u as FOCUS, yt as ownHeight } from "./glass-parts-DyUxHPok.js";
import { l as followGlass, r as GlassLayer } from "./glass-layer-Cyo_Ij7I.js";
import { t as css } from "./inline-style-D5z9WZdd.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/resizable/resizable-handles.js
var hitSize = {
	fine: 10,
	coarse: 24
};
var targets = /* @__PURE__ */ new Set();
var listening = /* @__PURE__ */ new WeakSet();
var hovered = [];
var active = [];
var activeTouch = false;
var releaseTouch = () => {};
function registerHandle(target) {
	targets.add(target);
	listen(target.el.ownerDocument);
	return () => {
		targets.delete(target);
		if (hovered.includes(target)) setHovered(hovered.filter((other) => other !== target));
		releaseHandle(target);
	};
}
function releaseHandle(target) {
	active = active.filter((other) => other !== target);
	if (!active.length) releaseTouch();
	updateCursor(target.el.ownerDocument);
}
var refreshCursor = (doc) => updateCursor(doc);
var owns = (target, top) => target.el.contains(top) || target.root()?.contains(top);
function hitTest(x, y, coarse, top) {
	if (top && !someOwns(top)) return [];
	const pad = coarse ? hitSize.coarse : hitSize.fine;
	const hits = [];
	for (const target of targets) {
		const axis = target.axis();
		if (!axis || !target.el.isConnected) continue;
		const rect = target.el.getBoundingClientRect();
		if (!rect.width && !rect.height) continue;
		const thickness = axis === "x" ? rect.width : rect.height;
		const reach = Math.max(0, (pad - thickness) / 2);
		const dx = Math.max(rect.left - x, 0, x - rect.right);
		const dy = Math.max(rect.top - y, 0, y - rect.bottom);
		if (dx <= reach && dy <= reach) hits.push({
			target,
			axis,
			distance: Math.hypot(dx, dy)
		});
	}
	if (top && !hits.some(({ target }) => owns(target, top))) return [];
	hits.sort((a, b) => a.distance - b.distance);
	const nearest = hits[0];
	if (!nearest) return [];
	const crossing = hits.find((hit) => hit.axis !== nearest.axis);
	return crossing ? [nearest.target, crossing.target] : [nearest.target];
}
function someOwns(top) {
	for (const target of targets) if (owns(target, top)) return true;
	return false;
}
function listen(doc) {
	if (listening.has(doc)) return;
	listening.add(doc);
	const view = doc.defaultView ?? window;
	let frame = 0;
	let point;
	doc.addEventListener("pointerdown", (event) => {
		if (event.button !== 0 || !event.isPrimary || event.defaultPrevented || !targets.size) return;
		const top = event.target;
		const mouse = event.pointerType === "mouse";
		const hits = hitTest(event.clientX, event.clientY, !mouse, top);
		if (!hits.length || top && !hits.some((hit) => hit.el.contains(top)) && pressedScrollbar(event, top)) return;
		event.preventDefault();
		if (top && !hits.some((hit) => hit.el.contains(top))) swallowNextClick(doc, true);
		active = hits;
		activeTouch = event.pointerType === "touch";
		if (activeTouch) holdTouch(doc);
		for (const hit of hits) hit.start(event);
		updateCursor(doc);
	});
	doc.addEventListener("pointermove", (event) => {
		if (event.buttons || active.length || !targets.size) return;
		point = {
			x: event.clientX,
			y: event.clientY,
			coarse: event.pointerType !== "mouse"
		};
		frame ||= view.requestAnimationFrame(() => {
			frame = 0;
			if (!point || active.length) return;
			setHovered(hitTest(point.x, point.y, point.coarse, doc.elementFromPoint(point.x, point.y)));
			updateCursor(doc);
		});
	}, { passive: true });
	doc.documentElement.addEventListener("pointerleave", () => {
		point = void 0;
		setHovered([]);
		updateCursor(doc);
	});
}
function holdTouch(doc) {
	releaseTouch();
	const hold = (event) => event.preventDefault();
	const end = (event) => {
		if (!event.touches.length) releaseTouch();
	};
	releaseTouch = () => {
		doc.removeEventListener("touchmove", hold, true);
		doc.removeEventListener("touchend", end, true);
		doc.removeEventListener("touchcancel", end, true);
		releaseTouch = () => {};
	};
	doc.addEventListener("touchmove", hold, {
		capture: true,
		passive: false
	});
	doc.addEventListener("touchend", end, true);
	doc.addEventListener("touchcancel", end, true);
}
function setHovered(next) {
	for (const target of hovered) if (!next.includes(target)) target.hover(false);
	for (const target of next) if (!hovered.includes(target)) target.hover(true);
	hovered = next;
}
function updateCursor(doc) {
	const shown = active.length ? active : hovered;
	if (!shown.length || active.length && activeTouch) return setPageStyle(doc, "");
	setPageStyle(doc, `*,*::before,*::after{cursor:${shown.length > 1 ? "move" : shown[0].cursor()}!important;${active.length ? "user-select:none!important;-webkit-user-select:none!important}iframe{pointer-events:none!important" : ""}}`);
}
var sheets = /* @__PURE__ */ new WeakMap();
function setPageStyle(doc, css) {
	let sheet = sheets.get(doc);
	if (!sheet) {
		if (!css) return;
		sheet = {
			css: "",
			set: pageSheet(doc)
		};
		sheets.set(doc, sheet);
	}
	if (sheet.css === css) return;
	sheet.css = css;
	sheet.set(css);
}
function pageSheet(doc) {
	const View = doc.defaultView;
	try {
		const sheet = new View.CSSStyleSheet();
		doc.adoptedStyleSheets = [...doc.adoptedStyleSheets, sheet];
		return (css) => sheet.replaceSync(css);
	} catch {
		return (css) => writeStyle(doc, "ui-sdk-resizable", css);
	}
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/resizable/resizable-dom.js
var sizeProps = [
	"defaultSize",
	"minSize",
	"maxSize",
	"collapsible",
	"collapsedSize"
];
function resizableDom(context, group) {
	const { store, element } = context;
	let space = 0;
	function spaceOf() {
		const axis = group().vertical() ? "height" : "width";
		let total = 0;
		for (const { el } of elements(context, "panel")) total += el.getBoundingClientRect()[axis];
		return total;
	}
	function measure() {
		space = spaceOf();
		group().setSpace(space);
	}
	function readPanels() {
		const panels = elements(context, "panel");
		space = spaceOf();
		group().setPanels(panels.map((panel) => panel.key), panels.map((panel) => panel.props ?? {}), space);
		return panels;
	}
	function refresh() {
		if (!element("panel")) return;
		const { ids } = store.get();
		group().setPanels(ids, ids.map((id) => context.props("panel", id) ?? {}), space);
	}
	function reconcile() {
		const panels = readPanels();
		const handles = {};
		let before = -1;
		for (const { el, key } of elements(context, "handle")) {
			while (before + 1 < panels.length && isAfter(panels[before + 1].el, el)) before++;
			handles[key] = before;
		}
		group().setHandles(handles);
	}
	let scheduled = false;
	function schedule() {
		if (scheduled) return;
		scheduled = true;
		queueMicrotask(() => {
			scheduled = false;
			reconcile();
		});
	}
	function press(event, key, el, release) {
		const handle = group().handleIndex(key);
		if (handle === null) return;
		measure();
		if (!space || !group().startDrag(handle, key)) return release();
		const rtl = isRTL(element("root") ?? el);
		const vertical = group().vertical();
		const origin = vertical ? event.clientY : event.clientX;
		const stop = bindDrag(el, event, {
			cancelOnEscape: true,
			onMove: (sample) => {
				const moved = (vertical ? sample.y : sample.x) - origin;
				group().dragBy((rtl && !vertical ? -moved : moved) / space * 100, sample.event);
				refreshCursor(el.ownerDocument);
			},
			onEnd: (end, canceled) => {
				drags.delete(key);
				group().endDrag(end, canceled && end.type !== "pointercancel");
				release();
			}
		});
		drags.set(key, () => {
			stop();
			release();
		});
	}
	const drags = /* @__PURE__ */ new Map();
	function cursor(key, el) {
		const value = group().handleValue(key);
		const vertical = group().vertical();
		const both = vertical ? "ns-resize" : "ew-resize";
		if (!value) return both;
		const atMin = value.now <= value.min + 1e-6;
		if (atMin === value.now >= value.max - 1e-6) return both;
		if (vertical) return atMin ? "s-resize" : "n-resize";
		return atMin !== isRTL(el) ? "e-resize" : "w-resize";
	}
	const bindings = {
		bindRoot(el) {
			schedule();
			if (typeof ResizeObserver === "undefined") return;
			const view = el.ownerDocument.defaultView ?? window;
			let frame = 0;
			const observer = new ResizeObserver(() => {
				frame ||= view.requestAnimationFrame(() => {
					frame = 0;
					measure();
				});
			});
			observer.observe(el);
			return () => {
				observer.disconnect();
				view.cancelAnimationFrame(frame);
			};
		},
		bindPanel(part) {
			schedule();
			let sizes = part.props;
			const unwatch = onProps(part, () => {
				const next = part.props;
				if (sizeProps.every((name) => next[name] === sizes[name])) return;
				sizes = next;
				schedule();
			});
			return () => {
				unwatch();
				schedule();
			};
		},
		bindHandle(el, part) {
			const key = part.key;
			schedule();
			const target = {
				el,
				root: () => element("root"),
				axis: () => group().handleDisabled(key) || group().handleIndex(key) === null ? null : group().vertical() ? "y" : "x",
				cursor: () => cursor(key, el),
				start: (event) => press(event, key, el, () => releaseHandle(target)),
				hover: (hovered) => {
					if (hovered) store.set({ hovering: key });
					else if (store.get().hovering === key) store.set({ hovering: null });
				}
			};
			const unregister = registerHandle(target);
			let disabled = !!part.props.disabled;
			const unwatch = onProps(part, () => {
				const next = !!part.props.disabled;
				if (next !== disabled) {
					disabled = next;
					group().relock();
				}
				const stop = drags.get(key);
				if (!stop || !disabled) return;
				drags.delete(key);
				stop();
				group().endDrag();
			});
			return () => {
				unwatch();
				unregister();
				const stop = drags.get(key);
				drags.delete(key);
				if (stop && store.get().dragging === key) {
					stop();
					group().endDrag();
				}
				schedule();
			};
		}
	};
	const stopAll = () => {
		for (const stop of drags.values()) stop();
		drags.clear();
	};
	return {
		refresh,
		bindings,
		stopAll
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/resizable/resizable-layout.js
var epsilon = 1e-6;
var sameSize = (a, b) => Math.abs(a - b) < epsilon;
function sameLayout(a, b) {
	return a.length === b.length && a.every((size, index) => sameSize(size, b[index]));
}
var sum = (sizes) => sizes.reduce((total, size) => total + size, 0);
var isAbsolute = (size) => typeof size === "string" && /(px|rem)\s*$/.test(size);
function toPercent(size, space, remSize = 16) {
	if (size === void 0) return;
	const value = typeof size === "number" ? size : parseFloat(size);
	if (Number.isNaN(value)) return;
	if (!isAbsolute(size)) return value;
	if (space <= 0) return;
	return (size.trim().endsWith("rem") ? value * remSize : value) / space * 100;
}
var toCSS = (size) => isAbsolute(size) ? String(size).trim() : `${parseFloat(String(size))}%`;
function constraintsOf(sizes, space, remSize) {
	const min = clamp(toPercent(sizes.minSize, space, remSize) ?? 0, 0, 100);
	const max = clamp(toPercent(sizes.maxSize, space, remSize) ?? 100, min, 100);
	const initial = toPercent(sizes.defaultSize, space, remSize);
	return {
		min,
		max,
		collapsible: !!sizes.collapsible,
		collapsed: clamp(toPercent(sizes.collapsedSize, space, remSize) ?? 0, 0, min),
		initial: initial === void 0 ? void 0 : clamp(initial, 0, 100)
	};
}
var lowest = (panel) => panel.collapsible ? panel.collapsed : panel.min;
var isCollapsed = (panel, size) => panel.collapsible && size <= panel.collapsed + epsilon && panel.collapsed < panel.min;
function allowed(panel, size) {
	if (size >= panel.min - epsilon && size <= panel.max + epsilon) return true;
	return panel.collapsible && sameSize(size, panel.collapsed);
}
function settle(panel, target, current, threshold = .5) {
	if (target >= panel.min - epsilon) return clamp(target, panel.min, panel.max);
	if (!panel.collapsible) return panel.min;
	const span = panel.min - panel.collapsed;
	if (current <= panel.collapsed + epsilon) return target > panel.collapsed + span * (1 - threshold) + epsilon ? panel.min : panel.collapsed;
	return target < panel.collapsed + span * threshold - epsilon ? panel.collapsed : panel.min;
}
function resizeAt(layout, panels, handle, delta, threshold = .5, locked = []) {
	if (Math.abs(delta) < epsilon || handle < 0 || handle >= layout.length - 1) return layout;
	const forward = delta > 0;
	const pivot = forward ? handle : handle + 1;
	const shrinking = shrinkable(layout.length, handle, forward, locked);
	const start = layout[pivot];
	const room = panels[pivot].max - start;
	const capacity = sum(shrinking.map((index) => Math.max(0, layout[index] - lowest(panels[index]))));
	const asked = Math.min(Math.abs(delta), room, capacity);
	const wanted = settle(panels[pivot], start + asked, start, threshold) - start;
	if (wanted <= epsilon) return layout;
	const next = layout.slice();
	let given = 0;
	for (const index of shrinking) {
		const remaining = wanted - given;
		if (remaining <= epsilon) break;
		const size = layout[index];
		const panel = panels[index];
		let settled = Math.min(size, settle(panel, size - remaining, size, threshold));
		if (given + size - settled > room + epsilon) settled = Math.min(size, Math.max(panel.min, size - remaining));
		next[index] = settled;
		given += size - settled;
	}
	if (given <= epsilon || !allowed(panels[pivot], start + given)) return layout;
	next[pivot] = start + given;
	return next;
}
function shrinkable(count, handle, forward, locked) {
	const indices = [];
	if (forward) for (let index = handle + 1; index < count && (index === handle + 1 || !locked[index - 1]); index++) indices.push(index);
	else for (let index = handle; index >= 0 && (index === handle || !locked[index]); index--) indices.push(index);
	return indices;
}
var homeDelta = (layout, panels, handle) => lowest(panels[handle]) - layout[handle];
var endDelta = (layout, panels, handle) => panels[handle].max - layout[handle];
function handleBounds(layout, panels, handle, locked = []) {
	return {
		min: resizeAt(layout, panels, handle, homeDelta(layout, panels, handle), 1, locked)[handle],
		max: resizeAt(layout, panels, handle, endDelta(layout, panels, handle), 1, locked)[handle]
	};
}
function allHandleBounds(layout, panels, locked = []) {
	const handles = layout.slice(1).map((_, handle) => handle);
	if (!panels.every((panel, index) => !panel.collapsible && allowed(panel, layout[index]))) return handles.map((handle) => handleBounds(layout, panels, handle, locked));
	const spare = [];
	for (let index = layout.length - 1; index >= 0; index--) spare[index] = Math.max(0, layout[index] - panels[index].min) + (locked[index] ? 0 : spare[index + 1] ?? 0);
	return handles.map((handle) => {
		const size = layout[handle];
		const shrink = Math.min(size - panels[handle].min, panels[handle + 1].max - layout[handle + 1]);
		const grow = Math.min(panels[handle].max - size, spare[handle + 1]);
		return {
			min: size - Math.max(0, shrink),
			max: size + Math.max(0, grow)
		};
	});
}
function fitLayout(layout, panels) {
	const total = sum(layout);
	const scale = total > epsilon && !sameSize(total, 100) ? 100 / total : 1;
	const next = layout.map((size, index) => settle(panels[index], size * scale, size * scale));
	let left = 100 - sum(next);
	for (let index = 0; index < next.length && Math.abs(left) > epsilon; index++) {
		const panel = panels[index];
		if (isCollapsed(panel, next[index])) continue;
		const change = left > 0 ? Math.min(left, panel.max - next[index]) : Math.max(left, panel.min - next[index]);
		next[index] += change;
		left -= change;
	}
	if (Math.abs(left) > epsilon && next.length) next[next.length - 1] += left;
	return next;
}
function initialLayout(panels) {
	const given = panels.filter((panel) => panel.initial !== void 0);
	const left = Math.max(0, 100 - sum(given.map((panel) => panel.initial)));
	const share = panels.length > given.length ? left / (panels.length - given.length) : 0;
	return fitLayout(panels.map((panel) => panel.initial ?? share), panels);
}
function carryLayout(previous, ids, panels) {
	const kept = new Map(previous.ids.map((id, index) => [id, previous.layout[index]]));
	if (!ids.some((id) => kept.has(id))) return initialLayout(panels);
	const fresh = ids.map((id, index) => kept.has(id) ? void 0 : panels[index].initial ?? 100 / ids.length);
	const keptTotal = sum(ids.map((id) => kept.get(id) ?? 0));
	const room = Math.max(0, 100 - sum(fresh.map((size) => size ?? 0)));
	return fitLayout(ids.map((id, index) => fresh[index] ?? (kept.get(id) ?? 0) / (keptTotal || 1) * room), panels);
}
function resizePanel(layout, panels, index, target, threshold = .5, locked = []) {
	const delta = target - layout[index];
	const candidates = [];
	if (index < layout.length - 1 && !locked[index]) candidates.push(resizeAt(layout, panels, index, delta, threshold, locked));
	if (index > 0 && !locked[index - 1]) candidates.push(resizeAt(layout, panels, index - 1, -delta, threshold, locked));
	let best = layout;
	for (const candidate of candidates) if (Math.abs(candidate[index] - target) < Math.abs(best[index] - target) - epsilon) best = candidate;
	return best;
}
function toggleTarget(panels, handle) {
	if (panels[handle]?.collapsible) return handle;
	if (panels[handle + 1]?.collapsible) return handle + 1;
	return null;
}
function keyDelta(key, { vertical, rtl, step, largeStep, shiftKey }) {
	const size = shiftKey ? largeStep : step;
	const [back, forward] = vertical ? ["ArrowUp", "ArrowDown"] : rtl ? ["ArrowRight", "ArrowLeft"] : ["ArrowLeft", "ArrowRight"];
	if (key === forward) return size;
	if (key === back) return -size;
	return null;
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/resizable/resizable-storage.js
var storageKey = (autoSaveId) => `ui-sdk-resizable:${autoSaveId}`;
function defaultStorage() {
	try {
		return typeof localStorage === "undefined" ? void 0 : localStorage;
	} catch {
		return;
	}
}
function entries(storage, key) {
	try {
		const saved = JSON.parse(storage.getItem(key) ?? "{}");
		return saved && typeof saved === "object" ? saved : {};
	} catch {
		return {};
	}
}
function loadLayout(autoSaveId, ids, storage = defaultStorage()) {
	if (!storage) return;
	const layout = entries(storage, storageKey(autoSaveId))[ids.join(",")];
	return Array.isArray(layout) && layout.length === ids.length && layout.every((size) => typeof size === "number" && Number.isFinite(size)) ? layout : void 0;
}
function saveLayout(autoSaveId, ids, layout, storage = defaultStorage()) {
	if (!storage) return;
	const key = storageKey(autoSaveId);
	const saved = entries(storage, key);
	saved[ids.join(",")] = layout.map((size) => Math.round(size * 1e3) / 1e3);
	try {
		storage.setItem(key, JSON.stringify(saved));
	} catch {}
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/resizable/resizable-api.js
function settings(options) {
	return {
		orientation: orientationOf(options.orientation, "horizontal"),
		disabled: !!options.disabled,
		step: options.step ?? 1,
		largeStep: options.largeStep ?? 10
	};
}
var sameRecord = (a, b) => {
	const keys = Object.keys(a);
	return keys.length === Object.keys(b).length && keys.every((key) => a[key] === b[key]);
};
var sameConstraints = (a, b) => a.length === b.length && a.every((panel, index) => {
	const other = b[index];
	return sameSize(panel.min, other.min) && sameSize(panel.max, other.max) && sameSize(panel.collapsed, other.collapsed) && panel.collapsible === other.collapsible && panel.initial === other.initial;
});
var remSize = () => typeof document === "undefined" ? 16 : parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
function shownValues(state, locked) {
	const { layout, ids, constraints, handles } = state;
	const sizes = {};
	const handleValues = {};
	ids.forEach((id, index) => sizes[id] = layout[index]);
	const bounds = layout.length === constraints.length ? allHandleBounds(layout, constraints, locked) : [];
	for (const [key, index] of Object.entries(handles)) {
		const range = bounds[index];
		if (!range) continue;
		const before = state.handleValues[key];
		const value = {
			panel: ids[index],
			now: layout[index],
			...range,
			disabled: !!locked[index]
		};
		handleValues[key] = before && sameHandleValue(before, value) ? before : value;
	}
	return {
		sizes,
		handleValues
	};
}
var shownKeys = [
	"layout",
	"ids",
	"constraints",
	"handles",
	"hovering",
	"dragging"
];
var sameHandleValue = (a, b) => a.panel === b.panel && sameSize(a.now, b.now) && sameSize(a.min, b.min) && sameSize(a.max, b.max) && a.disabled === b.disabled;
function resizableApiBody(context) {
	const { store, options } = context;
	const change = createChange(context);
	const commit = createCommit(context);
	let space = 0;
	let sizes = [];
	let drag;
	let keys;
	const expanded = /* @__PURE__ */ new Map();
	let requested;
	const dom = resizableDom(context, () => api.internal);
	const refresh = dom.refresh;
	const current = () => requested ?? store.get().layout;
	const isDisabled = () => store.get().disabled || store.get().formDisabled;
	const handleDisabled = (key) => isDisabled() || !!context.props("handle", key)?.disabled;
	function locked() {
		const result = [];
		for (const [key, index] of Object.entries(store.get().handles)) if (context.props("handle", key)?.disabled) result[index] = true;
		return result;
	}
	const vertical = () => store.get().orientation === "vertical";
	const indexOf = (panel) => typeof panel === "number" ? panel : store.get().ids.indexOf(panel);
	function remember(previous, next) {
		const { ids, constraints } = store.get();
		next.forEach((size, index) => {
			const panel = constraints[index];
			if (!panel || !isCollapsed(panel, size) || isCollapsed(panel, previous[index])) return;
			const before = drag && !isCollapsed(panel, drag.base[index]) ? drag.base[index] : previous[index];
			expanded.set(ids[index], before);
		});
	}
	function request(next, reason, event) {
		const previous = current();
		if (sameLayout(next, previous)) return false;
		stopWaiting?.();
		const before = requested;
		requested = next;
		if (!change("layout", next, {
			reason,
			event
		})) {
			requested = before;
			return false;
		}
		remember(previous, next);
		return true;
	}
	function complete(start, reason, event) {
		const layout = current();
		const asked = requested;
		requested = void 0;
		if (options().layout === void 0) return finish(start, layout, reason, event);
		const applied2 = store.get().layout;
		if (!asked || sameLayout(applied2, asked)) return finish(start, applied2, reason, event);
		waitForOwner(() => finish(start, store.get().layout, reason, event));
	}
	let stopWaiting;
	function waitForOwner(done) {
		stopWaiting?.();
		const before = store.get().layout;
		const answer = () => {
			stopWaiting?.();
			done();
		};
		const unsubscribe = store.subscribe(() => {
			if (store.get().layout !== before) answer();
		});
		const timer = setTimeout(answer, 100);
		stopWaiting = () => {
			unsubscribe();
			clearTimeout(timer);
			stopWaiting = void 0;
		};
	}
	function finish(start, layout, reason, event) {
		if (sameLayout(start, layout)) return;
		const { autoSaveId, storage } = options();
		if (autoSaveId !== void 0) saveLayout(autoSaveId, store.get().ids, layout, storage);
		commit("layout", layout.slice(), {
			reason,
			event
		});
	}
	function commitNow(next, reason, event) {
		const start = current();
		if (!request(next, reason, event)) return false;
		complete(start, reason, event);
		return true;
	}
	function startLayout(ids, constraints) {
		const { layout, defaultLayout, autoSaveId, storage } = options();
		const previous = store.get();
		if (layout?.length === ids.length) return layout;
		const saved = autoSaveId === void 0 ? void 0 : loadLayout(autoSaveId, ids, storage);
		if (saved) return fitLayout(saved, constraints);
		if (previous.ids.length) return carryLayout(previous, ids, constraints);
		if (defaultLayout?.length === ids.length) return fitLayout(defaultLayout, constraints);
		return initialLayout(constraints);
	}
	function setPanels(ids, panelSizes, measured = space) {
		sizes = panelSizes;
		if (measured > 0) space = measured;
		const rem = remSize();
		const constraints = panelSizes.map((panel) => constraintsOf(panel, space, rem));
		const state = store.get();
		const idsChanged = ids.length !== state.ids.length || ids.some((id, index) => id !== state.ids[index]);
		if (!idsChanged && sameConstraints(constraints, state.constraints)) return;
		if (!idsChanged) {
			store.set({ constraints });
			if (drag) return;
			request(fitLayout(current(), constraints), "resize");
			requested = void 0;
			return;
		}
		const layout = idsChanged ? startLayout(ids, constraints) : fitLayout(state.layout, constraints);
		requested = void 0;
		store.set({
			ids,
			constraints,
			layout
		});
	}
	function setSpace(next) {
		if (sameSize(next, space) || next <= 0) return;
		space = next;
		if (!sizes.some((panel) => isAbsolute(panel.minSize) || isAbsolute(panel.maxSize) || isAbsolute(panel.collapsedSize))) return;
		const rem = remSize();
		const constraints = sizes.map((panel) => constraintsOf(panel, space, rem));
		store.set({ constraints });
		if (!drag) request(fitLayout(current(), constraints), "resize");
	}
	const handleIndex = (key) => {
		const index = store.get().handles[key];
		return index === void 0 || index < 0 || index >= store.get().ids.length - 1 ? null : index;
	};
	function collapsePanel(index, reason, event, handles = []) {
		const { constraints } = store.get();
		const layout = current();
		const panel = constraints[index];
		if (!panel?.collapsible || isCollapsed(panel, layout[index])) return false;
		const next = resizePanel(layout, constraints, index, panel.collapsed, 1, handles);
		return isCollapsed(panel, next[index]) && commitNow(next, reason, event);
	}
	function expandPanel(index, reason, event, handles = []) {
		const { constraints, ids } = store.get();
		const layout = current();
		const panel = constraints[index];
		if (!panel || !isCollapsed(panel, layout[index])) return false;
		const next = resizePanel(layout, constraints, index, Math.max(panel.min, expanded.get(ids[index]) ?? panel.initial ?? panel.min), 1, handles);
		return !isCollapsed(panel, next[index]) && commitNow(next, reason, event);
	}
	function toggle(handle, event) {
		const target = toggleTarget(store.get().constraints, handle);
		if (target === null) return;
		const panel = store.get().constraints[target];
		if (isCollapsed(panel, current()[target])) expandPanel(target, "collapse", event, locked());
		else collapsePanel(target, "collapse", event, locked());
	}
	deriveState(context, ["layout"], ({ controlledLayout, layout, ids }) => controlledLayout && controlledLayout.length === ids.length && !sameLayout(controlledLayout, layout) ? { layout: controlledLayout } : void 0);
	let applied;
	store.subscribe(() => {
		const { controlledLayout, layout } = store.get();
		if (!controlledLayout || layout !== controlledLayout || applied === controlledLayout) return;
		applied = controlledLayout;
		requested = void 0;
	});
	let shown;
	deriveState(context, ["sizes", "handleValues"], (state) => {
		const from = shown?.from;
		if (!from || !shownKeys.every((key) => state[key] === from[key])) shown = {
			from: state,
			values: shownValues(state, locked())
		};
		return shown.values;
	});
	const api = {
		getLayout: () => current().slice(),
		setLayout(layout, { reason = "imperative", event } = {}) {
			refresh();
			const { constraints } = store.get();
			if (layout.length !== constraints.length) return false;
			return commitNow(fitLayout(layout, constraints), reason, event);
		},
		collapse: (panel, { reason = "imperative", event } = {}) => collapsePanel(indexOf(panel), reason, event),
		expand: (panel, { reason = "imperative", event } = {}) => expandPanel(indexOf(panel), reason, event),
		resize(panel, size, { reason = "imperative", event } = {}) {
			refresh();
			const index = indexOf(panel);
			const target = toPercent(size, space, remSize());
			if (index < 0 || index >= current().length || target === void 0) return false;
			return commitNow(resizePanel(current(), store.get().constraints, index, target), reason, event);
		},
		isCollapsed(panel) {
			const index = indexOf(panel);
			const constraints = store.get().constraints[index];
			return !!constraints && isCollapsed(constraints, current()[index]);
		},
		internal: {
			setPanels,
			setSpace,
			setHandles(handles) {
				if (!sameRecord(handles, store.get().handles)) store.set({ handles });
			},
			relock: () => store.set({ handles: { ...store.get().handles } }),
			handleIndex,
			handleDisabled,
			vertical,
			startDrag(handle, key) {
				if (isDisabled() || drag) return false;
				refresh();
				drag = {
					handle,
					key,
					base: current().slice()
				};
				store.set({ dragging: key });
				return true;
			},
			dragBy(delta, event) {
				if (!drag) return;
				request(resizeAt(drag.base, store.get().constraints, drag.handle, delta, .5, locked()), "drag", event);
			},
			endDrag(event, restore = false) {
				const ended = drag;
				if (!ended) return;
				drag = void 0;
				store.set({ dragging: null });
				request(fitLayout(restore ? ended.base : current(), store.get().constraints), "drag", event);
				complete(ended.base, "drag", event);
			},
			keydown(event, key, el) {
				const handle = handleIndex(key);
				if (handle === null || handleDisabled(key)) return;
				if (event.altKey || event.ctrlKey || event.metaKey) return;
				if (event.key === "Enter") {
					event.preventDefault();
					refresh();
					return toggle(handle, event);
				}
				const { constraints, step, largeStep } = store.get();
				const layout = current();
				const delta = event.key === "Home" ? homeDelta(layout, constraints, handle) : event.key === "End" ? endDelta(layout, constraints, handle) : keyDelta(event.key, {
					vertical: vertical(),
					rtl: isRTL(el),
					step,
					largeStep,
					shiftKey: event.shiftKey
				});
				if (delta === null) return;
				event.preventDefault();
				if (!keys) refresh();
				keys ??= { start: current().slice() };
				keys.event = event;
				request(resizeAt(current(), store.get().constraints, handle, delta, 1, locked()), "step-key", event);
			},
			commitKeys(event) {
				if (!keys) return;
				const { start, event: last } = keys;
				keys = void 0;
				complete(start, "step-key", event ?? last);
			},
			toggle(key, event) {
				const handle = handleIndex(key);
				if (handle === null || handleDisabled(key)) return;
				refresh();
				toggle(handle, event);
			},
			handleValue: (key) => store.get().handleValues[key] ?? null,
			...dom.bindings
		}
	};
	store.subscribe(() => {
		if (!drag || !isDisabled()) return;
		dom.stopAll();
		api.internal.endDrag();
	});
	context.onDestroy(() => {
		dom.stopAll();
		stopWaiting?.();
	});
	return api;
}
var resizableApi = resizableApiBody;
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/resizable/resizable.js
function createResizableController() {
	return createController();
}
var layoutAttribute = (attribute) => attribute?.split(",").map(Number);
function sizeAttribute(attribute) {
	if (attribute === null) return;
	return /^\s*-?[\d.]+\s*$/.test(attribute) ? Number(attribute) : attribute;
}
var orientationAttrs = (state) => ({ "data-orientation": state.orientation });
function panelIndex(state, key) {
	const index = state.ids.indexOf(key);
	return index === -1 || index >= state.layout.length ? null : index;
}
function panelStyle(props) {
	const sized = props.defaultSize !== void 0;
	const basis = sized ? toCSS(props.defaultSize) : "0px";
	return css({
		flex: `${sized ? 0 : 1} 1 var(--resizable-panel-size, ${basis})`,
		"min-width": 0,
		"min-height": 0
	});
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/resizable.js
var parts = createParts(/* @__PURE__ */ definePrimitive({
	name: "resizable",
	options: {
		layout: layoutAttribute,
		defaultLayout: layoutAttribute,
		onLayoutChange: "callback",
		onLayoutCommit: "callback",
		orientation: "string",
		disabled: "boolean",
		step: "number",
		largeStep: "number",
		autoSaveId: "string",
		storage: "value",
		controller: "value"
	},
	state: (options) => ({
		...settings(options),
		formDisabled: false,
		layout: [],
		controlledLayout: options.layout,
		ids: [],
		constraints: [],
		handles: {},
		hovering: null,
		dragging: null,
		sizes: {},
		handleValues: {}
	}),
	live: [
		"layout",
		"controlledLayout",
		"ids",
		"constraints",
		"handles",
		"hovering",
		"sizes",
		"handleValues"
	],
	sync: (options) => ({
		...settings(options),
		controlledLayout: options.layout
	}),
	controlled: ["layout"],
	commits: ["layout"],
	api: resizableApi,
	slots: (slot) => ({
		root: slot({
			state: (state) => ({
				orientation: state.orientation,
				disabled: isDisabled(state),
				dragging: state.dragging !== null,
				layout: state.layout
			}),
			attrs: (state) => ({
				...orientationAttrs(state),
				"data-disabled": isDisabled(state) ? "" : void 0,
				"data-dragging": state.dragging !== null ? "" : void 0,
				style: css({
					display: "flex",
					"flex-direction": state.orientation === "vertical" ? "column" : "row"
				})
			}),
			bind(el, { api, store }) {
				const cleanups = [watchFormDisabled(el, store), api.internal.bindRoot(el)];
				return () => cleanups.forEach((cleanup) => cleanup?.());
			}
		}),
		panel: slot({
			props: {
				id: "id",
				defaultSize: sizeAttribute,
				minSize: sizeAttribute,
				maxSize: sizeAttribute,
				collapsible: "boolean",
				collapsedSize: sizeAttribute
			},
			selects: selects({
				layout: [],
				controlledLayout: [],
				sizes: ({ key }) => [key],
				handleValues: [],
				hovering: [],
				dragging: []
			}),
			state: (state, { key, props }) => {
				const index = panelIndex(state, key);
				const size = index === null ? 0 : state.sizes[key];
				const constraints = index === null ? void 0 : state.constraints[index];
				return {
					orientation: state.orientation,
					size,
					collapsed: !!constraints && isCollapsed(constraints, size),
					collapsible: !!props.collapsible
				};
			},
			attrs: (state, { key, props }) => ({
				id: key,
				...orientationAttrs(state),
				style: panelStyle(props)
			}),
			live: live((state, { key }) => {
				const index = panelIndex(state, key);
				if (index === null) return {};
				const size = state.sizes[key];
				const constraints = state.constraints[index];
				const collapsed = !!constraints && isCollapsed(constraints, size);
				return {
					style: css({ "--resizable-panel-size": `${size}%` }),
					"data-collapsed": collapsed ? "" : void 0,
					inert: collapsed && sameSize(size, 0) ? "" : void 0
				};
			}),
			bind: (_, part) => part.api.internal.bindPanel(part)
		}),
		handle: slot({
			role: "separator",
			focus: "tab-stop",
			keys: (state) => [
				...state.orientation === "vertical" ? [
					"ArrowUp",
					"ArrowDown",
					"shift+ArrowUp",
					"shift+ArrowDown"
				] : [
					"ArrowLeft",
					"ArrowRight",
					"shift+ArrowLeft",
					"shift+ArrowRight"
				],
				"Home",
				"End",
				"Enter"
			],
			props: {
				disabled: "boolean",
				id: "id"
			},
			selects: selects({
				layout: [],
				controlledLayout: [],
				sizes: [],
				handleValues: ({ key }) => [key],
				hovering: ({ key }) => [key],
				dragging: ({ key }) => [key]
			}),
			state: (state, { key, props }) => ({
				orientation: state.orientation,
				disabled: isDisabled(state) || !!props.disabled,
				dragging: state.dragging === key,
				hovering: state.hovering === key
			}),
			attrs: (state, { key, props }) => {
				const disabled = isDisabled(state) || !!props.disabled;
				return {
					"aria-disabled": disabled ? "true" : void 0,
					"aria-orientation": state.orientation === "horizontal" ? "vertical" : "horizontal",
					...orientationAttrs(state),
					"data-disabled": disabled ? "" : void 0,
					"data-dragging": state.dragging === key ? "" : void 0,
					style: css({
						flex: "none",
						"touch-action": "none",
						"user-select": "none"
					})
				};
			},
			live: live((state, { key }) => {
				const value = state.handleValues[key];
				return {
					tabindex: !!value && !value.disabled && !isDisabled(state) ? "0" : void 0,
					"aria-controls": value?.panel,
					"aria-valuenow": value ? String(Math.round(value.now)) : void 0,
					"aria-valuemin": value ? String(Math.round(value.min)) : void 0,
					"aria-valuemax": value ? String(Math.round(value.max)) : void 0,
					"data-hovering": state.hovering === key ? "" : void 0
				};
			}),
			on: {
				keydown: (event, { api, el, key }) => el && api.internal.keydown(event, key, el),
				keyup: (event, { api }) => api.internal.commitKeys(event),
				focusout: (_, { api }) => api.internal.commitKeys(),
				dblclick: (event, { api, key }) => api.internal.toggle(key, event)
			},
			bind: (el, part) => part.api.internal.bindHandle(el, part)
		})
	}),
	agent: { actions: [
		"setLayout",
		"collapse",
		"expand"
	] }
}), {
	root: "div",
	panel: "div",
	handle: "div"
});
var Resizable = parts.Root;
var ResizablePanel = parts.Panel;
var ResizableHandle = parts.Handle;
//#endregion
//#region src/components/liquid-glass/glass-resizable-panels.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-resizable-panels.tsx";
var read = (key, count) => {
	try {
		const kept = JSON.parse(localStorage.getItem(key) ?? "null");
		return Array.isArray(kept) && kept.length === count && kept.every(Number.isFinite) ? kept : null;
	} catch {
		return null;
	}
};
var keep = (key, layout) => {
	try {
		localStorage.setItem(key, JSON.stringify(layout.map((size) => Math.round(size * 1e3) / 1e3)));
	} catch {}
};
/**
* Run by the browser as it reads the page, before the panels: they have their sizes from the first paint.
* (In a style sheet, so that React finds the elements as the server wrote them.)
*/
var WAS = `try{var k=document.currentScript.parentNode.dataset.glassPanels,s=document.createElement('style');s.textContent=JSON.parse(localStorage.getItem(k)).map(function(v,i){return '[data-glass-panels='+CSS.escape(k)+']>:nth-child('+(i+1)+' of [data-glass-resizable]){--resizable-panel-size:'+(+v)+'%}'}).join('');document.head.append(s)}catch(e){}`;
/** (Not `data-glass-panel`: that is GlassPanel's, and one of yours in here would take itself for nested.) */
var panelsOf = (root) => [...root.children].filter((el) => el instanceof HTMLElement && el.hasAttribute("data-glass-resizable"));
/** What each panel says of its size (%), and for those that say nothing `undefined`. */
var beginnings = (panels, upright) => {
	const room = panels.reduce((sum, el) => sum + (upright ? el.offsetHeight : el.offsetWidth), 0) || 1;
	return panels.map((el) => {
		const size = el.dataset.glassResizable;
		const px = size.endsWith("rem") ? parseFloat(size) * parseFloat(getComputedStyle(document.documentElement).fontSize) : size.endsWith("px") ? parseFloat(size) : null;
		return size === "" ? void 0 : px === null ? parseFloat(size) : px / room * 100;
	});
};
/** In a dialog that is still growing UI SDK reads the panels too small, and "240px" would come out as 260. */
var misread = (root, panels) => Math.abs(root.getBoundingClientRect().width / root.offsetWidth - 1) > .002 && panels.some((el) => /(px|rem)$/.test(el.dataset.glassResizable));
/** All of them as they began: those that say nothing share what the others leave. */
var wholeOf = (sizes) => {
	const share = Math.max(0, 100 - sizes.reduce((sum, size) => sum + (size ?? 0), 0)) / Math.max(1, sizes.filter((size) => size === void 0).length);
	return sizes.map((size) => size ?? share);
};
function GlassResizablePanels({ children, storageKey, className = "", controller, onLayoutChange, onLayoutCommit, onDoubleClickCapture, ref, ...rest }) {
	const { layout, defaultLayout, orientation } = rest;
	const upright = orientation === "vertical";
	const root = (0, import_react.useRef)(null);
	(0, import_react.useImperativeHandle)(ref, () => root.current, []);
	const [own] = (0, import_react.useState)(createResizableController);
	const control = controller ?? own;
	const written = useWritten();
	const remembers = layout === void 0 ? storageKey : void 0;
	const gliding = (0, import_react.useRef)(0);
	const glide = () => {
		const el = root.current;
		el.dataset.glassGliding = "";
		clearTimeout(gliding.current);
		gliding.current = window.setTimeout(() => delete el.dataset.glassGliding, 300);
		followGlass(el);
	};
	(0, import_react.useEffect)(() => () => clearTimeout(gliding.current), []);
	const restoring = (0, import_react.useRef)(false);
	const used = (0, import_react.useRef)(remembers);
	(0, import_react.useLayoutEffect)(() => {
		let there = true;
		const another = used.current !== remembers;
		used.current = remembers;
		if (remembers === void 0 && another) return;
		queueMicrotask(() => {
			if (!there || !root.current) return;
			const kept = remembers === void 0 ? null : read(remembers, control.getLayout().length);
			const panels = panelsOf(root.current);
			const next = kept ?? (layout ? null : another || !defaultLayout && misread(root.current, panels) ? defaultLayout ?? wholeOf(beginnings(panels, upright)) : null);
			if (!next) return;
			restoring.current = true;
			control.setLayout(next);
			restoring.current = false;
		});
		return () => {
			there = false;
		};
	}, [remembers]);
	const putBack = (event) => {
		onDoubleClickCapture?.(event);
		const handle = event.target.closest("[role=separator]");
		if (event.defaultPrevented || !root.current || handle?.parentElement !== root.current || handle.hasAttribute("data-disabled")) return;
		event.preventDefault();
		const panels = panelsOf(root.current);
		const i = panels.filter((el) => el.compareDocumentPosition(handle) & Node.DOCUMENT_POSITION_FOLLOWING).length - 1;
		const now = control.getLayout();
		if (i < 0 || i + 1 >= now.length) return;
		const began = defaultLayout ?? beginnings(panels, upright);
		const both = now[i] + now[i + 1];
		const first = began[i] ?? (began[i + 1] === void 0 ? both / 2 : both - began[i + 1]);
		glide();
		control.setLayout(now.map((size, at) => at === i ? first : at === i + 1 ? both - first : size));
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Resizable, {
		ref: root,
		"data-glass-panels": remembers ?? "",
		controller: control,
		onLayoutChange: (next, details) => {
			if (restoring.current) return;
			const snaps = () => panelsOf(root.current).some((el, i) => el.hasAttribute("data-collapsed") !== control.isCollapsed(i));
			if (root.current && details.reason !== "resize") {
				if (details.reason !== "drag" || snaps()) glide();
				else followGlass(root.current);
			}
			onLayoutChange?.(next, details);
		},
		onLayoutCommit: (next, details) => {
			if (restoring.current) return;
			if (remembers !== void 0) keep(remembers, next);
			onLayoutCommit?.(next, details);
		},
		onDoubleClickCapture: putBack,
		className: `${fills(className)} ${ownHeight(className) ? "" : "h-full"} ${upright ? "[container-type:size]" : "[container-type:inline-size]"} ${className}`,
		...rest,
		children: [written && remembers !== void 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("script", { dangerouslySetInnerHTML: { __html: WAS } }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 190,
			columnNumber: 9
		}, this), children]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 165,
		columnNumber: 5
	}, this);
}
/** One of the panels: a plain box, cut to its size. It has `data-collapsed` while it is shut. */
function GlassResizablePanel({ children, className = "", defaultSize, minSize, collapsedSize = 0, ...rest }) {
	const goes = rest.collapsible && parseFloat(`${collapsedSize}`) === 0;
	const least = typeof minSize === "number" || /%$/.test(minSize ?? "") ? parseFloat(`${minSize}`) : null;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ResizablePanel, {
		"data-glass-resizable": defaultSize ?? "",
		defaultSize,
		minSize,
		collapsedSize,
		className: "overflow-clip motion-safe:[[data-glass-gliding]>&]:transition-[flex-basis] motion-safe:[[data-glass-gliding]>&]:duration-[250ms] motion-safe:[[data-glass-gliding]>&]:ease-[cubic-bezier(0.2,0.8,0.2,1)]",
		...rest,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			className: `size-full ${goes ? "transition-opacity duration-150 [[data-collapsed]>&]:opacity-0 [[data-orientation=horizontal]>&]:min-w-(--glass-panel-least-x) [[data-orientation=vertical]>&]:min-h-(--glass-panel-least-y)" : ""} ${className}`,
			style: goes && minSize !== void 0 ? {
				"--glass-panel-least-x": least === null ? minSize : `${least}cqi`,
				"--glass-panel-least-y": least === null ? minSize : `${least}cqb`
			} : void 0,
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 211,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 203,
		columnNumber: 5
	}, this);
}
/**
* 5 × 36 px, and 8 × 42 on the kit's spring under the pointer. Beside a panel that is shut it stands
* inside the edge, not half out of it. It is glass in a colour of its own: it is seen on any panel, and
* takes no picture of the page while it moves over it.
*/
var GRABBER = "pointer-events-none absolute! top-1/2 left-1/2 rounded-full bg-[#8e8e93] [--long:36px] [--thick:5px] group-data-disabled/handle:hidden group-data-dragging/handle:[--long:42px] group-data-dragging/handle:[--thick:8px] group-data-hovering/handle:[--long:42px] group-data-hovering/handle:[--thick:8px] group-data-[orientation=horizontal]/handle:h-(--long) group-data-[orientation=horizontal]/handle:w-(--thick) group-data-[orientation=vertical]/handle:h-(--thick) group-data-[orientation=vertical]/handle:w-(--long) [translate:calc(-50%+var(--in,0px)*var(--across,0))_calc(-50%+var(--in,0px)*var(--down,0))] group-data-[orientation=horizontal]/handle:[--across:1] group-data-[orientation=horizontal]/handle:rtl:[--across:-1] group-data-[orientation=vertical]/handle:[--down:1] [[inert]+*>&]:[--in:6px] [*:has(+[inert])>&]:[--in:-6px] group-focus-visible/handle:outline-2 group-focus-visible/handle:outline-offset-2 group-focus-visible/handle:outline-[#3291FF] [transition:width_.15s_cubic-bezier(0.23,1,0.32,1),height_.15s_cubic-bezier(0.23,1,0.32,1),translate_.25s_cubic-bezier(0.2,0.8,0.2,1)] group-data-dragging/handle:[transition:width_.6s_var(--spring),height_.6s_var(--spring),translate_.25s_cubic-bezier(0.2,0.8,0.2,1)] group-data-hovering/handle:[transition:width_.6s_var(--spring),height_.6s_var(--spring),translate_.25s_cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:[transition:none]!";
/** The line between two panels. Its reach (10 px for a mouse, 24 for a finger) is UI SDK's, and here also what a double press takes. */
function GlassResizableHandle({ label = "Resize", grabber = true, className = "", onPointerDown, ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ResizableHandle, {
		"aria-label": label,
		"data-drawer-no-drag": "",
		"data-carousel-no-drag": "",
		onPointerDown: (event) => {
			onPointerDown?.(event);
			getGlassEngine()?.dim(event.pointerId);
		},
		className: `group/handle relative z-1 after:absolute after:inset-0 after:-z-1 after:bg-current/15 after:transition-[opacity,background-color] after:duration-150 before:absolute data-dragging:after:bg-current/30 data-hovering:after:bg-current/30 has-[+[inert]]:after:opacity-0 [[inert]+&]:after:opacity-0 data-[orientation=horizontal]:w-px data-[orientation=horizontal]:before:-inset-x-[4.5px] data-[orientation=horizontal]:before:inset-y-0 data-[orientation=vertical]:h-px data-[orientation=vertical]:before:inset-x-0 data-[orientation=vertical]:before:-inset-y-[4.5px] pointer-coarse:data-[orientation=horizontal]:before:-inset-x-[11.5px] pointer-coarse:data-[orientation=vertical]:before:-inset-y-[11.5px] ${grabber ? "outline-none" : FOCUS} ${className}`,
		...rest,
		children: grabber && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"data-glass-host": "",
			onTransitionRun: (event) => followGlass(event.currentTarget),
			className: GRABBER,
			style: { "--spring": "linear(0,0.094,0.303,0.54,0.752,0.914,1.02,1.076,1.094,1.089,1.07,1.048,1.027,1.011,1,0.993,0.991,0.991,0.993,0.995,1)" },
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
				material: "tinted",
				swell: false
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 248,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 247,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 232,
		columnNumber: 5
	}, this);
}
//#endregion
export { createResizableController as i, GlassResizablePanel as n, GlassResizablePanels as r, GlassResizableHandle as t };
