import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { E as surfaceColorOf, _ as getGlassEngine } from "./engine-BkCMjP0V.js";
import { n as roundRect } from "./draw-B85AwiFD.js";
import { a as saturate, i as pressedLens, n as useGlassCanvas, o as sliderOptics, r as PRESS, s as stepSpring, t as ControlCanvas } from "./useGlassCanvas-DC5XxyZk.js";
import { G as TONE, I as QUIET_ON_GLASS, M as PLATE, _t as onlyMost, bt as ownWidth, g as Glyph, ht as noWider, y as INK } from "./glass-parts-DyUxHPok.js";
import { r as useElementSize } from "./shared-DukVHxrL.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { t as GlassPanel } from "./glass-panel-CgQjNcRU.js";
import { n as GlassSpinner } from "./glass-spinner-CrhSBxxL.js";
import { n as SliderThumb, r as SliderTrack, t as Slider } from "./slider-DpTLkOYf.js";
import { a as useGlassMedia, i as useGlassClock, n as play, o as useGlassMediaTime, r as setRate } from "./glass-media-DqmG_qdt.js";
//#region src/components/liquid-glass/glass-audio-player.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-audio-player.tsx";
var LABELS = {
	play: "Play",
	pause: "Pause",
	timeline: "Timeline",
	speed: "Speed",
	previous: "Previous",
	next: "Next",
	error: "Cannot be played"
};
/** The bars and the space between two of them (px), and the least one is tall. */
var BAR = {
	width: 3,
	gap: 2,
	least: 3
};
/** How strong the bars are that have not been played (× the colour of the text). */
var AHEAD = .4;
/** Each kind in px: the bars' height, and the drop at rest. Held, it stands `over` them on each side and is `wide` (× its height). */
var SIZES = {
	compact: {
		tall: 32,
		drop: 12
	},
	card: {
		tall: 48,
		drop: 14
	}
};
var HELD = {
	over: 5,
	wide: .72
};
/** Room round them in the canvas, for the lens and its shadow (px). */
var ROOM = {
	x: 26,
	top: 14,
	bottom: 26
};
/** The renderer's design units: the held drop is this tall. */
var UNITS = 120;
/** How it goes after the hand (RangeSlider's), and how the bars rise once the file has been read. */
var FOLLOW = 30;
var RISE = 7;
/** An arrow goes so many seconds, Page Up and Shift with an arrow so many: short files, and those over a minute. */
var STEPS = [[1, 5], [5, 30]];
/** Previous goes back to the beginning from here on (seconds). */
var AGAIN = 3;
/** A new file that comes this soon after the end of the last (ms) is the next of a list. */
var LISTED = 500;
/** How many are kept of a file, and the longest that is read (seconds): decoded, a long one fills the memory of a phone. */
var READ = {
	count: 240,
	longest: 1200
};
/** Files that have been read already. */
var known = /* @__PURE__ */ new Map();
async function readPeaks(url, signal) {
	const file = await (await fetch(url, { signal })).arrayBuffer();
	const data = (await new OfflineAudioContext(1, 1, 8e3).decodeAudioData(file)).getChannelData(0);
	const size = data.length / READ.count;
	const loud = Array.from({ length: READ.count }, (_, i) => {
		let most = 0;
		for (let at = Math.floor(i * size); at < (i + 1) * size; at++) most = Math.max(most, Math.abs(data[at] || 0));
		return most;
	});
	const top = Math.max(...loud, 1e-4);
	return loud.map((one) => one / top);
}
/** The bars of the file the element has chosen, once it is known and `on` the screen. */
function usePeaks(audio, box, given, duration) {
	const [read, setRead] = (0, import_react.useState)(null);
	const url = !given && duration > 0 && duration <= READ.longest ? audio.current?.currentSrc ?? "" : "";
	(0, import_react.useEffect)(() => {
		if (!url || !box.current) return;
		const page = new AbortController();
		const watch = new IntersectionObserver((entries) => {
			if (!entries[entries.length - 1].isIntersecting) return;
			watch.disconnect();
			const had = known.get(url);
			if (had) return setRead({
				url,
				peaks: had
			});
			readPeaks(url, page.signal).then((peaks) => {
				if (known.size > 100) known.clear();
				known.set(url, peaks);
				if (!page.signal.aborted) setRead({
					url,
					peaks
				});
			}, () => {});
		}, { rootMargin: "200px" });
		watch.observe(box.current);
		return () => {
			page.abort();
			watch.disconnect();
		};
	}, [url, box]);
	return given ?? (read?.url === url ? read.peaks : void 0);
}
/** `count` bars out of as many peaks as there are: the loudest of those each one stands for. */
var spread = (peaks, count) => Array.from({ length: count }, (_, i) => {
	const from = Math.floor(i / count * peaks.length);
	const to = Math.max(from + 1, Math.ceil((i + 1) / count * peaks.length));
	let most = 0;
	for (let at = from; at < to; at++) most = Math.max(most, peaks[at] || 0);
	return saturate(most);
});
/** Any CSS colour as the renderer takes it. */
var hexOf = (css) => {
	return `#${(getGlassEngine()?.resolveColor(css) ?? [
		0,
		.53,
		1
	]).slice(0, 3).map((part) => Math.round(part * 255).toString(16).padStart(2, "0")).join("")}`;
};
/** The bars and the drop on them, across all of the element they lie in. */
function Wave({ part, held, peaks, size, tone }) {
	const { tall, drop } = SIZES[size];
	const [box, { width }] = useElementSize();
	const ink = (0, import_react.useRef)(null);
	const sim = (0, import_react.useRef)({
		at: {
			x: part,
			v: 0
		},
		press: {
			x: 0,
			v: 0
		},
		rise: {
			x: 0,
			v: 0
		}
	});
	const count = Math.max(0, Math.floor((width + BAR.gap) / (BAR.width + BAR.gap)));
	const bars = peaks?.length ? spread(peaks, count) : void 0;
	const pitch = count > 1 ? (width - BAR.width) / (count - 1) : 0;
	const heightOf = (i, rise = 1) => Math.max(BAR.least, (bars?.[i] ?? 0) * tall * rise);
	const unit = (tall + 2 * HELD.over) / UNITS;
	const canvas = {
		width: width + 2 * ROOM.x,
		height: tall + ROOM.top + ROOM.bottom
	};
	const placeOf = (at) => drop / 2 + saturate(at) * Math.max(0, width - drop);
	const { canvasRef, invalidate, failed } = useGlassCanvas({
		...canvas,
		unit,
		cursorLight: true,
		step(dt, reduced) {
			const s = sim.current;
			if (reduced) {
				s.at = {
					x: part,
					v: 0
				};
				s.press = {
					x: held ? 1 : 0,
					v: 0
				};
				s.rise = {
					x: bars ? 1 : 0,
					v: 0
				};
				return false;
			}
			return [
				stepSpring(s.at, part, FOLLOW, 1, dt),
				stepSpring(s.press, held ? 1 : 0, PRESS.omega, PRESS.zeta, dt),
				stepSpring(s.rise, bars ? 1 : 0, RISE, 1, dt)
			].includes(true);
		},
		draw(bg) {
			const s = sim.current;
			const x = ROOM.x + placeOf(s.at.x);
			const y = ROOM.top + tall / 2;
			const text = box.current ? getComputedStyle(box.current).color : "";
			const own = tone !== "current" && ink.current ? getComputedStyle(ink.current).backgroundColor : text;
			const row = (from, to, colour, alpha) => {
				bg.save();
				bg.beginPath();
				bg.rect(from, 0, to - from, canvas.height);
				bg.clip();
				bg.globalAlpha = alpha;
				bg.fillStyle = colour;
				for (let i = 0; i < count; i++) {
					const high = heightOf(i, s.rise.x);
					roundRect(bg, ROOM.x + i * pitch, y - high / 2, BAR.width, high, BAR.width / 2);
					bg.fill();
				}
				bg.restore();
			};
			const until = ROOM.x + saturate(s.at.x) * width;
			row(until, canvas.width, text, AHEAD);
			row(0, until, own, 1);
			const lens = pressedLens(s.press.x, {
				w: drop / unit,
				h: drop / unit
			}, {
				w: UNITS * HELD.wide,
				h: UNITS
			}, 1, {
				...sliderOptics,
				cornerRadius: UNITS,
				magnification: .18,
				bevelWidth: 46
			});
			const speed = Math.min(.12, Math.abs(s.at.v) * width * 2e-4);
			const colour = hexOf(own);
			return {
				...lens,
				x: x / unit,
				y: y / unit,
				stretchX: 1 + speed,
				stretchY: 1 - speed * .45,
				shiftX: 0,
				frostCenter: colour,
				frostEdge: colour
			};
		}
	});
	(0, import_react.useEffect)(() => {
		const host = box.current?.closest("[data-glass-host]");
		if (!host) return;
		const watch = new MutationObserver(invalidate);
		watch.observe(host, { attributeFilter: ["data-glass-tone"] });
		return () => watch.disconnect();
	}, [box, invalidate]);
	(0, import_react.useLayoutEffect)(() => {
		if (held) canvasRef.current?.style.setProperty("--glass-surface", hexOf(surfaceColorOf(box.current)));
	}, [
		held,
		box,
		canvasRef
	]);
	const solid = tone === "current" ? "bg-current" : TONE[tone].solid;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		ref: box,
		"aria-hidden": true,
		className: "pointer-events-none absolute inset-0",
		children: [
			tone !== "current" && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				ref: ink,
				className: `hidden ${TONE[tone].solid}`
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 282,
				columnNumber: 30
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ControlCanvas, {
				ref: canvasRef,
				className: "absolute max-w-none",
				style: {
					left: -ROOM.x,
					top: -ROOM.top,
					...canvas,
					visibility: failed ? "hidden" : void 0
				}
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 283,
				columnNumber: 7
			}, this),
			failed && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [Array.from({ length: count }, (_, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `absolute top-1/2 -translate-y-1/2 rounded-full ${i * pitch + BAR.width / 2 > part * width ? "bg-current opacity-40" : solid}`,
				style: {
					left: i * pitch,
					width: BAR.width,
					height: heightOf(i)
				}
			}, i, false, {
				fileName: _jsxFileName,
				lineNumber: 288,
				columnNumber: 13
			}, this)), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: `absolute top-1/2 -translate-1/2 rounded-full ${solid}`,
				style: {
					left: placeOf(part),
					width: drop,
					height: drop
				}
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 290,
				columnNumber: 11
			}, this)] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 286,
				columnNumber: 9
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 280,
		columnNumber: 5
	}, this);
}
/** One tap goes on to the next speed. `dark`: on a ground of its own colour a lighter fill would take from its words. */
function Speed({ speeds, rate, label, dark, say, onRate }) {
	if (!speeds.length) return null;
	const next = speeds[(speeds.indexOf(rate) + 1) % speeds.length];
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
		size: "sm",
		dir: "ltr",
		"aria-label": `${label}, ${say(rate)}`,
		onClick: () => onRate(next),
		className: `min-w-[50px] tabular-nums ${dark ? "bg-black/12! hover:bg-black/20!" : ""}`,
		children: say(rate)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 303,
		columnNumber: 5
	}, this);
}
var SKIP = "M7 6.2v11.6L16 12zM17.5 6v12";
function GlassAudioPlayer({ variant = "compact", src, children, label, title, artist, cover, onPrevious, onNext, peaks: given, duration: said = 0, speeds = [
	1,
	1.5,
	2
], tone = "blue", labels: ownLabels, locale, className = "", ref, ...rest }) {
	const audio = (0, import_react.useRef)(null);
	(0, import_react.useImperativeHandle)(ref, () => audio.current, []);
	const media = useGlassMedia(audio);
	const clock = useGlassClock(locale);
	const words = {
		...LABELS,
		...ownLabels
	};
	const duration = media.duration || said;
	const pad = (0, import_react.useRef)(null);
	const peaks = usePeaks(audio, pad, given, media.duration);
	(0, import_react.useEffect)(() => {
		const el = audio.current;
		if (!el || !media.live || !el.currentSrc.startsWith("blob:")) return;
		const back = () => el.currentTime = 0;
		el.addEventListener("durationchange", back, { once: true });
		el.currentTime = 1e101;
		return () => el.removeEventListener("durationchange", back);
	}, [media.live]);
	const going = (0, import_react.useRef)({
		src,
		playing: false,
		ended: -Infinity
	});
	(0, import_react.useLayoutEffect)(() => {
		const was = going.current;
		if (was.src === src) return void (was.playing = media.playing);
		was.src = src;
		if (was.playing || performance.now() - was.ended < LISTED) play(audio.current);
	}, [src, media.playing]);
	(0, import_react.useEffect)(() => {
		if (media.ended) going.current.ended = performance.now();
	}, [media.ended]);
	const [hand, setHand] = (0, import_react.useState)(null);
	const drag = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		drag.current = null;
		setHand(null);
	}, [src, media.failed]);
	const grain = (0, import_react.useRef)(0);
	grain.current = duration / 1e3;
	const [time, setTime] = useGlassMediaTime(audio, grain);
	const shown = Math.min(duration, hand ?? time);
	const goTo = (to) => {
		const el = audio.current;
		if (!el || !duration) return;
		const next = Math.min(duration, Math.max(0, to));
		el.currentTime = next;
		setTime(next);
	};
	const under = (event) => {
		const { left, width } = event.currentTarget.getBoundingClientRect();
		const { drop } = SIZES[variant];
		return saturate((event.clientX - left - drop / 2) / Math.max(1, width - drop)) * duration;
	};
	const letGo = (event) => {
		if (drag.current !== event.pointerId) return;
		drag.current = null;
		setHand(null);
		if (event.type === "pointerup") goTo(under(event));
	};
	const toggle = () => {
		const el = audio.current;
		if (el?.paused) play(el);
		else el?.pause();
	};
	const onKeyDown = (event) => {
		if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || event.repeat || (event.key === " " ? event.target instanceof HTMLButtonElement : event.key.toLowerCase() !== "k")) return;
		event.preventDefault();
		toggle();
	};
	const card = variant === "card";
	const { tall } = SIZES[variant];
	const [step, large] = STEPS[duration > 60 ? 1 : 0];
	const has = (what) => new RegExp(`(^|\\s)!?(${what})-`).test(className);
	const name = label ?? (typeof title === "string" ? title : void 0);
	const dead = media.failed;
	const button = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
		size: card ? "xl" : "lg",
		variant: tone === "current" ? "quiet" : "bare",
		iconOnly: true,
		"aria-label": media.playing ? words.pause : words.play,
		disabled: dead,
		onClick: toggle,
		className: `${tone === "current" ? "" : `opacity-100! hover:brightness-95 disabled:opacity-40! dark:hover:brightness-110 ${TONE[tone].solid}`} ${card ? "[&_svg]:size-6!" : "[&_svg]:size-5!"}`,
		children: media.waiting ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSpinner, {
			size: card ? "md" : "sm",
			label: ""
		}, "waits", false, {
			fileName: _jsxFileName,
			lineNumber: 425,
			columnNumber: 24
		}, this) : media.playing ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "pause" }, "pause", false, {
			fileName: _jsxFileName,
			lineNumber: 425,
			columnNumber: 106
		}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
			name: "play",
			className: "translate-x-[4%]"
		}, "play", false, {
			fileName: _jsxFileName,
			lineNumber: 425,
			columnNumber: 143
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 416,
		columnNumber: 5
	}, this);
	const bars = dead ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
		role: "alert",
		className: "min-w-0 flex-1 truncate text-[13px] leading-5 font-medium",
		children: words.error
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 429,
		columnNumber: 5
	}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Slider, {
		dir: "ltr",
		value: shown,
		onValueChange: (next, { reason }) => reason !== "reset" && reason !== "restore" && goTo(next),
		min: 0,
		max: Math.max(step, Math.ceil(duration / step) * step),
		step,
		largeStep: large,
		format: clock.say,
		disabled: !duration,
		className: "min-w-0 flex-1",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SliderTrack, {
			"data-drawer-no-drag": "",
			"data-carousel-no-drag": "",
			ref: pad,
			onPointerDown: (event) => {
				if (event.button || drag.current !== null || !duration) return;
				event.preventDefault();
				event.currentTarget.setPointerCapture(event.pointerId);
				event.currentTarget.dataset.byHand = "";
				event.currentTarget.querySelector("input")?.focus({ preventScroll: true });
				drag.current = event.pointerId;
				setHand(under(event));
			},
			onPointerMove: (event) => drag.current === event.pointerId && setHand(under(event)),
			onPointerUp: letGo,
			onPointerCancel: letGo,
			onLostPointerCapture: letGo,
			onKeyDown: (event) => delete event.currentTarget.dataset.byHand,
			onBlur: (event) => delete event.currentTarget.dataset.byHand,
			className: "relative w-full cursor-pointer touch-pan-y rounded-[8px] select-none [-webkit-tap-highlight-color:transparent] data-[disabled]:cursor-default data-[disabled]:opacity-40 not-data-by-hand:has-[:focus-visible]:outline-2 not-data-by-hand:has-[:focus-visible]:outline-offset-4 not-data-by-hand:has-[:focus-visible]:outline-[#3291FF]",
			style: { height: tall },
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Wave, {
				part: duration ? shown / duration : 0,
				held: hand !== null,
				peaks,
				size: variant,
				tone
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 469,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(SliderThumb, {
				"aria-label": words.timeline,
				className: "pointer-events-none size-px"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 470,
				columnNumber: 9
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 446,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 434,
		columnNumber: 5
	}, this);
	const speed = !dead && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Speed, {
		speeds,
		rate: media.rate,
		dark: tone === "current",
		label: words.speed,
		say: clock.rate,
		onRate: (rate) => setRate(audio.current, rate)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 475,
		columnNumber: 5
	}, this);
	const beside = (way, go) => go && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
		size: "lg",
		variant: "bare",
		iconOnly: true,
		"aria-label": words[way],
		onClick: go,
		className: "[&_svg]:size-6!",
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
			"aria-hidden": true,
			viewBox: "0 0 24 24",
			fill: "currentColor",
			stroke: "currentColor",
			strokeWidth: 1.9,
			strokeLinecap: "round",
			strokeLinejoin: "round",
			className: way === "previous" ? "-scale-x-100" : "",
			children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: SKIP }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 481,
				columnNumber: 11
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 480,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 479,
		columnNumber: 7
	}, this);
	const width = ownWidth(className) ? "" : onlyMost(className) ? "w-[min(20rem,100%)]" : "w-80";
	const digits = "shrink-0 text-[13px] leading-5 font-medium tabular-nums";
	const sound = /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("audio", {
		ref: audio,
		src: src || void 0,
		preload: "metadata",
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 488,
		columnNumber: 5
	}, this);
	if (!card) return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		role: "group",
		"aria-label": name,
		"data-glass-audio": "",
		onKeyDown,
		className: `relative flex ${noWider(className)} min-w-0 items-center gap-3 py-2 ps-2 pe-3 ${width} ${has("rounded") ? "" : "rounded-[28px]"} ${has("bg") ? "" : PLATE} ${has("text") ? "" : INK} ${className}`,
		children: [
			sound,
			button,
			bars,
			!dead && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: digits,
				children: clock.show(media.started || hand !== null ? shown : duration)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 507,
				columnNumber: 11
			}, this),
			speed
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 495,
		columnNumber: 7
	}, this);
	const Body = has("bg") ? "div" : GlassPanel;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Body, {
		role: "group",
		"aria-label": name,
		"data-glass-audio": "",
		onKeyDown,
		className: `relative flex ${noWider(className)} min-w-0 flex-col gap-4 p-4 ${width} ${has("rounded") ? "" : "rounded-[28px]"} ${has("bg") && !has("text") ? INK : ""} ${className}`,
		children: [
			sound,
			(cover || title || artist) && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex items-center gap-3.5",
				children: [cover && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "size-16 shrink-0 overflow-hidden rounded-[12px] *:size-full *:object-cover",
					children: cover
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 527,
					columnNumber: 21
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: "min-w-0 flex-1",
					children: [title && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: "truncate text-[17px] leading-6 font-semibold",
						children: title
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 529,
						columnNumber: 23
					}, this), artist && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
						className: `truncate text-sm leading-5 opacity-70`,
						children: artist
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 530,
						columnNumber: 24
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 528,
					columnNumber: 11
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 526,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: "flex h-12 items-center",
				children: bars
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 535,
				columnNumber: 9
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				dir: "ltr",
				className: `mt-1.5 grid grid-cols-[1fr_auto_1fr] items-center ${digits} ${dead ? "invisible" : ""}`,
				children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"aria-hidden": true,
						className: QUIET_ON_GLASS,
						children: clock.show(shown)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 537,
						columnNumber: 11
					}, this),
					speed,
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						"aria-hidden": true,
						className: `col-start-3 text-end ${QUIET_ON_GLASS}`,
						children: clock.show(duration)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 541,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 536,
				columnNumber: 9
			}, this)] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 534,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				dir: "ltr",
				className: "flex items-center justify-center gap-4",
				children: [
					beside("previous", onPrevious && (() => shown > AGAIN ? goTo(0) : onPrevious())),
					button,
					beside("next", onNext)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 547,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 517,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassAudioPlayer as t };
