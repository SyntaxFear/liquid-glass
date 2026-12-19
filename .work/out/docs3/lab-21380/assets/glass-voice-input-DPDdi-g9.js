import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { T as stepSpring, _ as getGlassEngine } from "./engine-BkCMjP0V.js";
import { G as TONE, d as FOCUS_INSIDE, g as Glyph, ht as noWider, k as PICKED, u as FOCUS, xt as ownsTap } from "./glass-parts-DyUxHPok.js";
import { S as useGlassSurface, g as DEFAULT_SURFACE, l as followGlass, o as GlassSwap, r as GlassLayer } from "./glass-layer-Cyo_Ij7I.js";
import { t as BUTTON_FALLBACK } from "./glass-button-CZIWlU7M.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { n as GlassSpinner } from "./glass-spinner-CrhSBxxL.js";
import { i as useGlassClock, t as hush } from "./glass-media-DqmG_qdt.js";
import { t as GlassStatusDot } from "./glass-status-dot-Cxq_n0Y6.js";
//#region src/components/liquid-glass/glass-voice-input.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-voice-input.tsx";
var LABELS = {
	record: "Record a voice message",
	send: "Send",
	cancel: "Cancel",
	recording: "Recording",
	slide: "Slide to cancel",
	letGo: "Let go to cancel",
	denied: "No access to the microphone",
	missing: "No microphone found",
	unsupported: "Recording is not possible here"
};
/** Each size in px, and what stands in it: the round controls lie 4 px inside the pill. */
var SIZES = {
	sm: {
		tall: 32,
		row: "h-[32px]",
		round: "size-[24px]!",
		text: "text-[13px]",
		mark: "size-4"
	},
	md: {
		tall: 40,
		row: "h-[40px]",
		round: "size-[32px]!",
		text: "text-[13px]",
		mark: "size-[18px]"
	},
	lg: {
		tall: 48,
		row: "h-[48px]",
		round: "size-[40px]!",
		text: "text-sm",
		mark: "size-5"
	}
};
/** How its far edge goes out, about 1% past its place (a sheet's landing), and comes home: faster, and never past it. */
var PACE = {
	out: {
		omega: 18,
		zeta: .82
	},
	home: {
		omega: 28,
		zeta: 1
	}
};
/** Held for less than this (ms) it was a tap. Slid this far along (px) it will be thrown away. */
var TAP = 350;
var AWAY = 96;
/** The bars: how wide, how far apart (px), one every so many ms, and over how many px they fade at the far end. */
var BAR = {
	width: 3,
	gap: 2,
	every: 70,
	fade: 28
};
var UNLIT = { pointerLight: false };
/** What counts as silence and as loud (dB). */
var QUIET = -52;
/** The words may come a little after the sound has ended: they are waited for this long (ms). */
var LAST_WORDS = 1200;
/** Writes down what is said until it is told to stop. A browser ends by itself at a silence: it is begun again. */
function listen(lang, tell) {
	const Kind = window.SpeechRecognition ?? window.webkitSpeechRecognition;
	let before = "";
	let text = "";
	let over = null;
	let began = 0;
	const hears = Kind ? new Kind() : null;
	const begin = () => {
		began = performance.now();
		try {
			hears?.start();
		} catch {}
	};
	if (hears) {
		hears.lang = lang;
		hears.continuous = true;
		hears.interimResults = true;
		hears.onresult = ({ results }) => {
			const all = Array.from(results, (one) => one[0].transcript.trim()).filter(Boolean);
			text = [before, ...all].filter(Boolean).join(" ");
			tell(text, !!results.length && results[results.length - 1].isFinal);
		};
		hears.onend = () => {
			before = text;
			if (over) over();
			else if (performance.now() - began > 1e3) begin();
		};
		begin();
	}
	return {
		/** The words, once the last of them have come. */
		end: () => new Promise((done) => {
			if (!hears) return done("");
			const timer = window.setTimeout(() => over?.(), LAST_WORDS);
			over = () => {
				clearTimeout(timer);
				hears.onresult = hears.onend = null;
				done(text);
			};
			hears.stop();
		}),
		drop: () => {
			if (!hears) return;
			hears.onresult = hears.onend = null;
			hears.abort();
		}
	};
}
/** One recording. `ear` is made at the press itself: a browser lets a sound be looked at only from there on. `onOver` runs once it listens no more. */
function record(stream, ear, mimeType, words, onOver) {
	const recorder = new MediaRecorder(stream, mimeType && MediaRecorder.isTypeSupported(mimeType) ? { mimeType } : void 0);
	const parts = [];
	const began = performance.now();
	let ended = 0;
	const analyser = ear.createAnalyser();
	analyser.fftSize = 1024;
	ear.createMediaStreamSource(stream).connect(analyser);
	const wave = new Float32Array(analyser.fftSize);
	const whole = new Promise((done) => {
		recorder.ondataavailable = ({ data }) => data.size && parts.push(data);
		recorder.onstop = () => {
			ended ||= performance.now();
			close();
			onOver();
			done(new Blob(parts, { type: recorder.mimeType || parts[0]?.type }));
		};
	});
	const close = () => {
		for (const track of stream.getTracks()) track.stop();
		if (ear.state !== "closed") ear.close();
	};
	let text;
	const stop = () => {
		ended ||= performance.now();
		text ??= words?.end();
		if (recorder.state !== "inactive") recorder.stop();
	};
	const length = () => ((ended || performance.now()) - began) / 1e3;
	recorder.start();
	return {
		level: () => {
			if (ended) return 0;
			analyser.getFloatTimeDomainData(wave);
			const power = Math.sqrt(wave.reduce((sum, one) => sum + one * one, 0) / wave.length);
			return Math.min(1, Math.max(0, (20 * Math.log10(power || 1e-6) - QUIET) / 38));
		},
		length,
		over: () => ended > 0,
		stop,
		send: async () => {
			stop();
			return {
				blob: await whole,
				duration: length(),
				text: await text ?? ""
			};
		},
		drop: () => {
			stop();
			words?.drop();
			close();
		}
	};
}
/** How loud it has been: a bar for every moment, the newest at the end, going by. */
function Level({ take }) {
	const canvas = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		const el = canvas.current;
		const ctx = el?.getContext("2d");
		if (!el || !ctx || !take) return;
		const pitch = BAR.width + BAR.gap;
		const levels = [];
		const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
		let since = 0;
		let peak = 0;
		const step = (dt) => {
			if (take.over()) return false;
			peak = Math.max(peak, take.level());
			since += dt * 1e3;
			for (; since >= BAR.every; since -= BAR.every) {
				levels.unshift(peak);
				peak = 0;
			}
			const { clientWidth: w, clientHeight: h } = el;
			const dpr = Math.min(3, window.devicePixelRatio || 1);
			if (el.width !== Math.round(w * dpr) || el.height !== Math.round(h * dpr)) Object.assign(el, {
				width: Math.round(w * dpr),
				height: Math.round(h * dpr)
			});
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx.clearRect(0, 0, w, h);
			ctx.fillStyle = getComputedStyle(el).color;
			const count = Math.ceil(w / pitch) + 1;
			levels.length = Math.min(levels.length, count);
			for (let i = 0; i < count; i++) {
				const loud = still ? .45 : levels[i] ?? 0;
				const high = Math.max(BAR.width, loud * h);
				const x = w - (still ? i : i + since / BAR.every) * pitch + BAR.gap;
				ctx.globalAlpha = still ? 1 - i / count <= (levels[0] ?? 0) ? 1 : .25 : Math.min(1, Math.max(0, x / BAR.fade)) * (i < levels.length ? 1 : .35);
				ctx.beginPath();
				ctx.roundRect(x, (h - high) / 2, BAR.width, high, BAR.width / 2);
				ctx.fill();
			}
			return true;
		};
		const engine = getGlassEngine();
		if (engine) return engine.drive(step);
		const timer = setInterval(() => step(.05), 50);
		return () => clearInterval(timer);
	}, [take]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("canvas", {
		ref: canvas,
		"aria-hidden": true,
		dir: "ltr",
		className: "h-5 w-full min-w-0 flex-1 rtl:-scale-x-100"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 322,
		columnNumber: 10
	}, this);
}
/** The seconds, as they pass. */
function Elapsed({ take, most, onMost, locale }) {
	const clock = useGlassClock(locale);
	const [seconds, setSeconds] = (0, import_react.useState)(0);
	const latest = (0, import_react.useRef)(onMost);
	latest.current = onMost;
	(0, import_react.useEffect)(() => {
		if (!take) return;
		const look = () => {
			setSeconds(Math.floor(take.length()));
			if (most && take.length() >= most) latest.current();
		};
		look();
		const timer = setInterval(look, 100);
		return () => clearInterval(timer);
	}, [take, most]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		role: "timer",
		className: "shrink-0 leading-5 font-medium tabular-nums",
		children: clock.show(seconds)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 342,
		columnNumber: 5
	}, this);
}
/** The glass goes out to the width its classes give it, and home to a circle, and is measured on every frame on its way. */
function useSwell(host, open, tall, onHome) {
	const state = (0, import_react.useRef)({
		width: {
			x: tall,
			v: 0
		},
		open: false,
		release: null
	});
	const latest = (0, import_react.useRef)(onHome);
	latest.current = onHome;
	(0, import_react.useLayoutEffect)(() => {
		const el = host.current;
		const s = state.current;
		if (!el || s.open === open && open === false) return;
		s.open = open;
		const from = s.release ? s.width.x : open ? tall : el.offsetWidth;
		const rest = () => {
			s.release?.();
			s.release = null;
			s.width.v = 0;
			el.style.width = open ? "" : `${tall}px`;
			el.dispatchEvent(new Event("glass-measure"));
			if (!open) latest.current();
		};
		el.style.width = "";
		const goal = open ? el.offsetWidth : tall;
		const engine = getGlassEngine();
		if (!engine || matchMedia("(prefers-reduced-motion: reduce)").matches) return rest();
		if (!s.release) s.width.v = 0;
		s.width.x = from;
		el.style.width = `${from}px`;
		s.release?.();
		if (el.parentElement) followGlass(el.parentElement);
		s.release = engine.drive((dt) => {
			if (!s.release) return false;
			const moving = stepSpring(s.width, goal, open ? PACE.out : PACE.home, Math.min(dt, 1 / 30)) && (Math.abs(s.width.x - goal) > .2 || Math.abs(s.width.v) > 8);
			el.style.width = `${s.width.x.toFixed(2)}px`;
			el.dispatchEvent(new Event("glass-measure"));
			if (!moving) rest();
			return moving;
		});
	}, [
		host,
		open,
		tall
	]);
	(0, import_react.useEffect)(() => {
		const s = state.current;
		return () => {
			s.release?.();
			s.release = null;
		};
	}, []);
}
var MIC = "M12 3.5a3 3 0 0 0-3 3V12a3 3 0 0 0 6 0V6.5a3 3 0 0 0-3-3M5.5 11.5V12a6.5 6.5 0 0 0 13 0v-.5M12 18.5V21";
function GlassVoiceInput({ onSend, mode = "press", transcribe = false, onTranscript, lang, maxDuration, onOpenChange, onCancel, onProblem, constraints, mimeType, variant = "glass", sendIcon, size = "md", disabled = false, labels: ownLabels, className = "", style, onKeyDown, ...rest }) {
	const { tall, row, round, text, mark } = SIZES[size];
	const words = {
		...LABELS,
		...ownLabels
	};
	const host = (0, import_react.useRef)(null);
	const main = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => void (main.current && ownsTap(main.current)), []);
	const surface = useGlassSurface(void 0, DEFAULT_SURFACE);
	const latest = (0, import_react.useRef)({
		onSend,
		onTranscript,
		onOpenChange,
		onCancel,
		onProblem
	});
	latest.current = {
		onSend,
		onTranscript,
		onOpenChange,
		onCancel,
		onProblem
	};
	const [stage, setStage] = (0, import_react.useState)("idle");
	const open = stage !== "idle" && stage !== "asking";
	const [seen, setSeen] = (0, import_react.useState)(null);
	const taken = (0, import_react.useRef)(null);
	/** Every press is a turn: what comes late, for one that is over, is let go of. */
	const turn = (0, import_react.useRef)(0);
	const hold = (0, import_react.useRef)(null);
	/** The click that ends a hold is no press of its own. */
	const spent = (0, import_react.useRef)(false);
	const [held, setHeld] = (0, import_react.useState)(false);
	const [slid, setSlid] = (0, import_react.useState)(0);
	/** The words it is slid towards, and from where on letting go throws it away: AWAY, or as far as they leave room. */
	const wayOut = (0, import_react.useRef)(null);
	const far = (0, import_react.useRef)(AWAY);
	/** It waits to be sent, and listens no more. */
	const [over, setOver] = (0, import_react.useState)(false);
	const go = (next) => {
		setStage(next);
		if (next === "idle" || next === "asking") return;
		setSeen({
			stage: next,
			take: taken.current
		});
		if (document.activeElement?.contains(host.current)) main.current?.focus({ preventScroll: true });
	};
	const fail = (problem) => {
		go(problem);
		latest.current.onProblem?.(problem);
	};
	const begin = async () => {
		const mine = ++turn.current;
		setOver(false);
		if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined" || typeof AudioContext === "undefined") return fail("unsupported");
		hush();
		const ear = new AudioContext();
		let stream = null;
		const drop = () => {
			stream?.getTracks().forEach((track) => track.stop());
			if (ear.state !== "closed") ear.close();
		};
		go("asking");
		try {
			stream = await navigator.mediaDevices.getUserMedia({ audio: constraints ?? true });
		} catch (error) {
			drop();
			if (mine === turn.current) fail(error instanceof DOMException && /NotFound|NotReadable|Overconstrained/.test(error.name) ? "missing" : "denied");
			return;
		}
		if (mine !== turn.current) return drop();
		ear.resume();
		const hears = transcribe ? listen(lang ?? (document.documentElement.lang || navigator.language), (said, final) => mine === turn.current && latest.current.onTranscript?.(said, final)) : null;
		try {
			taken.current = record(stream, ear, mimeType, hears, () => mine === turn.current && taken.current && setOver(true));
		} catch {
			hears?.drop();
			drop();
			return fail("unsupported");
		}
		go("on");
	};
	const send = () => {
		const take = taken.current;
		if (!take) return;
		taken.current = null;
		setStage("idle");
		take.send().then((recording) => latest.current.onSend?.(recording));
	};
	const cancel = () => {
		turn.current++;
		hold.current = null;
		setHeld(false);
		setSlid(0);
		const take = taken.current;
		taken.current = null;
		take?.drop();
		setStage("idle");
		if (host.current?.contains(document.activeElement)) main.current?.focus({ preventScroll: true });
		if (take) latest.current.onCancel?.();
	};
	const live = (0, import_react.useRef)(cancel);
	live.current = cancel;
	(0, import_react.useEffect)(() => {
		if (disabled) live.current();
	}, [disabled]);
	const listens = stage === "on" || stage === "asking";
	(0, import_react.useEffect)(() => {
		if (!listens) return;
		const watch = new MutationObserver(() => main.current?.matches(":disabled") && live.current());
		for (let set = host.current?.closest("fieldset"); set; set = set.parentElement?.closest("fieldset")) watch.observe(set, { attributeFilter: ["disabled"] });
		return () => watch.disconnect();
	}, [listens]);
	(0, import_react.useEffect)(() => () => {
		turn.current++;
		taken.current?.drop();
		taken.current = null;
	}, []);
	const told = (0, import_react.useRef)(false);
	(0, import_react.useEffect)(() => {
		if (told.current === open) return;
		told.current = open;
		latest.current.onOpenChange?.(open);
	}, [open]);
	const troubled = open && stage !== "on";
	(0, import_react.useEffect)(() => {
		if (!troubled) return;
		const away = (event) => !host.current?.contains(event.target) && live.current();
		document.addEventListener("pointerdown", away);
		return () => document.removeEventListener("pointerdown", away);
	}, [troubled]);
	const [slow, setSlow] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		if (stage !== "asking") return setSlow(false);
		const timer = setTimeout(() => setSlow(true), 300);
		return () => clearTimeout(timer);
	}, [stage]);
	useSwell(host, open, tall, () => setSeen(null));
	const armed = held && stage === "on" && slid >= far.current;
	const onDown = (event) => {
		spent.current = false;
		event.currentTarget.dataset.byHand = "";
		if (mode !== "hold" || event.button || stage === "on" || stage === "asking" || event.currentTarget.matches(":disabled")) return;
		event.currentTarget.setPointerCapture(event.pointerId);
		hold.current = {
			id: event.pointerId,
			x: event.clientX,
			at: performance.now()
		};
		spent.current = true;
		setHeld(true);
		begin();
	};
	const onMove = (event) => {
		const { current } = hold;
		if (current?.id !== event.pointerId || !host.current) return;
		const back = getComputedStyle(host.current).direction === "rtl" ? event.clientX - current.x : current.x - event.clientX;
		const free = Math.max(tall, host.current.offsetWidth - tall - (wayOut.current?.offsetWidth ?? 0) - 9);
		far.current = Math.min(AWAY, free);
		setSlid(Math.min(free, 104, Math.max(0, back)));
	};
	const onUp = (event) => {
		const { current } = hold;
		if (current?.id !== event.pointerId) return;
		hold.current = null;
		ownsTap(event.currentTarget)();
		setHeld(false);
		setSlid(0);
		if (event.type !== "pointerup" || !taken.current) return;
		if (armed) cancel();
		else if (performance.now() - current.at > TAP) send();
	};
	const onClick = (event) => {
		if (spent.current && event.detail) return void (spent.current = false);
		if (stage === "on") send();
		else if (stage === "asking") cancel();
		else begin();
	};
	const has = (what) => new RegExp(`(^|\\s)!?(${what})-`).test(className);
	const on = stage === "on";
	const soft = variant === "soft";
	const take = seen?.take ?? null;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: host,
		role: on ? "group" : void 0,
		"aria-label": on ? words.recording : void 0,
		"data-glass-voice": "",
		"aria-disabled": disabled || void 0,
		"data-glass-host": soft ? void 0 : "",
		"data-disabled": disabled || mode === "hold" ? "" : void 0,
		onKeyDown: (event) => {
			onKeyDown?.(event);
			if (event.key !== "Escape" || event.defaultPrevented || stage === "idle") return;
			event.preventDefault();
			event.stopPropagation();
			cancel();
		},
		className: `relative inline-flex ${noWider(className)} shrink-0 justify-end rounded-full font-medium select-none has-[>button:disabled]:opacity-40 ${row} ${text} ${soft ? `border border-transparent transition-[background-color,opacity,scale] duration-150 ${open ? "bg-current/10" : "opacity-70 motion-safe:active:scale-[0.97] hover:opacity-100 has-[:focus-visible]:opacity-100"}` : BUTTON_FALLBACK} ${has("w") ? "" : "w-72"} ${className}`,
		style: {
			...style,
			width: tall
		},
		...rest,
		children: [
			!soft && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
				surface,
				pull: mode === "press",
				optics: held && stage === "on" ? UNLIT : void 0
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 625,
				columnNumber: 17
			}, this),
			seen && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				inert: !open,
				className: "absolute -inset-px overflow-clip rounded-[inherit]",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					className: `flex h-full items-center gap-3 ps-1.25 transition-opacity ease-out ${open ? "duration-200 starting:opacity-0" : "opacity-0 duration-150"}`,
					style: { paddingInlineEnd: tall + 8 },
					children: [held && seen.stage === "on" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						ref: wayOut,
						className: `flex shrink-0 items-center gap-1 ps-1.5 ${armed ? TONE.red.text : "opacity-70"}`,
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
							name: "chevron-left",
							className: "size-3.5"
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 631,
							columnNumber: 17
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "grid *:col-start-1 *:row-start-1",
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: armed ? "invisible" : "",
								children: words.slide
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 634,
								columnNumber: 19
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
								className: armed ? "" : "invisible",
								children: words.letGo
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 635,
								columnNumber: 19
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 633,
							columnNumber: 17
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 630,
						columnNumber: 15
					}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
						variant: "bare",
						iconOnly: true,
						"aria-label": words.cancel,
						onClick: cancel,
						className: `after:absolute after:-inset-1.5 focus-visible:-outline-offset-2! ${round}`,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, { name: "close" }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 640,
							columnNumber: 17
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 639,
						columnNumber: 15
					}, this), seen.stage === "on" ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Level, { take }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 645,
						columnNumber: 17
					}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "flex shrink-0 items-center gap-1.5",
						children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: `inline-flex transition-opacity duration-150 ${armed ? "opacity-0" : ""}`,
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStatusDot, {
								tone: over ? "neutral" : "red",
								pulse: !over
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 649,
								columnNumber: 21
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 648,
							columnNumber: 19
						}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Elapsed, {
							take,
							most: maxDuration,
							onMost: () => take?.stop()
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 651,
							columnNumber: 19
						}, this)]
					}, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 646,
						columnNumber: 17
					}, this)] }, void 0, true, {
						fileName: _jsxFileName,
						lineNumber: 644,
						columnNumber: 15
					}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						role: "alert",
						className: "min-w-0 flex-1 truncate",
						children: seen.stage !== "idle" && seen.stage !== "asking" && words[seen.stage]
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 655,
						columnNumber: 15
					}, this)]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 628,
					columnNumber: 11
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 627,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("button", {
				ref: main,
				type: "button",
				"aria-label": on ? words.send : words.record,
				"aria-busy": stage === "asking" || void 0,
				disabled,
				"data-drawer-no-drag": "",
				"data-carousel-no-drag": "",
				onPointerDown: onDown,
				onPointerMove: onMove,
				onPointerUp: onUp,
				onPointerCancel: onUp,
				onLostPointerCapture: onUp,
				onKeyDown: (event) => delete event.currentTarget.dataset.byHand,
				onBlur: (event) => delete event.currentTarget.dataset.byHand,
				onContextMenu: (event) => mode === "hold" && event.preventDefault(),
				onClick,
				className: `relative -m-px grid shrink-0 cursor-pointer rtl:[--way:-1] place-items-center rounded-full disabled:cursor-not-allowed ${held ? "" : "transition-[translate] duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none"} ${mode === "hold" ? "touch-none [-webkit-touch-callout:none]" : ""} ${open ? FOCUS_INSIDE : FOCUS} data-by-hand:outline-none!`,
				style: {
					width: tall,
					height: tall,
					translate: slid ? `calc(${-slid}px * var(--way, 1))` : void 0
				},
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					"aria-hidden": true,
					className: `absolute inset-1 rounded-full transition-[opacity,scale,background-color] ${armed ? "bg-[#ff383c]" : soft ? PICKED : TONE.blue.solid} ${on ? "duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)]" : "scale-60 opacity-0 duration-150 motion-reduce:scale-100"}`
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 683,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					className: `pointer-events-none relative grid place-items-center transition-colors duration-150 ${on ? "text-white" : ""}`,
					children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSwap, { children: slow ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSpinner, {
						size: "sm",
						label: ""
					}, "busy", false, {
						fileName: _jsxFileName,
						lineNumber: 688,
						columnNumber: 15
					}, this) : on && sendIcon && !armed ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
						className: "contents",
						children: sendIcon
					}, "own", false, {
						fileName: _jsxFileName,
						lineNumber: 690,
						columnNumber: 15
					}, this) : on ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
						name: armed ? "trash" : "arrow-up",
						className: mark,
						strokeWidth: 2.2
					}, "send", false, {
						fileName: _jsxFileName,
						lineNumber: 694,
						columnNumber: 15
					}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
						"aria-hidden": true,
						viewBox: "0 0 24 24",
						fill: "none",
						stroke: "currentColor",
						strokeWidth: 1.9,
						strokeLinecap: "round",
						strokeLinejoin: "round",
						className: mark,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: MIC }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 697,
							columnNumber: 17
						}, this)
					}, "mic", false, {
						fileName: _jsxFileName,
						lineNumber: 696,
						columnNumber: 15
					}, this) }, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 686,
						columnNumber: 11
					}, this)
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 685,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 663,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				role: "status",
				className: "sr-only",
				children: on && !over ? words.recording : ""
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 703,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 604,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassVoiceInput as t };
