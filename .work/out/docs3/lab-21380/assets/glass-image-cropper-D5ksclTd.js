import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { C as rubberBand, E as surfaceColorOf, S as rgbCss, T as stepSpring, _ as getGlassEngine, d as PULL, h as clamp, p as SPRINGS } from "./engine-BkCMjP0V.js";
import { A as subscribe, U as createController, V as deriveFromOptions, n as createParts, y as definePrimitive } from "./use-primitive-DejIAsVb.js";
import { r as live } from "./live-DZF8lU4H.js";
import { n as createChange, r as createCommit } from "./input-source-DasRPhVJ.js";
import { n as createDragSession } from "./pointer-YFuS2H-L.js";
import { t as clamp$1 } from "./steps-DfgwMQZX.js";
import { At as upTo, g as Glyph } from "./glass-parts-DyUxHPok.js";
import { a as GlassStyles } from "./glass-layer-Cyo_Ij7I.js";
import { t as css } from "./inline-style-D5z9WZdd.js";
import { n as GlassButtonGroup, r as GlassButtonGroupItem } from "./glass-button-group-BhVl92CJ.js";
import { n as GlassTooltipContent, o as TooltipTrigger, s as createTooltipController, t as GlassTooltip } from "./glass-tooltip-C-xyy9L5.js";
import { t as GlassEmptyState } from "./glass-empty-state-B4CdT5wv.js";
import { o as useFileUrl } from "./glass-file-CnOHCeKk.js";
import { n as GlassSpinner } from "./glass-spinner-CrhSBxxL.js";
import { t as RangeSlider } from "./RangeSlider-BmpX-nUk.js";
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/direct-manipulation/resize.js
var resizeCursors = {
	n: "ns-resize",
	s: "ns-resize",
	e: "ew-resize",
	w: "ew-resize",
	ne: "nesw-resize",
	sw: "nesw-resize",
	nw: "nwse-resize",
	se: "nwse-resize",
	move: "move"
};
function resizeBox(from, handle, dx, dy, limits = {}) {
	const area = limits.bounds;
	const left = area?.left ?? -Infinity;
	const top = area?.top ?? -Infinity;
	const right = area?.right ?? Infinity;
	const bottom = area?.bottom ?? Infinity;
	if (handle === "move") return {
		...from,
		x: clamp$1(from.x + dx, left, Math.max(left, right - from.width)),
		y: clamp$1(from.y + dy, top, Math.max(top, bottom - from.height))
	};
	const min = limits.min ?? {
		width: 1,
		height: 1
	};
	const max = limits.max ?? {
		width: Infinity,
		height: Infinity
	};
	const west = handle.includes("w");
	const east = handle.includes("e");
	const north = handle.includes("n");
	const south = handle.includes("s");
	const anchorX = west ? from.x + from.width : from.x;
	const anchorY = north ? from.y + from.height : from.y;
	const roomX = Math.min(max.width, west ? anchorX - left : right - anchorX);
	const roomY = Math.min(max.height, north ? anchorY - top : bottom - anchorY);
	let width = west ? from.width - dx : east ? from.width + dx : from.width;
	let height = north ? from.height - dy : south ? from.height + dy : from.height;
	const ratio = limits.aspect;
	if (ratio) {
		if ((west || east) && (north || south)) {
			if (Math.abs(width / from.width - 1) >= Math.abs(height / from.height - 1)) height = width / ratio;
			else width = height * ratio;
		} else if (west || east) height = width / ratio;
		else width = height * ratio;
		const middleY = from.y + from.height / 2;
		const middleX = from.x + from.width / 2;
		const fitY = north || south ? roomY : 2 * Math.min(middleY - top, bottom - middleY, max.height / 2);
		const fitX = west || east ? roomX : 2 * Math.min(middleX - left, right - middleX, max.width / 2);
		width = clamp$1(width, Math.max(min.width, min.height * ratio), Math.min(fitX, fitY * ratio));
		height = width / ratio;
	} else {
		width = clamp$1(width, min.width, Math.max(min.width, roomX));
		height = clamp$1(height, min.height, Math.max(min.height, roomY));
	}
	return {
		x: west ? anchorX - width : east ? anchorX : from.x + (from.width - width) / 2,
		y: north ? anchorY - height : south ? anchorY : from.y + (from.height - height) / 2,
		width,
		height
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/foundation/image/crop.js
var extensions = {
	"image/jpeg": "jpg",
	"image/png": "png",
	"image/webp": "webp"
};
var isImage = (source) => "naturalWidth" in source;
var sizeOf = (source) => isImage(source) ? {
	width: source.naturalWidth,
	height: source.naturalHeight
} : {
	width: source.width,
	height: source.height
};
async function load(source) {
	if (typeof source === "string") {
		const image = new Image();
		image.crossOrigin = "anonymous";
		image.src = source;
		await image.decode();
		return image;
	}
	if (source instanceof Blob) return createImageBitmap(source);
	if (isImage(source) && !(source.complete && source.naturalWidth)) await source.decode();
	return source;
}
function outputSize(crop, options) {
	const ratio = crop.width / crop.height;
	const width = options.width ?? (options.height === void 0 ? crop.width : options.height * ratio);
	const height = options.height ?? width / ratio;
	return {
		width: Math.max(1, Math.round(width)),
		height: Math.max(1, Math.round(height))
	};
}
function drawCrop(context, image, crop, size, circle) {
	const natural = sizeOf(image);
	const rotation = crop.rotation ?? 0;
	const shown = rotation % 180 !== 0 ? {
		width: natural.height,
		height: natural.width
	} : natural;
	context.imageSmoothingQuality = "high";
	if (circle) {
		context.beginPath();
		context.ellipse(size.width / 2, size.height / 2, size.width / 2, size.height / 2, 0, 0, Math.PI * 2);
		context.clip();
	}
	context.scale(size.width / crop.width, size.height / crop.height);
	context.translate(shown.width / 2 - crop.x, shown.height / 2 - crop.y);
	context.scale(crop.flipX ? -1 : 1, crop.flipY ? -1 : 1);
	context.rotate(rotation * Math.PI / 180);
	context.drawImage(image, -natural.width / 2, -natural.height / 2);
}
async function encode(width, height, draw, type, quality) {
	if (typeof OffscreenCanvas !== "undefined") {
		const canvas2 = new OffscreenCanvas(width, height);
		draw(canvas2.getContext("2d"));
		return canvas2.convertToBlob({
			type,
			quality
		});
	}
	const canvas = document.createElement("canvas");
	canvas.width = width;
	canvas.height = height;
	draw(canvas.getContext("2d"));
	return new Promise((resolve, reject) => canvas.toBlob((blob) => blob ? resolve(blob) : reject(/* @__PURE__ */ new Error("The image couldn't be encoded.")), type, quality));
}
function nameOf(source, type, name) {
	if (name) return name;
	const extension = extensions[type] ?? type.split("/")[1] ?? "png";
	return `${source instanceof File && source.name ? source.name.replace(/\.[^.]*$/, "") : "image"}.${extension}`;
}
async function cropImage(source, crop, options = {}) {
	if (!(crop.width > 0 && crop.height > 0)) throw new RangeError("A crop needs a width and a height above 0.");
	const image = await load(source);
	try {
		const size = outputSize(crop, options);
		const blob = await encode(size.width, size.height, (context) => drawCrop(context, image, crop, size, options.shape === "circle"), options.type ?? "image/png", options.quality);
		return new File([blob], nameOf(source, blob.type, options.name), { type: blob.type });
	} finally {
		if (source instanceof Blob) image.close();
	}
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/image-cropper/image-cropper-geometry.js
var turned = (rotation) => rotation % 180 !== 0;
var shownSize = (natural, rotation) => turned(rotation) ? {
	width: natural.height,
	height: natural.width
} : natural;
var complete = (crop) => ({
	x: crop.x,
	y: crop.y,
	width: crop.width,
	height: crop.height,
	rotation: crop.rotation ?? 0,
	flipX: !!crop.flipX,
	flipY: !!crop.flipY
});
var sameCrop = (a, b) => a.x === b.x && a.y === b.y && a.width === b.width && a.height === b.height && a.rotation === b.rotation && a.flipX === b.flipX && a.flipY === b.flipY;
var round = (crop) => ({
	...crop,
	x: Math.round(crop.x),
	y: Math.round(crop.y),
	width: Math.max(1, Math.round(crop.width)),
	height: Math.max(1, Math.round(crop.height))
});
var zoomOf = (crop, natural) => {
	const shown = shownSize(natural, crop.rotation);
	return Math.min(shown.width / crop.width, shown.height / crop.height);
};
function largest(shown, ratio) {
	if (!ratio) return {
		width: shown.width,
		height: shown.height
	};
	const width = Math.min(shown.width, shown.height * ratio);
	return {
		width,
		height: width / ratio
	};
}
function smallest(shown, limits) {
	const { aspect, minWidth, minHeight, maxZoom } = limits;
	if (!aspect) return {
		width: Math.max(minWidth, shown.width / maxZoom),
		height: Math.max(minHeight, shown.height / maxZoom)
	};
	const width = Math.max(minWidth, minHeight * aspect, largest(shown, aspect).width / maxZoom);
	return {
		width,
		height: width / aspect
	};
}
function centered(size, center, shown) {
	return {
		x: clamp$1(center.x - size.width / 2, 0, Math.max(0, shown.width - size.width)),
		y: clamp$1(center.y - size.height / 2, 0, Math.max(0, shown.height - size.height)),
		width: size.width,
		height: size.height
	};
}
function initialCrop(natural, limits, mode) {
	const full = largest(natural, limits.aspect);
	const min = smallest(natural, limits);
	const inset = mode === "frame" ? 1 : Math.min(1, Math.max(.8, min.width / full.width, min.height / full.height));
	return round({
		...centered({
			width: full.width * inset,
			height: full.height * inset
		}, {
			x: natural.width / 2,
			y: natural.height / 2
		}, natural),
		rotation: 0,
		flipX: false,
		flipY: false
	});
}
function resizeCrop(crop, natural, handle, dx, dy, limits, keepRatio = false) {
	const shown = shownSize(natural, crop.rotation);
	const aspect = limits.aspect ?? (keepRatio ? crop.width / crop.height : void 0);
	const box = resizeBox(crop, handle, dx, dy, {
		bounds: {
			left: 0,
			top: 0,
			right: shown.width,
			bottom: shown.height
		},
		min: smallest(shown, {
			...limits,
			aspect
		}),
		aspect
	});
	return round({
		...crop,
		...box
	});
}
function zoomCrop(crop, natural, zoom, limits, at) {
	const shown = shownSize(natural, crop.rotation);
	const ratio = limits.aspect ?? crop.width / crop.height;
	const full = largest(shown, ratio);
	const least = smallest(shown, {
		...limits,
		aspect: ratio
	});
	const most = Math.max(1, Math.min(full.width / least.width, full.height / least.height));
	const next = clamp$1(zoom, 1, most);
	const width = full.width / next;
	const height = full.height / next;
	const point = at ?? {
		x: crop.x + crop.width / 2,
		y: crop.y + crop.height / 2
	};
	const k = width / crop.width;
	const box = {
		x: clamp$1(point.x - (point.x - crop.x) * k, 0, shown.width - width),
		y: clamp$1(point.y - (point.y - crop.y) * (height / crop.height), 0, shown.height - height),
		width,
		height
	};
	return round({
		...crop,
		...box
	});
}
function rotateCrop(crop, natural, direction, limits) {
	const shown = shownSize(natural, crop.rotation);
	const box = direction === 1 ? {
		x: shown.height - crop.y - crop.height,
		y: crop.x,
		width: crop.height,
		height: crop.width
	} : {
		x: crop.y,
		y: shown.width - crop.x - crop.width,
		width: crop.height,
		height: crop.width
	};
	const rotation = (crop.rotation + (direction === 1 ? 90 : 270)) % 360;
	const next = {
		...box,
		rotation,
		flipX: crop.flipY,
		flipY: crop.flipX
	};
	if (!limits.aspect) return round(next);
	const turnedShown = shownSize(natural, rotation);
	const full = largest(turnedShown, limits.aspect);
	const zoom = Math.min(zoomOf(crop, natural), full.width / smallest(turnedShown, limits).width);
	const size = {
		width: full.width / zoom,
		height: full.height / zoom
	};
	const center = {
		x: box.x + box.width / 2,
		y: box.y + box.height / 2
	};
	return round({
		...next,
		...centered(size, center, turnedShown)
	});
}
function flipCrop(crop, natural, direction) {
	const shown = shownSize(natural, crop.rotation);
	return direction === "horizontal" ? {
		...crop,
		x: shown.width - crop.x - crop.width,
		flipX: !crop.flipX
	} : {
		...crop,
		y: shown.height - crop.y - crop.height,
		flipY: !crop.flipY
	};
}
function fitCrop(crop, natural, limits) {
	const { aspect } = limits;
	if (!aspect || Math.abs(crop.width / aspect - crop.height) <= 1) return crop;
	const shown = shownSize(natural, crop.rotation);
	const full = largest(shown, aspect);
	const zoom = Math.min(zoomOf(crop, natural), full.width / smallest(shown, limits).width);
	const size = {
		width: full.width / zoom,
		height: full.height / zoom
	};
	return round({
		...crop,
		...centered(size, {
			x: crop.x + crop.width / 2,
			y: crop.y + crop.height / 2
		}, shown)
	});
}
function layoutOf(crop, natural, box, mode, aspect) {
	const shown = shownSize(natural, crop.rotation);
	if (mode === "frame") {
		const ratio = aspect ?? crop.width / crop.height;
		const width = Math.min(box.width, box.height * ratio);
		const height = width / ratio;
		const selection2 = {
			left: box.left + (box.width - width) / 2,
			top: box.top + (box.height - height) / 2,
			width,
			height
		};
		const scale2 = width / crop.width;
		return {
			scale: scale2,
			image: {
				left: selection2.left - crop.x * scale2,
				top: selection2.top - crop.y * scale2,
				width: shown.width * scale2,
				height: shown.height * scale2
			},
			selection: selection2
		};
	}
	const scale = Math.min(box.width / shown.width, box.height / shown.height);
	const image = {
		left: box.left + (box.width - shown.width * scale) / 2,
		top: box.top + (box.height - shown.height * scale) / 2,
		width: shown.width * scale,
		height: shown.height * scale
	};
	return {
		scale,
		image,
		selection: {
			left: image.left + crop.x * scale,
			top: image.top + crop.y * scale,
			width: crop.width * scale,
			height: crop.height * scale
		}
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/image-cropper/image-cropper-api.js
function settings(options) {
	return {
		src: options.src,
		mode: options.mode ?? "box",
		shape: options.shape ?? "rectangle",
		aspectRatio: options.aspectRatio && options.aspectRatio > 0 ? options.aspectRatio : void 0,
		minWidth: Math.max(1, options.minWidth ?? 1),
		minHeight: Math.max(1, options.minHeight ?? 1),
		maxZoom: Math.max(1, options.maxZoom ?? 10),
		disabled: !!options.disabled
	};
}
function initialState(options) {
	const given = options.crop ?? options.defaultCrop;
	return {
		...settings(options),
		crop: given ? complete(given) : null,
		cropFor: given ? options.src : void 0,
		natural: null,
		status: "loading",
		box: null,
		dragging: null
	};
}
var completed = /* @__PURE__ */ new WeakMap();
function completeOnce(crop) {
	const full = complete(crop);
	const last = completed.get(crop);
	if (last && sameCrop(last, full)) return last;
	completed.set(crop, full);
	return full;
}
function syncState(options) {
	return {
		...settings(options),
		...options.crop === void 0 ? {} : { crop: completeOnce(options.crop) }
	};
}
var limitsOf = (state) => ({
	aspect: state.aspectRatio,
	minWidth: state.minWidth,
	minHeight: state.minHeight,
	maxZoom: state.maxZoom
});
var isReady = (state) => state.status === "loaded";
var isLocked = (state) => state.disabled || !isReady(state) || !state.natural || !state.crop;
var isInert = (state) => state.disabled || !isReady(state);
function layout(state) {
	const { crop, natural, box } = state;
	if (!crop || !natural || !box || !box.width || !box.height || state.status !== "loaded") return null;
	return layoutOf(crop, natural, box, state.mode, state.aspectRatio);
}
var zoomText = (state) => state.crop && state.natural ? zoomOf(state.crop, state.natural) : 1;
var keySteps = {
	ArrowUp: [0, -1],
	ArrowDown: [0, 1],
	ArrowLeft: [-1, 0],
	ArrowRight: [1, 0]
};
var wheelUnit = (event, el) => event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? el.clientHeight : 1;
function imageCropperApiBody(context) {
	const { store, element } = context;
	const change = createChange(context);
	const commitCrop = createCommit(context);
	const drags = createDragSession(context.onDestroy);
	let start;
	let changed;
	let wheelTimer;
	context.onDestroy(() => clearTimeout(wheelTimer));
	function setCrop(next, details) {
		const now = store.get().crop;
		if (now && sameCrop(now, next)) return false;
		const done = change("crop", next, details);
		if (done) changed = next;
		return done;
	}
	function startFrom(crop) {
		start = crop;
		changed = void 0;
	}
	function commit(details) {
		const from = start;
		start = void 0;
		const now = changed ?? store.get().crop;
		changed = void 0;
		if (from === void 0 || !now || from && sameCrop(from, now)) return;
		commitCrop("crop", now, details);
	}
	function step(next, details) {
		const state = store.get();
		if (isLocked(state)) return false;
		startFrom(state.crop);
		const done = setCrop(next(state.crop, state.natural), details);
		commit(details);
		return done;
	}
	function imagePoint(clientX, clientY) {
		const viewport = element("viewport");
		const at = layout(store.get());
		if (!viewport || !at) return;
		const rect = viewport.getBoundingClientRect();
		return {
			x: (clientX - rect.left - viewport.clientLeft - at.image.left) / at.scale,
			y: (clientY - rect.top - viewport.clientTop - at.image.top) / at.scale
		};
	}
	const api = {
		/** The crop, or null until the image loads. */
		getCrop: () => store.get().crop,
		/** Sets the crop, as a user would. Returns whether it changed. */
		setCrop(crop, { reason = "imperative", event } = {}) {
			return step(() => round(complete(crop)), {
				reason,
				event
			});
		},
		/** Turns the image a quarter clockwise, or counterclockwise with `-1`. */
		rotate(direction = 1, { reason = "imperative", event } = {}) {
			return step((crop, natural) => rotateCrop(crop, natural, direction, limitsOf(store.get())), {
				reason,
				event
			});
		},
		/** Mirrors the image left to right, or top to bottom. */
		flip(direction = "horizontal", { reason = "imperative", event } = {}) {
			return step((crop, natural) => flipCrop(crop, natural, direction), {
				reason,
				event
			});
		},
		/** How far the crop magnifies: 1 when it's as large as the image allows at its ratio. */
		getZoom: () => zoomText(store.get()),
		/** Zooms to a level, about the crop's middle. */
		setZoom(zoom, { reason = "imperative", event } = {}) {
			if (!Number.isFinite(zoom)) return false;
			return step((crop, natural) => zoomCrop(crop, natural, zoom, limitsOf(store.get())), {
				reason,
				event
			});
		},
		/** Moves focus to the selection. */
		focus() {
			element("selection")?.focus();
		},
		internal: {
			loaded(img) {
				const natural = {
					width: img.naturalWidth,
					height: img.naturalHeight
				};
				if (!natural.width || !natural.height) return api.internal.failed();
				const state = store.get();
				store.set({
					natural,
					status: "loaded"
				});
				if (context.options().crop !== void 0 || state.crop && state.cropFor === state.src) return;
				store.set({ cropFor: state.src });
				startFrom(null);
				setCrop(initialCrop(natural, limitsOf(state), state.mode), { reason: "image-load" });
				commit({ reason: "image-load" });
			},
			failed() {
				store.set({
					status: "error",
					natural: null
				});
			},
			measure(el) {
				const style = el.ownerDocument.defaultView?.getComputedStyle(el);
				const left = parseFloat(style?.paddingLeft ?? "") || 0;
				const top = parseFloat(style?.paddingTop ?? "") || 0;
				const right = parseFloat(style?.paddingRight ?? "") || 0;
				const bottom = parseFloat(style?.paddingBottom ?? "") || 0;
				const box = {
					left,
					top,
					width: Math.max(0, el.clientWidth - left - right),
					height: Math.max(0, el.clientHeight - top - bottom)
				};
				const now = store.get().box;
				if (now?.left === box.left && now.top === box.top && now.width === box.width && now.height === box.height) return;
				store.set({ box });
			},
			selectionPointerdown(event, el, handle) {
				const state = store.get();
				if (!drags.accepts(event) || isLocked(state) || state.mode !== "box") return;
				if (handle === "move" && isHandle(event)) return;
				const at = layout(state);
				if (!at) return;
				const from = state.crop;
				const natural = state.natural;
				const startX = event.clientX;
				const startY = event.clientY;
				drags.start(el, event, {
					threshold: 3,
					cancelOnEscape: true,
					onStart: () => {
						startFrom(from);
						store.set({ dragging: handle });
					},
					onMove: ({ x, y, event: move }) => {
						const dx = (x - startX) / at.scale;
						const dy = (y - startY) / at.scale;
						setCrop(resizeCrop(from, natural, handle, dx, dy, limitsOf(store.get()), move.shiftKey), {
							reason: "drag",
							event: move
						});
					},
					onEnd: (end, canceled) => {
						store.set({ dragging: null });
						if (canceled && !isLocked(store.get())) setCrop(from, {
							reason: "drag",
							event: end
						});
						commit({
							reason: "drag",
							event: end
						});
					}
				});
			},
			viewportPointerdown(event, el) {
				const state = store.get();
				if (isLocked(state) || state.mode !== "frame") return;
				if (event.pointerType === "mouse" && event.button !== 0) return;
				event.preventDefault();
				try {
					el.setPointerCapture(event.pointerId);
				} catch {}
				pointers.set(event.pointerId, {
					x: event.clientX,
					y: event.clientY
				});
				begin();
				if (pointers.size > 1) return;
				startFrom(state.crop);
				store.set({ dragging: "pan" });
				let reason = "drag";
				let last = event;
				const move = (moved) => {
					if (!pointers.has(moved.pointerId) || !gesture) return;
					last = moved;
					pointers.set(moved.pointerId, {
						x: moved.clientX,
						y: moved.clientY
					});
					const now = store.get();
					if (!now.natural) return;
					const { crop, center, distance, scale, selection } = gesture;
					const points = [...pointers.values()];
					const middle = centerOf(points);
					if (points.length > 1 && distance) {
						reason = "pinch";
						const anchor = {
							x: crop.x + (center.x - selection.left) / scale,
							y: crop.y + (center.y - selection.top) / scale
						};
						const zoomed = zoomCrop(crop, now.natural, zoomOf(crop, now.natural) * (spread(points) / distance), limitsOf(now), anchor);
						const k = selection.width / zoomed.width;
						const panned = {
							x: anchor.x - (middle.x - selection.left) / k - zoomed.x,
							y: anchor.y - (middle.y - selection.top) / k - zoomed.y
						};
						setCrop(resizeCrop(zoomed, now.natural, "move", panned.x, panned.y, limitsOf(now)), {
							reason: "pinch",
							event: moved
						});
					} else {
						const dx = (center.x - middle.x) / scale;
						const dy = (center.y - middle.y) / scale;
						setCrop(resizeCrop(crop, now.natural, "move", dx, dy, limitsOf(now)), {
							reason: "drag",
							event: moved
						});
					}
				};
				const release = (event2) => {
					stop?.();
					store.set({ dragging: null });
					commit({
						reason,
						event: event2
					});
				};
				const up = (lifted) => {
					pointers.delete(lifted.pointerId);
					if (pointers.size) return begin();
					release(lifted);
				};
				const cancel = (canceled) => {
					if (canceled instanceof KeyboardEvent && canceled.key !== "Escape") return;
					stop?.();
					store.set({ dragging: null });
					const event2 = canceled instanceof KeyboardEvent ? last : canceled;
					if (state.crop) setCrop(state.crop, {
						reason,
						event: event2
					});
					commit({
						reason,
						event: event2
					});
				};
				const doc = el.ownerDocument;
				el.addEventListener("pointermove", move);
				el.addEventListener("pointerup", up);
				el.addEventListener("pointercancel", cancel);
				doc.addEventListener("keydown", cancel);
				stop = () => {
					pointers.clear();
					gesture = null;
					el.removeEventListener("pointermove", move);
					el.removeEventListener("pointerup", up);
					el.removeEventListener("pointercancel", cancel);
					doc.removeEventListener("keydown", cancel);
					stop = void 0;
					endPan = void 0;
				};
				endPan = release;
			},
			wheel(event, el) {
				const state = store.get();
				if (isLocked(state) || state.mode !== "frame") return;
				event.preventDefault();
				const delta = Math.max(-50, Math.min(50, event.deltaY * wheelUnit(event, el)));
				const at = imagePoint(event.clientX, event.clientY);
				if (start === void 0) startFrom(state.crop);
				setCrop(zoomCrop(state.crop, state.natural, zoomOf(state.crop, state.natural) * Math.exp(-delta * .01), limitsOf(state), at), {
					reason: "wheel",
					event
				});
				clearTimeout(wheelTimer);
				wheelTimer = setTimeout(() => commit({
					reason: "wheel",
					event
				}), 300);
			},
			keydown(event, handle) {
				const state = store.get();
				if (event.altKey || event.ctrlKey || event.metaKey || isLocked(state)) return;
				if (handle === "move" && isHandle(event)) return;
				const direction = keySteps[event.key];
				if (direction) {
					const [x, y] = direction;
					if (x && (handle === "n" || handle === "s") || y && (handle === "e" || handle === "w")) return;
					event.preventDefault();
					const by = Math.max(1, Math.round(1 / (layout(state)?.scale ?? 1))) * (event.shiftKey ? 10 : 1);
					step((crop, natural) => resizeCrop(crop, natural, handle, x * by, y * by, limitsOf(state)), {
						reason: "step-key",
						event
					});
					return;
				}
				if (event.key === "+" || event.key === "=" || event.key === "-" || event.key === "_") {
					event.preventDefault();
					const factor = event.key === "+" || event.key === "=" ? 1.25 : .8;
					step((crop, natural) => zoomCrop(crop, natural, zoomOf(crop, natural) * factor, limitsOf(state)), {
						reason: "zoom-key",
						event
					});
					return;
				}
				if (event.key === "r" || event.key === "R") {
					event.preventDefault();
					api.rotate(event.shiftKey ? -1 : 1, {
						reason: "rotate-key",
						event
					});
				}
			},
			zoomInput(event, el) {
				const state = store.get();
				if (isLocked(state)) return;
				if (start === void 0) startFrom(state.crop);
				if (Number.isFinite(el.valueAsNumber)) setCrop(zoomCrop(state.crop, state.natural, el.valueAsNumber, limitsOf(state)), {
					reason: "zoom-input",
					event
				});
				el.value = String(zoomText(store.get()));
			},
			zoomCommit(event) {
				commit({
					reason: "zoom-input",
					event
				});
			}
		}
	};
	const pointers = /* @__PURE__ */ new Map();
	let gesture = null;
	let stop;
	let endPan;
	context.onDestroy(() => stop?.());
	store.subscribe(() => {
		if (!isLocked(store.get())) return;
		drags.cancel();
		endPan?.();
	});
	function begin() {
		const state = store.get();
		const at = layout(state);
		const viewport = element("viewport");
		if (!at || !state.crop || !viewport) return;
		const rect = viewport.getBoundingClientRect();
		const offset = {
			x: rect.left + viewport.clientLeft,
			y: rect.top + viewport.clientTop
		};
		const points = [...pointers.values()];
		gesture = {
			crop: state.crop,
			center: centerOf(points),
			distance: points.length > 1 ? spread(points) : 0,
			scale: at.scale,
			selection: {
				...at.selection,
				left: at.selection.left + offset.x,
				top: at.selection.top + offset.y
			}
		};
	}
	deriveFromOptions(context, ["status", "natural"], (synced, state) => synced.src === state.src ? void 0 : {
		status: "loading",
		natural: null
	});
	const ratioOf = (options) => options.aspectRatio && options.aspectRatio > 0 ? options.aspectRatio : void 0;
	let ratio = ratioOf(context.options());
	context.onOptions((options) => {
		const next = ratioOf(options);
		if (next === ratio) return;
		ratio = next;
		if (!next) return;
		queueMicrotask(() => step((crop, natural) => fitCrop(crop, natural, limitsOf(store.get())), { reason: "aspect-ratio-change" }));
	});
	return api;
}
var imageCropperApi = imageCropperApiBody;
var isHandle = (event) => !!event.target?.closest?.("[data-slot=\"image-cropper-handle\"]");
var centerOf = (points) => ({
	x: points.reduce((sum, point) => sum + point.x, 0) / points.length,
	y: points.reduce((sum, point) => sum + point.y, 0) / points.length
});
var spread = (points) => Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y);
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/image-cropper/image-cropper-parts.js
function cropperState(state) {
	return {
		crop: state.crop,
		zoom: zoomText(state),
		loading: state.status === "loading",
		error: state.status === "error",
		dragging: !!state.dragging,
		mode: state.mode,
		shape: state.shape,
		disabled: state.disabled
	};
}
function dataAttrs(state) {
	return {
		"data-mode": state.mode,
		"data-shape": state.shape,
		"data-loading": state.status === "loading" ? "" : void 0,
		"data-error": state.status === "error" ? "" : void 0,
		"data-disabled": state.disabled ? "" : void 0
	};
}
var px = (value) => `${Math.round(value * 100) / 100}px`;
var arrowKeys = [
	"ArrowUp",
	"ArrowDown",
	"ArrowLeft",
	"ArrowRight",
	"shift+ArrowUp",
	"shift+ArrowDown",
	"shift+ArrowLeft",
	"shift+ArrowRight"
];
var handleNames = {
	n: "Top edge",
	e: "Right edge",
	s: "Bottom edge",
	w: "Left edge",
	ne: "Top right corner",
	nw: "Top left corner",
	se: "Bottom right corner",
	sw: "Bottom left corner"
};
var handleSpots = {
	n: [.5, 0],
	e: [1, .5],
	s: [.5, 1],
	w: [0, .5],
	ne: [1, 0],
	nw: [0, 0],
	se: [1, 1],
	sw: [0, 1]
};
var selectionLive = live((state) => {
	const at = layout(state);
	const { crop, natural } = state;
	const dragging = state.dragging ? "" : void 0;
	if (!crop || !natural) return {
		"aria-valuenow": "0",
		"data-dragging": dragging
	};
	const shown = shownSize(natural, crop.rotation);
	return {
		style: at ? css({
			left: px(at.selection.left),
			top: px(at.selection.top),
			width: px(at.selection.width),
			height: px(at.selection.height)
		}) : void 0,
		"aria-valuenow": String(crop.x),
		"aria-valuemax": String(shown.width - crop.width),
		"aria-valuetext": `${crop.width} by ${crop.height} pixels, at ${crop.x}, ${crop.y}`,
		"data-dragging": dragging
	};
});
function imageCropperSlots(slot) {
	return {
		root: slot({
			role: "group",
			state: cropperState,
			attrs: (state) => ({
				...dataAttrs(state),
				"aria-busy": state.status === "loading" ? "true" : void 0
			}),
			live: live((state) => ({ "data-dragging": state.dragging ? "" : void 0 }))
		}),
		viewport: slot({
			state: cropperState,
			attrs: (state) => ({
				...dataAttrs(state),
				style: css({
					position: "relative",
					overflow: "hidden",
					"user-select": "none",
					"touch-action": state.mode === "frame" ? "none" : void 0,
					cursor: state.mode === "frame" && !isInert(state) ? "move" : void 0
				})
			}),
			live: live((state) => {
				const { crop, natural } = state;
				const shown = crop && natural ? shownSize(natural, crop.rotation) : null;
				return {
					style: shown ? `--image-cropper-aspect-ratio:${shown.width} / ${shown.height}` : void 0,
					"data-dragging": state.dragging ? "" : void 0
				};
			}),
			on: {
				pointerdown: (event, { api, el }) => el && api.internal.viewportPointerdown(event, el),
				wheel: (event, { api, el }) => el && api.internal.wheel(event, el)
			},
			bind(el, { api }) {
				api.internal.measure(el);
				const view = el.ownerDocument.defaultView;
				const observer = view?.ResizeObserver ? new view.ResizeObserver(() => api.internal.measure(el)) : void 0;
				observer?.observe(el);
				return () => observer?.disconnect();
			}
		}),
		image: slot({
			state: cropperState,
			attrs: (state) => ({
				src: state.src,
				draggable: "false",
				...dataAttrs(state),
				style: css({
					"pointer-events": "none",
					"user-select": "none"
				})
			}),
			live: live((state) => {
				const at = layout(state);
				const { crop, natural } = state;
				if (!at || !crop || !natural) return {};
				const flip = `scale(${crop.flipX ? -1 : 1}, ${crop.flipY ? -1 : 1})`;
				return { style: css({
					position: "absolute",
					left: px(at.image.left + at.image.width / 2),
					top: px(at.image.top + at.image.height / 2),
					width: px(natural.width * at.scale),
					height: px(natural.height * at.scale),
					"max-width": "none",
					"max-height": "none",
					transform: `translate(-50%, -50%) ${flip} rotate(${crop.rotation}deg)`
				}) };
			}),
			bind(el, { api }) {
				const img = el;
				let bound = true;
				const load = () => bound && api.internal.loaded(img);
				const fail = () => bound && api.internal.failed();
				if (img.complete && img.currentSrc) queueMicrotask(img.naturalWidth ? load : fail);
				img.addEventListener("load", load);
				img.addEventListener("error", fail);
				return () => {
					bound = false;
					img.removeEventListener("load", load);
					img.removeEventListener("error", fail);
				};
			}
		}),
		selection: slot({
			role: "slider",
			focus: "tab-stop",
			keys: [
				...arrowKeys,
				"+",
				"-",
				"=",
				"r",
				"shift+R"
			],
			state: cropperState,
			attrs: (state) => ({
				hidden: isReady(state) ? void 0 : "",
				tabindex: isInert(state) ? void 0 : "0",
				"aria-label": "Crop",
				"aria-roledescription": "crop area",
				"aria-valuemin": "0",
				"aria-valuenow": void 0,
				"aria-disabled": state.disabled ? "true" : void 0,
				...dataAttrs(state),
				style: css({
					position: "absolute",
					"touch-action": state.mode === "box" ? "none" : void 0,
					cursor: state.mode === "box" && !isInert(state) ? "move" : void 0
				})
			}),
			live: selectionLive,
			on: {
				pointerdown: (event, { api, el }) => el && api.internal.selectionPointerdown(event, el, "move"),
				keydown: (event, { api }) => api.internal.keydown(event, "move")
			}
		}),
		grid: slot({
			state: cropperState,
			attrs: (state) => ({
				"aria-hidden": "true",
				...dataAttrs(state),
				style: css({
					position: "absolute",
					inset: "0",
					"pointer-events": "none"
				})
			}),
			live: live((state) => ({ "data-dragging": state.dragging ? "" : void 0 }))
		}),
		handle: slot({
			role: "slider",
			focus: "tab-stop",
			keys: [
				...arrowKeys,
				"+",
				"-",
				"=",
				"r",
				"shift+R"
			],
			props: {
				id: "id",
				position: "string"
			},
			state: (state, { props }) => ({
				...cropperState(state),
				position: props.position
			}),
			attrs: (state, { props }) => ({
				hidden: isReady(state) && state.mode === "box" ? void 0 : "",
				tabindex: isInert(state) ? void 0 : "0",
				"aria-label": handleNames[props.position] ?? props.position,
				"aria-roledescription": "resize handle",
				"aria-valuenow": void 0,
				"aria-orientation": props.position === "n" || props.position === "s" ? "vertical" : props.position === "e" || props.position === "w" ? "horizontal" : void 0,
				"aria-disabled": state.disabled ? "true" : void 0,
				"data-position": props.position,
				...dataAttrs(state),
				style: css({
					position: "absolute",
					cursor: isInert(state) ? void 0 : resizeCursors[props.position],
					"touch-action": "none"
				})
			}),
			live: live((state, { props }) => {
				const { crop, natural } = state;
				const dragging = state.dragging === props.position ? "" : void 0;
				if (!crop || !natural) return {
					"aria-valuenow": "0",
					"data-dragging": dragging
				};
				const at = layout(state);
				const [across, down] = handleSpots[props.position] ?? [0, 0];
				const shown = shownSize(natural, crop.rotation);
				const least = smallest(shown, {
					aspect: state.aspectRatio,
					minWidth: state.minWidth,
					minHeight: state.minHeight,
					maxZoom: state.maxZoom
				});
				const vertical = props.position === "n" || props.position === "s";
				return {
					style: at ? css({
						left: px(at.selection.left + across * at.selection.width),
						top: px(at.selection.top + down * at.selection.height)
					}) : void 0,
					"aria-valuenow": String(vertical ? crop.height : crop.width),
					"aria-valuemin": String(Math.ceil(vertical ? least.height : least.width)),
					"aria-valuemax": String(vertical ? shown.height : shown.width),
					"aria-valuetext": `${crop.width} by ${crop.height} pixels`,
					"data-dragging": dragging
				};
			}),
			on: {
				pointerdown: (event, { api, el, props }) => el && api.internal.selectionPointerdown(event, el, props.position),
				keydown: (event, { api, props }) => api.internal.keydown(event, props.position)
			}
		}),
		zoom: slot({
			role: "slider",
			focus: "native",
			keys: { none: "The range input moves with them itself." },
			state: cropperState,
			attrs: (state) => ({
				type: "range",
				min: "1",
				max: String(state.maxZoom),
				step: "any",
				"aria-label": "Zoom",
				"aria-valuenow": void 0,
				disabled: isInert(state) ? "" : void 0,
				...dataAttrs(state)
			}),
			live: live((state) => ({ "aria-valuetext": `${Math.round(zoomText(state) * 100)}%` })),
			on: {
				input: (event, { api, el }) => el && api.internal.zoomInput(event, el),
				change: (event, { api }) => api.internal.zoomCommit(event)
			},
			bind(el, part) {
				const input = el;
				const write = () => {
					const next = String(zoomText(part.store.get()));
					if (input.value !== next) input.value = next;
				};
				write();
				return subscribe(part, write);
			}
		}),
		rotate: slot({
			state: cropperState,
			attrs: (state) => ({
				type: "button",
				disabled: isInert(state) ? "" : void 0,
				...dataAttrs(state)
			}),
			press: ({ api }, event) => api.rotate(1, {
				reason: "rotate-press",
				event
			})
		}),
		flip: slot({
			props: {
				id: "id",
				direction: "string"
			},
			state: cropperState,
			attrs: (state, { props }) => ({
				type: "button",
				disabled: isInert(state) ? "" : void 0,
				"data-direction": props.direction ?? "horizontal",
				...dataAttrs(state)
			}),
			press: ({ api, props }, event) => api.flip(props.direction ?? "horizontal", {
				reason: "flip-press",
				event
			})
		})
	};
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+core@0.1.0-beta.13/node_modules/@ui-sdk/core/dist/components/image-cropper/image-cropper.js
function createImageCropperController() {
	return createController();
}
//#endregion
//#region ../../../node_modules/.pnpm/@ui-sdk+react@0.1.0-beta.13_@types+react@19.2.18_@ui-sdk+core@0.1.0-beta.13_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@ui-sdk/react/dist/image-cropper.js
var parts = createParts(/* @__PURE__ */ definePrimitive({
	name: "image-cropper",
	options: {
		src: "string",
		crop: "value",
		defaultCrop: "value",
		onCropChange: "callback",
		onCropCommit: "callback",
		mode: "string",
		aspectRatio: "number",
		shape: "string",
		minWidth: "number",
		minHeight: "number",
		maxZoom: "number",
		disabled: "boolean",
		controller: "value"
	},
	state: initialState,
	sync: syncState,
	controlled: ["crop"],
	commits: ["crop"],
	live: [
		"crop",
		"box",
		"dragging"
	],
	api: imageCropperApi,
	slots: imageCropperSlots,
	agent: { actions: [
		"setCrop",
		"rotate",
		"flip",
		"setZoom"
	] }
}), {
	root: "div",
	viewport: "div",
	image: "img",
	selection: "div",
	grid: "div",
	handle: "div",
	zoom: "input",
	rotate: "button",
	flip: "button"
});
var ImageCropper = parts.Root;
var ImageCropperViewport = parts.Viewport;
var ImageCropperImage = parts.Image;
var ImageCropperSelection = parts.Selection;
parts.Grid;
parts.Handle;
parts.Zoom;
parts.Rotate;
parts.Flip;
//#endregion
//#region src/components/liquid-glass/glass-image-cropper.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-image-cropper.tsx";
/** The frame's rim, and the corners inside it (px): the picture that comes out has square ones. */
var RIM = 10;
var CORNER = 2;
/** The smallest a free frame can be pulled to (px). */
var LEAST = 48;
/** Going to a new place (a turn, a new frame), following a control, and coming back from past an edge. */
var MOVE = {
	land: SPRINGS.slide,
	follow: SPRINGS.drag,
	back: {
		omega: SPRINGS.slide.omega,
		zeta: 1
	}
};
/** How far it gives past its edges, as a share of the frame, and past its zooms, as a power of e. */
var GIVE = {
	move: .5,
	zoom: .35
};
/** The rim's glass: how fine its light is, how far it bends the picture in at its edge (px) and parts the colours, its line of light, its softness at the edge and a breath of white. */
var GLASS = {
	unit: .5,
	bend: 9,
	split: .18,
	shine: 1,
	blur: .6,
	frost: .12
};
/** The picture that the rim bends is no longer than this (px). */
var COPY = 1200;
/** The glass on the stage pictures it again this often while it moves (ms). */
var TELL = 120;
/** How long the grid stays once all is still (ms). */
var GRID = 350;
/** A stage nobody gave a height is square, and less tall in a low window: a GlassDialog's title, its row of buttons and the edges round them (11.75rem) are then in sight too. Under 12rem there is nothing left to crop in. */
var FITS = "max-h-[max(12rem,calc(100dvh-11.75rem))]";
/** The rubber band the other way round: how far a pull went that shows as this much. */
var slack = (shown, limit) => {
	const share = Math.min(.98, Math.abs(shown) / limit);
	return Math.sign(shown) * limit * (1 / (1 - share) - 1) / PULL.resistance;
};
/** The picture as it lies: a quarter turn changes its sides over. */
var lying = (natural, rotation) => rotation % 180 ? {
	width: natural.height,
	height: natural.width
} : natural;
/** The widest crop there is at a ratio: zoom 1. */
var widest = (all, ratio) => Math.min(all.width, all.height * ratio);
var REST = {
	w: 0,
	h: 0,
	fx: 0,
	fy: 0,
	x: 0,
	y: 0,
	size: 0,
	spin: 0,
	gx: 1,
	gy: 1
};
var KEYS = Object.keys(REST);
/** A box with round corners, as a path. */
var boxPath = (x, y, w, h, r) => `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${2 * r - w}a${r} ${r} 0 0 1 ${-r} ${-r}v${2 * r - h}a${r} ${r} 0 0 1 ${r} ${-r}z`;
/**
* The stage: it shows a crop, and moves to the next one. The crop itself is not kept here: a drag asks
* for one (`ask`), and what is shown at the end is what was made of it (`show`).
*/
function createStage({ stage, around, inside, frame, canvas, tools }, rules, ask) {
	const seen = Object.fromEntries(KEYS.map((key) => [key, {
		x: REST[key],
		v: 0
	}]));
	const at = (key) => seen[key].x;
	let natural = {
		width: 0,
		height: 0
	};
	let crop = null;
	let goal = REST;
	let pace = MOVE.land;
	let release = null;
	let still = 0;
	/** The room the frame has: the stage inside its padding. */
	let room = {
		x: 0,
		y: 0,
		w: 0,
		h: 0
	};
	const all = () => lying(natural, crop?.rotation ?? 0);
	const scale = () => at("size") / natural.width;
	/** The frame's middle on the stage. */
	const middle = () => ({
		x: room.x + room.w / 2 + at("fx"),
		y: room.y + room.h / 2 + at("fy")
	});
	const cornerOf = (w) => rules().round ? w / 2 : CORNER;
	/** Where a crop belongs: the frame as large as there is room for, with that part of the picture in it. */
	const placeOf = (next) => {
		const { width, height } = lying(natural, next.rotation);
		const ratio = rules().aspect ?? next.width / next.height;
		const w = Math.min(room.w, room.h * ratio);
		const s = w / next.width;
		return {
			...REST,
			w,
			h: w / ratio,
			x: (width / 2 - next.x - next.width / 2) * s,
			y: (height / 2 - next.y - next.height / 2) * s,
			size: natural.width * s
		};
	};
	/** A small copy of the picture for the rim to bend: the whole of a photograph on every frame would be too much. */
	const copy = document.createElement("canvas");
	let ground = [
		0,
		0,
		0
	];
	const pad = 14;
	const engine = getGlassEngine();
	const ctx = canvas.getContext("2d");
	const view = engine && ctx && {
		canvas,
		ctx,
		dirty: true,
		visible: false,
		step: () => false,
		lens: (refresh) => {
			if (refresh) {
				const [r, g, b] = engine.resolveColor(surfaceColorOf(stage));
				ground = [
					r,
					g,
					b
				];
			}
			const w = at("w");
			const h = at("h");
			if (w < 2 || h < 2) return null;
			const box = frame.getBoundingClientRect();
			return {
				left: -14,
				top: -14,
				width: w + 28,
				height: h + 28,
				unit: GLASS.unit,
				cx: pad + w / 2,
				cy: pad + h / 2,
				hx: w / 2 + RIM,
				hy: h / 2 + RIM,
				radius: cornerOf(w) + RIM,
				bodyX: 0,
				bevel: RIM / GLASS.unit,
				shadow: 0,
				shadowSoftness: 0,
				shadowOffset: 0,
				strength: 1,
				color: [
					1,
					1,
					1
				],
				surface: ground,
				edgeClear: 0,
				cursorLight: true,
				refraction: {
					paint: (back) => {
						back.fillStyle = rgbCss(ground);
						back.fillRect(0, 0, w + 28, h + 28);
						if (!crop || !copy.width) return;
						back.translate(pad + w / 2, pad + h / 2);
						back.rotate(at("spin") * Math.PI / 180);
						back.scale(at("gx"), at("gy"));
						back.translate(at("x"), at("y"));
						back.scale(crop.flipX ? -1 : 1, crop.flipY ? -1 : 1);
						back.rotate(crop.rotation * Math.PI / 180);
						const s = scale();
						back.drawImage(copy, -natural.width * s / 2, -natural.height * s / 2, natural.width * s, natural.height * s);
					},
					refract: 0,
					magnify: 0,
					dispersion: 0,
					blurCenter: 0,
					blurEdge: GLASS.blur,
					frost: GLASS.frost,
					bezel: {
						depth: RIM,
						bend: GLASS.bend,
						split: GLASS.split,
						shine: GLASS.shine
					}
				},
				screenX: box.left + box.width / 2,
				screenY: box.top + box.height / 2
			};
		},
		drawn: () => void (frame.dataset.glassReady = ""),
		lost: () => void delete frame.dataset.glassReady
	};
	const inSight = new IntersectionObserver((entries) => {
		const entry = entries[entries.length - 1];
		if (!view) return;
		view.visible = entry.isIntersecting;
		engine?.wake();
	});
	inSight.observe(frame);
	if (view) engine?.add(view);
	/** How large the picture's element is, for one of its own px. (As the stage, and scaled from there: a photograph would be a layer of its full size.) */
	let base = 1;
	let told = 0;
	const tellTools = () => {
		told = performance.now();
		tools()?.dispatchEvent(new Event("glass-measure"));
	};
	const write = (transition = "none") => {
		if (!crop) return;
		const w = at("w");
		const h = at("h");
		const { x, y } = middle();
		const f = (value) => value.toFixed(3);
		const pose = `rotate(${f(at("spin"))}deg) scale(${f(at("gx"))}, ${f(at("gy"))}) translate(${f(at("x"))}px, ${f(at("y"))}px) scale(${crop.flipX ? -1 : 1}, ${crop.flipY ? -1 : 1}) rotate(${crop.rotation}deg) scale(${(scale() / base).toFixed(5)}) translate(-50%, -50%)`;
		around.style.transform = `translate(${f(x)}px, ${f(y)}px) ${pose}`;
		inside.style.transform = `translate(${f(w / 2)}px, ${f(h / 2)}px) ${pose}`;
		frame.style.width = `${f(w)}px`;
		frame.style.height = `${f(h)}px`;
		frame.style.transform = `translate(${f(x - w / 2)}px, ${f(y - h / 2)}px)`;
		canvas.style.clipPath = `path(evenodd, "M0 0h${w + 28}v${h + 28}h${-w - 28}z${boxPath(pad, pad, w, h, cornerOf(w))}")`;
		for (const el of [
			around,
			inside,
			frame
		]) el.style.transition = transition;
		if (performance.now() - told > TELL) tellTools();
		if (view) view.repaint = true;
		engine?.wake();
	};
	/** The grid is there while something is seen to move, and a moment more. */
	let calm = true;
	const stir = () => {
		calm = false;
		clearTimeout(still);
		frame.dataset.moving = "";
	};
	const settle = () => {
		if (calm) return;
		calm = true;
		still = window.setTimeout(() => {
			delete frame.dataset.moving;
			tellTools();
		}, GRID);
	};
	const land = () => {
		for (const key of KEYS) seen[key] = {
			x: goal[key],
			v: 0
		};
	};
	const step = (dt) => {
		let moving = false;
		for (const key of KEYS) if (stepSpring(seen[key], goal[key], pace, Math.min(dt, 1 / 30))) moving = true;
		write();
		if (KEYS.every((key) => Math.abs(at(key) - goal[key]) < (key === "gx" || key === "gy" ? .01 : .5))) settle();
		if (!moving) release = null;
		return moving;
	};
	const jump = () => {
		land();
		release = null;
		write();
		settle();
		return false;
	};
	const stop = () => {
		release?.();
		release = null;
	};
	const go = (next, how) => {
		goal = next;
		pace = how;
		if (KEYS.every((key) => at(key) === goal[key] && !seen[key].v)) return write();
		stir();
		const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
		if (engine) return void (release ??= engine.drive(reduced ? jump : step));
		write();
		frame.offsetWidth;
		land();
		write(reduced ? "none" : [
			"transform",
			"width",
			"height"
		].map((what) => `${what} .25s cubic-bezier(0.2,0.8,0.2,1)`).join());
		settle();
	};
	const measure = () => {
		const { paddingLeft, paddingRight, paddingTop, paddingBottom } = getComputedStyle(stage);
		const [x, y] = [parseFloat(paddingLeft), parseFloat(paddingTop)];
		const next = {
			x,
			y,
			w: stage.clientWidth - x - parseFloat(paddingRight),
			h: stage.clientHeight - y - parseFloat(paddingBottom)
		};
		if (!(next.w > 0 && next.h > 0)) return;
		room = next;
		if (!natural.width) return;
		base = Math.min(1, Math.max(stage.clientWidth, stage.clientHeight) / Math.max(natural.width, natural.height));
		for (const el of [around, inside]) {
			el.style.width = `${natural.width * base}px`;
			el.style.height = `${natural.height * base}px`;
		}
		if (!crop) return;
		stop();
		goal = placeOf(crop);
		land();
		write();
	};
	const size = new ResizeObserver(measure);
	size.observe(stage);
	/** A picture that has come, and that has no crop yet. */
	const load = (image) => {
		natural = {
			width: image.naturalWidth,
			height: image.naturalHeight
		};
		crop = null;
		const k = Math.min(1, COPY / Math.max(natural.width, natural.height));
		copy.width = Math.max(1, Math.round(natural.width * k));
		copy.height = Math.max(1, Math.round(natural.height * k));
		copy.getContext("2d")?.drawImage(image, 0, 0, copy.width, copy.height);
		measure();
	};
	/** The pose it is in, told from the next crop's: a quarter turn less of `spin`, and a flip that is still to come. */
	const turnTo = (next) => {
		if (!crop) return false;
		const quarters = (next.rotation - crop.rotation + 360) % 360 / 90;
		const way = quarters === 3 ? -1 : 1;
		let { flipX, flipY } = crop;
		for (let i = 0; i < (way < 0 ? 1 : quarters); i++) {
			seen.spin.x -= 90 * way;
			[seen.x, seen.y] = [{
				x: -way * seen.y.x,
				v: -way * seen.y.v
			}, {
				x: way * seen.x.x,
				v: way * seen.x.v
			}];
			[seen.gx, seen.gy] = [seen.gy, seen.gx];
			[flipX, flipY] = [flipY, flipX];
		}
		const mirror = (key) => seen[key] = {
			x: -seen[key].x,
			v: -seen[key].v
		};
		if (next.flipX !== flipX) mirror("gx"), mirror("x");
		if (next.flipY !== flipY) mirror("gy"), mirror("y");
		return quarters > 0 || next.flipX !== flipX || next.flipY !== flipY;
	};
	const show = (next) => {
		if (!natural.width) return;
		if (fingers.size && crop) {
			if (next.rotation === crop.rotation && next.flipX === crop.flipX && next.flipY === crop.flipY) return void (crop = next);
			letGo();
		}
		const first = !crop;
		const turned = turnTo(next);
		crop = next;
		const to = placeOf(next);
		if (first) {
			goal = to;
			land();
			return write();
		}
		const framed = Math.abs(to.w - goal.w) > 1 || Math.abs(to.h - goal.h) > 1;
		go(to, turned || framed ? MOVE.land : MOVE.follow);
	};
	const fingers = /* @__PURE__ */ new Map();
	/** The sides of the frame that are pulled, in place of the picture. */
	let sides = null;
	/** Where everything was as the fingers came down, or as one of them came or went. */
	let from = null;
	/** The crop that Escape goes back to. */
	let before = null;
	const gather = () => {
		const box = stage.getBoundingClientRect();
		const points = [...fingers.values()];
		const mid = {
			x: 0,
			y: 0
		};
		for (const { x, y } of points) {
			mid.x += (x - box.left) / points.length;
			mid.y += (y - box.top) / points.length;
		}
		return {
			mid,
			apart: points.length > 1 ? Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y) : 0
		};
	};
	/** How far a picture may be from the middle of the frame. */
	const reach = (length, side) => Math.max(0, (length - side) / 2);
	const zooms = (w, h) => {
		const first = w / widest(all(), w / h);
		return [first, Math.max(first, w / least())];
	};
	const grab = () => {
		if (!crop) return;
		const { width, height } = all();
		const [w, h, shown] = [
			at("w"),
			at("h"),
			scale()
		];
		const past = (value, held, limit) => held + slack(value - held, limit);
		const kept = clamp(shown, ...zooms(w, h));
		const [mx, my] = [reach(width * shown, w), reach(height * shown, h)];
		from = {
			crop,
			w,
			h,
			fx: at("fx"),
			fy: at("fy"),
			s: kept * Math.exp(slack(Math.log(shown / kept), GIVE.zoom)),
			x: past(at("x"), clamp(at("x"), -mx, mx), w * GIVE.move),
			y: past(at("y"), clamp(at("y"), -my, my), h * GIVE.move),
			...gather()
		};
	};
	const put = (place) => {
		for (const key of KEYS) if (place[key] !== void 0) seen[key] = {
			x: place[key],
			v: 0
		};
		write();
	};
	/** The least of the picture that a frame may hold, in its own px. */
	const least = () => Math.max(1, rules().minWidth, widest(lying(natural, crop?.rotation ?? 0), rules().aspect ?? Infinity) / rules().maxZoom);
	/** What is in a frame, in whole px of the picture. */
	const cropAt = ({ x, y, w, h }, s) => {
		const { width, height } = all();
		const across = Math.min(width, Math.max(1, Math.round(w / s)));
		const down = Math.min(height, Math.max(1, Math.round(h / s)));
		return {
			...crop,
			width: across,
			height: down,
			x: clamp(Math.round(width / 2 - x / s - across / 2), 0, width - across),
			y: clamp(Math.round(height / 2 - y / s - down / 2), 0, height - down)
		};
	};
	const movePicture = (event, { crop: was, x, y, w, h, s: k, mid, apart }) => {
		const now = gather();
		const { width, height } = all();
		const want = apart && now.apart ? k * (now.apart / apart) : k;
		const s = clamp(want, ...zooms(w, h));
		const shown = s * Math.exp(rubberBand(Math.log(want / s), GIVE.zoom, PULL.resistance));
		const { x: cx, y: cy } = middle();
		const under = (to) => ({
			x: now.mid.x - cx - (mid.x - cx - x) / k * to,
			y: now.mid.y - cy - (mid.y - cy - y) / k * to
		});
		const within = (value, length, side) => clamp(value, -reach(length, side), reach(length, side));
		const free = under(shown);
		const held = {
			x: within(free.x, width * shown, w),
			y: within(free.y, height * shown, h)
		};
		put({
			x: held.x + rubberBand(free.x - held.x, w * GIVE.move, PULL.resistance),
			y: held.y + rubberBand(free.y - held.y, h * GIVE.move, PULL.resistance),
			size: natural.width * shown
		});
		const next = cropAt({
			...under(s),
			w,
			h
		}, s);
		if (want === k) {
			next.x = Math.min(Math.round(width / 2 - under(s).x / s - was.width / 2), width - was.width);
			next.y = Math.min(Math.round(height / 2 - under(s).y / s - was.height / 2), height - was.height);
			Object.assign(next, {
				width: was.width,
				height: was.height,
				x: Math.max(0, next.x),
				y: Math.max(0, next.y)
			});
		}
		ask(next, event);
	};
	/** The picture holds still, and the sides stop where it ends. */
	const pullFrame = (event, { x, y, w, h, fx, fy, s, mid }, { across, down }) => {
		const now = gather().mid;
		const { width, height } = all();
		const min = Math.max(LEAST, least() * s);
		const pull = (side, by, length, middle, picture, whole, limit) => {
			let [a, b] = [middle - length / 2, middle + length / 2];
			const [low, high] = [Math.max(picture - whole / 2, -limit / 2), Math.min(picture + whole / 2, limit / 2)];
			if (side < 0) a = Math.max(Math.min(a + by, b - min), Math.min(low, a));
			if (side > 0) b = Math.min(Math.max(b + by, a + min), Math.max(high, b));
			return {
				length: b - a,
				middle: (a + b) / 2
			};
		};
		const wide = pull(across, now.x - mid.x, w, fx, fx + x, width * s, room.w);
		const tall = pull(down, now.y - mid.y, h, fy, fy + y, height * s, room.h);
		const place = {
			w: wide.length,
			h: tall.length,
			fx: wide.middle,
			fy: tall.middle,
			x: fx + x - wide.middle,
			y: fy + y - tall.middle
		};
		put(place);
		ask(cropAt(place, s), event);
	};
	const letGo = () => {
		fingers.clear();
		from = before = sides = null;
		document.removeEventListener("keydown", escape, true);
	};
	const finish = () => {
		const how = sides ? MOVE.land : MOVE.back;
		letGo();
		if (crop) go(placeOf(crop), how);
		if (!release) settle();
	};
	/** The fingers come down on the picture, or on a side of the frame. */
	const down = (event, pulled = null) => {
		if (!crop || event.pointerType === "mouse" && event.button !== 0 || fingers.size && (sides || pulled)) return;
		if (!fingers.size) {
			before = crop;
			sides = pulled;
			document.addEventListener("keydown", escape, true);
		}
		stop();
		if (pace === MOVE.land) land();
		try {
			stage.setPointerCapture(event.pointerId);
		} catch {}
		fingers.set(event.pointerId, {
			x: event.clientX,
			y: event.clientY
		});
		frame.dataset.hand = "";
		stir();
		write();
		grab();
	};
	const move = (event) => {
		if (!from || !fingers.has(event.pointerId)) return;
		fingers.set(event.pointerId, {
			x: event.clientX,
			y: event.clientY
		});
		if (sides) pullFrame(event, from, sides);
		else movePicture(event, from);
	};
	const up = (event) => {
		if (!fingers.delete(event.pointerId)) return;
		if (fingers.size) return grab();
		if (event.type === "pointercancel" && before) ask(before, event);
		finish();
	};
	const escape = (event) => {
		if (event.key !== "Escape" || !before) return;
		event.preventDefault();
		event.stopPropagation();
		ask(before, event);
		finish();
	};
	const byKey = () => void delete frame.dataset.hand;
	let pinched = 1;
	const pinch = (event) => {
		event.preventDefault();
		const { scale, clientX, clientY } = event;
		if (event.type === "gesturechange" && !fingers.size) stage.dispatchEvent(new WheelEvent("wheel", {
			deltaY: -100 * Math.log(scale / pinched),
			ctrlKey: true,
			clientX,
			clientY,
			bubbles: true,
			cancelable: true
		}));
		pinched = scale;
	};
	for (const type of [
		"gesturestart",
		"gesturechange",
		"gestureend"
	]) stage.addEventListener(type, pinch);
	const wheel = (event) => {
		if (!(event.ctrlKey || event.metaKey || stage.closest("[data-glass-stage]:focus-within, dialog, [role=dialog], [role=alertdialog]"))) event.stopPropagation();
	};
	stage.addEventListener("wheel", wheel, {
		capture: true,
		passive: true
	});
	stage.addEventListener("keydown", byKey);
	stage.addEventListener("pointermove", move);
	stage.addEventListener("pointerup", up);
	stage.addEventListener("pointercancel", up);
	return {
		load,
		show,
		down,
		/** Turned off while it is held: it goes back to where it belongs. */
		drop: () => {
			if (fingers.size) finish();
		},
		/** One side of a free frame, by keys: `by` px on the stage. */
		nudge: ({ across, down }, by, event) => {
			if (!crop) return;
			const { width, height } = all();
			const step = Math.sign(by) * Math.max(1, Math.round(Math.abs(by) / scale()));
			const min = Math.ceil(least());
			const pull = (side, from, length, whole) => {
				if (side < 0) {
					const start = clamp(from + step, 0, Math.max(0, from + length - min));
					return [start, from + length - start];
				}
				return [from, side > 0 ? clamp(length + step, Math.min(min, length), whole - from) : length];
			};
			const [x, w] = pull(across, crop.x, crop.width, width);
			const [y, h] = pull(down, crop.y, crop.height, height);
			ask({
				...crop,
				x,
				y,
				width: w,
				height: h
			}, event);
		},
		/** No picture: a new one is on its way. (A finger that is still down held the old one.) */
		clear: () => {
			letGo();
			stop();
			crop = null;
			natural = {
				width: 0,
				height: 0
			};
		},
		destroy: () => {
			stop();
			clearTimeout(still);
			size.disconnect();
			inSight.disconnect();
			document.removeEventListener("keydown", escape, true);
			for (const type of [
				"gesturestart",
				"gesturechange",
				"gestureend"
			]) stage.removeEventListener(type, pinch);
			stage.removeEventListener("wheel", wheel, true);
			stage.removeEventListener("keydown", byKey);
			stage.removeEventListener("pointermove", move);
			stage.removeEventListener("pointerup", up);
			stage.removeEventListener("pointercancel", up);
			if (view) engine?.remove(view);
			delete frame.dataset.glassReady;
		}
	};
}
var EDGES = [
	{
		edge: "top",
		sides: {
			across: 0,
			down: -1
		},
		place: "inset-x-4 -top-5 h-8 cursor-ns-resize",
		mark: "h-1 w-6"
	},
	{
		edge: "right",
		sides: {
			across: 1,
			down: 0
		},
		place: "inset-y-4 -right-5 w-8 cursor-ew-resize",
		mark: "h-6 w-1"
	},
	{
		edge: "bottom",
		sides: {
			across: 0,
			down: 1
		},
		place: "inset-x-4 -bottom-5 h-8 cursor-ns-resize",
		mark: "h-1 w-6"
	},
	{
		edge: "left",
		sides: {
			across: -1,
			down: 0
		},
		place: "inset-y-4 -left-5 w-8 cursor-ew-resize",
		mark: "h-6 w-1"
	},
	{
		sides: {
			across: -1,
			down: -1
		},
		place: "-top-5 -left-5 size-9 cursor-nwse-resize",
		mark: ""
	},
	{
		sides: {
			across: 1,
			down: -1
		},
		place: "-top-5 -right-5 size-9 cursor-nesw-resize",
		mark: ""
	},
	{
		sides: {
			across: 1,
			down: 1
		},
		place: "-right-5 -bottom-5 size-9 cursor-nwse-resize",
		mark: ""
	},
	{
		sides: {
			across: -1,
			down: 1
		},
		place: "-bottom-5 -left-5 size-9 cursor-nesw-resize",
		mark: ""
	}
];
var EDGE_NAME = {
	top: "Top edge",
	right: "Right edge",
	bottom: "Bottom edge",
	left: "Left edge"
};
/** How far a key moves an edge (px); with Shift ten times that. */
var KEY_STEP = {
	ArrowLeft: ["across", -1],
	ArrowRight: ["across", 1],
	ArrowUp: ["down", -1],
	ArrowDown: ["down", 1]
};
/** The kit has no such mark: a picture and its mirror image. */
var Flip = () => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	"aria-hidden": true,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round",
	children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: "M12 3.5v17M8.5 7.5 3.5 17h5zM15.5 7.5l5 9.5h-5z" }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 664,
		columnNumber: 5
	}, void 0)
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 663,
	columnNumber: 3
}, void 0);
/** A button that turns or flips, with its name in the tooltip the two share. */
function Turn({ label, tips, ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TooltipTrigger, {
		controller: tips,
		payload: label,
		"aria-label": label,
		...rest,
		render: ({ "aria-describedby": _, ...props }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroupItem, {
			...props,
			className: "px-0"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 671,
			columnNumber: 164
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 671,
		columnNumber: 10
	}, this);
}
function Tip({ controller }) {
	const [words, setWords] = (0, import_react.useState)();
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltip, {
		controller,
		type: "description",
		onPayloadChange: setWords,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltipContent, { children: words }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 678,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 677,
		columnNumber: 5
	}, this);
}
function Inside({ alt, maxZoom, minWidth, controls, disabled, cropLabel, positionLabel, edgeLabel, zoomLabel, rotateLabel, flipLabel, loadingLabel, errorLabel, stageClassName, ratio, round, url, control, crop, zoom, loading, error }) {
	const stage = (0, import_react.useRef)(null);
	const around = (0, import_react.useRef)(null);
	const inside = (0, import_react.useRef)(null);
	const image = (0, import_react.useRef)(null);
	const frame = (0, import_react.useRef)(null);
	const canvas = (0, import_react.useRef)(null);
	const tools = (0, import_react.useRef)(null);
	const selection = (0, import_react.useRef)(null);
	const view = (0, import_react.useRef)(null);
	const latest = (0, import_react.useRef)({
		rules: {
			aspect: ratio,
			round,
			maxZoom,
			minWidth
		},
		control
	});
	latest.current = {
		rules: {
			aspect: ratio,
			round,
			maxZoom,
			minWidth
		},
		control
	};
	const free = ratio === void 0;
	const [tips] = (0, import_react.useState)(createTooltipController);
	const [natural, setNatural] = (0, import_react.useState)({
		width: 0,
		height: 0
	});
	const there = !!crop && !loading && !error;
	(0, import_react.useLayoutEffect)(() => {
		if (!stage.current || !around.current || !inside.current || !frame.current || !canvas.current) return;
		const made = createStage({
			stage: stage.current,
			around: around.current,
			inside: inside.current,
			frame: frame.current,
			canvas: canvas.current,
			tools: () => tools.current?.querySelector("[data-glass-host]")
		}, () => latest.current.rules, (next, event) => void latest.current.control.setCrop(next, {
			reason: "drag",
			event
		}));
		view.current = made;
		return () => {
			made.destroy();
			view.current = null;
		};
	}, []);
	(0, import_react.useLayoutEffect)(() => {
		if (!there || !image.current) return;
		view.current?.load(image.current);
		setNatural({
			width: image.current.naturalWidth,
			height: image.current.naturalHeight
		});
		return () => view.current?.clear();
	}, [there]);
	(0, import_react.useLayoutEffect)(() => {
		if (there && crop) view.current?.show(crop);
	}, [
		there,
		crop,
		ratio,
		round
	]);
	(0, import_react.useLayoutEffect)(() => {
		if (disabled) view.current?.drop();
	}, [disabled]);
	const most = crop ? Math.max(1, Math.min(maxZoom, crop.width * zoom / minWidth)) : maxZoom;
	const text = crop && (positionLabel?.(crop) ?? `${crop.width} by ${crop.height} pixels, at ${crop.x}, ${crop.y}`);
	const has = (what) => new RegExp(`(^|\\s)!?(${what})-`).test(stageClassName);
	const corners = round ? "rounded-full" : "rounded-[2px]";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		"data-glass-stage": "",
		"data-theme": "dark",
		className: `relative bg-[#1c1d20] text-white ${has("rounded") ? "" : "rounded-[28px]"} ${stageClassName}`,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ImageCropperViewport, {
			ref: stage,
			"data-drawer-no-drag": "",
			"data-carousel-no-drag": "",
			onPointerDown: (event) => {
				event.preventDefault();
				if (disabled || !there) return;
				view.current?.down(event.nativeEvent);
				selection.current?.focus({ preventScroll: true });
			},
			className: `w-full touch-none rounded-[inherit] px-6 pt-6 ${controls ? "pb-[68px]" : "pb-6"} ${has("h|aspect") ? "h-full" : `aspect-square ${FITS}`} ${disabled ? "opacity-40" : ""}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					"aria-hidden": true,
					className: `absolute inset-0 blur-[6px] transition-opacity duration-200 ${there ? "" : "opacity-0"}`,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						ref: around,
						className: "absolute top-0 left-0 origin-top-left",
						children: url && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
							src: url,
							alt: "",
							crossOrigin: "anonymous",
							draggable: false,
							className: "pointer-events-none size-full max-w-none"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 763,
							columnNumber: 21
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 762,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 761,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					"aria-hidden": true,
					className: "absolute inset-0 rounded-[inherit] bg-black/50 inset-ring inset-ring-white/8"
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 767,
					columnNumber: 9
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					ref: frame,
					className: `group/frame absolute top-0 left-0 ${there ? "" : "invisible"}`,
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStyles, {}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 769,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							"aria-hidden": true,
							className: `absolute -inset-[10px] border-10 border-white/35 group-data-[glass-ready]/frame:hidden ${round ? "rounded-full" : "rounded-[12px]"}`
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 771,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("canvas", {
							ref: canvas,
							"aria-hidden": true,
							className: "pointer-events-none absolute max-w-none",
							style: {
								width: 0,
								height: 0,
								maxWidth: "none"
							}
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 772,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: `absolute inset-0 overflow-hidden ${corners}`,
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
								ref: inside,
								className: "absolute top-0 left-0 origin-top-left",
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ImageCropperImage, {
									ref: image,
									alt,
									crossOrigin: "anonymous",
									className: "inset-0! size-full! transform-none!"
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 776,
									columnNumber: 15
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 774,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 773,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							"aria-hidden": true,
							className: `pointer-events-none absolute inset-0 overflow-hidden opacity-0 transition-opacity duration-150 group-data-[moving]/frame:opacity-100 ${corners}`,
							children: [
								"inset-y-0 left-1/3 w-px",
								"inset-y-0 left-2/3 w-px",
								"inset-x-0 top-1/3 h-px",
								"inset-x-0 top-2/3 h-px"
							].map((line) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `absolute bg-white/70 shadow-[0_0_2px_rgb(0_0_0/0.5)] ${line}` }, line, false, {
								fileName: _jsxFileName,
								lineNumber: 782,
								columnNumber: 15
							}, this))
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 780,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							"aria-hidden": true,
							className: `pointer-events-none absolute inset-0 inset-ring inset-ring-white/60 ${corners}`
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 785,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ImageCropperSelection, {
							ref: selection,
							"aria-label": cropLabel,
							"aria-valuetext": text ?? void 0,
							className: `inset-0! size-full! outline-none focus-visible:outline-2 focus-visible:outline-offset-[12px] focus-visible:outline-solid focus-visible:outline-[#3291FF] group-data-hand/frame:outline-none! ${corners}`
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 786,
							columnNumber: 11
						}, this),
						free && !disabled && crop && EDGES.map(({ edge, sides, place, mark }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Pull, {
							edge,
							sides,
							place,
							mark,
							crop,
							natural,
							text,
							label: edge && edgeLabel(edge),
							view
						}, place, false, {
							fileName: _jsxFileName,
							lineNumber: 787,
							columnNumber: 85
						}, this))
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 768,
					columnNumber: 9
				}, this),
				url && loading && !error && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "absolute inset-0 grid place-items-center",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSpinner, {
						size: "lg",
						label: loadingLabel,
						delay: 300
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 791,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 790,
					columnNumber: 11
				}, this),
				error && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "absolute inset-0 grid place-items-center",
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyState, {
						size: "sm",
						kind: "error",
						title: errorLabel
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 796,
						columnNumber: 13
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 795,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 747,
			columnNumber: 7
		}, this), controls && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			ref: tools,
			className: `absolute inset-x-2 bottom-2 flex items-center gap-4 transition-opacity duration-200 ${there ? "" : "invisible opacity-0"}`,
			children: [
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					dir: "ltr",
					className: "flex min-w-0 flex-1 items-center gap-3 pl-2 *:last:shrink-0 rtl:pr-2 rtl:pl-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
							name: "minus",
							className: disabled ? "opacity-40" : "opacity-60"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 803,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(RangeSlider, {
							label: "",
							ariaLabel: zoomLabel,
							disabled,
							theme: "dark",
							min: 1,
							max: most,
							step: .01,
							value: zoom,
							onChange: (value) => void control.setZoom(value),
							showValue: false
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 804,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
							name: "plus",
							className: disabled ? "opacity-40" : "opacity-60"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 805,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 802,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButtonGroup, {
					"aria-label": `${rotateLabel}, ${flipLabel}`,
					disabled,
					backdrop: "[data-glass-stage]",
					children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Turn, {
						tips,
						label: rotateLabel,
						onClick: () => void control.rotate(1),
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "rotate" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 810,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 809,
						columnNumber: 13
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Turn, {
						tips,
						label: flipLabel,
						onClick: () => void control.flip(),
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Flip, {}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 813,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 812,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 808,
					columnNumber: 11
				}, this),
				/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Tip, { controller: tips }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 816,
					columnNumber: 11
				}, this)
			]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 801,
			columnNumber: 9
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 746,
		columnNumber: 5
	}, this);
}
/** A side or a corner of a free frame. A side is a slider to the keyboard and to a screen reader; a corner is two of them, for the pointer. */
function Pull({ edge, sides, place, mark, label, crop, natural, text, view }) {
	const upright = sides.across === 0;
	const keys = (event) => {
		const [axis, by] = KEY_STEP[event.key] ?? [];
		if (!axis || !by || event.altKey || event.ctrlKey || event.metaKey || !sides[axis]) return;
		event.preventDefault();
		view.current?.nudge(sides, by * (event.shiftKey ? 10 : 1), event.nativeEvent);
	};
	const all = lying(natural, crop.rotation);
	const value = upright ? crop.height : crop.width;
	const most = {
		top: crop.y + crop.height,
		left: crop.x + crop.width,
		right: all.width - crop.x,
		bottom: all.height - crop.y
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		...edge ? {
			role: "slider",
			tabIndex: 0,
			"aria-label": label,
			"aria-orientation": upright ? "vertical" : "horizontal",
			"aria-valuenow": value,
			"aria-valuemin": 1,
			"aria-valuemax": most[edge],
			"aria-valuetext": text ?? void 0,
			onKeyDown: keys
		} : { "aria-hidden": true },
		onPointerDown: (event) => {
			event.preventDefault();
			event.stopPropagation();
			view.current?.down(event.nativeEvent, sides);
		},
		className: `group/pull absolute grid touch-none place-items-center outline-none transition-opacity duration-150 starting:opacity-0 ${place}`,
		children: edge && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: `rounded-full bg-white shadow-[0_0_3px_rgb(0_0_0/0.45)] group-focus-visible/pull:outline-2 group-focus-visible/pull:outline-offset-2 group-focus-visible/pull:outline-solid group-focus-visible/pull:outline-[#3291FF] forced-colors:group-focus-visible/pull:bg-[Highlight]! ${mark}` }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 848,
			columnNumber: 16
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 836,
		columnNumber: 5
	}, this);
}
function GlassImageCropper({ src, alt = "", aspect = "free", shape = "rect", maxZoom = 4, minWidth = 1, controller, controls = true, disabled = false, cropLabel = "Crop", positionLabel, edgeLabel = (edge) => EDGE_NAME[edge], zoomLabel = "Zoom", rotateLabel = "Rotate", flipLabel = "Flip", loadingLabel = "Loading", errorLabel = "This picture cannot be shown", className = "", stageClassName = "", ref, ...rest }) {
	const [own] = (0, import_react.useState)(createImageCropperController);
	const control = controller ?? own;
	const held = useFileUrl(src);
	const url = typeof src === "string" ? src : held;
	const round = shape === "round";
	const ratio = round ? 1 : aspect === "free" ? void 0 : aspect;
	(0, import_react.useImperativeHandle)(ref, () => ({ getCropped: async ({ type = "image/png", quality, width } = {}) => {
		const crop = control.getCrop();
		if (!url || !crop) throw new Error("There is no picture to crop.");
		const cut = await cropImage(url, crop, {
			type,
			quality,
			width,
			shape: round && type !== "image/jpeg" ? "circle" : "rectangle"
		});
		return src instanceof File ? new File([cut], cut.name.replace("image", src.name.replace(/\.[^.]*$/, "")), { type: cut.type }) : cut;
	} }), [
		control,
		src,
		url,
		round
	]);
	const width = upTo(className, "w-96");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ImageCropper, {
		...rest,
		src: url,
		mode: "frame",
		aspectRatio: ratio,
		shape: round ? "circle" : "rectangle",
		maxZoom,
		minWidth,
		disabled,
		controller: control,
		className: `not-prose ${width} ${className}`,
		children: ({ crop, zoom, loading, error }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Inside, {
			alt,
			maxZoom,
			minWidth,
			controls,
			disabled,
			cropLabel,
			positionLabel,
			edgeLabel,
			zoomLabel,
			rotateLabel,
			flipLabel,
			loadingLabel,
			errorLabel,
			stageClassName,
			ratio,
			round,
			control,
			crop,
			zoom,
			loading,
			error,
			url
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 899,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 897,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassImageCropper as t };
