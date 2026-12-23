import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { T as stepSpring, _ as getGlassEngine } from "./engine-BkCMjP0V.js";
import { Q as fills, g as Glyph } from "./glass-parts-DyUxHPok.js";
import { r as GlassLayer } from "./glass-layer-Cyo_Ij7I.js";
import { t as GlassSoftButton } from "./glass-soft-button-Cmj7tTqM.js";
import { n as GlassPopupContext, t as GlassPopupAnchor } from "./glass-popup-BHLW51OH.js";
import { n as useShortcutHint } from "./shortcuts-CptE15JN.js";
import { i as GlassTooltipShortcut, n as GlassTooltipContent, o as TooltipTrigger, s as createTooltipController, t as GlassTooltip } from "./glass-tooltip-C-xyy9L5.js";
import { a as GlassMenuItem, c as GlassMenuRadioItem, i as GlassMenuGroup, l as GlassMenuSeparator, m as GlassMenuTrigger, n as GlassMenuCheckboxItem, o as GlassMenuLabel, r as GlassMenuContent, s as GlassMenuRadioGroup, t as GlassMenu } from "./glass-menu-B3wY9_5Z.js";
import { t as GlassEmptyState } from "./glass-empty-state-B4CdT5wv.js";
import { n as GlassSpinner } from "./glass-spinner-CrhSBxxL.js";
import { t as FROST_PILL } from "./glass-marker-DSKW7aV5.js";
import { a as useGlassMedia, i as useGlassClock, n as play, o as useGlassMediaTime, r as setRate } from "./glass-media-DqmG_qdt.js";
import { t as RangeSlider } from "./RangeSlider-BmpX-nUk.js";
import { t as GlassStatusDot } from "./glass-status-dot-Cxq_n0Y6.js";
//#region src/components/liquid-glass/glass-video-player.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-video-player.tsx";
var LABELS = {
	play: "Play",
	pause: "Pause",
	replay: "Play again",
	timeline: "Timeline",
	mute: "Mute",
	unmute: "Unmute",
	volume: "Volume",
	captions: "Captions",
	captionsOff: "Off",
	options: "Options",
	speed: "Speed",
	pictureInPicture: "Picture in picture",
	fullscreen: "Full screen",
	exitFullscreen: "Exit full screen",
	live: "Live",
	loading: "Loading",
	error: "This video cannot be played"
};
/** The controls go after this long without a move (ms). */
var STILL = 2500;
/** So many seconds for an arrow, for j and l and for a double tap; and so much sound for ↑ and ↓. */
var STEP = {
	arrow: 5,
	letter: 10,
	sound: .05
};
/** A second tap this soon (ms) makes a double one; what it says stays so long after the last. */
var TAP = 280;
var SAID = 700;
/**
* The lens in the middle. At rest it is a dome: how far it bends at the rim, how much it magnifies, and how
* dark it is, so that a white mark reads on a white picture (3:1). As it melts all of that runs out while it
* widens, until what is left is the picture itself; it comes back a little slower than it goes.
*/
var LENS = {
	bend: 1.1,
	zoom: 1.22,
	tint: .42,
	wide: .45,
	out: {
		omega: 15,
		zeta: 1
	},
	in: {
		omega: 12,
		zeta: .8
	}
};
/** The pill is clear glass, as dark as white words of 13 px need it over a white picture (4.7:1). */
var PILL = { color: "#0000008c" };
var ROOT = "[data-glass-video]";
var STAGE = "[data-video-stage]";
var ICONS = {
	volume: "M11 5.5 7 9H4a.8.8 0 0 0-.8.8v4.4A.8.8 0 0 0 4 15h3l4 3.5zM15 9.3a4 4 0 0 1 0 5.4M17.7 6.7a7.6 7.6 0 0 1 0 10.6",
	quiet: "M11 5.5 7 9H4a.8.8 0 0 0-.8.8v4.4A.8.8 0 0 0 4 15h3l4 3.5zM15 9.3a4 4 0 0 1 0 5.4",
	muted: "M11 5.5 7 9H4a.8.8 0 0 0-.8.8v4.4A.8.8 0 0 0 4 15h3l4 3.5zM15.5 9.7l4.6 4.6M20.1 9.7l-4.6 4.6",
	captions: "M5.5 5h13a2.5 2.5 0 0 1 2.5 2.5v9a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5v-9A2.5 2.5 0 0 1 5.5 5M10.5 10.5a2 2 0 1 0 0 3M17 10.5a2 2 0 1 0 0 3",
	pip: "M20.5 10V7.5A2.5 2.5 0 0 0 18 5H6a2.5 2.5 0 0 0-2.5 2.5v8A2.5 2.5 0 0 0 6 18h3.5M14 13.5h5.5a1 1 0 0 1 1 1V18a1 1 0 0 1-1 1H14a1 1 0 0 1-1-1v-3.5a1 1 0 0 1 1-1",
	fullscreen: "M4.5 9V6.5a2 2 0 0 1 2-2H9M15 4.5h2.5a2 2 0 0 1 2 2V9M19.5 15v2.5a2 2 0 0 1-2 2H15M9 19.5H6.5a2 2 0 0 1-2-2V15",
	exit: "M9 4.5V7a2 2 0 0 1-2 2H4.5M19.5 9H17a2 2 0 0 1-2-2V4.5M15 19.5V17a2 2 0 0 1 2-2h2.5M4.5 15H7a2 2 0 0 1 2 2v2.5"
};
var Mark = ({ name }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
	"aria-hidden": true,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 1.9,
	strokeLinecap: "round",
	strokeLinejoin: "round",
	className: "size-5!",
	children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: ICONS[name] }, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 151,
		columnNumber: 5
	}, void 0)
}, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 150,
	columnNumber: 3
}, void 0);
/** What a control in the pill has besides GlassSoftButton's own: it is as tall as the pill for a finger, and one that is on, or has its menu open, says so by a fill. */
var CONTROL = "after:absolute after:-inset-x-0.5 after:-inset-y-1 aria-pressed:bg-current/15 aria-pressed:opacity-100 data-[open]:bg-current/15 data-[open]:opacity-100";
/** The speed is a word and not a mark: it never steps back (4.5:1), so the pointer is answered by a fill, as in a row. */
var WORD = "w-auto! min-w-10 px-1! opacity-100! tabular-nums hover:bg-current/10";
/** One tooltip for all the controls, as Toolbar has it: it says the name and the key of the one that was reached last. */
function Tip({ controller }) {
	const [hint, setHint] = (0, import_react.useState)(null);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltip, {
		controller,
		type: "description",
		onPayloadChange: (next) => setHint(next),
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltipContent, {
			sideOffset: 12,
			children: [hint?.label, hint?.shortcut && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTooltipShortcut, { shortcut: hint.shortcut }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 169,
				columnNumber: 28
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 167,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 166,
		columnNumber: 5
	}, this);
}
/** A control with its name and its key in the tooltip. */
function Named({ tips, label, shortcut, children }) {
	const keys = useShortcutHint(shortcut || "escape");
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(TooltipTrigger, {
		...children.props,
		controller: tips,
		payload: {
			label,
			shortcut
		},
		"aria-keyshortcuts": shortcut ? keys.ariaKeyshortcuts : void 0,
		render: ({ "aria-describedby": _, ...props }) => (0, import_react.cloneElement)(children, props)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 180,
		columnNumber: 5
	}, this);
}
function Control({ tips, label, shortcut, className = "", ...rest }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Named, {
		tips,
		label,
		shortcut,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
			size: "lg",
			variant: "bare",
			iconOnly: true,
			"aria-label": label,
			className: `${CONTROL} ${className}`,
			...rest
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 194,
			columnNumber: 7
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 193,
		columnNumber: 5
	}, this);
}
/** Where the menu grows out of. */
function Anchor() {
	const popup = (0, import_react.useContext)(GlassPopupContext);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		className: "pointer-events-none absolute inset-0",
		children: popup && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupAnchor, {
			popup,
			bare: true
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 204,
			columnNumber: 17
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 203,
		columnNumber: 5
	}, this);
}
/** The time, the line it moves along, and how long it all is. It alone renders as the video goes on. */
function Timeline({ video, media, clock, label, color, onHold }) {
	const { duration, buffered } = media;
	const held = (0, import_react.useRef)(false);
	const finger = (0, import_react.useRef)(-1);
	const grain = (0, import_react.useRef)(0);
	grain.current = duration / 1e3;
	const [time, setTime] = useGlassMediaTime(video, grain, held);
	const wanted = (0, import_react.useRef)(null);
	const [under, setUnder] = (0, import_react.useState)(null);
	const seek = (to) => {
		const el = video.current;
		if (!el) return;
		setTime(to);
		if (el.seeking && held.current) wanted.current = to;
		else el.currentTime = to;
	};
	(0, import_react.useEffect)(() => {
		const el = video.current;
		const next = () => {
			const to = wanted.current;
			wanted.current = null;
			if (el && to !== null) el.currentTime = to;
		};
		el?.addEventListener("seeked", next);
		return () => el?.removeEventListener("seeked", next);
	}, [video]);
	const point = (event) => {
		const { left, width } = event.currentTarget.getBoundingClientRect();
		if (!duration || event.pointerType !== "mouse" && !held.current) return;
		const x = Math.min(width, Math.max(0, event.clientX - left));
		setUnder({
			x,
			time: x / width * duration
		});
	};
	const release = () => {
		if (!held.current) return;
		held.current = false;
		const to = wanted.current;
		wanted.current = null;
		if (to !== null && video.current) video.current.currentTime = to;
		onHold(false);
	};
	const letGo = (event) => event.pointerId === finger.current && release();
	const latest = (0, import_react.useRef)(release);
	latest.current = release;
	(0, import_react.useEffect)(() => () => latest.current(), []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "shrink-0 ps-1.5 text-[13px] leading-5 font-medium tabular-nums",
			children: clock.show(time)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 272,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
			"data-video-timeline": "",
			className: "relative mx-2 min-w-0 flex-1 *:max-w-none",
			onPointerDownCapture: (event) => {
				if (event.button || !duration || held.current) return;
				held.current = true;
				finger.current = event.pointerId;
				onHold(true);
			},
			onPointerMove: point,
			onPointerLeave: () => !held.current && setUnder(null),
			onPointerUp: (event) => {
				letGo(event);
				if (event.pointerType !== "mouse" && !held.current) setUnder(null);
			},
			onPointerCancel: letGo,
			onLostPointerCapture: letGo,
			children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(RangeSlider, {
				label: "",
				ariaLabel: label,
				showValue: false,
				size: "sm",
				theme: "dark",
				color,
				trackColor: "rgb(255 255 255 / 0.24)",
				min: 0,
				max: duration || 1,
				step: .01,
				value: Math.min(time, duration),
				buffered,
				format: clock.say,
				disabled: !duration,
				onChange: seek
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 291,
				columnNumber: 9
			}, this), under && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				"data-video-preview": "",
				className: `pointer-events-none absolute bottom-full left-0 mb-4 flex h-7 items-center px-2.5 text-[13px] font-medium tabular-nums transition-opacity duration-150 starting:opacity-0 rounded-full border border-black/8 bg-white/75 shadow-[0_1px_2px_rgb(0_0_0/0.05)] backdrop-blur-md backdrop-saturate-150 dark:border-white/8 dark:bg-[#2c2d31]/75 [[data-glass-tone=light]_&]:border-black/8 [[data-glass-tone=light]_&]:bg-white/75 [[data-glass-tone=dark]_&]:border-white/8 [[data-glass-tone=dark]_&]:bg-[#2c2d31]/75`,
				style: { translate: `calc(${under.x}px - 50%)` },
				children: clock.show(under.time)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 309,
				columnNumber: 11
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 273,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "hidden shrink-0 pe-1.5 text-[13px] leading-5 font-medium tabular-nums opacity-70 @min-[480px]:block",
			children: clock.show(duration)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 319,
			columnNumber: 7
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 271,
		columnNumber: 5
	}, this);
}
/** The lens in the middle: glass that lies on the picture while it waits, and runs out into it as it plays. */
function PlayLens({ out, disabled, children }) {
	const [melt, setMelt] = (0, import_react.useState)(out ? 1 : 0);
	const spring = (0, import_react.useRef)({
		x: melt,
		v: 0
	});
	const [still, setStill] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const engine = getGlassEngine();
		const goal = out ? 1 : 0;
		const s = spring.current;
		const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
		setStill(calm || !engine);
		if (s.x === goal) return;
		const step = (dt) => {
			if (!stepSpring(s, goal, out ? LENS.out : LENS.in, Math.min(dt, 1 / 30)) || out && s.x > .985) Object.assign(s, {
				x: goal,
				v: 0
			});
			setMelt(s.x);
			return s.x !== goal;
		};
		if (engine) return engine.drive(step);
		Object.assign(s, {
			x: goal,
			v: 0
		});
		setMelt(goal);
	}, [out]);
	if (melt === 1) return null;
	const left = 1 - melt;
	const shape = still ? 1 : left;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"data-glass-host": "",
		className: "absolute! top-[calc(50%-1.25rem)] left-1/2 grid size-16 -translate-1/2 place-items-center rounded-full border border-white/20 bg-black/45 text-white backdrop-blur-md @min-[480px]:top-1/2 @min-[480px]:size-20",
		style: {
			opacity: Math.min(1, left * 1.6),
			scale: 1 + (1 - shape) * LENS.wide
		},
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
			backdrop: ROOT,
			trigger: STAGE,
			pull: false,
			disabled,
			tint: LENS.tint * shape,
			optics: {
				tintColor: "#000000",
				bendMode: "bezel",
				bendDepth: 1,
				refraction: LENS.bend * shape,
				zoom: 1 + (LENS.zoom - 1) * shape,
				rimShine: shape,
				dispersion: .5 * shape,
				light: shape,
				shadow: shape
			}
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 357,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			style: { opacity: Math.max(0, 1 - melt * 2.4) },
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 365,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 352,
		columnNumber: 5
	}, this);
}
/** The words that are being said, over the picture. The player writes them, so that they can step up over its pill, and over the time that stands on that. */
function Captions({ track, up }) {
	const box = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => {
		if (!track) return;
		const write = () => {
			const lines = Array.from(track.activeCues ?? [], (cue) => {
				const line = document.createElement("span");
				line.className = "box-decoration-clone rounded-md bg-black/75 px-2 py-0.5";
				line.append(cue.getCueAsHTML());
				return line;
			});
			box.current?.replaceChildren(...lines.flatMap((line, i) => i ? [document.createElement("br"), line] : [line]));
		};
		write();
		track.addEventListener("cuechange", write);
		return () => {
			track.removeEventListener("cuechange", write);
			box.current?.replaceChildren();
		};
	}, [track]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
		ref: box,
		lang: track?.language || void 0,
		className: `pointer-events-none absolute inset-x-0 bottom-3 px-6 text-center text-[clamp(13px,3cqi,30px)] leading-[1.55] font-medium text-pretty whitespace-pre-line transition-[translate] duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:transition-none ${up ? "-translate-y-13 group-has-data-video-preview/video:-translate-y-22" : ""}`
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 393,
		columnNumber: 5
	}, this);
}
/** The languages the captions are there in, and the one that is read. */
function useCaptions(video) {
	const [tracks, setTracks] = (0, import_react.useState)([]);
	const [chosen, setChosen] = (0, import_react.useState)();
	const at = chosen ? tracks.indexOf(chosen) : -1;
	/** The one `c` brings back. */
	const last = (0, import_react.useRef)(void 0);
	/** Somebody has turned them off: no track that comes later turns them on. */
	const off = (0, import_react.useRef)(false);
	const choose = (next) => {
		off.current = next < 0;
		setChosen(tracks[next]);
	};
	(0, import_react.useEffect)(() => void (last.current = chosen ?? last.current), [chosen]);
	(0, import_react.useEffect)(() => {
		const el = video.current;
		if (!el) return;
		const list = () => {
			const found = Array.from(el.textTracks).filter(({ kind }) => kind === "captions" || kind === "subtitles");
			setTracks(found);
			const first = Array.from(el.querySelectorAll("track")).find((one) => one.default)?.track;
			setChosen((was) => off.current || was && found.includes(was) ? was : found.find(({ language }) => language === was?.language) ?? found.find((one) => one === first));
		};
		list();
		el.textTracks.addEventListener("addtrack", list);
		el.textTracks.addEventListener("removetrack", list);
		return () => {
			el.textTracks.removeEventListener("addtrack", list);
			el.textTracks.removeEventListener("removetrack", list);
		};
	}, [video]);
	(0, import_react.useEffect)(() => {
		const el = video.current;
		if (!el) return;
		let theirs = false;
		const set = () => tracks.forEach((track, i) => {
			const mode = i !== at ? "disabled" : theirs ? "showing" : "hidden";
			if (track.mode !== mode) track.mode = mode;
		});
		const enter = () => (theirs = true, set());
		const leave = () => (theirs = false, set());
		set();
		el.textTracks.addEventListener("change", set);
		el.addEventListener("webkitbeginfullscreen", enter);
		el.addEventListener("webkitendfullscreen", leave);
		return () => {
			el.textTracks.removeEventListener("change", set);
			el.removeEventListener("webkitbeginfullscreen", enter);
			el.removeEventListener("webkitendfullscreen", leave);
		};
	}, [
		video,
		tracks,
		at
	]);
	return {
		tracks,
		at,
		choose,
		toggle: () => choose(at < 0 ? Math.max(0, tracks.indexOf(last.current)) : -1)
	};
}
var fullElement = () => document.fullscreenElement ?? document.webkitFullscreenElement ?? null;
/** The glass can only read a file this page may read. */
function mayRead(video) {
	const canvas = document.createElement("canvas");
	canvas.width = canvas.height = 1;
	const ctx = canvas.getContext("2d", { willReadFrequently: true });
	try {
		ctx?.drawImage(video, 0, 0, 1, 1);
		ctx?.getImageData(0, 0, 1, 1);
		return true;
	} catch {
		return false;
	}
}
function GlassVideoPlayer({ label, src, poster, children, speeds = [
	.5,
	1,
	1.25,
	1.5,
	2
], color, labels: ownLabels, locale, className = "", disablePictureInPicture, ref, ...rest }) {
	const root = (0, import_react.useRef)(null);
	const [tips] = (0, import_react.useState)(createTooltipController);
	const pill = (0, import_react.useRef)(null);
	const video = (0, import_react.useRef)(null);
	(0, import_react.useImperativeHandle)(ref, () => video.current, []);
	const media = useGlassMedia(video);
	const clock = useGlassClock(locale);
	const captions = useCaptions(video);
	const words = {
		...LABELS,
		...ownLabels
	};
	const [resumes, setResumes] = (0, import_react.useState)(null);
	const hold = (held) => {
		const el = video.current;
		if (!el) return;
		if (held) {
			setResumes(!el.paused);
			el.pause();
		} else {
			if (resumes && !el.ended) play(el);
			setResumes(null);
			wake();
		}
	};
	const playing = media.playing || resumes === true;
	const [awake, setAwake] = (0, import_react.useState)(true);
	/** Open, the menu knows how wide the player is (what has no room is in the menu) and which way its page reads. */
	const [menu, setMenu] = (0, import_react.useState)(null);
	const shown = awake || !playing || resumes !== null || !!menu;
	const timer = (0, import_react.useRef)(0);
	const wake = (0, import_react.useCallback)(() => {
		setAwake(true);
		clearTimeout(timer.current);
		timer.current = window.setTimeout(() => {
			const hover = matchMedia("(hover: hover)").matches ? ", :hover" : "";
			if (pill.current?.matches(`:has(:focus-visible)${hover}`)) wake();
			else setAwake(false);
		}, STILL);
	}, []);
	const sleep = () => {
		clearTimeout(timer.current);
		setAwake(false);
	};
	(0, import_react.useEffect)(() => {
		if (playing) wake();
		return () => clearTimeout(timer.current);
	}, [playing, wake]);
	(0, import_react.useEffect)(() => {
		if (shown) return;
		const come = (event) => event.key === "Tab" && wake();
		document.addEventListener("keydown", come, true);
		return () => document.removeEventListener("keydown", come, true);
	}, [shown, wake]);
	const [readable, setReadable] = (0, import_react.useState)(true);
	(0, import_react.useEffect)(() => {
		const el = video.current;
		if (!el) return;
		const test = () => el.readyState >= 2 && setReadable(mayRead(el));
		test();
		el.addEventListener("loadeddata", test);
		return () => el.removeEventListener("loadeddata", test);
	}, []);
	const { started } = media;
	(0, import_react.useEffect)(() => {
		const el = video.current;
		const engine = getGlassEngine();
		if (!el || !engine || !shown) return;
		const look = () => root.current?.dispatchEvent(new Event("scroll"));
		look();
		if (!("requestVideoFrameCallback" in el)) return playing ? engine.drive(() => (look(), true)) : void 0;
		let id = el.requestVideoFrameCallback(function next() {
			look();
			id = el.requestVideoFrameCallback(next);
		});
		return () => el.cancelVideoFrameCallback(id);
	}, [
		shown,
		playing,
		started
	]);
	const [can, setCan] = (0, import_react.useState)({
		pip: true,
		full: true
	});
	const [full, setFull] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const page = document;
		const el = video.current;
		setCan({
			pip: !!document.pictureInPictureEnabled && !disablePictureInPicture,
			full: !!document.fullscreenEnabled || !!page.webkitExitFullscreen || !!el?.webkitEnterFullscreen
		});
		const change = () => setFull(!!root.current && fullElement() === root.current);
		document.addEventListener("fullscreenchange", change);
		document.addEventListener("webkitfullscreenchange", change);
		return () => {
			document.removeEventListener("fullscreenchange", change);
			document.removeEventListener("webkitfullscreenchange", change);
		};
	}, [disablePictureInPicture]);
	const toggleFull = () => {
		const page = document;
		const box = root.current;
		if (fullElement() === box) page.exitFullscreen ? page.exitFullscreen().catch(() => {}) : page.webkitExitFullscreen?.();
		else if (box?.requestFullscreen) box.requestFullscreen().catch(() => {});
		else if (box?.webkitRequestFullscreen) box.webkitRequestFullscreen();
		else try {
			video.current?.webkitEnterFullscreen?.();
		} catch {}
	};
	const togglePip = () => void (document.pictureInPictureElement ? document.exitPictureInPicture() : video.current?.requestPictureInPicture())?.catch(() => {});
	const [said, setSaid] = (0, import_react.useState)({
		text: "",
		side: "middle",
		shown: false
	});
	const quiet = (0, import_react.useRef)(0);
	const say = (text, side = "middle") => {
		clearTimeout(quiet.current);
		setSaid({
			text,
			side,
			shown: true
		});
		quiet.current = window.setTimeout(() => setSaid((was) => ({
			...was,
			shown: false
		})), SAID);
	};
	(0, import_react.useEffect)(() => () => clearTimeout(quiet.current), []);
	const toggle = () => {
		const el = video.current;
		if (el?.paused || el?.ended) play(el);
		else el?.pause();
	};
	const skip = (by, sum = by) => {
		const el = video.current;
		if (!el || !media.duration) return;
		el.currentTime = Math.min(media.duration, Math.max(0, el.currentTime + by));
		say(clock.skip(sum), by < 0 ? "left" : "right");
	};
	const sound = (to) => {
		const el = video.current;
		if (!el) return;
		el.volume = Math.min(1, Math.max(0, Math.round(to * 100) / 100));
		el.muted = el.volume === 0;
	};
	const louder = (way) => {
		const el = video.current;
		if (!el) return;
		if (!el.muted || way > 0) sound(el.volume + way * STEP.sound);
		say(clock.percent(el.muted ? 0 : el.volume));
	};
	const toggleSound = () => {
		const el = video.current;
		if (!el) return;
		if (el.muted && !el.volume) el.volume = .5;
		el.muted = !el.muted;
	};
	const level = media.muted ? 0 : media.volume;
	const onKeyDown = (event) => {
		const target = event.target;
		if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey || !event.currentTarget.contains(target) || target.closest("[role=menu]")) return;
		wake();
		const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
		const onSlider = target instanceof HTMLInputElement;
		const onSound = onSlider && !target.closest("[data-video-timeline]");
		const arrow = key === "ArrowRight" ? 1 : key === "ArrowLeft" ? -1 : 0;
		const up = key === "ArrowUp" ? 1 : key === "ArrowDown" ? -1 : 0;
		if ((arrow || up) && onSound) return;
		if (arrow || up && onSlider) skip((arrow || up) * STEP.arrow);
		else if (up) louder(up);
		else if (key === " " ? !(target instanceof HTMLButtonElement) : key === "k") !event.repeat && toggle();
		else if (key === "j" || key === "l") skip(key === "j" ? -STEP.letter : STEP.letter);
		else if (key === "m") !event.repeat && toggleSound();
		else if (key === "f" && can.full) !event.repeat && toggleFull();
		else if (key === "c" && captions.tracks.length) !event.repeat && captions.toggle();
		else return;
		event.preventDefault();
		event.stopPropagation();
	};
	const pointer = (0, import_react.useRef)({
		type: "",
		at: ""
	});
	const tap = (0, import_react.useRef)({
		at: -Infinity,
		side: 0,
		sum: 0,
		timer: 0
	});
	(0, import_react.useEffect)(() => () => clearTimeout(tap.current.timer), []);
	const onPress = (event) => {
		if (pointer.current.type !== "touch") return toggle();
		const { left, width } = event.currentTarget.getBoundingClientRect();
		const across = (event.clientX - left) / width;
		const side = across < 1 / 3 ? -1 : across > 2 / 3 ? 1 : 0;
		const was = tap.current;
		const again = side !== 0 && side === was.side && event.timeStamp - was.at < (was.sum ? SAID : TAP);
		clearTimeout(was.timer);
		tap.current = {
			at: event.timeStamp,
			side,
			sum: again ? was.sum + side * STEP.letter : 0,
			timer: 0
		};
		if (again) return skip(side * STEP.letter, tap.current.sum);
		const alone = () => {
			if (!playing) play(video.current);
			else if (awake) sleep();
			else wake();
		};
		if (side) tap.current.timer = window.setTimeout(alone, TAP);
		else alone();
	};
	const choices = speeds.length > 0 || captions.tracks.length > 1;
	const icon = media.ended ? "retry" : playing ? "pause" : "play";
	const has = (what) => new RegExp(`(^|\\s)!?(${what})-`).test(className);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		ref: root,
		role: "group",
		"aria-label": label,
		tabIndex: -1,
		"data-glass-video": "",
		"data-theme": "dark",
		"data-idle": shown ? void 0 : "",
		onKeyDownCapture: onKeyDown,
		onFocus: (event) => event.target !== event.currentTarget && wake(),
		onPointerDownCapture: (event) => {
			pointer.current.type = event.pointerType;
			if (pill.current?.contains(event.target)) wake();
		},
		onPointerMove: (event) => {
			const at = `${event.clientX}|${event.clientY}`;
			if (event.pointerType !== "touch" && at !== pointer.current.at) wake();
			pointer.current.at = at;
		},
		onPointerLeave: (event) => event.pointerType === "mouse" && resumes === null && sleep(),
		className: `not-prose group/video @container relative isolate overflow-clip text-white outline-none select-none [-webkit-tap-highlight-color:transparent] data-idle:cursor-none [&:fullscreen]:rounded-none! ${has("rounded") ? "" : "rounded-[32px]"} ${fills(className)} ${has("aspect|h") ? "" : "aspect-video"} ${className}`,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: "absolute inset-px rounded-[inherit] bg-black"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 725,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("video", {
				ref: video,
				src: src || void 0,
				playsInline: true,
				preload: "metadata",
				disablePictureInPicture,
				...rest,
				className: "absolute inset-0 size-full object-contain has-[+[data-video-cover]+[data-video-poster]:not([hidden])]:inset-0.5 has-[+[data-video-cover]+[data-video-poster]:not([hidden])]:size-[calc(100%-4px)] has-[+[data-video-cover]+[data-video-poster]:not([hidden])]:rounded-[inherit]",
				children
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 727,
				columnNumber: 7
			}, this),
			poster && !started && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				"data-video-cover": "",
				className: "absolute inset-px rounded-[inherit] bg-black has-[+[hidden]]:hidden"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 730,
				columnNumber: 30
			}, this),
			poster && !started && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
				"data-video-poster": "",
				src: poster,
				alt: "",
				draggable: false,
				onError: (event) => event.currentTarget.hidden = true,
				className: "absolute inset-0 size-full object-contain"
			}, poster, false, {
				fileName: _jsxFileName,
				lineNumber: 733,
				columnNumber: 30
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"data-video-stage": "",
				onClick: onPress,
				onDoubleClick: () => pointer.current.type !== "touch" && can.full && toggleFull(),
				className: "absolute inset-0 touch-manipulation",
				children: [
					!media.failed && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(PlayLens, {
						out: playing,
						disabled: !readable,
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
							name: media.ended ? "retry" : "play",
							className: `size-9 @min-[480px]:size-11 ${media.ended ? "scale-75" : "translate-x-[4%]"}`
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 738,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 737,
						columnNumber: 11
					}, this),
					media.waiting && !media.failed && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSpinner, {
						size: "xl",
						label: words.loading,
						className: "absolute! inset-0 m-auto w-fit"
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 741,
						columnNumber: 44
					}, this),
					media.failed && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
						className: "absolute inset-0 grid place-items-center bg-black/65",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassEmptyState, {
							size: "sm",
							kind: "error",
							title: words.error
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 744,
							columnNumber: 13
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 743,
						columnNumber: 11
					}, this)
				]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 735,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Captions, {
				track: captions.tracks[captions.at],
				up: shown
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 749,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				className: `pointer-events-none absolute inset-y-0 grid w-1/3 place-items-center ${said.side === "left" ? "left-0" : said.side === "right" ? "right-0" : "left-1/3"}`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
					role: "status",
					className: `px-3.5 text-[15px] leading-9 font-semibold tabular-nums transition-opacity duration-150 ${FROST_PILL} ${said.shown ? "" : "opacity-0"}`,
					children: said.shown || said.text ? said.text : ""
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 751,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 750,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
				"data-glass-skip": "",
				className: `absolute inset-x-2 bottom-2 transition-opacity duration-150 group-data-idle/video:pointer-events-none group-data-idle/video:translate-y-[300%] group-data-idle/video:opacity-0 group-data-idle/video:[transition:opacity_.15s,translate_0s_.15s] ${media.failed ? "hidden" : ""}`,
				children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
					ref: pill,
					dir: "ltr",
					"data-glass-host": "",
					className: "flex items-center gap-1 rounded-full border border-white/15 bg-black/45 p-[3px] text-white backdrop-blur-md [--glass-surface:#2a2c31] [--glass-surface-dark:initial]",
					children: [
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassLayer, {
							surface: "clear",
							look: PILL,
							backdrop: ROOT,
							disabled: !readable,
							swell: false
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 763,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Control, {
							tips,
							label: media.ended ? words.replay : playing ? words.pause : words.play,
							shortcut: "k",
							onClick: toggle,
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
								name: icon,
								className: media.ended ? "size-5!" : "size-6!"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 765,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 764,
							columnNumber: 11
						}, this),
						media.live ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
							className: "flex min-w-0 flex-1 px-1.5",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStatusDot, {
								tone: "red",
								pulse: playing,
								label: words.live,
								className: "text-[13px] leading-5"
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 769,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 768,
							columnNumber: 13
						}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Timeline, {
							video,
							media,
							clock,
							label: words.timeline,
							color,
							onHold: hold
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 772,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Control, {
							tips,
							label: media.muted ? words.unmute : words.mute,
							shortcut: "m",
							onClick: toggleSound,
							className: "@max-[480px]:hidden",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Mark, { name: !level ? "muted" : level < .5 ? "quiet" : "volume" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 775,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 774,
							columnNumber: 11
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
							className: "me-2 hidden w-20 shrink-0 *:max-w-none pointer-coarse:hidden @min-[640px]:block",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(RangeSlider, {
								label: "",
								ariaLabel: words.volume,
								showValue: false,
								size: "sm",
								theme: "dark",
								color: "#ffffff",
								trackColor: "rgb(255 255 255 / 0.24)",
								min: 0,
								max: 1,
								step: .01,
								value: level,
								format: { style: "percent" },
								onChange: sound
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 779,
								columnNumber: 13
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 778,
							columnNumber: 11
						}, this),
						captions.tracks.length > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Control, {
							tips,
							label: words.captions,
							shortcut: "c",
							"aria-pressed": captions.at >= 0,
							onClick: captions.toggle,
							className: "@max-[480px]:hidden",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Mark, { name: "captions" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 783,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 782,
							columnNumber: 13
						}, this),
						/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenu, {
							onOpenChange: (open) => setMenu(open && root.current ? {
								width: root.current.clientWidth,
								dir: getComputedStyle(root.current).direction
							} : null),
							children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Named, {
								tips,
								label: words.options,
								children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuTrigger, {
									asChild: true,
									"aria-label": speeds.length ? `${words.options}, ${clock.rate(media.rate)}` : words.options,
									children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassSoftButton, {
										size: "lg",
										variant: "bare",
										iconOnly: true,
										className: `${CONTROL} ${speeds.length ? WORD : ""} ${choices ? "" : can.pip ? "@min-[640px]:hidden" : "@min-[480px]:hidden"}`,
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Anchor, {}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 790,
											columnNumber: 19
										}, this), speeds.length ? clock.rate(media.rate) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Glyph, {
											name: "more",
											className: "size-5!"
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 791,
											columnNumber: 61
										}, this)]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 789,
										columnNumber: 17
									}, this)
								}, void 0, false, {
									fileName: _jsxFileName,
									lineNumber: 788,
									columnNumber: 15
								}, this)
							}, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 787,
								columnNumber: 13
							}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuContent, {
								dir: menu?.dir,
								side: "top",
								align: "end",
								sideOffset: 12,
								children: [
									speeds.length > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuGroup, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuLabel, { children: words.speed }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 798,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuRadioGroup, {
										value: String(media.rate),
										onValueChange: (next) => setRate(video.current, Number(next)),
										children: speeds.map((speed) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuRadioItem, {
											closeOnSelect: true,
											value: String(speed),
											children: clock.rate(speed)
										}, speed, false, {
											fileName: _jsxFileName,
											lineNumber: 801,
											columnNumber: 23
										}, this))
									}, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 799,
										columnNumber: 19
									}, this)] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 797,
										columnNumber: 17
									}, this),
									captions.tracks.length > 1 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuGroup, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuLabel, { children: words.captions }, void 0, false, {
										fileName: _jsxFileName,
										lineNumber: 810,
										columnNumber: 19
									}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuRadioGroup, {
										value: `captions-${captions.at}`,
										onValueChange: (next) => captions.choose(Number(String(next).replace("captions-", ""))),
										children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuRadioItem, {
											closeOnSelect: true,
											value: "captions--1",
											children: words.captionsOff
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 813,
											columnNumber: 21
										}, this), captions.tracks.map((track, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuRadioItem, {
											closeOnSelect: true,
											value: `captions-${i}`,
											children: track.label || track.language
										}, i, false, {
											fileName: _jsxFileName,
											lineNumber: 815,
											columnNumber: 23
										}, this))]
									}, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 812,
										columnNumber: 19
									}, this)] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 809,
										columnNumber: 17
									}, this),
									menu && menu.width < 640 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
										choices && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuSeparator, {}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 824,
											columnNumber: 31
										}, this),
										menu.width < 480 && captions.tracks.length === 1 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuCheckboxItem, {
											closeOnSelect: true,
											value: "captions",
											checked: captions.at >= 0,
											onCheckedChange: captions.toggle,
											children: words.captions
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 826,
											columnNumber: 21
										}, this),
										menu.width < 480 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuCheckboxItem, {
											closeOnSelect: true,
											value: "mute",
											checked: media.muted,
											onCheckedChange: toggleSound,
											children: words.mute
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 831,
											columnNumber: 21
										}, this),
										can.pip && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMenuItem, {
											onSelect: togglePip,
											children: words.pictureInPicture
										}, void 0, false, {
											fileName: _jsxFileName,
											lineNumber: 835,
											columnNumber: 31
										}, this)
									] }, void 0, true, {
										fileName: _jsxFileName,
										lineNumber: 823,
										columnNumber: 17
									}, this)
								]
							}, void 0, true, {
								fileName: _jsxFileName,
								lineNumber: 795,
								columnNumber: 13
							}, this)]
						}, void 0, true, {
							fileName: _jsxFileName,
							lineNumber: 786,
							columnNumber: 11
						}, this),
						can.pip && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Control, {
							tips,
							label: words.pictureInPicture,
							onClick: togglePip,
							className: "@max-[640px]:hidden",
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Mark, { name: "pip" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 842,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 841,
							columnNumber: 13
						}, this),
						can.full && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Control, {
							tips,
							label: full ? words.exitFullscreen : words.fullscreen,
							shortcut: "f",
							onClick: toggleFull,
							children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Mark, { name: full ? "exit" : "fullscreen" }, void 0, false, {
								fileName: _jsxFileName,
								lineNumber: 847,
								columnNumber: 15
							}, this)
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 846,
							columnNumber: 13
						}, this)
					]
				}, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 762,
					columnNumber: 9
				}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Tip, { controller: tips }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 851,
					columnNumber: 9
				}, this)]
			}, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 757,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 700,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassVideoPlayer as t };
