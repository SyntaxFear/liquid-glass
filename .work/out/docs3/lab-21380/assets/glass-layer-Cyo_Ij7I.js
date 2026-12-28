import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { D as tempoOf, E as surfaceColorOf, S as rgbCss, T as stepSpring, _ as getGlassEngine, b as mixRgb, d as PULL, g as cohesionSoftness, h as clamp, m as TEMPO_CSS, p as SPRINGS, t as BUD, v as glassHostOf, w as smooth$1, x as onGlassTempo, y as lerp } from "./engine-BkCMjP0V.js";
//#region src/components/liquid-glass/dom-snapshot.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var CORNERS = [
	"TopLeft",
	"TopRight",
	"BottomRight",
	"BottomLeft"
];
/**
* The corners of a box as the page rounds them. Four corners alike, in px, are one length, as
* they always were; a box rounded on one side only (a dome, a bowl) or by a share of its size has
* each corner's own two radii, which the canvas fits to the box as CSS does.
*/
function radiusOf(style, w, h) {
	const all = style.borderRadius;
	if (all && !all.includes("%") && !all.includes(" ") && !all.includes("/")) return Math.min(parseFloat(all) || 0, w / 2, h / 2);
	const first = style.borderTopLeftRadius;
	if (!first.includes("%") && !first.includes(" ") && first === style.borderTopRightRadius && first === style.borderBottomRightRadius && first === style.borderBottomLeftRadius) return Math.min(parseFloat(first) || 0, w / 2, h / 2);
	const corner = (token, span) => Math.min(1e6, Math.max(0, lengthOf(token, span)));
	return CORNERS.map((name) => {
		const [rx = "0", ry = rx] = style[`border${name}Radius`].split(" ");
		return {
			x: corner(rx, w),
			y: corner(ry, h)
		};
	});
}
var isRounded = (radius) => typeof radius === "number" ? radius > 0 : radius.some((corner) => corner.x > 0 && corner.y > 0);
/** The corners of a box `by` px inside this one. */
var insetRadius = (radius, by) => typeof radius === "number" ? Math.max(0, radius - by) : radius.map((corner) => ({
	x: Math.max(0, corner.x - by),
	y: Math.max(0, corner.y - by)
}));
var isVisibleColor = (color) => !!color && color !== "transparent" && !/rgba\(.*,\s*0\)$/.test(color) && !/\/\s*0\)$/.test(color);
/** Splits on a separator that is not inside parentheses: "a(1, 2), b" → ["a(1, 2)", "b"]. */
function splitTop(text, separator) {
	const parts = [];
	let depth = 0;
	let start = 0;
	for (let i = 0; i < text.length; i++) {
		const ch = text[i];
		if (ch === "(") depth++;
		else if (ch === ")") depth--;
		else if (ch === separator && depth === 0) {
			parts.push(text.slice(start, i));
			start = i + 1;
		}
	}
	parts.push(text.slice(start));
	return parts.map((part) => part.trim()).filter(Boolean);
}
/** "40%" or "12px" of a span. */
var lengthOf = (token, span) => token.endsWith("%") ? span * parseFloat(token) / 100 : parseFloat(token) || 0;
/** One axis of a CSS position ("25%", "12px", "right", "calc(100% - 8px)") inside `free` px of room. */
function along(token, free) {
	if (!token) return free / 2;
	const calc = /^calc\(([-\d.]+)% ([+-]) ([\d.]+)px\)$/.exec(token);
	if (calc) return free * Number(calc[1]) / 100 + (calc[2] === "-" ? -1 : 1) * Number(calc[3]);
	if (/^-?[\d.]/.test(token)) return lengthOf(token, free);
	return token === "left" || token === "top" ? 0 : token === "right" || token === "bottom" ? free : free / 2;
}
/** `background-position`, `object-position` and a gradient's `at …` as an offset into the free room. */
function placeOf(position, freeX, freeY) {
	let [a, b, c, d] = splitTop(position, " ");
	if (d) return [a === "right" ? freeX - along(b, freeX) : along(b, freeX), c === "bottom" ? freeY - along(d, freeY) : along(d, freeY)];
	if (a === "top" || a === "bottom" || b === "left" || b === "right") [a, b] = [b, a];
	return [along(a, freeX), along(b, freeY)];
}
var verdicts = /* @__PURE__ */ new WeakMap();
/**
* Is this source safe to draw? One image without CORS (or an SVG, in some browsers)
* taints the whole canvas and WebGL can then no longer read it, so each source is
* tried once on a 1×1 canvas first. `key` is whatever makes it a different picture.
*/
function isClean(source, key = "") {
	const known = verdicts.get(source);
	if (known && known.key === key) return known.ok;
	let ok = false;
	try {
		const probe = document.createElement("canvas");
		probe.width = probe.height = 1;
		const ctx = probe.getContext("2d", { willReadFrequently: true });
		if (ctx) {
			ctx.drawImage(source, 0, 0, 1, 1);
			ctx.getImageData(0, 0, 1, 1);
			ok = true;
		}
	} catch {}
	verdicts.set(source, {
		key,
		ok
	});
	return ok;
}
var waiting = /* @__PURE__ */ new WeakMap();
/** True once the image can be drawn. Until then `onStale` is called when it arrives. */
function isLoaded(image, onStale) {
	if (image.complete) return image.naturalWidth > 0;
	if (!onStale) return false;
	let callbacks = waiting.get(image);
	if (!callbacks) {
		const pending = callbacks = /* @__PURE__ */ new Set();
		waiting.set(image, pending);
		image.addEventListener("load", () => {
			waiting.delete(image);
			pending.forEach((notify) => notify());
		}, { once: true });
	}
	callbacks.add(onStale);
	return false;
}
var isSameOrigin = (src) => {
	try {
		const url = new URL(src, location.href);
		return url.protocol === "data:" || url.protocol === "blob:" || url.origin === location.origin;
	} catch {
		return false;
	}
};
var copies = /* @__PURE__ */ new Map();
/** Our own copy of an image by URL: a CSS background, or an <img> the page loaded without CORS. */
function imageCopy(src) {
	let image = copies.get(src);
	if (!image) {
		if (copies.size > 200) copies.clear();
		image = new Image();
		if (!isSameOrigin(src)) image.crossOrigin = "anonymous";
		image.decoding = "async";
		image.src = src;
		copies.set(src, image);
	}
	return image;
}
/** Draws an image or a video frame into its box the way `object-fit` and `object-position` place it. */
function drawFitted(ctx, source, sw, sh, box, radius, style) {
	const fit = style.objectFit;
	let w = box.w;
	let h = box.h;
	if (fit !== "fill") {
		const contain = Math.min(box.w / sw, box.h / sh);
		const k = fit === "cover" ? Math.max(box.w / sw, box.h / sh) : fit === "none" ? 1 : fit === "scale-down" ? Math.min(1, contain) : contain;
		w = sw * k;
		h = sh * k;
	}
	const [ox, oy] = placeOf(style.objectPosition, box.w - w, box.h - h);
	const clips = isRounded(radius) || w > box.w + .5 || h > box.h + .5;
	if (clips) {
		ctx.save();
		ctx.beginPath();
		ctx.roundRect(box.x, box.y, box.w, box.h, radius);
		ctx.clip();
	}
	ctx.drawImage(source, box.x + ox, box.y + oy, w, h);
	if (clips) ctx.restore();
}
var svgCache = /* @__PURE__ */ new WeakMap();
/** Set when this browser treats an SVG image as unreadable: icons are then left out. */
var svgTaints = false;
/**
* Draws an inline SVG as an image. Colours that come from classes are inlined first.
* Built once per element and rebuilt when the colour, the cache key or the size
* changes, so an animated SVG keeps its first frame instead of rebuilding every call.
*/
function drawSvg(ctx, svg, color, box, onStale, cacheKey) {
	if (svgTaints) return;
	const key = `${color}|${cacheKey}|${Math.round(box.w)}x${Math.round(box.h)}`;
	let entry = svgCache.get(svg);
	if (!entry || entry.key !== key) {
		const clone = svg.cloneNode(true);
		const originals = [svg, ...svg.querySelectorAll("*")];
		const clones = [clone, ...clone.querySelectorAll("*")];
		originals.forEach((original, i) => {
			const style = getComputedStyle(original);
			const target = clones[i];
			target.removeAttribute("class");
			target.style.fill = style.fill;
			target.style.stroke = style.stroke;
			target.style.animation = "none";
		});
		clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
		clone.setAttribute("width", String(box.w));
		clone.setAttribute("height", String(box.h));
		clone.style.color = color;
		const image = new Image();
		image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(clone))}`;
		entry = {
			key,
			image
		};
		svgCache.set(svg, entry);
	}
	if (!isLoaded(entry.image, onStale)) return;
	if (isClean(entry.image)) ctx.drawImage(entry.image, box.x, box.y, box.w, box.h);
	else svgTaints = true;
}
function parseStops(args, currentColor) {
	const stops = [];
	for (const arg of args) {
		const tokens = splitTop(arg, " ");
		const positions = [];
		while (tokens.length && /^-?[\d.]+(%|px)$/.test(tokens[tokens.length - 1])) positions.unshift(tokens.pop());
		if (!tokens.length) continue;
		const color = tokens.join(" ").replace(/currentcolor/gi, currentColor);
		if (!positions.length) stops.push({
			color,
			at: null,
			px: false
		});
		for (const position of positions) stops.push({
			color,
			at: parseFloat(position),
			px: position.endsWith("px")
		});
	}
	return stops.length > 1 ? stops : null;
}
/** One layer of a computed `background-image`; null for what is not supported (conic gradients, image-set…). */
function parseImage(text, currentColor) {
	const url = /^url\((['"]?)(.*)\1\)$/.exec(text);
	if (url) return {
		kind: "url",
		src: url[2]
	};
	const gradient = /^(repeating-)?(linear|radial)-gradient\(([\s\S]*)\)$/.exec(text);
	if (!gradient) return null;
	const repeating = !!gradient[1];
	const args = splitTop(gradient[3], ",");
	const first = args[0] ?? "";
	const head = first.replace(/\bin\s+[\w-]+(\s+\w+\s+hue)?/i, "").trim();
	const spaceOnly = head === "" && first !== "";
	if (gradient[2] === "linear") {
		let angle = Math.PI;
		let corner = "";
		let isDirection = spaceOnly;
		if (/^to\s/.test(head)) {
			const v = /top/.test(head) ? "t" : /bottom/.test(head) ? "b" : "";
			const hz = /left/.test(head) ? "l" : /right/.test(head) ? "r" : "";
			if (v && hz) corner = v + hz;
			else angle = {
				t: 0,
				r: Math.PI / 2,
				b: Math.PI,
				l: Math.PI * 1.5
			}[v || hz] ?? Math.PI;
			isDirection = true;
		} else if (/^-?[\d.]+(deg|grad|rad|turn)$/.test(head)) {
			const n = parseFloat(head);
			angle = head.endsWith("turn") ? n * Math.PI * 2 : head.endsWith("grad") ? n * Math.PI / 200 : head.endsWith("rad") ? n : n * Math.PI / 180;
			isDirection = true;
		}
		const stops = parseStops(isDirection ? args.slice(1) : args, currentColor);
		return stops && {
			kind: "linear",
			repeating,
			stops,
			angle,
			corner
		};
	}
	const isShape = spaceOnly || /^(circle|ellipse|closest-|farthest-|at\s|-?[\d.]+(px|%))/.test(head);
	const [shape = "", at = "center"] = isShape ? head.split(/\s*\bat\s+/) : [];
	const size = shape.match(/-?[\d.]+(px|%)/g) ?? [];
	const stops = parseStops(isShape ? args.slice(1) : args, currentColor);
	return stops && {
		kind: "radial",
		repeating,
		stops,
		circle: /circle/.test(shape) || size.length === 1,
		extent: /(closest|farthest)-(side|corner)/.exec(shape)?.[0] ?? "farthest-corner",
		size,
		at
	};
}
var parsed = /* @__PURE__ */ new Map();
function imagesOf(style) {
	const value = style.backgroundImage;
	const key = /currentcolor/i.test(value) ? `${value}|${style.color}` : value;
	let images = parsed.get(key);
	if (!images) {
		if (parsed.size > 300) parsed.clear();
		images = splitTop(value, ",").map((image) => parseImage(image, style.color));
		parsed.set(key, images);
	}
	return images;
}
/** A stop's colour at zero alpha. CSS fades in premultiplied colour, canvas does not, so "transparent" has to keep the hue next to it. */
function clearOf(color) {
	const legacy = /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)/.exec(color);
	if (legacy) return `rgba(${legacy[1]}, ${legacy[2]}, ${legacy[3]}, 0)`;
	const modern = /^([a-z-]+\([^/)]+?)\s*(\/[^)]*)?\)$/.exec(color);
	return modern ? `${modern[1]} / 0)` : color;
}
/**
* Resolves stop positions along a gradient line `length` px long. Returns the part of
* the line the stops span (`from`..`to`, as fractions of it) and each stop inside that
* part (0..1). `reach`: how far along the line the box extends (repeats cover it).
*/
function rampOf(stops, length, repeating, reach = 1) {
	const at = stops.map((stop) => stop.at === null ? null : stop.px ? stop.at / Math.max(length, 1e-6) : stop.at / 100);
	if (at[0] === null) at[0] = 0;
	if (at[at.length - 1] === null) at[at.length - 1] = 1;
	for (let i = 1; i < at.length; i++) {
		if (at[i] === null) {
			let j = i;
			while (at[j] === null) j++;
			const a = at[i - 1];
			const b = Math.max(at[j], a);
			for (let k = i; k < j; k++) at[k] = a + (b - a) * (k - i + 1) / (j - i + 1);
		}
		at[i] = Math.max(at[i], at[i - 1]);
	}
	let list = [];
	stops.forEach((stop, i) => {
		const p = at[i];
		const before = stops[i - 1];
		const after = stops[i + 1];
		const fades = !isVisibleColor(stop.color);
		const fromBefore = fades && !!before && isVisibleColor(before.color);
		const toAfter = fades && !!after && isVisibleColor(after.color);
		if (fromBefore) list.push([p, clearOf(before.color)]);
		if (toAfter) list.push([p, clearOf(after.color)]);
		if (!fromBefore && !toAfter) list.push([p, stop.color]);
	});
	let from = list[0][0];
	let to = list[list.length - 1][0];
	const period = to - from;
	if (repeating && period > 1e-4) {
		const first = Math.floor(-from / period);
		const count = Math.ceil((reach - from) / period) - first;
		if (count > 200) return null;
		const one = list;
		list = [];
		for (let k = first; k < first + count; k++) for (const [p, color] of one) list.push([p + k * period, color]);
		from += first * period;
		to = from + count * period;
	}
	const span = Math.max(to - from, .02 / Math.max(length, 1e-6));
	return {
		from,
		to: from + span,
		stops: list.map(([p, color]) => [Math.min(1, Math.max(0, (p - from) / span)), color])
	};
}
/** Fills (0, 0, w, h) with a CSS gradient. */
function fillGradient(ctx, gradient, w, h) {
	if (gradient.kind === "linear") {
		let angle = gradient.angle;
		if (gradient.corner) {
			const base = Math.atan2(h, w);
			angle = {
				tr: base,
				br: Math.PI - base,
				bl: Math.PI + base,
				tl: -base
			}[gradient.corner] ?? base;
		}
		const sin = Math.sin(angle);
		const cos = Math.cos(angle);
		const length = Math.abs(w * sin) + Math.abs(h * cos);
		const ramp = rampOf(gradient.stops, length, gradient.repeating);
		if (!ramp) return;
		const x = (t) => w / 2 + sin * length * (t - .5);
		const y = (t) => h / 2 - cos * length * (t - .5);
		const fill = ctx.createLinearGradient(x(ramp.from), y(ramp.from), x(ramp.to), y(ramp.to));
		for (const [p, color] of ramp.stops) fill.addColorStop(p, color);
		ctx.fillStyle = fill;
		ctx.fillRect(0, 0, w, h);
		return;
	}
	const [cx, cy] = placeOf(gradient.at, w, h);
	const dx = [Math.abs(cx), Math.abs(w - cx)];
	const dy = [Math.abs(cy), Math.abs(h - cy)];
	const pick = gradient.extent.startsWith("closest") ? Math.min : Math.max;
	let rx = pick(...dx);
	let ry = pick(...dy);
	if (gradient.size.length) {
		rx = lengthOf(gradient.size[0], w);
		ry = gradient.size[1] ? lengthOf(gradient.size[1], h) : rx;
	} else if (gradient.circle) rx = ry = gradient.extent.endsWith("corner") ? Math.hypot(rx, ry) : pick(rx, ry);
	else if (gradient.extent.endsWith("corner")) {
		rx *= Math.SQRT2;
		ry *= Math.SQRT2;
	}
	if (rx < .01 || ry < .01) return;
	const ramp = rampOf(gradient.stops, rx, gradient.repeating, Math.hypot(Math.max(...dx) / rx, Math.max(...dy) / ry));
	if (!ramp) return;
	const inner = Math.max(0, rx * ramp.from);
	const fill = ctx.createRadialGradient(0, 0, inner, 0, 0, Math.max(rx * ramp.to, inner + .001));
	for (const [p, color] of ramp.stops) fill.addColorStop(p, color);
	ctx.save();
	ctx.translate(cx, cy);
	ctx.scale(1, ry / rx);
	ctx.fillStyle = fill;
	ctx.fillRect(-cx, -cy * rx / ry, w, h * rx / ry);
	ctx.restore();
}
/**
* Paints an element's `background-image` layers. `area` is the box they are sized and
* positioned in, `bounds` the part of it worth painting. The caller has clipped to the box.
*/
function paintBackgrounds(ctx, style, area, bounds, onStale) {
	const images = imagesOf(style);
	const sizes = splitTop(style.backgroundSize, ",");
	const positions = splitTop(style.backgroundPosition, ",");
	const repeats = splitTop(style.backgroundRepeat, ",");
	for (let n = images.length - 1; n >= 0; n--) {
		const image = images[n];
		if (!image) continue;
		let source = null;
		let tw = area.w;
		let th = area.h;
		if (image.kind === "url") {
			source = imageCopy(image.src);
			if (!isLoaded(source, onStale) || !isClean(source)) continue;
			tw = source.naturalWidth;
			th = source.naturalHeight;
		}
		const size = sizes[n % sizes.length] ?? "auto";
		if (size === "cover" || size === "contain") {
			const k = (size === "cover" ? Math.max : Math.min)(area.w / tw, area.h / th);
			tw *= k;
			th *= k;
		} else {
			const [sw = "auto", sh = "auto"] = splitTop(size, " ");
			const ratio = tw / th;
			if (sw !== "auto") tw = lengthOf(sw, area.w);
			if (sh !== "auto") th = lengthOf(sh, area.h);
			if (source && sw !== "auto" && sh === "auto") th = tw / ratio;
			if (source && sw === "auto" && sh !== "auto") tw = th * ratio;
		}
		if (!(tw >= .5 && th >= .5)) continue;
		const [ox, oy] = placeOf(positions[n % positions.length] ?? "0% 0%", area.w - tw, area.h - th);
		const repeat = repeats[n % repeats.length] ?? "repeat";
		const [repeatX, repeatY = repeatX] = repeat.split(" ");
		const tilesX = repeat !== "repeat-y" && repeatX !== "no-repeat";
		const tilesY = repeat !== "repeat-x" && repeatY !== "no-repeat";
		const x0 = area.x + ox;
		const y0 = area.y + oy;
		const i0 = tilesX ? Math.floor((bounds.x - x0) / tw) : 0;
		const i1 = tilesX ? Math.floor((bounds.x + bounds.w - x0 - .01) / tw) : 0;
		const j0 = tilesY ? Math.floor((bounds.y - y0) / th) : 0;
		const j1 = tilesY ? Math.floor((bounds.y + bounds.h - y0 - .01) / th) : 0;
		if ((i1 - i0 + 1) * (j1 - j0 + 1) > 400) continue;
		try {
			for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
				ctx.save();
				ctx.translate(x0 + i * tw, y0 + j * th);
				if (source) ctx.drawImage(source, 0, 0, tw, th);
				else fillGradient(ctx, image, tw, th);
				ctx.restore();
			}
		} catch {
			ctx.restore();
		}
	}
}
/** Draws one text node line by line, where the page laid it out and in its own font. */
function drawText(ctx, node, style, originX, originY, lang, isVisible, range) {
	const raw = node.textContent ?? "";
	let text = raw.replace(/\s+/g, " ").trim();
	if (!text) return;
	range.selectNodeContents(node);
	const lines = [...range.getClientRects()].filter((rect) => rect.width > .5);
	if (!lines.some(isVisible)) return;
	const transform = style.textTransform;
	if (transform === "uppercase") text = text.toLocaleUpperCase(lang);
	else if (transform === "lowercase") text = text.toLocaleLowerCase(lang);
	else if (transform === "capitalize") text = text.replace(/(^|\s)(\S)/g, (_, gap, letter) => gap + letter.toUpperCase());
	const rtl = style.direction === "rtl";
	ctx.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
	if ("letterSpacing" in ctx) ctx.letterSpacing = style.letterSpacing === "normal" ? "0px" : style.letterSpacing;
	ctx.direction = rtl ? "rtl" : "ltr";
	ctx.textAlign = "left";
	ctx.fillStyle = style.color;
	ctx.textBaseline = "alphabetic";
	const metrics = ctx.measureText("Hgİş");
	const ascent = metrics.fontBoundingBoxAscent;
	const descent = metrics.fontBoundingBoxDescent;
	const space = ctx.measureText(" ").width;
	const words = text.split(" ");
	let next = 0;
	lines.forEach((rect, i) => {
		let line = "";
		if (i === lines.length - 1) line = words.slice(next).join(" ");
		else while (next < words.length) {
			const candidate = line ? `${line} ${words[next]}` : words[next];
			if (line && ctx.measureText(candidate).width > rect.width + 1) break;
			line = candidate;
			next++;
		}
		if (!line || !isVisible(rect)) return;
		const lead = i === 0 && !rtl && /^\s/.test(raw) && rect.width - ctx.measureText(line).width > space * .5 ? space : 0;
		const baseline = rect.top - originY + (rect.height - (ascent + descent)) / 2 + ascent;
		ctx.fillText(line, rect.left - originX + lead, baseline);
	});
	return lines;
}
var scratch;
/**
* Blurs a box of the canvas in place (the counterpart of `backdrop-filter: blur()`).
* Like CSS, only what is inside the box is blurred and its edge pixels repeat outwards,
* so content next to a frosted bar does not bleed into it.
*/
function blurBackdrop(ctx, box, radius, blurPx) {
	const matrix = ctx.getTransform();
	const scale = matrix.a;
	const scaleY = matrix.d;
	const left = Math.max(0, Math.floor(box.x * scale + matrix.e));
	const top = Math.max(0, Math.floor(box.y * scaleY + matrix.f));
	const w = Math.min(ctx.canvas.width, Math.ceil((box.x + box.w) * scale + matrix.e)) - left;
	const h = Math.min(ctx.canvas.height, Math.ceil((box.y + box.h) * scaleY + matrix.f)) - top;
	if (w < 1 || h < 1) return;
	const pad = Math.ceil(blurPx * scale * 3);
	scratch ??= document.createElement("canvas");
	scratch.width = w + 2 * pad;
	scratch.height = h + 2 * pad;
	const copy = scratch.getContext("2d");
	if (!copy) return;
	copy.imageSmoothingEnabled = false;
	copy.drawImage(ctx.canvas, left, top, w, h, pad, pad, w, h);
	copy.drawImage(scratch, pad, pad, 1, h, 0, pad, pad, h);
	copy.drawImage(scratch, pad + w - 1, pad, 1, h, pad + w, pad, pad, h);
	copy.drawImage(scratch, 0, pad, w + 2 * pad, 1, 0, 0, w + 2 * pad, pad);
	copy.drawImage(scratch, 0, pad + h - 1, w + 2 * pad, 1, 0, pad + h, w + 2 * pad, pad);
	ctx.save();
	ctx.beginPath();
	ctx.roundRect(box.x, box.y, box.w, box.h, radius);
	ctx.clip();
	ctx.setTransform(1, 0, 0, 1, 0, 0);
	ctx.globalAlpha = 1;
	ctx.clearRect(left, top, w, h);
	ctx.filter = `blur(${blurPx * scale}px)`;
	ctx.drawImage(scratch, left - pad, top - pad);
	ctx.restore();
}
/**
* An element's mask when it is one gradient laid over its whole box (`mask-image` with the size,
* place and repeat it has unless told otherwise): a fade at an edge, a band of a progressive
* blur. Null for no mask and for every other kind, which is left unseen as before.
*/
function maskOf(style, box) {
	const value = style.maskImage || style.webkitMaskImage;
	if (!value || value === "none" || !value.includes("gradient(")) return null;
	if (splitTop(value, ",").length !== 1) return null;
	const size = style.maskSize || "auto";
	const place = style.maskPosition || "0% 0%";
	if (size !== "auto" && size !== "auto auto" || !/^(0%|0px) (0%|0px)$/.test(place)) return null;
	const span = /gradient\(\s*(to\s+(left|right)\s*,|(90|270|-90)deg)/.test(value) ? box.w : box.h;
	const text = value.replace(/calc\(\s*(-?[\d.]+)%\s*([+-])\s*([\d.]+)px\s*\)/g, (_, share, sign, px) => `${span * Number(share) / 100 + (sign === "-" ? -1 : 1) * Number(px)}px`);
	if (text.includes("calc(")) return null;
	const image = parseImage(text, style.color);
	return image && image.kind !== "url" ? image : null;
}
/** Two canvases for each mask inside another: what was there before the element, and the element. */
var maskScratch = [];
var maskDepth = 0;
/**
* Paints an element through its mask: what `paint` draws shows as much as the mask says, and what
* was there before it shows through the rest. As on the page, nothing of the element shows
* outside its box. The two are weighed pixel by pixel (before × (1 − mask) + after × mask), so a
* backdrop blur under a mask blurs only where its mask lets it.
*/
function paintMasked(ctx, box, mask, paint) {
	const matrix = ctx.getTransform();
	const left = Math.max(0, Math.floor(box.x * matrix.a + matrix.e));
	const top = Math.max(0, Math.floor(box.y * matrix.d + matrix.f));
	const w = Math.min(ctx.canvas.width, Math.ceil((box.x + box.w) * matrix.a + matrix.e)) - left;
	const h = Math.min(ctx.canvas.height, Math.ceil((box.y + box.h) * matrix.d + matrix.f)) - top;
	if (w < 1 || h < 1) return;
	const pair = maskScratch[maskDepth] ??= [document.createElement("canvas"), document.createElement("canvas")];
	const [before, after] = pair.map((canvas) => {
		canvas.width = w;
		canvas.height = h;
		return canvas.getContext("2d");
	});
	if (!before || !after) return void paint();
	before.drawImage(ctx.canvas, left, top, w, h, 0, 0, w, h);
	ctx.save();
	ctx.beginPath();
	ctx.rect(box.x, box.y, box.w, box.h);
	ctx.clip();
	maskDepth++;
	try {
		paint();
	} finally {
		maskDepth--;
		ctx.restore();
	}
	after.drawImage(ctx.canvas, left, top, w, h, 0, 0, w, h);
	try {
		for (const [side, mode] of [[before, "destination-out"], [after, "destination-in"]]) {
			side.globalCompositeOperation = mode;
			side.setTransform(matrix.a, 0, 0, matrix.d, matrix.e - left + box.x * matrix.a, matrix.f - top + box.y * matrix.d);
			fillGradient(side, mask, box.w, box.h);
			side.setTransform(1, 0, 0, 1, 0, 0);
			side.globalCompositeOperation = "source-over";
		}
	} catch {
		return;
	}
	ctx.save();
	ctx.setTransform(1, 0, 0, 1, 0, 0);
	ctx.globalAlpha = 1;
	ctx.filter = "none";
	ctx.clearRect(left, top, w, h);
	ctx.drawImage(pair[0], left, top);
	ctx.globalCompositeOperation = "lighter";
	ctx.drawImage(pair[1], left, top);
	ctx.restore();
}
/**
* Where a child paints among its siblings (CSS 2.1 appendix E, per parent):
* 0 negative z-index, 1 content in the flow, 2 positioned and stacking boxes, 3 positive z-index.
*/
function layerOf(style, inFlexOrGrid) {
	const positioned = style.position !== "static";
	const z = (positioned || inFlexOrGrid) && style.zIndex !== "auto" ? parseInt(style.zIndex, 10) || 0 : 0;
	if (z) return [z < 0 ? 0 : 3, z];
	return [positioned || style.opacity !== "1" || style.transform !== "none" || style.filter !== "none" || style.isolation === "isolate" || (style.backdropFilter || "none") !== "none" ? 2 : 1, 0];
}
/**
* Paints `root` and everything inside it into `ctx`. The context must already be
* scaled so that one unit is one CSS px. Boxes that clip their overflow clip their
* children; fixed and sticky elements are painted last, on top.
*/
/** A computed `clip-path` of the `inset()` or `path()` kind as a canvas path; anything else is not clipped. */
function clipShape(value, box) {
	if (!value || value === "none") return null;
	const path = /^path\((?:[a-z-]+\s*,\s*)?["']([^]*)["']\)$/.exec(value);
	if (path) {
		const shape = new Path2D();
		shape.addPath(new Path2D(path[1]), new DOMMatrix().translate(box.x, box.y));
		return shape;
	}
	const inset = /^inset\((.*)\)$/.exec(value);
	if (!inset) return null;
	const [sides, round = ""] = inset[1].split(/\s+round\s+/);
	const length = (token, of) => token.endsWith("%") ? parseFloat(token) / 100 * of : parseFloat(token) || 0;
	const t = sides.trim().split(/\s+/);
	const top = length(t[0], box.h);
	const right = length(t[1] ?? t[0], box.w);
	const bottom = length(t[2] ?? t[0], box.h);
	const left = length(t[3] ?? t[1] ?? t[0], box.w);
	const w = Math.max(0, box.w - left - right);
	const h = Math.max(0, box.h - top - bottom);
	const shape = new Path2D();
	shape.roundRect(box.x + left, box.y + top, w, h, Math.min(round ? length(round.trim().split(/\s+/)[0], Math.min(w, h)) : 0, w / 2, h / 2));
	return shape;
}
var SIDES = [
	"Top",
	"Right",
	"Bottom",
	"Left"
];
/** The point as far past `p` as `q` is before it. */
var past = (p, q) => [2 * p[0] - q[0], 2 * p[1] - q[1]];
/** Screen-reader-only text (a 1 px square) and empty boxes: never painted. */
var isEmpty = (rect) => rect.width <= 0 || rect.height <= 0 || rect.width <= 1 && rect.height <= 1;
var locale;
/** The page's language as a locale, worked out once for each value of `lang`. */
function localeOf(lang) {
	if (locale?.of === lang) return locale.is;
	let is;
	try {
		is = Intl.getCanonicalLocales(lang)[0];
	} catch {}
	locale = {
		of: lang,
		is
	};
	return is;
}
/** A line of text counts as inside a rectangle from this many px of it, each way. */
var TEXT_IN = 4;
/** Whether a line of the page's text lies behind `host` (its own is left out). A walk of what is under it: ask when it has come to rest. */
function textBehind(host) {
	const ctx = (probe ??= document.createElement("canvas")).getContext("2d");
	if (!ctx) return false;
	probe.width = probe.height = 1;
	const r = host.getBoundingClientRect();
	const found = {
		pinned: [],
		touched: false,
		loose: false,
		text: false,
		within: r
	};
	drawDom(ctx, document.body, {
		origin: r,
		region: r,
		skip: (el) => el === host || el.hasAttribute("data-glass-skip"),
		found
	});
	return found.text;
}
var probe;
function drawDom(ctx, root, options) {
	const { origin, region, pinnedIn, skip, onStale, cacheKey = document.documentElement.className, found } = options;
	const originX = origin.left;
	const originY = origin.top;
	const deferred = [];
	const intersects = (rect) => !region || rect.right > region.left && rect.left < region.right && rect.bottom > region.top && rect.top < region.bottom;
	const lang = localeOf(document.documentElement.lang);
	const range = document.createRange();
	const walk = (element, parentOpacity, isDeferred = false, style = getComputedStyle(element), measured) => {
		if (skip?.(element)) return;
		const display = style.display;
		if (display === "none" || style.visibility === "hidden") return;
		const opacity = parentOpacity * Number(style.opacity);
		if (opacity < .01) return;
		const position = isDeferred || element === root ? "" : style.position;
		if (position === "fixed" || position === "sticky") {
			deferred.push({
				element,
				opacity: parentOpacity
			});
			found?.pinned.push(element);
			return;
		}
		const drawChildren = () => {
			const inFlexOrGrid = /flex|grid/.test(display);
			const children = [];
			if (style.contentVisibility === "hidden") return;
			const summary = element instanceof HTMLDetailsElement && !element.open ? element.querySelector(":scope > summary") : void 0;
			for (const node of element.childNodes) {
				if (summary !== void 0 && node !== summary) continue;
				if (!(node instanceof Element)) {
					children.push({
						node,
						childStyle: null,
						layer: 1,
						z: 0
					});
					continue;
				}
				const childStyle = getComputedStyle(node);
				let rect;
				const position = childStyle.position;
				if (position !== "fixed" && position !== "sticky" && childStyle.display !== "contents") {
					rect = node.getBoundingClientRect();
					if (isEmpty(rect) || !intersects(rect)) continue;
				}
				const [layer, z] = layerOf(childStyle, inFlexOrGrid);
				children.push({
					node,
					childStyle,
					layer,
					z,
					rect
				});
			}
			children.sort((a, b) => a.layer - b.layer || a.z - b.z);
			for (const { node, childStyle, rect } of children) if (childStyle) walk(node, opacity, false, childStyle, rect);
			else if (node.nodeType === Node.TEXT_NODE) {
				ctx.globalAlpha = opacity;
				const lines = drawText(ctx, node, style, originX, originY, lang, intersects, range);
				const area = found?.within;
				if (area && !found.text && lines && isVisibleColor(style.color)) found.text = lines.some((l) => Math.min(l.right, area.right) - Math.max(l.left, area.left) > TEXT_IN && Math.min(l.bottom, area.bottom) - Math.max(l.top, area.top) > TEXT_IN);
			}
		};
		if (display === "contents") {
			drawChildren();
			return;
		}
		const rect = measured ?? element.getBoundingClientRect();
		if (isEmpty(rect) || !intersects(rect)) return;
		if (found) {
			if (isDeferred) found.touched = true;
			else if (!found.loose) {
				const inline = element.style;
				found.loose = style.animationName !== "none" || style.backgroundImage !== "none" && style.backgroundAttachment.includes("fixed") || !!inline && !!(inline.transform || inline.translate || inline.rotate || inline.scale);
			}
		}
		const box = {
			x: rect.left - originX,
			y: rect.top - originY,
			w: rect.width,
			h: rect.height
		};
		const shape = clipShape(style.clipPath, box);
		if (shape) {
			ctx.save();
			ctx.clip(shape);
		}
		try {
			const mask = maskOf(style, box);
			if (mask) paintMasked(ctx, box, mask, () => paintBox(element, style, rect, box, opacity, drawChildren, display === "inline"));
			else paintBox(element, style, rect, box, opacity, drawChildren, display === "inline");
		} finally {
			if (shape) ctx.restore();
		}
	};
	/** A box's fill, its background images and its border. */
	const paintFrame = (style, box, rounded) => {
		const hasBox = style.backgroundClip !== "text";
		const fill = hasBox ? style.backgroundColor : "";
		if (hasBox && isVisibleColor(fill)) {
			ctx.beginPath();
			ctx.roundRect(box.x, box.y, box.w, box.h, rounded());
			ctx.fillStyle = fill;
			ctx.fill();
		}
		if (hasBox && style.backgroundImage !== "none") {
			const bounds = { ...box };
			if (region) {
				bounds.x = Math.max(box.x, region.left - originX);
				bounds.y = Math.max(box.y, region.top - originY);
				bounds.w = Math.min(box.x + box.w, region.right - originX) - bounds.x;
				bounds.h = Math.min(box.y + box.h, region.bottom - originY) - bounds.y;
			}
			const area = style.backgroundAttachment.includes("fixed") ? {
				x: -originX,
				y: -originY,
				w: innerWidth,
				h: innerHeight
			} : box;
			ctx.save();
			ctx.beginPath();
			ctx.roundRect(box.x, box.y, box.w, box.h, rounded());
			ctx.clip();
			paintBackgrounds(ctx, style, area, bounds, onStale);
			ctx.restore();
		}
		if (style.borderWidth !== "0px") {
			const sides = SIDES.map((side) => ({
				width: parseFloat(style[`border${side}Width`]) || 0,
				line: style[`border${side}Style`],
				color: style[`border${side}Color`]
			}));
			const [top, right, bottom, left] = sides.map((side) => side.width);
			const even = sides.every((side) => side.width === top && side.line === sides[0].line && side.color === sides[0].color);
			const outer = [
				[box.x, box.y],
				[box.x + box.w, box.y],
				[box.x + box.w, box.y + box.h],
				[box.x, box.y + box.h]
			];
			const inner = [
				[box.x + left, box.y + top],
				[box.x + box.w - right, box.y + top],
				[box.x + box.w - right, box.y + box.h - bottom],
				[box.x + left, box.y + box.h - bottom]
			];
			sides.forEach(({ width, line, color }, i) => {
				if (!(width > 0) || line === "none" || !isVisibleColor(color) || even && i > 0) return;
				ctx.save();
				ctx.beginPath();
				if (even) ctx.roundRect(box.x + width / 2, box.y + width / 2, box.w - width, box.h - width, insetRadius(rounded(), width / 2));
				else {
					const [a, b, c, d] = [
						outer[i],
						outer[(i + 1) % 4],
						inner[(i + 1) % 4],
						inner[i]
					];
					if (isRounded(rounded())) {
						ctx.roundRect(box.x, box.y, box.w, box.h, rounded());
						ctx.clip();
						ctx.beginPath();
					}
					for (const [x, y] of [
						past(a, d),
						past(b, c),
						past(c, b),
						past(d, a)
					]) ctx.lineTo(x, y);
					ctx.clip();
					ctx.beginPath();
					const from = [(a[0] + d[0]) / 2, (a[1] + d[1]) / 2];
					const to = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2];
					ctx.moveTo(...past(from, to));
					ctx.lineTo(...past(to, from));
				}
				ctx.lineWidth = width;
				ctx.strokeStyle = color;
				ctx.setLineDash(line === "dashed" ? [4, 3] : []);
				ctx.stroke();
				ctx.restore();
			});
		}
	};
	const paintBox = (element, style, rect, box, opacity, drawChildren, inline) => {
		let corners;
		const rounded = () => corners ??= radiusOf(style, rect.width, rect.height);
		const backdropBlur = /blur\(([\d.]+)px\)/.exec(style.backdropFilter);
		if (backdropBlur) blurBackdrop(ctx, box, rounded(), Number(backdropBlur[1]));
		ctx.globalAlpha = opacity;
		const lines = inline ? element.getClientRects() : void 0;
		if (lines && lines.length > 1) {
			const whole = (style.boxDecorationBreak || style.getPropertyValue("-webkit-box-decoration-break")) === "clone";
			const rtl = style.direction === "rtl";
			let length = 0;
			for (const line of lines) length += line.width;
			let done = 0;
			for (const line of lines) {
				const part = {
					x: line.left - originX,
					y: line.top - originY,
					w: line.width,
					h: line.height
				};
				ctx.save();
				ctx.beginPath();
				ctx.rect(part.x, part.y, part.w, part.h);
				ctx.clip();
				if (!whole) {
					part.x -= rtl ? length - done - line.width : done;
					part.w = length;
				}
				done += line.width;
				let own;
				paintFrame(style, part, () => own ??= radiusOf(style, part.w, part.h));
				ctx.restore();
			}
		} else paintFrame(style, box, rounded);
		if (element instanceof SVGSVGElement) {
			drawSvg(ctx, element, style.color, box, onStale, cacheKey);
			return;
		}
		if (element instanceof HTMLCanvasElement) {
			if (element.width && element.height && isClean(element)) ctx.drawImage(element, box.x, box.y, box.w, box.h);
			return;
		}
		if (element instanceof HTMLImageElement) {
			const src = element.currentSrc || element.src;
			if (!src) return;
			const image = element.complete && element.naturalWidth && isClean(element, src) ? element : imageCopy(src);
			if (isLoaded(image, onStale) && isClean(image, src)) drawFitted(ctx, image, image.naturalWidth, image.naturalHeight, box, rounded(), style);
			return;
		}
		if (element instanceof HTMLVideoElement) {
			if (element.readyState >= 2 && element.videoWidth && isClean(element, element.currentSrc)) drawFitted(ctx, element, element.videoWidth, element.videoHeight, box, rounded(), style);
			return;
		}
		const clips = element !== root && style.overflow !== "visible" && element !== document.body && element !== document.documentElement;
		if (clips) {
			ctx.save();
			ctx.beginPath();
			ctx.roundRect(box.x, box.y, box.w, box.h, rounded());
			ctx.clip();
		}
		drawChildren();
		if (clips) ctx.restore();
	};
	walk(root, 1);
	for (let i = 0; i < deferred.length; i++) {
		if (pinnedIn) {
			const rect = deferred[i].element.getBoundingClientRect();
			if (!(rect.right > pinnedIn.left && rect.left < pinnedIn.right && rect.bottom > pinnedIn.top && rect.top < pinnedIn.bottom)) continue;
		}
		walk(deferred[i].element, deferred[i].opacity, true);
	}
	ctx.globalAlpha = 1;
}
/**
* Paints what surrounds a box of the viewport, `reach` px past it on every side, with the box's
* top-left on the context's origin: what a glass rim mirrors (`GlassLens.reflection`).
*/
function drawAround(ctx, root, box, reach, options) {
	drawDom(ctx, root, {
		...options,
		origin: box,
		region: {
			left: box.left - reach,
			top: box.top - reach,
			right: box.left + box.width + reach,
			bottom: box.top + box.height + reach
		}
	});
}
//#endregion
//#region src/components/liquid-glass/glass-adapt.ts
/** Seconds a reading takes to settle into the glass; how long the page must call for other labels before they change; and how long that takes. */
var SETTLE$1 = {
	frosted: .29,
	clear: .55,
	hold: .35,
	fade: .5
};
/** The dark layer of clear glass, what text with bright strokes adds to it, and its frost over text (a deviation, px). */
var CLEAR$1 = {
	dim: .35,
	busy: .25,
	frost: 3
};
var SHADOW = {
	text: 1.5,
	light: .5
};
/** The least a reading must change to be acted on: of any of its shares, of clear glass's layer, and of its frost. */
var STEP = {
	reading: .03,
	dim: .06,
	frost: 1
};
var GRID = 16;
/** The picture is read at most this large (px a side). */
var READ = 384;
var smooth = (from, to, x) => {
	const t = Math.min(1, Math.max(0, (x - from) / (to - from)));
	return t * t * (3 - 2 * t);
};
var busyOf = (levels) => smooth(.1, .4, levels.detail);
var reader;
/** Reads a box of a picture (px of that picture; `scale`: how many of them make a CSS px) over the colour that shows where it is empty. */
function readLevels(picture, box, scale, fill) {
	if (reader === void 0) reader = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
	const w = Math.max(2, Math.min(READ, Math.round(box.w / scale)));
	const h = Math.max(2, Math.min(READ, Math.round(box.h / scale)));
	if (!reader) return null;
	if (reader.canvas.width < w || reader.canvas.height < h) {
		reader.canvas.width = Math.max(reader.canvas.width, w);
		reader.canvas.height = Math.max(reader.canvas.height, h);
	}
	reader.fillStyle = fill;
	reader.fillRect(0, 0, w, h);
	reader.drawImage(picture, box.x, box.y, box.w, box.h, 0, 0, w, h);
	let data;
	try {
		data = reader.getImageData(0, 0, w, h).data;
	} catch {
		return null;
	}
	const at = (x, y) => {
		const i = (Math.min(h - 1, y) * w + Math.min(w - 1, x)) * 4;
		return (.2126 * data[i] + .7152 * data[i + 1] + .0722 * data[i + 2]) / 255;
	};
	let sum = 0;
	let squares = 0;
	let bright = 0;
	let detail = 0;
	for (let y = 0; y < GRID; y++) for (let x = 0; x < GRID; x++) {
		const a = Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1;
		const b = Math.abs(Math.sin(x * 39.3468 + y * 11.135) * 43758.5453) % 1;
		const px = Math.floor((x + a) / GRID * w);
		const py = Math.floor((y + b) / GRID * h);
		const l = at(px, py);
		detail += Math.abs((at(px + 1, py) + at(px + 2, py)) / 2 - l) + Math.abs((at(px, py + 1) + at(px, py + 2)) / 2 - l);
		sum += l;
		squares += l * l;
		bright += l >= .6 ? 1 : 0;
	}
	const n = 256;
	const coarse = Math.min(2, Math.max(1, 1 / scale));
	const luma = sum / n;
	return {
		luma,
		contrast: Math.min(1, 2 * Math.sqrt(Math.max(0, squares / n - luma * luma))),
		bright: bright / n,
		detail: Math.min(1, 2 * detail * coarse / n)
	};
}
var clearLook = (levels) => {
	const busy = busyOf(levels);
	return {
		dim: CLEAR$1.dim * smooth(.3, .75, Math.max(levels.luma, 2 * levels.bright)) + CLEAR$1.busy * busy * smooth(.03, .2, levels.bright),
		frost: CLEAR$1.frost * busy
	};
};
/** Dark labels on clear glass over a flat, light page; light ones over anything else. It keeps what it has near the line between the two. */
var toneOver = (levels, was) => was === "light" ? levels.luma < .6 || levels.contrast > .32 ? "dark" : "light" : levels.luma > .7 && levels.contrast < .22 ? "light" : "dark";
/** One glass's answer to its page: it is told what it reads, steps on the engine's frame, and changes a face. */
function createAdapting(clear, dark) {
	let target = null;
	let shown = null;
	let tone = dark ? "dark" : "light";
	let labels = dark ? 1 : 0;
	let calling = 0;
	const matters = (next) => {
		if (!target) return true;
		if (!clear) return Object.keys(next).some((key) => Math.abs(next[key] - target[key]) > STEP.reading);
		const [now, then] = [clearLook(target), clearLook(next)];
		return toneOver(next, tone) !== toneOver(target, tone) || Math.abs(then.dim - now.dim) >= STEP.dim || Math.abs(then.frost - now.frost) >= STEP.frost;
	};
	return {
		/** Takes a reading; whether the glass has something to do about it. */
		read: (levels) => {
			if (!matters(levels)) return false;
			target = levels;
			return true;
		},
		/** Whether it still moves. `still`: no motion, it takes what it read at once. */
		step: (dt, still) => {
			if (!target) return false;
			const first = !shown;
			let moving = false;
			if (!shown || still) shown = target;
			else if (shown !== target) {
				const k = 1 - Math.exp(-Math.min(dt, .1) / (clear ? SETTLE$1.clear : SETTLE$1.frosted));
				const next = { ...shown };
				for (const key of Object.keys(next)) next[key] += (target[key] - next[key]) * k;
				moving = Object.keys(next).some((key) => Math.abs(next[key] - target[key]) > .004);
				shown = moving ? next : target;
			}
			if (clear) {
				const wanted = toneOver(target, tone);
				calling = wanted === tone ? 0 : calling + dt;
				if (wanted !== tone && (first || still || calling >= SETTLE$1.hold)) {
					tone = wanted;
					calling = 0;
				}
				const to = tone === "dark" ? 1 : 0;
				labels = first || still ? to : labels < to ? Math.min(to, labels + dt / SETTLE$1.fade) : Math.max(to, labels - dt / SETTLE$1.fade);
				moving ||= labels !== to || calling > 0;
			}
			return moving;
		},
		/** The labels' tone on clear glass, once it has read the page. (On frosted glass it is the glass's own.) */
		tone: () => clear && target ? tone : null,
		/** `called`: the labels a strong colour of the glass calls for, whatever is behind it (`labelsOn`). */
		apply: (face, called = null) => {
			if (!shown) return;
			const busy = busyOf(shown);
			if (clear) {
				const look = clearLook(shown);
				face.frost = Math.max(face.frost ?? 0, Math.round(look.frost / 1.5) * 1.5);
				const light = called ? called === "light" ? 1 : 0 : labels;
				face.dim = look.dim * light * light * (3 - 2 * light);
				return;
			}
			const veil = Math.round(busy * 12) / 64;
			face.lift = face.lift * (1 - veil) + ((called ? called === "light" : dark) ? 0 : veil);
			face.gain *= 1 - veil;
			face.curve *= 1 - veil;
			face.saturation *= 1 - veil;
			const flat = shown.luma * (1 - busy) * (1 - smooth(.1, .4, shown.contrast));
			face.shadow = {
				...face.shadow,
				alpha: Math.min(1, face.shadow.alpha * (1 + SHADOW.text * busy) * (1 - SHADOW.light * smooth(.6, .95, flat)))
			};
		}
	};
}
//#endregion
//#region src/components/liquid-glass/glass-surface.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
/** What a component that takes a `surface` is made of when nobody says. A bare GlassLayer is `liquid` then. */
var DEFAULT_SURFACE = "hybrid";
var SurfaceContext = (0, import_react.createContext)(null);
/** A component's surface: its own `surface`, the nearest provider's, or `otherwise`. */
function useGlassSurface(own, otherwise = "liquid") {
	const around = (0, import_react.useContext)(SurfaceContext);
	return own ?? around ?? otherwise;
}
/** Lengths in CSS px, the rest shares. `lift`, `gain` and `curve` are the face's tone. */
var FROSTED = {
	frost: 10,
	light: {
		gamma: 1.4,
		lift: 128 / 255,
		gain: .55,
		curve: .06,
		saturation: 1.2,
		shine: .198,
		sheen: .099,
		hairline: .38,
		hairlineCap: .3
	},
	dark: {
		gamma: .8,
		lift: 30 / 255,
		gain: .83,
		curve: .405,
		saturation: 1.3,
		shine: .275,
		sheen: .0825,
		hairline: .46,
		hairlineCap: 0
	},
	/** The drop shadow: how far down, its deviation and its strength, under a control, a panel and glass that floats. */
	shadow: {
		control: {
			y: 7,
			sigma: 2.2,
			alpha: .012
		},
		panel: {
			y: 8,
			sigma: 12,
			alpha: .06
		},
		floating: {
			y: 8,
			sigma: 24,
			alpha: .12
		},
		floatingDark: {
			y: 8,
			sigma: 24,
			alpha: .18
		}
	}
};
/** `clear`, where it is not `frosted`: how wide its bend is (a share of the shorter side), how far it pulls at most, how far the colours part, and its light. */
var CLEAR = {
	bezel: .36,
	pull: 1.3,
	split: .22,
	light: {
		shine: .165,
		sheen: .099,
		hairline: .34,
		hairlineCap: .3
	},
	dark: {
		shine: .22,
		sheen: .0825,
		hairline: .34,
		hairlineCap: 0
	}
};
/** The labels a strong colour calls for, whatever is behind it: light ones on a dark or vivid colour, dark ones on a pale one; null for a faint colour, or one between the two. */
function labelsOn(color, alpha) {
	if (alpha < .45) return null;
	const luma = .2126 * color[0] + .7152 * color[1] + .0722 * color[2];
	return luma < .52 ? "light" : luma > .78 ? "dark" : null;
}
/** The frame of a frosted Card, for glass with a look of its own (a Dialog, the list that opens out of a Select): the light on its rim and the line outside it. */
function frameOf(dark, body = 1) {
	const { shine, sheen, hairline, hairlineCap } = dark ? FROSTED.dark : FROSTED.light;
	return {
		shine,
		sheen,
		hairline,
		hairlineCap,
		body
	};
}
/** `hybrid`, over `frosted`: how clear the rim is, how wide it is and how far it bends at the very edge (shares of the glass's shorter side, and the most each may be), and how much its light follows the pointer. On a dark page its body stays darker over bright colour, so that white text reads there (4.5:1). */
var HYBRID = {
	clear: .9,
	band: .24,
	bandMost: 24,
	bend: .5,
	bendMost: 34,
	follow: 1,
	shine: 1.5,
	dark: {
		gain: .62,
		curve: .34
	}
};
/**
* The glass of everything that opens over the page: the surface that swells out of a control wears it
* from the moment it leaves it (glass-popup.tsx), and a dialog's pane has the same values
* (glass-dialog.tsx). It is tuned over a page of text: a 60% tint, white on a light page and black on
* a dark one, a 10.25 px frost that lets 11% of the sharp page through and is a little heavier at the
* rim, what shows through 1.5 times as vivid, and a bend that stays close to the edge.
*/
var OPENED = {
	tint: .6,
	darkTint: .6,
	dark: [
		0,
		0,
		0
	],
	blur: 10.25,
	frostMix: .89,
	frostEdge: 1.15,
	saturation: 1.5,
	bendCurve: 12,
	bendDepth: .7
};
/**
* The same glass as a GlassCard's props, for a card that belongs to a surface and lies beside it
* (a menu's submenu): `<GlassCard {...SURFACE_CARD} />`.
*/
var SURFACE_CARD = {
	surface: "liquid",
	tint: OPENED.tint,
	blur: OPENED.blur,
	optics: {
		frame: true,
		borderAlpha: 0,
		frostMix: OPENED.frostMix,
		frostEdge: OPENED.frostEdge,
		saturation: OPENED.saturation,
		bendDepth: OPENED.bendDepth,
		bendCurve: OPENED.bendCurve,
		dark: {
			tintColor: "#000000",
			borderAlpha: 0
		}
	}
};
/** The face of glass this large. `amount`: GlassLook.amount, on `frosted`. `floating`: it stands off the page (a tab bar), and casts the deeper shadow. */
function faceOf(surface, width, height, dark, floating = false, amount = .5) {
	const tone = dark ? FROSTED.dark : FROSTED.light;
	const shorter = Math.max(1, Math.min(width, height));
	const panel = clamp((shorter - 64) / 96);
	const { control, panel: wide, floating: high, floatingDark } = FROSTED.shadow;
	const hybrid = surface === "hybrid";
	const bare = surface === "clear";
	const more = surface === "frosted" ? clamp(amount) - .5 : 0;
	const range = 1 - (dark ? .3 : .5) * more;
	return {
		...!more ? tone : {
			...tone,
			lift: dark ? tone.lift : clamp(tone.lift * (1 + .5 * more)),
			gain: tone.gain * range,
			curve: tone.curve * range,
			saturation: tone.saturation * (1 - .4 * more)
		},
		...more ? { frost: FROSTED.frost * (1 + .8 * more) } : void 0,
		...bare ? {
			frost: 0,
			lift: 0,
			gain: 1,
			curve: 0,
			saturation: 1,
			split: CLEAR.split
		} : void 0,
		...hybrid && dark ? HYBRID.dark : void 0,
		shine: tone.shine * (hybrid ? HYBRID.shine : 1),
		...bare ? dark ? CLEAR.dark : CLEAR.light : void 0,
		dark,
		rim: hybrid ? {
			clear: HYBRID.clear,
			band: Math.min(HYBRID.bandMost, shorter * HYBRID.band),
			bend: Math.min(HYBRID.bendMost, shorter * HYBRID.bend)
		} : void 0,
		follow: hybrid && !dark ? HYBRID.follow : void 0,
		...hybrid && dark ? {
			kitLight: .6,
			hairline: 0
		} : void 0,
		bezel: Math.min(20, shorter * (bare ? CLEAR.bezel : .25)),
		pull: Math.min(bare ? CLEAR.pull : 1, 120 / shorter),
		shadow: floating ? dark ? floatingDark : high : {
			y: lerp(control.y, wide.y, panel),
			sigma: lerp(control.sigma, wide.sigma, panel),
			alpha: lerp(control.alpha, wide.alpha, panel)
		}
	};
}
//#endregion
//#region src/components/liquid-glass/glass-layer.tsx
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-layer.tsx";
/** Size of the hover/press response. Matches the kit's Button. */
var PRESS_SCALE = 1.08;
var HOVER_SCALE = 1.04;
var HOVER_GROW = .08;
var lightOf = /* @__PURE__ */ new WeakMap();
/**
* Lights the glass layer of this host once, at its centre, with no press behind it: for glass
* that has landed by itself (an item that has opened). A button takes the light of a press, a
* surface the soft light of a choice (the engine's rule, above GLOW). Nothing where there is no glass.
*/
var lightGlass = (host) => lightOf.get(host)?.();
var stretchOf = /* @__PURE__ */ new WeakMap();
/**
* Tells the glass of `host` that its owner has stretched it (a CSS `scale` of `sx` by `sy`, as
* GlassTabBar's bar has under a pull), as the engine does for a button's pull: the glass undoes
* the stretch on its canvas and draws it itself, so its ends stay round and it bends what really
* lies behind it. `most`: the furthest it is ever stretched, as a share of its size; the canvas
* keeps that room for good, so call it once (`1, 1`) before the first stretch. Call it on the
* engine's frame (`engine.drive`), after writing the host's style.
*/
var stretchGlass = (host, sx, sy, most) => stretchOf.get(host)?.(sx, sy, most);
/**
* Text behind clear glass gets in the way of the glass's own label: there it takes GlassCard's
* cover and frost, and `in` / `out` are how fast it does and lets go (per second). It lets go
* `after` ms without a line behind it: between two paragraphs that scroll by it stays covered.
*/
var OVER_TEXT = {
	tint: .85,
	blur: 3,
	in: 14,
	out: 7,
	after: 500
};
/** Glass that answers its page (GlassLook.adaptive) reads it at most this often, in ms. */
var READ_EVERY = 200;
/** A pulse: the glass swells as if hovered and pressed for this long (seconds, unless `pulseHold` says otherwise), then lets go. */
var PULSE = .16;
/** A droplet melting in: the glass nods once it is this far in (0–1 of the way out). */
var NOD_AT = .15;
/** Already hovered, its hover swell is at rest: the pulse pushes its width and height instead (per second). */
var PULSE_KICK = {
	x: 24,
	y: 20
};
/**
* During a pulse the content stretches with the glass, each way by this much of what the pulse
* adds to the glass's swell that way (`--glass-bend`). It comes in and fades at these rates (per second).
* Held swollen, the content does not stay stretched: it evens out at `even`, and as the glass
* lets go it follows at `back` (per second).
*/
var PULSE_BEND = {
	amount: .5,
	in: 30,
	out: 5,
	even: 4,
	back: 12
};
/**
* Glass with room in its picture of the page (`slack`) that has come to rest away from where
* the picture was taken takes one where it now is, `after` ms after it was last drawn. A
* picture of the page is the most a frame of glass can cost, so none is taken while any such
* glass still moves (a tile that has come to rest waits for the others), and no two glasses
* take theirs on the same frame: `apart` ms lie between one and the next.
*/
var SETTLE = {
	after: 120,
	apart: 50
};
/** When the next of those pictures may be taken, and when glass with room in its picture last moved. */
var settleFrom = 0;
var movedAt = 0;
/**
* Asks for a picture of the page once things have come to rest (SETTLE): `take` runs when no
* glass with room in its picture still moves and no other glass has just taken its own. `hold`
* is given the timer each time one is set, and 0 once `take` has run: clear it to call the
* picture off. (GlassPopup's surfaces ask through it too: one queue for the page.)
*/
function whenSettled(hold, take) {
	const settle = () => {
		const wait = Math.max(settleFrom, movedAt + SETTLE.after) - performance.now();
		if (wait > 0) return hold(window.setTimeout(settle, wait));
		settleFrom = performance.now() + SETTLE.apart;
		hold(0);
		take();
	};
	hold(window.setTimeout(settle, SETTLE.after));
}
/**
* Glass that grows frame by frame (`slack`: an accordion's tile opening) would get a canvas of a
* new size on every one of those frames: a new backing store, new textures, and a box for the
* page to lay out again. Its canvas grows by this many px at a time instead, upwards: the rows
* it has to spare lie above the glass, clear. (Room above the start of a page is never scrolled
* to, and the glass keeps its place from the canvas's bottom, where its pictures are anchored:
* it is drawn the same to the pixel.)
*/
var GROW = 24;
/**
* Glass that grows sideways too (room beside it in its picture: an accordion's pill opening into
* its card) keeps its canvas's width to steps of this many px, the same way: the columns it has
* to spare lie past the glass's right edge, clear, and the glass keeps its place from the
* canvas's left. Glass that never changes width has no use for them (`slack.fixedWidth`), and
* they are in the way where it stands at the edge of a screen: iOS counts what reaches past the
* right edge of the viewport into the page's width, even from glass that is pinned to it (a
* toast), and the whole page can then be dragged sideways.
*/
var GROW_WIDE = 128;
/** The CSS the glass relies on. Rendered once per page by <GlassStyles /> (React 19 dedupes it). */
var GLASS_CSS = `
${TEMPO_CSS}
/* Layered, so a utility class on the host (absolute, fixed) still wins over relative. */
@layer components{:where([data-glass-host]){position:relative;isolation:isolate}}
/* Unlayered on purpose: once the glass draws, it must beat the host's own fill utilities. */
/* The colour of the words on clear glass, as a value, for a field the browser has filled in: its own words are painted black (AUTOFILL in glass-parts.tsx). */
:where([data-glass-host]){--glass-ink:initial}
[data-glass-tone=light]{--glass-ink:#171717}
[data-glass-tone=dark]{--glass-ink:#fff}
/* UI SDK's unseen field, by which a form gets the value, stands beside the glass with no box around it: far down in a <main> that scrolls it made the page itself longer. */
[data-slot$="-form-input"][aria-hidden=true]{position:fixed!important}
/* No grey flash on a tap: the glass answers the press itself. */
[data-glass-host],[data-glass-anchor]{-webkit-tap-highlight-color:transparent}
[data-glass-host][data-glass-ready]{background:transparent!important;border-color:transparent!important;box-shadow:none!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
/* Focus as an outline: the reset above clears box-shadow, focus rings included, and forced colors draws no shadows. Unlayered, so it beats a host's outline-none. */
[data-glass-host]:focus-visible{outline:2px solid #3291FF;outline-offset:2px}
/* A system with its own few colours draws no fill of ours: what is chosen or stood on has a frame in its colour (FRAMED of glass-parts.tsx). */
@media (forced-colors:active){[data-glass-highlight],:is([data-glass-host],[data-glass-popup]) [data-highlighted],[data-glass-pick]:is([aria-pressed=true],[aria-checked=true]):not(:focus-visible){outline:2px solid Highlight!important;outline-offset:-2px!important}
/* A button whose shape is its colour has a line round it. And a ring is a shadow, which is not drawn there: whatever wears one for the focus has it as an outline, and what is chosen has another colour of frame for as long as the focus is on it. */
:is(button,a,[role=button])[data-glass-host]:not(:focus-visible){outline:1px solid;outline-offset:-1px}
[class*="focus-visible:ring-2"]:focus-visible{outline:2px solid CanvasText!important;outline-offset:2px!important}
[data-glass-pick]:is([aria-pressed=true],[aria-checked=true]):focus-visible{outline-color:CanvasText!important}}
/* On paper the fill of what is pressed stays, or its white words would stand on nothing (FILLED of glass-parts.tsx has the same for a control's). */
@media print{[data-glass-host]:is([aria-pressed=true],[aria-checked=true]),[data-glass-host] :is([aria-pressed=true],[aria-checked=true]){print-color-adjust:exact}}
@keyframes glass-marquee{to{transform:translateX(-50%)}}
[data-glass-marquee]{animation:glass-marquee var(--glass-marquee-duration,5s) linear infinite}
/* Swapped labels and icons rise from a soft blur; a check draws itself in. */
@keyframes glass-in{from{opacity:0;filter:blur(3px);transform:translateY(4px)}}
[data-glass-in]{animation:glass-in var(--glass-swap-time,.38s) var(--glass-swap-ease,cubic-bezier(.2,.8,.2,1)) both}
/* What a button says changes letter by letter, each letter out of a blur and the dark (GlassSwap). */
@keyframes glass-letter{from{opacity:0;filter:blur(10px) brightness(0)}}
[data-glass-letter]{animation:glass-letter var(--glass-letter-time,.4s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-c,0) * .01s)}
@keyframes glass-draw{from{stroke-dashoffset:25}}
[data-glass-draw]{stroke-dasharray:25;animation:glass-draw .42s cubic-bezier(.65,0,.35,1) .12s both}
@keyframes glass-spin{to{transform:rotate(1turn)}}
[data-glass-spin]{animation:glass-spin .8s linear infinite}
[data-glass-ready] [data-glass-fallback]{visibility:hidden}
/* What closes stays for a frame, also where nothing of it fades (shut as it was only just opening, or at once): a form that closes the pane it is in would be out of the page before React hears its submit. (GlassPopup's surfaces have 'data-glass-hold'.) */
@keyframes glass-stay{to{order:0}}
[data-ending-style]>glass-canvas{animation:glass-stay 1ms}
/* A hidden fallback stops moving too. Its marquee ran on unseen, on the main thread, and made the browser work out the page's layers again on every frame of anything else on the page. */
[data-glass-ready] [data-glass-fallback] [data-glass-marquee]{animation:none}
/* Reduced motion keeps what is not movement: a swap fades, a spinner breathes instead of turning. */
@keyframes glass-fade{from{opacity:0}}
@keyframes glass-breathe{50%{opacity:.35}}
@media (prefers-reduced-motion:reduce){[data-glass-marquee],[data-glass-draw]{animation:none}[data-glass-in],[data-glass-letter]{animation:glass-fade .15s ease-out both}[data-glass-spin]{animation:glass-breathe 1.6s ease-in-out infinite}}
`;
/**
* Whether two things a button shows look the same: the same text, or the same element with the
* same look (its type and key, what it is given that is plain text or a number, an `icon` it is
* handed, and what is inside it). Handlers, styles and other objects are made again on every
* render and say nothing about the look: they are not read.
*/
function sameLook(a, b) {
	if (Object.is(a, b)) return true;
	if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((item, i) => sameLook(item, b[i]));
	if (!(0, import_react.isValidElement)(a) || !(0, import_react.isValidElement)(b)) return false;
	if (a.type !== b.type || a.key !== b.key) return false;
	const pa = a.props;
	const pb = b.props;
	for (const key of /* @__PURE__ */ new Set([...Object.keys(pa), ...Object.keys(pb)])) {
		const x = pa[key];
		const y = pb[key];
		if (key === "children") {
			if (!sameLook(x, y)) return false;
		} else if (key === "icon" || (x === null || typeof x !== "object") && typeof x !== "function" || (y === null || typeof y !== "object") && typeof y !== "function") {
			if (!Object.is(x, y) && !(typeof x === "function" && typeof y === "function")) return false;
		}
	}
	return true;
}
/** Letters as they are read: an accent stays on its letter, and an emoji of several signs is one. */
var letters = (text) => typeof Intl.Segmenter === "function" ? Array.from(new Intl.Segmenter(void 0, { granularity: "grapheme" }).segment(text), (each) => each.segment) : Array.from(text);
var isText = (node) => typeof node === "string" || typeof node === "number";
/** `Show {n} more` comes from React in three pieces: it is one text, or the gap of the button would open inside it once a piece has changed. (An empty place is left for each piece, so what comes after keeps its own.) */
function joined(children) {
	if (!Array.isArray(children)) return children;
	const all = [...children];
	for (let i = all.length - 1; i > 0; i--) if (isText(all[i]) && isText(all[i - 1])) all.splice(i - 1, 2, `${all[i - 1]}${all[i]}`, null);
	return all;
}
/**
* What turns off the element of yours that a button is put on (`asChild`). A link knows no
* `disabled`: it says so, is out of reach of Tab and goes nowhere. What another component renders (a
* router's `<Link>`) is not known here, so it is told both.
*/
function offProps(child, disabled) {
	if (!disabled) return child.type === "a" || disabled === void 0 ? {} : { disabled };
	const link = {
		"aria-disabled": true,
		tabIndex: -1,
		onClick: (event) => event.preventDefault()
	};
	return child.type === "a" ? link : typeof child.type === "string" ? { disabled } : {
		disabled,
		...link
	};
}
/**
* A row in one body that is off as a whole (Button Group, Toggle Group, Toolbar, Menubar) dims as one,
* the glass with the words, as a disabled GlassButton does; and what is off in it does not dim twice.
* UI SDK marks the row itself, by its `disabled` or a fieldset's: one with only some items off has no
* such mark. What has opened out of it is no part of it.
*/
var OFF_AS_ONE = "data-disabled:opacity-40 data-disabled:[&_:is(:disabled,[data-disabled],[aria-disabled=true],[data-glass-host]:has(:is(input,textarea):disabled)):not([data-glass-popup],[data-glass-popup]_*)]:opacity-100!";
/**
* A host that is off, and holds still under the pointer. (Not any `data-disabled`: a glass can carry it
* only to be given no light.)
*/
var OFF_HOST = ":disabled, [aria-disabled='true'], [data-disabled]:is([data-slot^='toolbar'], [data-slot='toggle-group'])";
/** A component's tempo, as React state: its own `tempo`, else the page's (setGlassTempo), kept up to date. */
function useGlassTempo(own) {
	return (0, import_react.useSyncExternalStore)(onGlassTempo, () => tempoOf(own), () => own ?? "default");
}
/**
* What a button says or shows, changing as it does in every glass button: when it becomes
* something else, plain text comes in letter by letter, each letter out of a blur and the dark,
* and anything else (an icon) rises in as one piece out of a soft blur. Nothing plays for what
* was there from the start, and until the first change the children are rendered as they are.
* GlassButton, GlassButtonGroupItem and GlassSoftButton wrap their label and their icon in it; use
* it for a label of your own that changes inside glass. (`same` says when two things are one and
* the same: by default when they look alike.)
*/
function GlassSwap({ children, same = sameLook }) {
	const [shown, setShown] = (0, import_react.useState)({
		look: children,
		turn: 0
	});
	const many = Array.isArray(children);
	if (!many && !same(shown.look, children)) setShown({
		look: children,
		turn: shown.turn + 1
	});
	if (many) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: joined(children).map((child, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, {
		same,
		children: child
	}, i, false, {
		fileName: _jsxFileName,
		lineNumber: 459,
		columnNumber: 75
	}, this)) }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 459,
		columnNumber: 20
	}, this);
	if (shown.turn === 0 || children === null || children === void 0 || typeof children === "boolean") return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 460,
		columnNumber: 112
	}, this);
	if (typeof children === "string" || typeof children === "number") {
		const text = String(children);
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStyles, {}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 465,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				children: letters(text).map((char, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"data-glass-letter": "",
					style: { "--glass-c": i },
					children: char
				}, i, false, {
					fileName: _jsxFileName,
					lineNumber: 468,
					columnNumber: 13
				}, this))
			}, shown.turn, false, {
				fileName: _jsxFileName,
				lineNumber: 466,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "sr-only select-none",
				children: text
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 474,
				columnNumber: 9
			}, this)
		] }, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 464,
			columnNumber: 7
		}, this);
	}
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStyles, {}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 480,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"data-glass-in": "",
		style: { display: "inline-flex" },
		children
	}, shown.turn, false, {
		fileName: _jsxFileName,
		lineNumber: 481,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 479,
		columnNumber: 5
	}, this);
}
/**
* How a button changes between its icon and its word (GlassReveal): 320 ms that begin as gently
* as they end, as the buttons of a notification centre do. (An ease-out of the same length is
* four fifths over in its first 120 ms, and reads as a snap.) Put it on whatever else of the
* button changes with it: its padding.
*/
var GLASS_REVEAL = "duration-[320ms] ease-[cubic-bezier(0.4,0,0.6,1)] motion-reduce:transition-none";
/**
* An icon that opens into its word, and back: the other way something changes inside a glass
* button (GlassSwap is the first). The button grows or shrinks to what it shows (the word is
* measured) and its far edge cuts the word; nothing slides.
* - `keep`: the icon stays where it is and the word comes in beside it, out of nothing.
*   `--glass-open: 1` on anything around it keeps the word shown whatever `shown` says: set it
*   from a breakpoint, and a button has its word where there is room and shows it when asked
*   where there is not.
* - Otherwise the word takes the icon's place: the two lie one over the other at the button's
*   leading edge and fade through each other, as the buttons of a notification centre do.
* Hand it `shown` from something a GlassSwap around it does not read (state of its own, a
* context): a GlassSwap builds what it holds anew when that is given something else, and a face
* built anew has nothing to change from.
*/
function GlassReveal({ word, shown, keep = false, children }) {
	const text = (0, import_react.useRef)(null);
	const mark = (0, import_react.useRef)(null);
	const [wide, setWide] = (0, import_react.useState)();
	(0, import_react.useLayoutEffect)(() => {
		const a = text.current;
		const b = mark.current;
		if (!a) return;
		const measure = () => {
			const word = parseFloat(getComputedStyle(a).width);
			const icon = b ? parseFloat(getComputedStyle(b).width) : 0;
			if (word > 0 && (icon > 0 || !b)) setWide((was) => was && was.word === word && was.icon === icon ? was : {
				word,
				icon
			});
		};
		measure();
		const watch = new ResizeObserver(measure);
		watch.observe(a);
		if (b) watch.observe(b);
		return () => watch.disconnect();
	}, [keep]);
	if (keep) {
		const open = `max(var(--glass-open, 0), ${shown ? 1 : 0})`;
		return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "inline-flex items-center",
			children: [children, /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": !shown,
				className: `block overflow-hidden [interpolate-size:numeric-only] transition-[width,opacity] ${GLASS_REVEAL}`,
				style: wide ? {
					width: `calc(${wide.word}px * ${open})`,
					opacity: open
				} : {
					maxWidth: `calc(999px * ${open})`,
					opacity: open
				},
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					ref: text,
					className: "block w-max ps-[var(--glass-gap,0.5em)] whitespace-nowrap",
					children: word
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 544,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 538,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 534,
			columnNumber: 7
		}, this);
	}
	const unseen = wide || shown ? "" : "w-0";
	const fade = `col-start-1 row-start-1 transition-opacity ${GLASS_REVEAL}`;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className: `relative grid items-center overflow-hidden [interpolate-size:numeric-only] transition-[width] ${GLASS_REVEAL}`,
		style: { width: wide && (shown ? wide.word : wide.icon) },
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": !shown,
			className: `block ${fade} ${unseen}`,
			style: { opacity: shown ? 1 : 0 },
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				ref: text,
				className: "block w-max whitespace-nowrap",
				children: word
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 557,
				columnNumber: 9
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 556,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			ref: mark,
			"aria-hidden": shown,
			className: `flex w-max items-center justify-self-start ${fade}`,
			style: { opacity: shown ? 0 : 1 },
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 561,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 555,
		columnNumber: 5
	}, this);
}
/** The roots whose glass is being followed. */
var followed = /* @__PURE__ */ new WeakSet();
/**
* Glass that CSS moves (a button that grows pushes the ones beside it) is told nothing: for as
* long as anything under `root` moves, every glass host in it is measured at the start of the
* engine's frame, before the glass draws, and one that changed is told (`glass-measure`), so it
* is drawn where it is on that same frame. A quarter of a second after the last of them came to
* rest, the measuring stops. Call it when the move begins.
*/
function followGlass(root) {
	const engine = getGlassEngine();
	if (!engine || followed.has(root)) return;
	followed.add(root);
	const placed = /* @__PURE__ */ new Map();
	let still = 0;
	engine.drive((dt) => {
		let moved = false;
		const hosts = root.querySelectorAll("[data-glass-host]");
		for (const el of root.matches("[data-glass-host]") ? [root, ...hosts] : hosts) {
			const box = el.getBoundingClientRect();
			const at = `${box.left.toFixed(2)}|${box.top.toFixed(2)}|${box.width.toFixed(2)}|${box.height.toFixed(2)}`;
			if (at === placed.get(el)) continue;
			placed.set(el, at);
			el.dispatchEvent(new Event("glass-measure"));
			moved = true;
		}
		still = moved ? 0 : still + dt;
		if (still < .25 && root.isConnected) return true;
		followed.delete(root);
		return false;
	});
}
/** Injects GLASS_CSS once (React 19 hoists and dedupes `<style href precedence>`). */
function GlassStyles() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("style", {
		href: "liquid-glass",
		precedence: "default",
		children: GLASS_CSS
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 604,
		columnNumber: 5
	}, this);
}
/** (An element with a name of its own: nobody's `[&>span]` means it. React writes a bare `aria-hidden` on such a one as an empty word, which hides nothing.) */
var Around = "glass-canvas";
/**
* The canvas a glass is drawn on, in its host. It is larger than the host: the shadow, a swell and
* a droplet need the room. A page counts a box that stands out of another into its own width, and
* on a phone it could then be dragged sideways for a field 16 px in from its edge. Contained
* (`contain: layout`), what stands out is painted there and counts for nothing. `z`: under what the
* host holds (-1), or over it.
*/
function GlassCanvas({ ref, z = -1, style }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Around, {
		"aria-hidden": "true",
		style: {
			position: "absolute",
			inset: 0,
			zIndex: z,
			contain: "layout",
			pointerEvents: "none"
		},
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("canvas", {
			ref,
			style: {
				position: "absolute",
				maxWidth: "none",
				width: 0,
				height: 0,
				...style
			}
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 622,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 621,
		columnNumber: 5
	}, this);
}
function GlassLayer({ material = "clear", droplet = "none", tint: ownTint, blur: ownBlur, backdrop, live = false, slack = 0, except, trigger, disabled = false, swell = true, pulse, pulseHold, pull = true, restHeight, optics, surface: ownSurface, darkSurface, look, floating = false }) {
	const given = useGlassSurface(ownSurface === "clear" ? void 0 : ownSurface);
	const around = ownSurface === "clear" ? ownSurface : given;
	const surfaced = material === "clear" && around !== "liquid" ? around : null;
	const surfacedDark = surfaced && (darkSurface ?? surfaced);
	const looked = surfaced === "frosted" || surfaced === "clear" ? look : void 0;
	const amount = looked?.amount ?? .5;
	const dye = looked?.color ?? "";
	const adaptive = !!looked?.adaptive;
	const squircle = !!looked;
	const tint = ownTint ?? .6;
	const blur = ownBlur ?? 0;
	const covers = !surfaced && ownTint === void 0 && ownBlur === void 0 && optics?.dark?.tint === void 0;
	const canvasRef = (0, import_react.useRef)(null);
	const dropletRef = (0, import_react.useRef)(droplet);
	dropletRef.current = droplet;
	const roomX = Math.max(0, typeof slack === "number" ? slack : slack.x ?? 0);
	const roomY = Math.max(0, typeof slack === "number" ? slack : slack.y ?? 0);
	const fixedWidth = typeof slack === "object" && !!slack.fixedWidth;
	const tuneRef = (0, import_react.useRef)({
		tint,
		blur,
		covers,
		optics,
		restHeight,
		surfaced,
		surfacedDark,
		floating,
		amount,
		dye,
		adaptive,
		squircle
	});
	tuneRef.current = {
		tint,
		blur,
		covers,
		optics,
		restHeight,
		surfaced,
		surfacedDark,
		floating,
		amount,
		dye,
		adaptive,
		squircle
	};
	const pokeRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => pokeRef.current?.(), [
		droplet,
		tint,
		blur,
		covers,
		optics,
		restHeight,
		surfaced,
		surfacedDark,
		floating,
		amount,
		dye,
		adaptive,
		squircle
	]);
	const pulseRef = (0, import_react.useRef)(null);
	const pulseHoldRef = (0, import_react.useRef)(pulseHold);
	pulseHoldRef.current = pulseHold;
	const nodRef = (0, import_react.useRef)(null);
	const lastDroplet = (0, import_react.useRef)(droplet);
	(0, import_react.useEffect)(() => {
		const from = lastDroplet.current;
		lastDroplet.current = droplet;
		if (from !== droplet && from !== "none" && droplet !== "none") nodRef.current?.();
	}, [droplet]);
	const lastPulse = (0, import_react.useRef)(pulse);
	(0, import_react.useEffect)(() => {
		if (Object.is(lastPulse.current, pulse)) return;
		lastPulse.current = pulse;
		pulseRef.current?.();
	}, [pulse]);
	(0, import_react.useEffect)(() => {
		const canvas = canvasRef.current;
		const host = glassHostOf(canvas);
		const ctx = canvas?.getContext("2d");
		const engine = disabled ? null : getGlassEngine();
		if (!canvas || !host || !ctx || !engine) return;
		const clear = material === "clear";
		let w = 0;
		let h = 0;
		let hasDroplet = false;
		/** The host's own corner radius in px; null = a pill. */
		let corner = null;
		/** Its four corners where they differ (top left, top right, bottom right, bottom left), in px; null = all `corner`. */
		let corners = null;
		let surface = [
			1,
			1,
			1
		];
		let color = [[
			1,
			1,
			1
		], [
			1,
			1,
			1
		]];
		let border = null;
		/** Clear glass: opacity of the optional rim line (GlassOptics). */
		let borderAlpha = 1;
		/** Clear glass: the optional outline on its very edge (GlassOptics). */
		let outline = null;
		/** Clear glass: the tint ended up dark (optics.dark applies). */
		let darkGlass = false;
		/** Coloured glass (GlassLook.color), as the engine takes it. */
		let dyed;
		let colorT = 1;
		let unpaintable = false;
		let sampled = false;
		let pressed = false;
		let hovered = false;
		let ready = false;
		const page = {
			canvas: document.createElement("canvas"),
			ctx: null,
			key: "",
			at: 0,
			stale: true,
			/** The surface colour the picture was last filled with. */
			fill: "",
			size: "",
			lx: 0,
			ly: 0,
			sx: 0,
			sy: 0,
			pinned: [],
			/** Those of them the glass touched when the picture was taken, the only ones painted into it, and where, measured from the glass's place then. */
			painted: [],
			pins: [],
			rigid: false,
			ex: 0,
			ey: 0,
			a: 1,
			d: 1,
			e: 0,
			f: 0,
			box: {
				left: 0,
				top: 0,
				right: 0,
				bottom: 0
			},
			/** The size of the glass's canvas and the place the picture was read from, the last time it was. */
			read: "",
			/** A scroll asked for the frame being drawn: the page went by as one piece, nothing behind the glass changed. */
			scrolled: false,
			timer: 0,
			/** The glass this one melted into when the picture was taken (COHESION): left out of it. */
			near: void 0
		};
		const press = {
			x: 0,
			v: 0
		};
		const growX = {
			x: 0,
			v: 0
		};
		const growY = {
			x: 0,
			v: 0
		};
		const scale = {
			x: 1,
			v: 0
		};
		const drop = {
			x: 0,
			v: 0
		};
		let buds = [];
		/** What each droplet's element was last told (see `ride`). */
		const rode = [];
		const ride = (i, dx, size, out) => {
			const key = `${dx.toFixed(1)}|${size.toFixed(3)}|${out.toFixed(3)}`;
			if (rode[i] === key) return;
			rode[i] = key;
			const style = buds[i].el.style;
			style.setProperty("--glass-drop-x", `${dx.toFixed(1)}px`);
			style.setProperty("--glass-drop-size", size.toFixed(3));
			style.setProperty("--glass-drop-out", out.toFixed(3));
		};
		let budPull = 0;
		/** A droplet above the host (`data-glass-drop="above"`): how far over the host's top the body reaches while they are one. */
		let budRise = 0;
		/** A droplet beside the host (`data-glass-drop="beside"`): how far past the host's side the body reaches while they are one, under zero to the left. */
		let budSide = 0;
		let budClock = 0;
		const budSprings = [];
		/** How much the droplet is on its way in (0–1), eased: the bridge is held flat then (see the lens). */
		let closing = 0;
		let settle = 0;
		/** A nod: seconds left of a hover's swell alone (the droplet splitting off or melting in). */
		let nod = 0;
		/** A nod asked for while the droplet is still on its way in: it plays once the two are one body. */
		let nodDue = false;
		const playNod = () => {
			nodDue = false;
			if (hovered) {
				growX.v += PULSE_KICK.x;
				growY.v += PULSE_KICK.y;
			} else nod = PULSE;
		};
		let bend = 0;
		/** The swell the glass is settling at (0–1, eased): the content bends by what is beyond it, so it is even once the glass holds still. */
		let bendFrom = 0;
		let bent = "";
		/** What this canvas carries to undo a pull's stretch of the host: its `scale`, and the point it is taken about. */
		let unstretched = "";
		let unstretchedAt = "";
		/** Room kept for a stretch the host's owner makes (see `stretchGlass`), as a share of the glass's size. */
		let stretchRoom = 0;
		const setBend = (next) => {
			if (bent === next) return;
			bent = next;
			if (next) host.style.setProperty("--glass-bend", next);
			else host.style.removeProperty("--glass-bend");
		};
		const maxScale = () => 1 + 12 / Math.max(w, 1);
		/** How far the glass has taken its cover over text (0–1), and where that is going (null = no picture of the page yet). */
		let cover = 0;
		let covering = null;
		let letGo = 0;
		const overText = (text) => {
			if (text || covering === null) {
				clearTimeout(letGo);
				letGo = 0;
				if (covering === null) cover = text ? 1 : 0;
				if (covering !== (text ? 1 : 0) && (text || covering !== null)) view.dirty = true;
				covering = text ? 1 : 0;
				if (text) engine.wake();
			} else if (covering && !letGo) letGo = window.setTimeout(() => {
				letGo = 0;
				covering = 0;
				engine.wake();
			}, OVER_TEXT.after);
		};
		let adapting = null;
		let adaptingAs = "";
		let readAt = 0;
		let readLater = 0;
		/** It moved on the last frame, or has just read something: the next one shows it. */
		let answered = false;
		const readPage = (at) => {
			clearTimeout(readLater);
			const now = performance.now();
			const wait = readAt + READ_EVERY - now;
			if (wait > 0) {
				readLater = window.setTimeout(() => readPage(at), wait);
				return;
			}
			readAt = now;
			const levels = adapting && readLevels(page.canvas, {
				x: at.x,
				y: at.y,
				w: w * at.a,
				h: h * at.d
			}, at.a, page.fill);
			if (!levels || !adapting?.read(levels)) return;
			answered = true;
			view.dirty = true;
			engine.wake();
		};
		/** The tone its labels go by: what it reads (clear glass), or what a strong colour calls for. */
		const setTone = () => {
			const called = dyed && labelsOn(dyed.color, dyed.alpha);
			const tone = called ? called === "light" ? "dark" : "light" : adapting?.tone() ?? (darkGlass ? "dark" : "light");
			if (host.dataset.glassTone !== tone) host.dataset.glassTone = tone;
		};
		const view = {
			canvas,
			ctx,
			dirty: true,
			visible: false,
			button: swell,
			pull: pull && swell,
			grow: 1,
			step: (dt, still) => {
				const to = covering ?? 0;
				const veiling = cover !== to;
				if (veiling) {
					cover += (to - cover) * Math.min(1, dt * (to ? OVER_TEXT.in : OVER_TEXT.out));
					if (still || Math.abs(to - cover) < .004) {
						cover = to;
						view.dirty = true;
					}
				}
				const answering = !!adapting?.step(dt, still);
				if (adapting && (answering || answered)) {
					setTone();
					view.dirty = true;
				}
				answered = answering;
				if (still) {
					press.x = growX.x = growY.x = press.v = growX.v = growY.v = 0;
					const stood = drop.x;
					drop.x = hasDroplet && dropletRef.current === "apart" ? 1 : 0;
					drop.v = 0;
					if (drop.x !== stood) view.dirty = true;
					for (let i = 0; i < buds.length; i++) budSprings[i] = {
						x: drop.x,
						v: 0
					};
					closing = drop.x ? 0 : 1;
					bendFrom = hovered ? 1 : 0;
					settle = nod = bend = 0;
					nodDue = false;
					setBend("");
					scale.x = 1;
					view.grow = 1;
					if (colorT !== 1) view.dirty = true;
					colorT = 1;
					return false;
				}
				const greeting = settle > 0;
				settle = Math.max(0, settle - dt);
				const nodding = nod > 0;
				nod = Math.max(0, nod - dt);
				const hov = hovered || greeting || nodding ? 1 : 0;
				const down = pressed || swell && view.held === true || greeting;
				const target = down ? Math.min(PRESS_SCALE, maxScale()) : hov ? Math.min(HOVER_SCALE, maxScale()) : 1;
				const a = stepSpring(press, down ? 1 : 0, SPRINGS.press, dt);
				const b = stepSpring(growX, hov, SPRINGS.hoverX, dt);
				const c = stepSpring(growY, hov, SPRINGS.hoverY, dt);
				const d = stepSpring(scale, target, SPRINGS.press, dt);
				const apart = dropletRef.current === "apart" && view.visible && !pressed;
				const row = buds.length > 0;
				let e = hasDroplet ? stepSpring(drop, apart ? 1 : 0, row ? apart ? SPRINGS.budBody : SPRINGS.budIn : apart ? SPRINGS.dropletOut : SPRINGS.dropletIn, dt) : false;
				budClock = row && apart ? budClock + dt : 0;
				for (let i = 0; i < buds.length; i++) {
					const out = apart && budClock >= BUD.wait + (i ? BUD.lead + (i - 1) * BUD.stagger : 0);
					if (stepSpring(budSprings[i] ??= {
						x: 0,
						v: 0
					}, out ? 1 : 0, out ? SPRINGS.budOut : SPRINGS.budIn, dt) || apart && !out) e = true;
				}
				closing = clamp(closing + (apart ? -1 : 1) * dt * 12);
				if (nodDue && (apart || drop.x < NOD_AT)) playNod();
				bend = clamp(bend + ((greeting ? 1 : 0) - bend) * Math.min(1, dt * (greeting ? PULSE_BEND.in : PULSE_BEND.out)));
				if (!greeting && bend < .004) bend = 0;
				bendFrom = clamp(bendFrom + (hov - bendFrom) * Math.min(1, dt * (hov > bendFrom ? PULSE_BEND.even : PULSE_BEND.back)));
				const by = bend * PULSE_BEND.amount * 2 * HOVER_GROW;
				setBend(bend ? `${(1 + by * (growX.x - bendFrom) * h / Math.max(w, 1)).toFixed(4)} ${(1 + by * (growY.x - bendFrom)).toFixed(4)}` : "");
				view.grow = scale.x;
				const fading = 1 - colorT > .004;
				colorT = fading ? colorT + (1 - colorT) * Math.min(1, dt * 14) : 1;
				return a || b || c || d || e || greeting || nodding || nodDue || bend > 0 || fading || veiling || answering || clear && live && view.visible;
			},
			lens: (refresh) => {
				if (refresh) {
					w = host.offsetWidth;
					h = host.offsetHeight;
					const style = getComputedStyle(host);
					const pxOf = (rounding) => rounding.endsWith("%") ? Math.min(w, h) * parseFloat(rounding) / 100 : parseFloat(rounding) || 0;
					const px = pxOf(style.borderTopLeftRadius);
					corner = px >= Math.min(w, h) / 2 - .5 ? null : px;
					const four = [
						px,
						pxOf(style.borderTopRightRadius),
						pxOf(style.borderBottomRightRadius),
						pxOf(style.borderBottomLeftRadius)
					];
					corners = corner !== null && four.some((r) => Math.abs(r - px) > .01) ? four : null;
					const had = hasDroplet;
					const marked = dropletRef.current === "none" ? [] : [...host.children].filter((c) => c.hasAttribute("data-glass-drop"));
					hasDroplet = marked.length > 0;
					const lone = marked.length === 1 ? marked[0].dataset.glassDrop : "";
					const over = lone === "above" || lone === "beside";
					buds = marked.length > 1 || over ? marked.map((el) => ({
						x: el.offsetLeft + host.clientLeft + el.offsetWidth / 2 - w / 2,
						y: el.offsetTop + host.clientTop + el.offsetHeight / 2 - h / 2,
						r: el.offsetWidth / 2,
						el
					})).sort((a, b) => a.x - b.x).slice(0, 4) : [];
					rode.length = 0;
					budPull = buds.length > 1 ? Math.max(0, w / 2 - (buds[0].x - buds[0].r - Math.max(0, buds[1].x - buds[1].r - buds[0].x - buds[0].r))) : 0;
					budRise = lone === "above" ? Math.max(0, -h / 2 - (buds[0].y - buds[0].r)) : 0;
					budSide = lone !== "beside" ? 0 : buds[0].x < 0 ? -Math.max(0, -w / 2 - (buds[0].x - buds[0].r)) : Math.max(0, buds[0].x + buds[0].r - w / 2);
					if (hasDroplet !== had) engine.wake();
					const s = engine.resolveColor(surfaceColorOf(host.parentElement, host));
					surface = [
						s[0],
						s[1],
						s[2]
					];
					if (clear) {
						const o = tuneRef.current.optics;
						const luminance = .2126 * surface[0] + .7152 * surface[1] + .0722 * surface[2];
						const custom = o?.tintColor || getComputedStyle(host).getPropertyValue("--glass-tint").trim() || (luminance > .5 ? "" : o?.dark?.tintColor ?? "");
						const t = custom ? engine.resolveColor(custom) : null;
						const tc = t ? [
							t[0],
							t[1],
							t[2]
						] : luminance > .5 ? [
							1,
							1,
							1
						] : [
							0,
							0,
							0
						];
						darkGlass = (.2126 * tc[0] + .7152 * tc[1] + .0722 * tc[2] > .5 ? "light" : "dark") === "dark";
						const { dye, adaptive, surfaced: kind } = tuneRef.current;
						const c = dye ? engine.resolveColor(dye) : null;
						dyed = c ? {
							color: [
								c[0],
								c[1],
								c[2]
							],
							alpha: c[3]
						} : void 0;
						const as = adaptive ? `${kind}:${darkGlass}` : "";
						if (as !== adaptingAs) {
							adaptingAs = as;
							adapting = as ? createAdapting(kind === "clear", darkGlass) : null;
							if (as) page.stale = true;
							readAt = 0;
						}
						setTone();
						color = [tc, tc];
						const line = darkGlass ? {
							...o,
							...o?.dark
						} : o;
						const bc = line?.borderColor && (line.borderAlpha ?? 0) > 0 ? engine.resolveColor(line.borderColor) : null;
						border = bc ? [[
							bc[0],
							bc[1],
							bc[2]
						], [
							bc[0],
							bc[1],
							bc[2]
						]] : null;
						borderAlpha = bc ? clamp((line?.borderAlpha ?? 0) * bc[3]) : 1;
						const oc = (line?.outlineAlpha ?? 0) > 0 ? engine.resolveColor(line?.outlineColor || "#000000") : null;
						outline = oc ? {
							color: [
								oc[0],
								oc[1],
								oc[2]
							],
							alpha: clamp((line?.outlineAlpha ?? 0) * oc[3])
						} : null;
						colorT = 1;
						sampled = true;
					} else {
						const had = "glassReady" in host.dataset;
						const transition = host.style.transition;
						host.style.transition = "none";
						if (had) delete host.dataset.glassReady;
						const st = getComputedStyle(host);
						const fill = engine.resolveColor(st.backgroundColor);
						const bw = st.borderTopStyle === "solid" ? parseFloat(st.borderTopWidth) || 0 : 0;
						const bc = engine.resolveColor(st.borderTopColor);
						const cannot = st.backgroundImage !== "none" || st.borderTopStyle !== "solid" && st.borderTopStyle !== "none";
						if (had) {
							host.dataset.glassReady = "";
							getComputedStyle(host).backgroundColor;
						}
						host.style.transition = transition;
						const next = mixRgb(surface, [
							fill[0],
							fill[1],
							fill[2]
						], fill[3]);
						const nextBorder = bw > 0 && bc[3] > .02 ? mixRgb(next, [
							bc[0],
							bc[1],
							bc[2]
						], bc[3]) : null;
						unpaintable = cannot || fill[3] < .02 && !nextBorder;
						const now = sampled ? mixRgb(color[0], color[1], colorT) : next;
						const nowBorder = sampled && border ? mixRgb(border[0], border[1], colorT) : nextBorder ?? next;
						const changed = sampled && (now.some((v, i) => Math.abs(v - next[i]) > .004) || !!border !== !!nextBorder);
						color = [now, next];
						border = nextBorder ? [nowBorder, nextBorder] : null;
						colorT = changed ? 0 : 1;
						sampled = true;
						if (changed) engine.wake();
					}
				}
				if (w < 2 || h < 2) return null;
				if (unpaintable) {
					if (ready) {
						ready = false;
						delete host.dataset.glassReady;
					}
					return null;
				}
				const p = clamp(press.x, -.12, 1.15);
				const s = Math.max(.5, scale.x);
				const k = lerp(1, Math.min(PRESS_SCALE, maxScale()), p) / s;
				const grow = h * HOVER_GROW / s;
				const row = buds.length > 0;
				const t = hasDroplet ? clamp(drop.x, 0, row ? 1.2 : 1.06) : 0;
				const pull = row ? budPull * t : h * 1.25 * t;
				const rise = budRise * (1 - t);
				const aside = Math.abs(budSide) * (1 - t);
				const sideways = Math.sign(budSide);
				const sh = Math.max(1, tuneRef.current.restHeight ?? h);
				const hy = h / 2 * k + grow * growY.x;
				const dropX = (w / 2 - h / 2) * k + grow * lerp(growX.x - growY.x, growX.x * .5, smooth$1(0, .15, t));
				const swing = row ? Math.ceil((buds[buds.length - 1].x - (w / 2 - budPull)) * BUD.overshoot) + 2 : 0;
				const reach = Math.max(w / 2 * k + grow * growX.x, !row && t > .001 ? dropX + hy : 0);
				const px = view.pulled?.sx ?? 1;
				const py = view.pulled?.sy ?? 1;
				const most = stretchRoom > 0 ? stretchRoom : px === 1 && py === 1 ? 0 : Math.max(w, h) <= PULL.smallUntil ? PULL.smallStretchMax : PULL.stretchMax;
				const melt = swell ? Math.ceil(cohesionSoftness(h) / 4) + 3 : 0;
				const tuned = tuneRef.current.optics;
				const cast = (tuned?.shadow ?? 1) > 0;
				const softly = (swell ? 34 : 20.4) * Math.max(.05, tuned?.shadowSoftness ?? 1) * 1.5;
				const below = ((swell ? 22 : 11) * Math.max(0, tuned?.shadowOffset ?? 1) * 1.6 + softly) / 120;
				const beside = cast && (tuned?.shadowSoftness ?? 1) > 1 ? Math.ceil(sh * softly / 120) + 8 : 0;
				const bevelWidth = tuned?.bendMode !== "bezel" ? 0 : tuned.bendDepth === void 0 ? Math.min(.3 * Math.min(w, h), 36) : clamp(tuned.bendDepth) * Math.min(w, h) / 2;
				const bezel = bevelWidth > 0 ? {
					depth: bevelWidth,
					bend: (tuned?.refraction ?? 2) * .5 * bevelWidth,
					zoom: tuned?.zoom,
					split: .2 * Math.max(0, tuned?.dispersion ?? .6),
					shine: tuned?.rimShine
				} : void 0;
				const outward = bezel && bezel.bend < 0 ? Math.ceil(-bezel.bend) + 2 : 0;
				const kind = darkGlass ? tuneRef.current.surfacedDark : tuneRef.current.surfaced;
				const face = kind && kind !== "liquid" ? faceOf(kind, w, sh, darkGlass, tuneRef.current.floating, tuneRef.current.amount) : void 0;
				if (face && tuneRef.current.squircle) {
					face.squircle = true;
					face.tint = dyed;
					adapting?.apply(face, dyed && labelsOn(dyed.color, dyed.alpha));
				}
				if (face?.rim && cover) face.rim.clear *= 1 - .9 * cover;
				const faceRoom = face ? Math.ceil(2.5 * Math.max(FROSTED.frost, face.frost ?? 0, face.shadow.sigma)) + 2 : 0;
				const frame = !face && tuned?.frame ? frameOf(darkGlass) : void 0;
				const frameRoom = !frame ? 0 : fixedWidth ? 14 : 26;
				const besideFor = (stretch) => Math.max(8, faceRoom, frameRoom, Math.ceil(reach * (1 + stretch) - w / 2 + 2), melt, swing, beside, outward, budSide ? Math.ceil(Math.abs(budSide)) + 10 : 0);
				const aboveFor = (stretch) => Math.max(10, faceRoom, frameRoom, Math.ceil(hy * (1 + stretch) - h / 2 + 2), melt, Math.ceil(beside / 3), outward, budRise ? Math.ceil(budRise) + 10 : 0);
				const padX = besideFor(most);
				const above = aboveFor(most);
				const padBottom = Math.max(face ? faceRoom + face.shadow.y : !cast ? above : Math.round(sh * Math.max(.8, below + .08) + 4) + (beside ? 8 : 0), outward);
				const padTop = above + (roomX > 0 || roomY > 0 ? (GROW - (Math.ceil(h) + above + padBottom) % GROW) % GROW : 0);
				const pullRoom = most ? {
					x: padX - besideFor(0),
					top: above - aboveFor(0)
				} : void 0;
				const spare = roomX > 0 && !fixedWidth ? (GROW_WIDE - (Math.ceil(w) + 2 * padX) % GROW_WIDE) % GROW_WIDE : 0;
				const origin = `${padX + w / 2}px ${padTop + h / 2}px`;
				const undo = px === 1 && py === 1 ? "" : `${(1 / px).toFixed(6)} ${(1 / py).toFixed(6)}`;
				if (undo !== unstretched || undo && origin !== unstretchedAt) {
					canvas.style.transformOrigin = unstretchedAt = origin;
					canvas.style.scale = unstretched = undo;
				}
				const rect = host.getBoundingClientRect();
				const pc = clamp(press.x);
				const unit = sh / 120;
				const bevel = lerp(50.4, 62, pc);
				const radius = corner === null ? 999 : corner * (hy / (h / 2));
				const each = corners ? corners.map((r) => r * (hy / (h / 2))) : void 0;
				const { optics: o, covers } = tuneRef.current;
				const over = covers || face?.kitLight !== void 0 ? cover : 0;
				const tint = over ? lerp(tuneRef.current.tint, Math.max(tuneRef.current.tint, OVER_TEXT.tint), over) : tuneRef.current.tint;
				const blur = over ? lerp(tuneRef.current.blur, Math.max(tuneRef.current.blur, OVER_TEXT.blur), over) : tuneRef.current.blur;
				const own = clamp(darkGlass ? o?.dark?.tint ?? tint : tint);
				if (face?.kitLight !== void 0) face.kitLight = own;
				const strength = Math.max(clamp(o?.light ?? 1, 0, 3), 1e-4);
				const bridge = h * .34 * py * smooth$1(0, .15, t) * (1 - smooth$1(.8, 1, t));
				const dip = Math.hypot(hy * py, pull * k * px / 2) - hy * py;
				const droplets = !row ? void 0 : buds.flatMap((b, i) => {
					const d = Math.min(budSprings[i]?.x ?? 0, 1 + BUD.overshoot);
					const size = lerp(BUD.seed, 1, smooth$1(0, Math.min(1, BUD.grown + i * BUD.grownStep), d));
					const x = lerp(lerp(buds[0].x, b.x, clamp(BUD.from)), b.x, d);
					ride(i, x - b.x, size, clamp(d));
					if (d <= .001) return [];
					const soft = sh * BUD.softness * smooth$1(0, .15, d) * (1 - smooth$1(.8, 1, d));
					return [{
						x,
						y: b.y + rise / 2,
						r: b.r * size,
						k: soft * (1 - .6 * closing)
					}];
				});
				return {
					left: -padX - host.clientLeft,
					top: -padTop - host.clientTop,
					width: w + 2 * padX + spare,
					height: h + padTop + padBottom,
					room: pullRoom,
					unit,
					cx: padX + w / 2,
					cy: padTop + h / 2 - rise / 2,
					hx: ((w / 2 - pull / 2) * k + grow * growX.x) * px + aside / 2,
					hy: hy * py + rise / 2,
					radius,
					corners: each,
					bodyX: -pull / 2 * k * px + sideways * aside / 2,
					droplets,
					droplet: !row && t > .001 ? {
						x: dropX * px,
						r: hy * py,
						k: lerp(bridge, Math.min(bridge, 4 * dip), closing)
					} : void 0,
					bevel: (corner === null ? bevel : Math.min(bevel, radius / unit * 1.2)) * Math.max(.05, o?.bevel ?? 1),
					band: corner === null || hasDroplet ? void 0 : bevel * .35 * Math.max(.05, o?.bendDepth ?? 1),
					face,
					frame,
					shadow: .12 * lerp(.55, 1, pc) * Math.max(0, o?.shadow ?? 1) / strength,
					shadowSoftness: 34 * lerp(.6, 1, pc) * Math.max(.05, o?.shadowSoftness ?? 1),
					shadowOffset: 22 * lerp(.5, 1, pc) * Math.max(0, o?.shadowOffset ?? 1),
					shadowFlush: o?.shadowFlush,
					strength,
					tune: o && {
						rim: o.rim,
						rimWidth: o.rimWidth,
						fresnel: o.fresnel,
						inner: o.inner,
						reflection: o.reflection,
						caustic: o.caustic,
						mirror: o.mirror,
						bendCurve: o.bendCurve,
						bendDepth: o.bendDepth,
						saturation: o.saturation,
						frostEdge: o.frostEdge
					},
					color: mixRgb(color[0], color[1], colorT),
					border: border ? mixRgb(border[0], border[1], colorT) : void 0,
					borderAlpha: clear ? borderAlpha : void 0,
					borderWidth: clear ? o?.borderWidth : void 0,
					outline: clear && outline ? {
						...outline,
						width: Math.max(0, o?.outlineWidth ?? 1)
					} : void 0,
					surface,
					edgeClear: .2,
					cursorLight: o?.cursorLight ?? true,
					pointerLight: o?.pointerLight ?? true,
					reflection: !clear ? void 0 : {
						height: sh,
						live,
						paint: (around, reach) => {
							const r = host.getBoundingClientRect();
							const box = {
								left: r.left + (r.width - w) / 2 - padX,
								top: r.top + (r.height - h) / 2 - padTop,
								width: w + 2 * padX + spare,
								height: h + padTop + padBottom
							};
							drawAround(around, (backdrop ? host.closest(backdrop) : null) ?? document.body, box, reach, {
								skip: (el) => el === host || el.hasAttribute("data-glass-skip") || !!except && el.matches(except),
								onStale: dirty
							});
						}
					},
					refraction: clear ? {
						paint: (back) => {
							back.translate(padX, padTop);
							const fill = rgbCss(surface);
							const recoloured = fill !== page.fill;
							page.fill = fill;
							back.fillStyle = fill;
							back.fillRect(-padX, -padTop, w + 2 * padX + spare, h + padTop + padBottom);
							const root = (backdrop ? host.closest(backdrop) : null) ?? document.body;
							const r = host.getBoundingClientRect();
							const lx = r.left + (r.width - w) / 2;
							const ly = r.top + (r.height - h) / 2;
							const target = back.canvas;
							const key = `${target.width}:${target.height}:${Math.round(lx * 2)}:${Math.round(ly * 2)}:${Math.round(scrollX)}:${Math.round(scrollY)}`;
							const now = performance.now();
							if (!page.ctx) page.ctx = page.canvas.getContext("2d");
							const region = {
								left: lx - padX,
								top: ly - padTop,
								right: lx + w + padX,
								bottom: ly + h + padBottom
							};
							const dx = lx - page.lx + scrollX - page.sx;
							const dy = ly - page.ly + scrollY - page.sy;
							const touching = page.pinned.filter((el) => {
								const b = el.getBoundingClientRect();
								return b.width > 0 && b.height > 0 && b.right > region.left && b.left < region.right && b.bottom > region.top && b.top < region.bottom;
							});
							const still = scrollX === page.sx && scrollY === page.sy ? touching.every((el) => page.painted.includes(el)) : page.rigid && !touching.length && !page.pins.some((b) => b.right > dx - padX && b.left < dx + w + padX && b.bottom > dy - padTop && b.top < dy + h + padBottom);
							const rides = !live && still && page.size === `${target.width}:${target.height}` && Math.abs(dx) < .05 && Math.abs(dy) < .05;
							const at = back.getTransform();
							const moved = key !== page.key;
							const holds = !live && page.ex + page.ey > 0 && still && at.a === page.a && at.d === page.d && dx - padX > page.box.left - .05 && dy - padTop > page.box.top - .05 && dx + w + padX < page.box.right + .05 && dy + h + padBottom < page.box.bottom + .05;
							const byScroll = page.scrolled;
							page.scrolled = false;
							if (page.near !== view.near) {
								page.near = view.near;
								page.stale = true;
							}
							const aged = now - page.at > (live ? 12 : 120);
							const carried = rides && byScroll;
							const again = !!page.ctx && (page.stale || recoloured || !holds && (moved && !rides || aged && !carried));
							clearTimeout(page.timer);
							page.timer = 0;
							if (page.ctx && again) {
								page.stale = false;
								page.key = key;
								page.at = now;
								page.size = `${target.width}:${target.height}`;
								page.lx = lx;
								page.ly = ly;
								page.sx = scrollX;
								page.sy = scrollY;
								const rx = live ? 0 : roomX;
								const ry = live ? 0 : roomY;
								const ex = Math.round(rx * at.a);
								const ey = Math.round(ry * at.d);
								page.ex = ex;
								page.ey = ey;
								page.a = at.a;
								page.d = at.d;
								page.e = at.e;
								page.f = at.f;
								page.box = {
									left: -padX - rx,
									top: -padTop - ry,
									right: w + padX + rx,
									bottom: h + padBottom + ry
								};
								const reach = {
									left: region.left - rx,
									top: region.top - ry,
									right: region.right + rx,
									bottom: region.bottom + ry
								};
								if (page.canvas.width !== target.width + 2 * ex || page.canvas.height !== target.height + 2 * ey) {
									page.canvas.width = target.width + 2 * ex;
									page.canvas.height = target.height + 2 * ey;
								}
								const pc2 = page.ctx;
								pc2.setTransform(1, 0, 0, 1, 0, 0);
								pc2.clearRect(0, 0, page.canvas.width, page.canvas.height);
								pc2.setTransform(at.a, at.b, at.c, at.d, at.e + ex, at.f + ey);
								const found = {
									pinned: [],
									touched: false,
									loose: false,
									text: false,
									within: {
										left: lx,
										top: ly,
										right: lx + w,
										bottom: ly + h
									}
								};
								drawDom(pc2, root, {
									origin: {
										left: lx,
										top: ly
									},
									region: reach,
									pinnedIn: region,
									skip: (el) => el === host || el.hasAttribute("data-glass-skip") || !!view.near?.includes(el) || !!except && el.matches(except),
									onStale: () => {
										page.stale = true;
										view.dirty = true;
										engine.wake();
									},
									found
								});
								if (tuneRef.current.covers || tuneRef.current.surfaced === "hybrid") overText(found.text);
								if (adapting) readPage({
									x: at.e + ex,
									y: at.f + ey,
									a: at.a,
									d: at.d
								});
								page.pinned = found.pinned;
								page.rigid = !found.loose;
								page.painted = [];
								page.pins = [];
								for (const el of found.touched ? found.pinned : []) {
									const b = el.getBoundingClientRect();
									if (!(b.width > 0 && b.height > 0 && b.right > region.left && b.left < region.right && b.bottom > region.top && b.top < region.bottom)) continue;
									page.painted.push(el);
									page.pins.push({
										left: b.left - lx,
										top: b.top - ly,
										right: b.right - lx,
										bottom: b.bottom - ly
									});
								}
							}
							back.save();
							back.setTransform(1, 0, 0, 1, 0, 0);
							const kept = holds && !again;
							const ox = kept ? -Math.round(page.ex + page.a * dx + page.e - at.e) : -page.ex;
							const oy = kept ? -Math.round(page.ey + page.d * dy + page.f - at.f) : -page.ey;
							back.drawImage(page.canvas, ox, oy);
							back.restore();
							if (kept ? !rides || !byScroll && now - page.at > SETTLE.after : carried && aged && !again) whenSettled((timer) => page.timer = timer, () => {
								page.stale = true;
								view.repaint = true;
								engine.wake();
							});
							const read = `${target.width}:${target.height}:${ox}:${oy}`;
							const shifted = read !== page.read;
							page.read = read;
							if (kept && shifted) movedAt = now;
							return again || recoloured || shifted;
						},
						refract: lerp(44, 37, pc) * Math.max(0, o?.refraction ?? 1),
						magnify: Math.max(0, o?.magnify ?? 0),
						dispersion: Math.max(0, o?.dispersion ?? .12),
						blurCenter: Math.max(0, o?.clearBlur ?? .35),
						blurEdge: Math.max(0, o?.clearBlurEdge ?? 2.2),
						frost: face ? 0 : own,
						blur: face ? face.frost ?? FROSTED.frost : blur,
						blurMix: o?.frostMix,
						radial: o?.bendMode === "radial" ? .065 * Math.max(0, o?.refraction ?? 1) : void 0,
						bezel
					} : void 0,
					screenX: rect.left + rect.width / 2,
					screenY: rect.top + rect.height / 2,
					scale: rect.width / Math.max(w * px, .001)
				};
			},
			drawn: () => {
				if (ready) return;
				ready = true;
				host.dataset.glassReady = "";
			},
			lost: () => {
				delete host.dataset.glassReady;
				view.grow = 1;
			}
		};
		const isDisabled = () => host.matches(OFF_HOST);
		const dirty = () => {
			view.dirty = true;
			engine.wake();
		};
		pokeRef.current = dirty;
		nodRef.current = () => {
			if (!swell || host.matches(":disabled")) return;
			if (hasDroplet && dropletRef.current === "merged" && drop.x >= NOD_AT) nodDue = true;
			else playNod();
			dirty();
		};
		pulseRef.current = () => {
			if (!swell || host.matches(":disabled")) return;
			if (hovered) {
				growX.v += PULSE_KICK.x;
				growY.v += PULSE_KICK.y;
			}
			settle = Math.max(0, pulseHoldRef.current ?? PULSE);
			engine.light(view);
			dirty();
		};
		lightOf.set(host, () => {
			engine.light(view);
			dirty();
		});
		stretchOf.set(host, (sx, sy, most) => {
			if (stretchRoom !== most) view.dirty = true;
			stretchRoom = most;
			view.pulled = {
				x: 0,
				y: 0,
				sx,
				sy
			};
			view.repaint = true;
			engine.wake();
		});
		const unlit = () => {
			lightOf.delete(host);
			stretchOf.delete(host);
		};
		const onDown = () => {
			if (!swell || isDisabled()) return;
			pressed = true;
			engine.wake();
		};
		const onUp = () => {
			pressed = false;
			engine.wake();
		};
		const onEnter = (e) => {
			if (!swell || e.pointerType !== "mouse" || isDisabled()) return;
			hovered = true;
			dirty();
		};
		const onLeave = () => {
			pressed = false;
			hovered = false;
			dirty();
		};
		const target = (trigger ? host.closest(trigger) : null) ?? host;
		if (target !== host) view.pressArea = target;
		target.addEventListener("pointerdown", onDown);
		target.addEventListener("pointerup", onUp);
		target.addEventListener("pointercancel", onUp);
		target.addEventListener("pointerenter", onEnter);
		target.addEventListener("pointerleave", onLeave);
		const io = new IntersectionObserver((entries) => {
			const entry = entries[entries.length - 1];
			view.visible = entry.isIntersecting;
			dirty();
		});
		io.observe(host);
		const ro = new ResizeObserver(dirty);
		ro.observe(host);
		host.addEventListener("glass-measure", dirty);
		const mo = new MutationObserver(dirty);
		mo.observe(host, {
			childList: true,
			attributes: true,
			attributeFilter: [
				"class",
				"disabled",
				"aria-pressed",
				"aria-checked",
				"aria-selected",
				"aria-expanded",
				"data-state"
			]
		});
		const onScroll = (e) => {
			const box = e.target instanceof Element ? e.target : null;
			if (!box) page.scrolled = true;
			else if (box.contains(host)) page.stale = true;
			else if (host.contains(box)) return;
			else {
				const a = box.getBoundingClientRect();
				const b = canvas.getBoundingClientRect();
				if (!(a.right > b.left && a.left < b.right && a.bottom > b.top && a.top < b.bottom)) return;
			}
			view.repaint = true;
			engine.wake();
		};
		if (clear) addEventListener("scroll", onScroll, {
			passive: true,
			capture: true
		});
		engine.add(view);
		return () => {
			engine.remove(view);
			clearTimeout(page.timer);
			clearTimeout(letGo);
			clearTimeout(readLater);
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			io.disconnect();
			ro.disconnect();
			host.removeEventListener("glass-measure", dirty);
			mo.disconnect();
			removeEventListener("scroll", onScroll, { capture: true });
			target.removeEventListener("pointerdown", onDown);
			target.removeEventListener("pointerup", onUp);
			target.removeEventListener("pointercancel", onUp);
			target.removeEventListener("pointerenter", onEnter);
			target.removeEventListener("pointerleave", onLeave);
			delete host.dataset.glassReady;
			delete host.dataset.glassTone;
			host.style.removeProperty("--glass-bend");
			for (const b of buds) for (const name of [
				"--glass-drop-x",
				"--glass-drop-size",
				"--glass-drop-out"
			]) b.el.style.removeProperty(name);
			canvas.style.scale = "";
			pokeRef.current = null;
			pulseRef.current = null;
			nodRef.current = null;
			unlit();
		};
	}, [
		material,
		backdrop,
		live,
		roomX,
		roomY,
		fixedWidth,
		except,
		trigger,
		disabled,
		swell,
		pull
	]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStyles, {}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 1586,
		columnNumber: 7
	}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCanvas, { ref: canvasRef }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 1587,
		columnNumber: 7
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1585,
		columnNumber: 5
	}, this);
}
//#endregion
export { drawAround as C, useGlassSurface as S, textBehind as T, FROSTED as _, GlassStyles as a, faceOf as b, OFF_HOST as c, lightGlass as d, offProps as f, DEFAULT_SURFACE as g, whenSettled as h, GlassReveal as i, followGlass as l, useGlassTempo as m, GlassCanvas as n, GlassSwap as o, stretchGlass as p, GlassLayer as r, OFF_AS_ONE as s, GLASS_REVEAL as t, joined as u, OPENED as v, drawDom as w, frameOf as x, SURFACE_CARD as y };
