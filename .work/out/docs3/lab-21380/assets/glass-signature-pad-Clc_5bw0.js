import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { _ as getGlassEngine } from "./engine-BkCMjP0V.js";
import { i as useFieldControl } from "./field-context-CjGgO5IE.js";
import { At as upTo, C as LINE, Lt as useInputShake, Vt as useValue, g as Glyph, mt as noContent, yt as ownHeight } from "./glass-parts-DyUxHPok.js";
import { n as tellForm } from "./shared-DukVHxrL.js";
import { S as useGlassSurface, g as DEFAULT_SURFACE, r as GlassLayer } from "./glass-layer-Cyo_Ij7I.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { s as INPUT_GLASS } from "./glass-input-DF8dWODo.js";
//#region src/components/liquid-glass/glass-signature-ink.ts
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
/** The face a typed name is written in: the script each system brings. */
var SCRIPT = "\"Snell Roundhand\", \"Savoye LET\", \"Apple Chancery\", \"Segoe Script\", \"Dancing Script\", \"Lucida Handwriting\", \"URW Chancery L\", cursive";
var INK = {
	/** The line where the hand hardly moves, and where it is quickest (px). */
	thick: 3.4,
	thin: 1.1,
	/** How much a speed of 1 px a millisecond takes off it: the width is `thick / (1 + speed × quick)`. */
	quick: .9,
	/** The way (px) over which it takes on a new width. */
	settle: 14,
	/** How far each point goes towards the pointer: the rest is the shake of a hand. */
	follow: .65,
	/** The least way between two points (px). */
	step: 1.4,
	/** A dot, and where the pen is lifted, as shares of the width. */
	dot: 1.25,
	lift: .55
};
var round = (n) => Math.round(n * 100) / 100;
/** A stroke as it is made. `pressure` is 0 to 1 from a pen that has it, null from a finger or a mouse. */
function createPen(x, y, time, pressure) {
	const hard = (force) => force === null ? 1 : .4 + 1.2 * force;
	let last = {
		x,
		y,
		time
	};
	let at = {
		x,
		y
	};
	let speed = 0;
	let width = INK.thick * .7 * hard(pressure);
	const points = [[
		round(x),
		round(y),
		round(width)
	]];
	return {
		move(x, y, time, pressure) {
			const far = Math.hypot(x - last.x, y - last.y);
			if (!far) return;
			speed += (far / Math.max(1, time - last.time) - speed) * Math.min(1, far / INK.settle);
			last = {
				x,
				y,
				time
			};
			at = {
				x: at.x + (x - at.x) * INK.follow,
				y: at.y + (y - at.y) * INK.follow
			};
			const [fromX, fromY] = points[points.length - 1];
			const way = Math.hypot(at.x - fromX, at.y - fromY);
			if (way < INK.step) return;
			const aim = Math.max(INK.thin, INK.thick / (1 + speed * INK.quick)) * hard(pressure);
			width += (aim - width) * Math.min(1, way / INK.settle);
			points.push([
				round(at.x),
				round(at.y),
				round(width)
			]);
		},
		/** The stroke up to the pointer. */
		soFar: () => points.length > 1 ? [...points, [
			last.x,
			last.y,
			width
		]] : points,
		/** The pen is lifted: the stroke as it stays. */
		end() {
			if (points.length === 1) return [[
				points[0][0],
				points[0][1],
				round(INK.thick * INK.dot * hard(pressure))
			]];
			return [...points, [
				round(last.x),
				round(last.y),
				round(width * INK.lift)
			]];
		}
	};
}
/** How far apart (px) the outline is measured. */
var SPACE = 3;
/** Points along the curve through the middles of its steps. */
function along(stroke) {
	const out = [stroke[0]];
	const middle = (i) => stroke[i].map((n, k) => (n + stroke[i + 1][k]) / 2);
	let from = stroke[0];
	for (let i = 1; i < stroke.length; i++) {
		const last = i === stroke.length - 1;
		const to = last ? stroke[i] : middle(i);
		const handle = last ? from : stroke[i];
		const steps = Math.max(1, Math.ceil((Math.hypot(handle[0] - from[0], handle[1] - from[1]) + Math.hypot(to[0] - handle[0], to[1] - handle[1])) / SPACE));
		for (let s = 1; s <= steps; s++) {
			const t = s / steps;
			const u = 1 - t;
			out.push(last ? [
				u * from[0] + t * to[0],
				u * from[1] + t * to[1],
				u * from[2] + t * to[2]
			] : [
				u * u * from[0] + 2 * u * t * handle[0] + t * t * to[0],
				u * u * from[1] + 2 * u * t * handle[1] + t * t * to[1],
				u * from[2] + t * to[2]
			]);
		}
		from = to;
	}
	return out;
}
var num = (value) => String(Math.round(value * 10) / 10);
/** One side of a line: through its points as the curves are, from the middle of one step to the middle of the next. */
var side = (points) => points.map(([x, y], i) => i === points.length - 1 ? `L${num(x)} ${num(y)}` : `Q${num(x)} ${num(y)} ${num((x + points[i + 1][0]) / 2)} ${num((y + points[i + 1][1]) / 2)}`).join("");
/** The outline of a stroke, closed, with round ends. Where the hand turns back it is two pieces, so that none folds over itself. */
function outline(stroke) {
	const line = along(stroke).filter(([x, y], i, all) => !i || Math.hypot(x - all[i - 1][0], y - all[i - 1][1]) > .05);
	if (line.length === 1) {
		const [x, y, w] = line[0];
		const r = num(w / 2);
		return `M${num(x - w / 2)} ${num(y)}a${r} ${r} 0 1 1 ${num(w)} 0a${r} ${r} 0 1 1 ${num(-w)} 0z`;
	}
	const ways = line.slice(1).map(([x, y], i) => {
		const long = Math.hypot(x - line[i][0], y - line[i][1]);
		return [(x - line[i][0]) / long, (y - line[i][1]) / long];
	});
	let path = "";
	let first = 0;
	for (let i = 1; i <= ways.length; i++) {
		if (i < ways.length && ways[i][0] * ways[i - 1][0] + ways[i][1] * ways[i - 1][1] > .2) continue;
		const left = [];
		const right = [];
		for (let k = first; k <= i; k++) {
			const [ax, ay] = ways[Math.max(first, k - 1)];
			const [bx, by] = ways[Math.min(i - 1, k)];
			const long = Math.hypot(ax + bx, ay + by) || 1;
			const [x, y, w] = line[k];
			const [dx, dy] = [(ay + by) / long * w / 2, -(ax + bx) / long * w / 2];
			left.push([x + dx, y + dy]);
			right.unshift([x - dx, y - dy]);
		}
		const cap = (w, [x, y]) => `A${num(w / 2)} ${num(w / 2)} 0 0 1 ${num(x)} ${num(y)}`;
		path += `M${num(left[0][0])} ${num(left[0][1])}${side(left)}${cap(line[i][2], right[0])}${side(right)}${cap(line[first][2], left[0])}z`;
		first = i;
	}
	return path;
}
/** The ink of these strokes as the `d` of one path, to be filled. */
var inkPath = (strokes) => strokes.map(outline).join("");
var TYPED$1 = `64px ${SCRIPT}`;
/** What there is of the ink, on whole pixels: what went past the pad's edge was not seen, and is not in it. */
function boxOf(signature) {
	if ("text" in signature) {
		const ctx = document.createElement("canvas").getContext("2d");
		if (!ctx || !signature.text.trim()) return null;
		ctx.font = TYPED$1;
		const { actualBoundingBoxLeft: left, actualBoundingBoxRight: right, actualBoundingBoxAscent: up, actualBoundingBoxDescent: down } = ctx.measureText(signature.text.trim());
		return {
			x: -Math.ceil(left),
			y: -Math.ceil(up),
			width: Math.ceil(left) + Math.ceil(right),
			height: Math.ceil(up) + Math.ceil(down)
		};
	}
	let [x0, y0, x1, y1] = [
		Infinity,
		Infinity,
		-Infinity,
		-Infinity
	];
	for (const [x, y, w] of signature.strokes.flat()) {
		x0 = Math.min(x0, x - w / 2);
		y0 = Math.min(y0, y - w / 2);
		x1 = Math.max(x1, x + w / 2);
		y1 = Math.max(y1, y + w / 2);
	}
	const [x, y] = [Math.max(0, Math.floor(x0)), Math.max(0, Math.floor(y0))];
	const box = {
		x,
		y,
		width: Math.min(signature.width, Math.ceil(x1)) - x,
		height: Math.min(signature.height, Math.ceil(y1)) - y
	};
	return box.width > 0 && box.height > 0 ? box : null;
}
/** The signature as a PNG, in a data URL: cut to the ink, on nothing. An empty text when there is none. (In the browser.) */
function signatureToPng(signature, { color = "#000000", scale = 2, background } = {}) {
	const box = signature && boxOf(signature);
	const canvas = document.createElement("canvas");
	const ctx = canvas.getContext("2d");
	if (!box || !ctx) return "";
	canvas.width = Math.ceil(box.width * scale);
	canvas.height = Math.ceil(box.height * scale);
	if (background) {
		ctx.fillStyle = background;
		ctx.fillRect(0, 0, canvas.width, canvas.height);
	}
	ctx.setTransform(scale, 0, 0, scale, -box.x * scale, -box.y * scale);
	ctx.fillStyle = color;
	if ("text" in signature) {
		ctx.font = TYPED$1;
		ctx.fillText(signature.text.trim(), 0, 0);
	} else ctx.fill(new Path2D(inkPath(signature.strokes)));
	return canvas.toDataURL("image/png");
}
var escape = (text) => text.replace(/[&<>"]/g, (sign) => `&#${sign.charCodeAt(0)};`);
/** The signature as an SVG: one path, cut to the ink. A typed name is a text in it, in the script of whoever opens it; for the very letters take the PNG. */
function signatureToSvg(signature, { color = "#000000" } = {}) {
	const box = signature && boxOf(signature);
	if (!box) return "";
	const ink = "text" in signature ? `<text font-family="${escape(SCRIPT)}" font-size="64" fill="${escape(color)}">${escape(signature.text.trim())}</text>` : `<path fill="${escape(color)}" d="${inkPath(signature.strokes)}"/>`;
	return `<svg xmlns="http://www.w3.org/2000/svg" width="${box.width}" height="${box.height}" viewBox="${box.x} ${box.y} ${box.width} ${box.height}">${ink}</svg>`;
}
//#endregion
//#region src/components/liquid-glass/glass-signature-pad.tsx
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-signature-pad.tsx";
var LABELS = {
	pad: "Signature",
	hint: "Sign here",
	signed: "Signed",
	unsigned: "Not signed yet",
	undo: "Undo",
	clear: "Clear",
	type: "Type instead",
	draw: "Draw instead",
	name: "Your name"
};
/** The line to sign on stands this far from the foot of the sheet (px): over the buttons, and lower where there are none. On a low sheet it is no higher than this share of it. */
var BASE = {
	px: 60,
	share: .4
};
var BARE = {
	px: 28,
	share: .3
};
var lineOn = (height, { px, share }) => Math.min(px, height * share);
/** The glass of a small field, on a sheet this large: its rim and its shadow do not grow with it. */
var SHADE = 80;
/** How long the ink takes to run back (seconds): the last stroke, or all of them one after another. */
var BACK = {
	undo: .25,
	clear: .45
};
/** A typed name is this large (px), or as large as fits. */
var TYPED = 46;
/** What stays free after ink that makes its pad wider (px). */
var ROOM = 12;
/** Turned off, the whole sheet dims, and its buttons not once more. */
var ONCE = "disabled:opacity-100!";
var paths = /* @__PURE__ */ new WeakMap();
/** The outline of a stroke, made once. */
function pathOf(stroke) {
	const path = paths.get(stroke) ?? new Path2D(inkPath([stroke]));
	paths.set(stroke, path);
	return path;
}
var strokesOf = (value) => value && "strokes" in value ? value.strokes : [];
function GlassSignaturePad({ value: given, defaultValue = null, onValueChange, name, form, required = false, disabled = false, readOnly = false, typing = true, surface, labels: own, className = "", onKeyDown, ...rest }) {
	const labels = {
		...LABELS,
		...own
	};
	const id = (0, import_react.useId)();
	const [value, setValue] = useValue(given, defaultValue, onValueChange);
	const field = useFieldControl();
	const off = disabled || !!field?.disabled;
	const base = readOnly ? BARE : BASE;
	const foot = `min(${base.px}px, ${base.share * 100}%)`;
	const made = useGlassSurface(surface, DEFAULT_SURFACE);
	const host = (0, import_react.useRef)(null);
	const canvas = (0, import_react.useRef)(null);
	const sent = (0, import_react.useRef)(null);
	const input = (0, import_react.useRef)(null);
	useInputShake(host, true);
	const [chosen, setChosen] = (0, import_react.useState)("draw");
	const types = value ? "text" in value : chosen === "type";
	const text = value && "text" in value ? value.text : "";
	const drawn = strokesOf(value);
	/** What the other way had, for whoever goes back to it. */
	const other = (0, import_react.useRef)(null);
	const fit = (0, import_react.useCallback)(() => {
		const el = input.current;
		const ctx = el && document.createElement("canvas").getContext("2d");
		if (!el || !ctx) return;
		ctx.font = `${TYPED}px ${SCRIPT}`;
		const wide = ctx.measureText(el.value).width * 1.08;
		const tall = canvas.current?.clientHeight ?? 0;
		const high = (tall - lineOn(tall, base)) * .4;
		el.style.fontSize = `${Math.max(16, Math.min(TYPED, high, TYPED * el.clientWidth / Math.max(1, wide))).toFixed(1)}px`;
	}, [base]);
	(0, import_react.useLayoutEffect)(fit, [
		fit,
		text,
		types
	]);
	const latest = (0, import_react.useRef)(value);
	latest.current = value;
	/** The stroke under the hand. */
	const held = (0, import_react.useRef)(null);
	/** Ink that is running back: the signature it was in, its strokes, and how many of their points are left; and what stops it. */
	const leaving = (0, import_react.useRef)([]);
	const stops = (0, import_react.useRef)(/* @__PURE__ */ new Set());
	/** The pad's own size, and how a signature from a pad of another one lies on it: on the same line, smaller where it has to be. */
	const place = (0, import_react.useCallback)((signature) => {
		const el = canvas.current;
		const [width, height] = [el?.clientWidth ?? 0, el?.clientHeight ?? 0];
		if (!signature || !("strokes" in signature)) return {
			width,
			height,
			k: 1,
			down: 0
		};
		const over = signature.height - lineOn(signature.height, BASE);
		const line = height - lineOn(height, base);
		const k = Math.min(1, width / signature.width, line / over);
		return {
			width,
			height,
			k,
			down: line - over * k
		};
	}, [base]);
	const draw = (0, import_react.useCallback)(() => {
		const el = canvas.current;
		const ctx = el?.getContext("2d");
		if (!el || !ctx || !el.clientWidth) return;
		const { width, height } = place(null);
		const dpr = devicePixelRatio || 1;
		const lay = (signature) => {
			const { k, down } = place(signature);
			ctx.setTransform(dpr * k, 0, 0, dpr * k, 0, dpr * down);
		};
		const [w, h] = [Math.round(width * dpr), Math.round(height * dpr)];
		if (el.width !== w || el.height !== h) Object.assign(el, {
			width: w,
			height: h
		});
		ctx.setTransform(1, 0, 0, 1, 0, 0);
		ctx.clearRect(0, 0, w, h);
		lay(latest.current);
		for (const stroke of strokesOf(latest.current)) ctx.fill(pathOf(stroke));
		if (held.current) ctx.fill(new Path2D(inkPath([held.current.now])));
		for (const { was, strokes, left } of leaving.current) {
			lay(was);
			let more = left;
			for (const stroke of strokes) {
				const part = Math.min(stroke.length, Math.ceil(more));
				if (part > 0) ctx.fill(part === stroke.length ? pathOf(stroke) : new Path2D(inkPath([stroke.slice(0, part)])));
				more -= stroke.length;
			}
		}
	}, [place]);
	(0, import_react.useLayoutEffect)(draw, [draw, value]);
	(0, import_react.useEffect)(() => {
		const el = canvas.current;
		if (!el) return;
		const size = new ResizeObserver(() => {
			draw();
			fit();
		});
		size.observe(el);
		const { current: running } = stops;
		return () => {
			size.disconnect();
			for (const stop of running) stop();
			running.clear();
			leaving.current = [];
		};
	}, [draw, fit]);
	/** The ink of these runs back into where it began. */
	const runBack = (strokes, seconds) => {
		const engine = getGlassEngine();
		if (!engine || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
		const all = strokes.reduce((sum, stroke) => sum + stroke.length, 0);
		const ink = {
			was: latest.current,
			strokes,
			left: all
		};
		leaving.current.push(ink);
		let t = 0;
		const stop = engine.drive((dt) => {
			t = Math.min(1, t + dt / seconds);
			ink.left = all * (1 - t) ** 2;
			if (t === 1) {
				leaving.current = leaving.current.filter((one) => one !== ink);
				stops.current.delete(stop);
			}
			draw();
			return t < 1;
		});
		stops.current.add(stop);
	};
	/** Where each step of the pointer is on the signature's own pad. (The browser joins the steps of a frame into one event; all of them count.) */
	const steps = (event) => {
		const box = event.currentTarget.getBoundingClientRect();
		const { width, k, down } = place(latest.current);
		const zoom = width / box.width;
		const joined = event.nativeEvent.getCoalescedEvents?.() ?? [];
		return (joined.length ? joined : [event.nativeEvent]).map((one) => ({
			x: (one.clientX - box.left) * zoom / k,
			y: ((one.clientY - box.top) * zoom - down) / k,
			time: one.timeStamp,
			pressure: one.pointerType === "pen" && one.pressure ? one.pressure : null
		}));
	};
	const still = off || readOnly;
	const down = (event) => {
		if (still || held.current || event.button > 0 || sent.current?.matches(":disabled")) return;
		const at = steps(event).at(-1);
		const pen = createPen(at.x, at.y, at.time, at.pressure);
		held.current = {
			id: event.pointerId,
			pen,
			now: pen.soFar()
		};
		event.currentTarget.setPointerCapture(event.pointerId);
		host.current?.toggleAttribute("data-signing", true);
		draw();
	};
	const move = (event) => {
		const hand = held.current;
		if (hand?.id !== event.pointerId) return;
		for (const { x, y, time, pressure } of steps(event)) hand.pen.move(x, y, time, pressure);
		hand.now = hand.pen.soFar();
		draw();
	};
	const lift = (event, keep) => {
		const hand = held.current;
		if (hand?.id !== event.pointerId) return;
		held.current = null;
		host.current?.toggleAttribute("data-signing", false);
		if (keep && !still) {
			const was = latest.current && "strokes" in latest.current ? latest.current : null;
			const { width, height, k } = place(was);
			const stroke = hand.pen.end();
			const far = Math.max(...stroke.map(([x]) => x)) + ROOM;
			take({
				width: was ? Math.max(was.width, Math.min(width / k, far)) : width,
				height: was?.height ?? height,
				strokes: [...strokesOf(was), stroke]
			});
		}
		draw();
	};
	(0, import_react.useEffect)(() => {
		if (!still || !held.current) return;
		held.current = null;
		host.current?.toggleAttribute("data-signing", false);
		draw();
	}, [still, draw]);
	/** A change the visitor made. */
	const take = (next) => {
		const was = latest.current;
		setValue(next);
		setTimeout(() => {
			draw();
			if (latest.current !== was) tellForm(sent.current, "input", "change");
		});
	};
	const undo = () => {
		if (!value || !("strokes" in value) || !value.strokes.length) return;
		const rest = value.strokes.slice(0, -1);
		runBack(value.strokes.slice(-1), BACK.undo);
		take(rest.length ? {
			...value,
			strokes: rest
		} : null);
	};
	const clear = () => {
		if (types) input.current?.focus();
		else runBack(drawn, BACK.clear);
		if (types) setChosen("type");
		take(null);
	};
	const some = types ? !!text : drawn.length > 0;
	const tools = (0, import_react.useRef)(null);
	(0, import_react.useLayoutEffect)(() => {
		if (!some && tools.current?.contains(document.activeElement)) host.current?.focus({ preventScroll: true });
	}, [some]);
	const asked = (0, import_react.useRef)(false);
	(0, import_react.useLayoutEffect)(() => {
		if (types && asked.current) input.current?.focus();
		asked.current = false;
	}, [types]);
	const swap = () => {
		const now = value;
		asked.current = !types;
		setChosen(types ? "draw" : "type");
		if (now || other.current) take(other.current);
		other.current = now;
	};
	const posts = name ?? field?.name;
	const fill = () => {
		if (sent.current) sent.current.value = !value ? "" : posts ? signatureToPng(value) : " ";
	};
	(0, import_react.useLayoutEffect)(fill, [value, posts]);
	const first = (0, import_react.useRef)(defaultValue);
	const reset = (0, import_react.useRef)(() => {});
	reset.current = () => {
		fill();
		if (given === void 0 && value !== first.current) setValue(first.current);
		setChosen("draw");
		other.current = null;
	};
	(0, import_react.useEffect)(() => {
		const onReset = (event) => {
			if (event.target !== sent.current?.form) return;
			setTimeout(() => event.defaultPrevented || reset.current());
		};
		document.addEventListener("reset", onReset, true);
		return () => document.removeEventListener("reset", onReset, true);
	}, []);
	const props = field ? field.props({
		id,
		...rest
	}) : rest;
	const width = `${upTo(className, "w-96", "w-full")} ${noContent(className, "[--glass-own:100%]")}`;
	const height = ownHeight(className) ? "" : `h-48 ${/(^|\s)!?max-h-/.test(className) ? "" : "min-h-48"}`;
	const corners = /(^|\s)!?rounded-/.test(className) ? "" : "rounded-[28px]";
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		role: "group",
		tabIndex: -1,
		"aria-label": props["aria-labelledby"] ? void 0 : labels.pad,
		...props,
		ref: host,
		"data-glass-host": "",
		"data-glass-signature": "",
		onKeyDown: (event) => {
			onKeyDown?.(event);
			if (event.defaultPrevented || types || still || event.key.toLowerCase() !== "z" || event.shiftKey || !(event.metaKey || event.ctrlKey)) return;
			event.preventDefault();
			undo();
		},
		className: `group/glass relative min-w-0 overflow-visible outline-none select-none has-[textarea:disabled]:opacity-40 ${width} ${height} ${corners} ${INPUT_GLASS.fallback.clear} ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
				surface: made,
				tint: INPUT_GLASS.tint,
				blur: INPUT_GLASS.blur,
				swell: false,
				optics: INPUT_GLASS.optics,
				restHeight: SHADE
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 419,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: `pointer-events-none absolute inset-x-5 h-px ${LINE}`,
				style: { bottom: foot }
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 420,
				columnNumber: 7
			}, this),
			!readOnly && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: "pointer-events-none absolute start-5 opacity-60",
				style: { bottom: `calc(${foot} + 7px)` },
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "close" }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 423,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 422,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
				"aria-hidden": true,
				className: `pointer-events-none absolute inset-x-0 text-center text-[15px] leading-6 transition-opacity duration-150 in-data-signing:opacity-0! in-data-signing:delay-0! ${types || some || readOnly ? "opacity-0" : "opacity-60 delay-300"}`,
				style: { bottom: `calc(${foot} + 3px)` },
				children: labels.hint
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 427,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("canvas", {
				ref: canvas,
				role: "img",
				"aria-label": drawn.length ? labels.signed : labels.unsigned,
				"aria-hidden": types || void 0,
				"data-drawer-no-drag": "",
				"data-carousel-no-drag": "",
				onPointerDown: down,
				onPointerMove: move,
				onPointerUp: (event) => lift(event, true),
				onPointerCancel: (event) => lift(event, false),
				className: `absolute inset-0 size-full touch-none rounded-[inherit] dark:invert in-data-[glass-tone=dark]:invert in-data-[glass-tone=light]:invert-0 ${types ? "pointer-events-none" : ""} ${still ? "touch-auto!" : "cursor-crosshair"}`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 431,
				columnNumber: 7
			}, this),
			types && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("input", {
				ref: input,
				type: "text",
				"aria-label": labels.name,
				placeholder: labels.name,
				value: text,
				disabled: off,
				readOnly,
				autoComplete: "name",
				autoCapitalize: "words",
				spellCheck: false,
				enterKeyHint: "done",
				onChange: ({ target }) => {
					setChosen("type");
					take(target.value ? { text: target.value } : null);
				},
				style: {
					bottom: `calc(${foot} + 8px - 0.4em)`,
					fontFamily: "\"Snell Roundhand\", \"Savoye LET\", \"Apple Chancery\", \"Segoe Script\", \"Dancing Script\", \"Lucida Handwriting\", \"URW Chancery L\", cursive",
					fontSize: TYPED
				},
				className: `absolute inset-x-11 h-[1.7em] w-auto min-w-0 bg-transparent text-center text-ellipsis outline-none transition-opacity duration-150 placeholder:text-current/50 disabled:cursor-not-allowed starting:opacity-0 autofill:[transition:background-color_999999s_step-end,color_999999s_step-end] autofill:caret-(--glass-ink) autofill:[-webkit-text-fill-color:var(--glass-ink)]`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 445,
				columnNumber: 9
			}, this),
			!readOnly && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 *:pointer-events-auto",
				children: [typing ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
					disabled: off,
					onClick: swap,
					className: ONCE,
					children: types ? labels.draw : labels.type
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 469,
					columnNumber: 13
				}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 473,
					columnNumber: 13
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					ref: tools,
					className: `flex gap-1.5 transition-[opacity,visibility] duration-150 ${some ? "" : "invisible opacity-0"}`,
					children: [!types && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
						iconOnly: true,
						"aria-label": labels.undo,
						disabled: off,
						onClick: undo,
						className: ONCE,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "undo" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 478,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 477,
						columnNumber: 15
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
						disabled: off,
						onClick: clear,
						className: ONCE,
						children: labels.clear
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 481,
						columnNumber: 13
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 475,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 467,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("textarea", {
				ref: sent,
				name: posts,
				form,
				required,
				disabled: off,
				"aria-invalid": props["aria-invalid"],
				"aria-hidden": true,
				tabIndex: -1,
				onFocus: () => host.current?.focus({ preventScroll: true }),
				className: "pointer-events-none absolute bottom-0 left-1/2 size-px resize-none opacity-0"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 488,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 402,
		columnNumber: 5
	}, this);
}
//#endregion
export { signatureToPng as n, signatureToSvg as r, GlassSignaturePad as t };
