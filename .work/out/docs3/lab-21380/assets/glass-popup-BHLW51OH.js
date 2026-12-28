import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { D as tempoOf, E as surfaceColorOf, S as rgbCss, T as stepSpring, _ as getGlassEngine, a as HANDED_ON, b as mixRgb, c as MORPH, f as QUICK, h as clamp, i as GOOEY, l as MORPH_GLOW, m as TEMPO_CSS, n as GLOW, p as SPRINGS, r as GLOW_SMALL, s as MENU, u as MORPH_GLOW_SMALL, v as glassHostOf, w as smooth, y as lerp } from "./engine-BkCMjP0V.js";
import { Nt as useClicks, it as heedlessClick } from "./glass-parts-DyUxHPok.js";
import { C as drawAround, S as useGlassSurface, _ as FROSTED, a as GlassStyles, b as faceOf, c as OFF_HOST, g as DEFAULT_SURFACE, h as whenSettled, n as GlassCanvas, u as joined, v as OPENED, w as drawDom, x as frameOf } from "./glass-layer-Cyo_Ij7I.js";
//#region src/components/liquid-glass/glass-popup.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-popup.tsx";
var DESIGN_HEIGHT = 120;
/** The control is GlassButton's glass: its tint, no frost, its light and shadow. */
var TINT = .6;
/** Under a control painted in its own colour, the surface's tint covers this much. */
var FILLED = .92;
/** How far a control's face fades out over the surface coming out of it (CSS px). */
var FACE_SPREAD = 56;
/** Room around the trigger's own canvas, and around the popup's. */
var TRIGGER_PAD = 16;
/** How far (px) the control's canvas reaches past the seam, under the popup's, so no line shows where they meet. */
var SEAM_OVERLAP = 1;
var PAD = 28;
var PAD_BOTTOM = 56;
var TUNE = GOOEY;
/** What arrives one after the other. (`data-glass-part` is a block that does and is no choice: a press on it lights the glass softly, not as wide as the block.) */
var ITEMS = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-part])";
/** After the eighth option starts to rise, the rest rise with it. */
var LAST_STAGGERED_PLACE = 7;
var itemRevealEnd = (place) => Math.min(place, LAST_STAGGERED_PLACE) * TUNE.itemsGap + Math.max(TUNE.itemsFade, .01);
/** What lights the surface where it is pressed: the items, and anything marked `data-glass-pick` (a popover's Close). */
var PICKS = ":is([role=option],[role=menuitem],[data-glass-item],[data-glass-pick])";
var LIST = ":is([role=listbox],[role=menu],[data-glass-list])";
/** Closing, a stretching surface's list is gone this long (seconds) after the close begins, ahead of the glass. */
var LIST_OUT = .07;
/** What a morphing surface writes on its content for the list: where it is, how large, its cut and its focus. */
/**
* What a surface writes on its list, on every frame of its motion: where it is, how large, its
* cut, its focus and its light. Written on the list itself and registered as not inherited
* (CSS below), so a frame restyles the list alone, not every item and label inside it.
*/
var RIDE = [
	"--glass-ride-x",
	"--glass-ride-y",
	"--glass-zoom",
	"--glass-clip",
	"--glass-soft"
];
/** The bridge forms fast; once the thread has broken, what is left of the tension lets go at once. */
var ATTACH = {
	omega: 28,
	zeta: 1
};
var LET_GO = {
	omega: 16,
	zeta: 1
};
/** A field's droplet: apart, the body ends this far from the field's end (× its height), as GlassLayer's does. */
var APART = 1.25;
/** How far through the opening the near edge has crossed the gap, and the list shows. */
var NEAR_EDGE = .3;
/** Closed, the control answers the pointer as GlassButton does (GlassLayer's own values). */
var PRESS_SCALE = 1.08;
var HOVER_SCALE = 1.04;
var HOVER_GROW = .08;
/** Once the popup is back inside it, the control swells as if hovered for this long (seconds), then lets go. */
var SETTLE = .16;
/** A morphing control lights up as it takes its surface back: this much of a press, at its middle. */
var SETTLE_GLOW = .7;
/** What a morphing popup's light does to the content on it: how much it brightens it (× the light there), and the soft white bloom it leaves around it (px, alpha). */
var CONTENT_GLOW = {
	lift: .55,
	bloom: 7,
	alpha: .65
};
/** Each letter of it: how long it takes (seconds), how long after the one before it starts, how soft it starts (CSS px). */
var LETTER = {
	duration: .4,
	gap: .01,
	blur: 10
};
/** A morphing surface's content follows each side of the glass, at most this much (×) off its even size: past it, text would look stretched. */
var MAX_STRETCH = 1.06;
/**
* The content's blur ends at this many device px instead of thinning to nothing: under about one and
* a half, WebKit (iOS Safari) draws the clipped list with a magenta line down its side.
*/
var SOFT_MIN = 2;
/** The content's blur (`soft`, CSS px) as a filter, or none once it is under SOFT_MIN. */
var softBlur = (soft, digits) => soft * (window.devicePixelRatio || 1) >= SOFT_MIN ? `blur(${soft.toFixed(digits)}px)` : "";
/**
* How much (0–1) a box `ox, oy` off the glass's middle, `w × h` half its size, must shrink to lie
* inside the rounded glass `g` (half sizes `hx, hy`, corner radius `r`).
*/
function fitIn(g, ox, oy, w, h) {
	const r = Math.min(g.r, g.hx, g.hy);
	const inside = (k) => {
		const dx = Math.abs(ox * k) + w * k;
		const dy = Math.abs(oy * k) + h * k;
		if (dx > g.hx + .5 || dy > g.hy + .5) return false;
		const qx = dx - (g.hx - r);
		const qy = dy - (g.hy - r);
		return qx <= 0 || qy <= 0 || qx * qx + qy * qy <= (r + .5) * (r + .5);
	};
	if (inside(1)) return 1;
	let lo = .2;
	let hi = 1;
	for (let i = 0; i < 12; i++) {
		const mid = (lo + hi) / 2;
		if (inside(mid)) lo = mid;
		else hi = mid;
	}
	return lo;
}
var CSS = `
${TEMPO_CSS}
${[...RIDE, "--glass-list-lit"].map((name) => `@property ${name}{syntax:'*';inherits:false}`).join("\n")}
[data-glass-popup]{isolation:isolate;overflow:visible!important;background:transparent}
[data-glass-popup][data-glass-off]{background:rgb(255 255 255 / .86);border:1px solid rgb(0 0 0 / .1);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
@supports not (color:rgb(from red r g b)){:is(.dark,[data-theme=dark]) [data-glass-popup][data-glass-off]{background:rgb(23 23 23 / .86);border-color:rgb(255 255 255 / .14)}}
@supports (color:rgb(from red r g b)){[data-glass-popup][data-glass-off]{--glass-words:(.21*r + .72*g + .07*b - 128)*99;--glass-ground:clamp(23,0 - var(--glass-words),255);--glass-line:clamp(0,var(--glass-words),255);background:rgb(from currentColor var(--glass-ground) var(--glass-ground) var(--glass-ground) / .86);border-color:rgb(from currentColor var(--glass-line) var(--glass-line) var(--glass-line) / clamp(.1,var(--glass-words),.14))}}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:var(--glass-out,0)}
[data-glass-popup]:not([data-glass-off]) :is([role=option],[role=menuitem],[data-glass-item],[data-glass-part]){--glass-in:clamp(0,calc((var(--glass-items,0) - min(var(--glass-i,0),${LAST_STAGGERED_PLACE}) * var(--glass-gap)) / var(--glass-fade)),1);opacity:calc(var(--glass-base,1) * var(--glass-in));translate:0 calc((1 - var(--glass-in)) * 6px)}
[data-glass-popup] :is([role=option],[role=menuitem],[data-glass-item],[data-glass-part])[data-disabled]{--glass-base:.4}
[data-glass-popup][data-glass-off] :is([role=option],[role=menuitem],[data-glass-item],[data-glass-part])[data-disabled]{opacity:.4}
[data-glass-popup][data-glass-arriving] :is([role=listbox],[role=menu],[data-glass-list]){overflow:hidden}
[data-glass-popup][data-glass-off] :is([role=listbox],[role=menu],[data-glass-list]){transition:opacity .16s ease}
[data-glass-popup][data-glass-off]:is([data-starting-style],[data-ending-style]) :is([role=listbox],[role=menu],[data-glass-list]){opacity:0}
[data-glass-anchor]>:not(canvas,glass-canvas){translate:0 var(--glass-sway-y,0px);scale:var(--glass-sway-sx,1) var(--glass-sway-sy,1);filter:var(--glass-lit,none)}
[data-glass-popup]:not([data-glass-off]) :is([role=listbox],[role=menu],[data-glass-list]){translate:var(--glass-ride-x,0px) var(--glass-ride-y,0px);scale:var(--glass-zoom,1);clip-path:var(--glass-clip,none);filter:var(--glass-list-lit,) var(--glass-soft,)}
[data-glass-anchor][data-glass-morphing]>:not(canvas,glass-canvas){filter:var(--glass-lit,) blur(var(--glass-label-blur,0px)) opacity(var(--glass-label,1))}
[data-glass-hold]{position:absolute;width:0;height:0;opacity:1;pointer-events:none}
[data-glass-card-shadow]{position:absolute;inset:0;z-index:-2;border-radius:inherit;pointer-events:none;opacity:0;box-shadow:0 20px 48px oklch(0 0 0 / .105),0 3px 10px oklch(0 0 0 / .045)}
[data-glass-popup][data-glass-tone=dark]>[data-glass-card-shadow]{box-shadow:0 22px 55px oklch(0 0 0 / .34)}
[data-glass-popup][data-glass-off]>[data-glass-card-shadow]{opacity:1!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char var(--glass-letter-time,${LETTER.duration}s) var(--glass-letter-ease,ease-out) both;animation-delay:calc(var(--glass-at,0s) + var(--glass-c,0) * ${LETTER.gap}s)}
[data-glass-anchor][data-glass-morphing] :is([data-glass-char],svg){opacity:0}
@keyframes glass-char{from{opacity:0;filter:blur(${LETTER.blur}px) brightness(0)}to{opacity:1;filter:blur(0) brightness(1)}}
@keyframes glass-char-fade{from{opacity:0}}
@keyframes glass-hold{to{opacity:0}}
[data-glass-popup][data-ending-style]>[data-glass-hold]{animation:glass-hold 1ms linear forwards}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation-duration:60s}
@media (prefers-reduced-motion:reduce){
[data-glass-anchor]:not([data-glass-label=in]) :is([data-glass-char],svg){opacity:1!important;animation:none!important}
[data-glass-anchor][data-glass-label=in] :is([data-glass-char],svg){animation:glass-char-fade .15s ease-out both!important}
[data-glass-popup]:not([data-glass-off])[data-ending-style]>[data-glass-hold]{animation-duration:1ms}
}
`;
var newPage = () => ({
	canvas: document.createElement("canvas"),
	ctx: null,
	key: "",
	at: 0,
	stale: true,
	fill: "",
	size: "",
	left: 0,
	top: 0,
	sx: 0,
	sy: 0,
	pinned: [],
	rigid: false,
	scrolled: false,
	timer: 0
});
/**
* What last pressed anything on the page, a key or a pointer, and which press that was (see `byKey`).
* Heard once for all popups, from the first of them on, and not by each while its control is there: a
* bare control only comes with its surface, after the press that opened it.
*/
var lastPress = {
	byKey: false,
	count: 0
};
var hearing = false;
var hearPresses = () => {
	if (hearing) return;
	hearing = true;
	for (const type of ["keydown", "pointerdown"]) addEventListener(type, () => {
		lastPress.byKey = type === "keydown";
		lastPress.count++;
	}, { capture: true });
};
/** The shared physics and shape of one popup: the anchor's canvas and the surface's both draw it. */
function createMorph(matchWidth, opening, from) {
	/** Its own tempo (the `tempo` prop), if it has one; else the page's (see GlassTempo in engine.ts). */
	let tempo;
	const quick = () => tempoOf(tempo) === "quick";
	const morphs = opening === "morph";
	/** `opening: 'grow'`: one shape, the control's outline growing into the surface's; `open` is its pace, and the shape has springs of its own. */
	const grows = opening === "grow";
	/** Which way a morphing surface comes into place: 1 from above (the control is thrown down), -1 from below. */
	const way = from === "bottom" ? -1 : 1;
	let engine = null;
	let host = null;
	let content = null;
	let holdEl = null;
	let triggerView = null;
	let panelView = null;
	/** A field's droplet, drawn by itself while the surface is on its way (see `setTrigger`). */
	let dropView = null;
	const open = {
		x: 0,
		v: 0
	};
	const bridge = {
		x: 0,
		v: 0
	};
	const recoil = {
		x: 0,
		v: 0
	};
	const cross = {
		x: 0,
		v: 0
	};
	const calm = {
		x: 0,
		v: 0
	};
	const edgeA = {
		x: 0,
		v: 0
	};
	const sizeA = {
		x: 0,
		v: 0
	};
	const edgeX = {
		x: 0,
		v: 0
	};
	const sizeX = {
		x: 0,
		v: 0
	};
	const shapeSprings = [
		edgeA,
		sizeA,
		edgeX,
		sizeX
	];
	/** Seconds since a morphing control was pressed open: its surface comes out after the throw. */
	let waited = 0;
	/** The surface's way into place: it comes down from above on a soft spring of its own (0 = still up, 1 = in place). */
	const drop = {
		x: 0,
		v: 0
	};
	/** And seconds since it was asked to close: it may stay out a moment first. */
	let lingered = 0;
	/**
	* A surface that grows or morphs is back in its control and has said so: its animations are
	* finished and its glass is read again once, on the frame it lands. Said again on every frame
	* it rests, it kept the engine's loop running for as long as the popup was on the page.
	*/
	let landed = false;
	const swPress = {
		x: 0,
		v: 0
	};
	const swX = {
		x: 0,
		v: 0
	};
	const swY = {
		x: 0,
		v: 0
	};
	const swScale = {
		x: 1,
		v: 0
	};
	const glow = {
		x: 0,
		v: 0
	};
	const glowSpread = {
		x: 0,
		v: 0
	};
	const glowAt = {
		x: 0,
		y: 0
	};
	let glowHold = 0;
	/** This light opens the surface: it grows with it. */
	let glowWide = false;
	/** This light is a choice in the list: it stays around the choice and leaves with the surface. */
	let glowList = false;
	/** A morphing control's label, once its surface is back in: '' as it is, 'in' coming back letter by letter. */
	let label = "";
	const setLabel = (next) => {
		if (label === next) return;
		label = next;
		if (!host) return;
		if (next) host.dataset.glassLabel = next;
		else delete host.dataset.glassLabel;
	};
	/** How small the control is, 0–1 (as the bridge reads it): which set of light values it takes. */
	let glowSmall = 0;
	const smallness = (width, height) => 1 - smooth(2, 2.4, width / Math.max(height, 1));
	/** The light's values for this control: the wide set, the small set on a small one, a blend in between. A morphing control has its own pair. */
	const glowTune = () => {
		const wideSet = morphs ? MORPH_GLOW : GLOW;
		const smallSet = morphs ? MORPH_GLOW_SMALL : GLOW_SMALL;
		if (glowSmall <= 0) return wideSet;
		if (glowSmall >= 1) return smallSet;
		const mixed = { ...wideSet };
		for (const key of Object.keys(mixed)) mixed[key] = lerp(wideSet[key], smallSet[key], glowSmall);
		return mixed;
	};
	/** How many presses' worth of light is asked for: each adds to what is still lit (a choice in the list adds GLOW.select of one). */
	let glowLevel = 0;
	let hovered = false;
	let pressed = false;
	/** The control is a field: it holds still under the pointer, whatever is pressed in it. */
	let isField = false;
	/** The control is a place on the page and no glass of its own (`bare`): nothing is drawn on it, it holds still, and the surface grows out of its middle, from nothing. */
	let isBare = false;
	/** The surface's glass is not on its own box yet: it comes there from another surface's (`setTrip`). */
	let trip = null;
	/** A field's own corners, where they are tighter than round ends (a field of several lines); null = round. */
	let corner = null;
	/** Its text runs right to left: its end is on the left. */
	let rtl = false;
	/** A field's droplet (its clear button): what is asked for, how far out it is, and how much it is on its way in (as GlassLayer's `closing`). */
	let droplet = "none";
	const bud = {
		x: 0,
		v: 0
	};
	let budClosing = 0;
	const stepBud = (dt, still) => {
		const goal = droplet === "apart" ? 1 : 0;
		budClosing = still ? 1 - goal : clamp(budClosing + (goal ? -1 : 1) * dt * 12);
		if (!still) return stepSpring(bud, goal, goal ? SPRINGS.dropletOut : SPRINGS.dropletIn, dt);
		bud.x = goal;
		bud.v = 0;
		return false;
	};
	/**
	* Opened or shut from the keyboard (Enter, Space, an arrow, Escape, a choice made with Enter),
	* the surface is there or gone at once, with no motion: a key is pressed many times a day and
	* motion would only make it feel slow. A pointer keeps the whole motion. `byKey` is whether the
	* last press anywhere was a key, or taken for one (`atOnce`, until the next); `wasOpen` the state
	* the popup was last seen in.
	*/
	let once = -1;
	const byKey = () => lastPress.byKey || once === lastPress.count;
	let wasOpen = false;
	/** Asked from outside: whatever it is doing is done on the next frame (`atOnce`). */
	let hurry = false;
	/** The swell that greets the popup's return: seconds of it left, and whether the popup was shut a frame ago. */
	let settle = 0;
	let wasShut = true;
	let moving = false;
	let joined = false;
	let wasJoined = false;
	let pushed = false;
	let snapped = false;
	/** The opening as it played, frame by frame; and where a rewind of it has got to (seconds, or null). */
	let rec = [];
	let recT = 0;
	let rewind = null;
	let panelDrawn = false;
	/** Who waits for the surface's glass (`whenDrawn`). */
	let waits = null;
	/** Shut, but it stays as it is until it is told to go (`keep`). */
	let kept = false;
	let ready = false;
	let dir = 1;
	let surface = [
		1,
		1,
		1
	];
	let tint = [
		1,
		1,
		1
	];
	/** The control is painted in its own colour (`data-glass-fill`). */
	let painted = false;
	/** What the control is made of. (The surface that opens is frosted on every one of them: OPENED.) */
	let kind = "liquid";
	/** And what it is with a tint of yours: `liquid`, unless you or a provider said which. */
	let kindTinted = "liquid";
	/** The control's own tint (`tint` of GlassPopupAnchor), and what it has in place of Button's glass where it is `liquid` (`glass`). */
	let ownTint;
	let ownGlass;
	const kindNow = () => ownTint === void 0 ? kind : kindTinted;
	const glassNow = () => ownGlass && !painted && kindNow() === "liquid" ? ownGlass : void 0;
	const coverNow = () => painted ? 1 : clamp(ownTint ?? glassNow()?.tint ?? TINT);
	/** Text of the page lies behind the control: its clear rim frosts over, as GlassLayer's does. */
	let wordy = false;
	/** And how much covers the surface: the card's, or nearly all of it under a painted control, so the list keeps its colour. */
	let cardCover = OPENED.tint;
	/** The surface's own tint colour: Card's, or the control's on a control painted in its own colour. */
	let cardTint = [
		1,
		1,
		1
	];
	/** The glass reads as light (dark text on it, a black hairline) or dark. */
	let lightTone = true;
	let panelRadius = 24;
	const isOpen = () => !!content && (kept || content.hasAttribute("data-open") && !content.hasAttribute("data-ending-style"));
	const release = () => holdEl?.getAnimations().forEach((a) => a.finish());
	let reveal = 0;
	let out = 0;
	let lastPlace = -1;
	let placed = -1;
	const stepItems = (goal, dt, still, fixed) => {
		if (!content) return false;
		if (grows) {
			const follows = still ? goal : smooth(MENU.contentFrom, Math.max(MENU.contentTo, MENU.contentFrom + .01), clamp(open.x));
			out = !still && !goal ? Math.min(follows, Math.max(0, out - dt / Math.max(MENU.closeFade, .01))) : follows;
			reveal = goal || out > 0 ? 99 : 0;
		} else if (morphs) {
			const follows = still ? goal : smooth(0, Math.max(MORPH.contentFade, .01), clamp(calm.x));
			out = !still && !goal && MORPH.closeSoft > .5 ? Math.min(follows, Math.max(0, out - dt / Math.max(MORPH.closeFade, .01))) : follows;
			reveal = goal || out > 0 ? 99 : 0;
		} else if (fixed !== void 0) {
			reveal = fixed;
			out = Math.max(0, out - dt / LIST_OUT);
		} else if (still) {
			reveal = goal ? 99 : 0;
			out = goal;
		} else if (goal) {
			out = 1;
			if (open.x > TUNE.itemsAt) reveal = Math.min(reveal + dt, 99);
		} else {
			out = Math.max(0, out - dt / LIST_OUT);
			if (!out) reveal = 0;
		}
		const st = content.style;
		const put = (name, value) => {
			if (st.getPropertyValue(name) !== value) st.setProperty(name, value);
		};
		const items = content.querySelectorAll(ITEMS);
		const count = items.length;
		if (reveal === 0) lastPlace = -1;
		else if (lastPlace < 0 || count !== placed) {
			lastPlace = 0;
			placed = count;
			for (const el of items) lastPlace = Math.max(lastPlace, parseFloat(el.style.getPropertyValue("--glass-i") || getComputedStyle(el).getPropertyValue("--glass-i")) || 0);
		}
		const fade = Math.max(TUNE.itemsFade, .01);
		const revealEnd = itemRevealEnd(Math.max(lastPlace, count));
		put("--glass-items", (lastPlace < 0 ? reveal : Math.min(reveal, revealEnd)).toFixed(3));
		put("--glass-out", out.toFixed(3));
		put("--glass-gap", String(TUNE.itemsGap));
		put("--glass-fade", String(fade));
		const arriving = !morphs && !grows && (!!goal || fixed !== void 0) && reveal < revealEnd;
		if (arriving !== "glassArriving" in content.dataset) {
			if (arriving) content.dataset.glassArriving = "";
			else delete content.dataset.glassArriving;
		}
		if (goal && (still || (morphs || grows ? out >= 1 && open.x > .98 : reveal >= revealEnd))) content.dataset.glassArrived = "";
		else if (!goal && !out) delete content.dataset.glassArrived;
		return morphs || grows ? false : goal ? arriving : out > 0;
	};
	const written = /* @__PURE__ */ new WeakMap();
	const write = (el, name, value) => {
		let last = written.get(el);
		if (!last) written.set(el, last = {});
		if (last[name] === value) return;
		last[name] = value;
		el.style.setProperty(name, value);
	};
	let listEl = null;
	const listOf = () => listEl?.isConnected && content?.contains(listEl) ? listEl : listEl = content?.querySelector(LIST) ?? null;
	const panelRect = () => {
		const c = content?.getBoundingClientRect();
		return c && c.width > 2 && c.height > 2 ? c : null;
	};
	/**
	* The reaction: a morphing surface has just gone back in, and its way in carries the control on.
	* The same throw as the opening's, the other way: along the surface's return, or up from the middle.
	*/
	let rebounding = false;
	const rebound = () => {
		if (!morphs || !host || MORPH.closeSoft > .5) return;
		const c = panelRect();
		const a = host.getBoundingClientRect();
		const from = c ? c.top + c.height / 2 - (a.top + a.height / 2) : 0;
		recoil.x = 0;
		recoil.v = (from < -4 ? 1 : -1) * MORPH.kick * MORPH.closeKick / Math.max(MORPH.weight, .1);
		rebounding = recoil.v !== 0;
	};
	const dirty = () => {
		if (triggerView) triggerView.dirty = true;
		if (panelView) panelView.dirty = true;
		if (dropView) dropView.dirty = true;
		engine?.wake();
	};
	/**
	* Light at this point (viewport px), or at the control's centre. `gain` dims it; a point in the
	* list is not held to the control's box, and its light stays around it. `wide`: the press that
	* opens the surface, whose light grows with the surface until it covers it. Any other press on
	* the control (the one that closes the surface) lights the control alone.
	*/
	const light = (x, y, gain = 1, inList = false, wide = !inList && !isOpen()) => {
		if (!host || grows && inList) return;
		if (grows) wide = false;
		const r = host.getBoundingClientRect();
		if (glow.x < .08) glowSpread.x = glowSpread.v = 0;
		const reach = inList ? Infinity : .5;
		glowAt.x = x === void 0 ? 0 : clamp(x - (r.left + r.width / 2), -r.width * reach, r.width * reach);
		glowAt.y = y === void 0 ? 0 : clamp(y - (r.top + r.height / 2), -r.height * reach, r.height * reach);
		glowSmall = smallness(host.offsetWidth, host.offsetHeight);
		const tune = glowTune();
		glowLevel = Math.min(Math.max(glow.x, 0) + gain * (inList ? tune.select : 1), tune.stack);
		glowWide = wide;
		glowList = inList;
		glowHold = tune.hold;
	};
	const stepGlow = (dt) => {
		const opening = glowWide && isOpen();
		const tune = glowTune();
		const on = opening ? open.x < tune.coverUntil : pressed || triggerView?.held === true || glowHold > 0;
		glowHold = Math.max(0, glowHold - dt);
		const a = stepSpring(glow, on ? glowLevel : 0, {
			omega: on ? tune.riseSpeed : opening ? tune.coverFadeSpeed : tune.fadeSpeed,
			zeta: 1
		}, dt);
		const b = stepSpring(glowSpread, on || glow.x > .004 ? 1 : 0, {
			omega: tune.spreadSpeed,
			zeta: 1
		}, dt);
		return glowHold > 0 || a || b && glow.x > .004;
	};
	const maxScale = () => 1 + 12 / Math.max(host?.offsetWidth ?? 1, 1);
	/** Hover swells the control and press grows it, as GlassLayer does; an open popup holds it still. */
	const stepSwell = (dt, still) => {
		if (!host) return false;
		const shut = !isOpen() && open.x < .004;
		if (still) {
			swPress.x = swX.x = swY.x = swPress.v = swX.v = swY.v = swScale.v = 0;
			swScale.x = 1;
			glow.x = glow.v = glowSpread.x = glowSpread.v = glowHold = 0;
			if (triggerView) triggerView.grow = 1;
			settle = 0;
			wasShut = shut;
			setLabel("");
			return false;
		}
		if (shut && !wasShut) {
			if (!(morphs && MORPH.closeSoft > .5) && !isBare) settle = SETTLE;
			if (morphs && MORPH.closeSoft <= .5 && glow.x < SETTLE_GLOW) light(void 0, void 0, SETTLE_GLOW - Math.max(glow.x, 0), false, false);
			if (morphs) setLabel("in");
		}
		if (!shut) setLabel("");
		wasShut = shut;
		const greeting = settle > 0;
		settle = Math.max(0, settle - dt);
		const hov = (hovered || greeting) && shut ? 1 : 0;
		if (triggerView) triggerView.pull = shut && !isField && !isBare;
		const down = (pressed || triggerView?.held === true) && shut;
		const target = down ? Math.min(PRESS_SCALE, maxScale()) : hov ? Math.min(HOVER_SCALE, maxScale()) : 1;
		const a = stepSpring(swPress, down ? 1 : 0, SPRINGS.press, dt);
		const b = stepSpring(swX, hov, SPRINGS.hoverX, dt);
		const c = stepSpring(swY, hov, SPRINGS.hoverY, dt);
		const d = stepSpring(swScale, target, SPRINGS.press, dt);
		if (triggerView) triggerView.grow = swScale.x;
		const e = stepGlow(dt);
		return a || b || c || d || e || greeting;
	};
	/** The surface's glass, whichever way it comes out: Card's tint, frost, colour and bend. (Its edge is the frame of a Card, `frame` in lensFor.) */
	const surfaceGlass = () => ({
		frost: cardCover,
		blur: OPENED.blur,
		bendCurve: OPENED.bendCurve,
		bendDepth: OPENED.bendDepth,
		color: cardTint,
		saturation: OPENED.saturation
	});
	/** Everything both canvases need, in viewport px. */
	const measure = () => {
		if (!host) return null;
		const r = host.getBoundingClientRect();
		const sc = Math.max(.5, Number(swScale.x.toFixed(4)));
		const stretch = {
			x: triggerView?.pulled?.sx ?? 1,
			y: triggerView?.pulled?.sy ?? 1
		};
		const w = host.offsetWidth;
		const h = host.offsetHeight;
		const scaled = Math.abs(r.width - w) >= 1 || Math.abs(r.height - h) >= 1;
		const a = sc === 1 && stretch.x === 1 && stretch.y === 1 && !scaled ? r : new DOMRect(r.left + (r.width - w) / 2, r.top + (r.height - h) / 2, w, h);
		if (a.width < 2 || a.height < 2) return null;
		glowSmall = smallness(a.width, a.height);
		const sk = lerp(1, Math.min(PRESS_SCALE, maxScale()), clamp(swPress.x, -.12, 1.15));
		const grow = a.height * HOVER_GROW;
		const c = panelRect();
		const b = clamp(bridge.x, 0, 1.1);
		const thrown = Math.round(recoil.x * 128) / 128;
		const rc = morphs ? 0 : thrown;
		if (c) dir = c.top < a.top ? -1 : 1;
		const hold = c ? b * smooth(0, .6, clamp(open.x)) : 0;
		const body = {
			cx: a.left + a.width / 2,
			cy: a.top + a.height / 2 + dir * (TUNE.triggerSag * hold - TUNE.triggerJolt * rc) + (morphs ? way * MORPH.throw * thrown : 0),
			hx: (a.width / 2 * sk + grow * swX.x) * stretch.x - 1.5 * hold + 3.2 * rc,
			hy: (a.height / 2 * sk + grow * swY.x) * stretch.y + hold - 2 * rc
		};
		if (isBare) body.hx = body.hy = .5;
		let budded;
		const apart = droplet === "none" ? 0 : clamp(bud.x, 0, 1.06);
		if (apart > .001) {
			const side = rtl ? -1 : 1;
			const pull = a.height * APART * apart;
			const bridge = a.height * .34 * smooth(0, .15, apart) * (1 - smooth(.8, 1, apart));
			const dip = Math.hypot(body.hy, pull / 2) - body.hy;
			body.hx -= pull / 2;
			body.cx -= side * pull / 2;
			budded = {
				x: a.left + a.width / 2 + side * (a.width / 2 - a.height / 2) - body.cx,
				r: body.hy,
				k: lerp(bridge, Math.min(bridge, 4 * dip), budClosing)
			};
		}
		let blob;
		/** How far the surface sticks out of the control, 0–1: its shadow comes with it. */
		let out = 0;
		joined = false;
		if (c && !morphs && !grows) {
			const y = clamp(open.x, -.04, 1.08);
			const t = clamp(y);
			const edge = dir < 0 ? a.top : a.bottom;
			const panelNear = dir < 0 ? c.bottom : c.top;
			const panelFar = dir < 0 ? c.top : c.bottom;
			const jolt = dir * TUNE.panelJolt * rc * smooth(0, .35, t);
			const near = lerp(edge - dir * 6, panelNear - dir * TUNE.neckPull * b, smooth(0, NEAR_EDGE, t)) + jolt;
			const far = lerp(edge - dir, panelFar, y) + jolt * .5;
			const hx = lerp(a.width * .3, c.width / 2, y) * (1 - .012 * rc);
			const hy = Math.max(Math.abs(far - near) / 2, .5);
			out = smooth(0, 48, dir * (far - edge));
			const small = 1 - smooth(2, 2.4, a.width / a.height);
			const k = Math.max(lerp(TUNE.neckSoftness, TUNE.smallNeckSoftness, small) * b * smooth(0, 90, dir * (far - edge)), .05);
			joined = k > 2 * Math.max(dir * (near - (body.cy + dir * body.hy)), 0);
			blob = {
				x: lerp(body.cx, c.left + c.width / 2, t) - body.cx,
				y: (near + far) / 2 - body.cy,
				hx,
				hy,
				r: Math.min(lerp(panelRadius, panelRadius * 1.8, b), hx, hy),
				k,
				neck: {
					x: 0,
					w: Math.max(a.width * lerp(.2, .6, clamp(b)), small * a.height * lerp(TUNE.smallNeck, TUNE.smallNeckWide, clamp(b)))
				},
				fade: {
					amount: clamp(TUNE.smallEdgeFade) * small,
					reach: TUNE.smallEdgeReach
				},
				material: surfaceGlass()
			};
		}
		let morph;
		if (c && morphs && content) {
			const tall = Math.abs(c.height - a.height) >= Math.abs(c.width - a.width);
			const lead = open.x;
			const follow = cross.x;
			const lean = clamp(1 - MORPH.pinch * (lead - follow), .5, 1.3);
			const hx = Math.max(lerp(lerp(Math.min(body.hx, body.hy), body.hx, clamp(MORPH.seed)), c.width / 2, tall ? follow : lead) * (tall ? lean : 1), 1);
			const hy = Math.max(lerp(body.hy, c.height / 2, tall ? lead : follow) * (tall ? 1 : lean), 1);
			const cx = lerp(body.cx, c.left + c.width / 2, tall ? follow : lead);
			const cy = lerp(body.cy, c.top + c.height / 2, tall ? lead : follow) - way * MORPH.drop * (clamp(lead) - Math.min(drop.x, clamp(lead)));
			const r = Math.min(lerp(Math.min(hx, hy), panelRadius, smooth(Math.min(MORPH.cornersFrom, .99), 1, clamp(calm.x))), hx, hy);
			const list = listOf();
			out = smooth(0, 48, 2 * Math.max(hx - body.hx, hy - body.hy));
			blob = {
				x: cx - body.cx,
				y: cy - body.cy,
				hx,
				hy,
				r,
				k: MORPH.gooey > .5 ? Math.max(MORPH.softness, .05) : .05,
				material: surfaceGlass()
			};
			const fx = hx / (c.width / 2);
			const fy = hy / (c.height / 2);
			const even = Math.sqrt(fx * fy);
			morph = {
				cx,
				cy,
				hx,
				hy,
				r,
				zoomX: lerp(1, clamp(even * clamp(fx / even, 1 / MAX_STRETCH, MAX_STRETCH), .1, 1.5), clamp(MORPH.zoom)),
				zoomY: lerp(1, clamp(even * clamp(fy / even, 1 / MAX_STRETCH, MAX_STRETCH), .1, 1.5), clamp(MORPH.zoom)),
				list: list && {
					L: c.left + content.clientLeft + list.offsetLeft,
					T: c.top + content.clientTop + list.offsetTop,
					W: list.offsetWidth,
					H: list.offsetHeight
				}
			};
		}
		let grown;
		/** Where a growing shape goes: the surface's box, or on the way there from another one's. */
		const to = c && trip ? new DOMRect(trip.at.L, trip.at.T, trip.at.W, trip.at.H) : c;
		if (c && to && grows && content) {
			const p = open.x;
			const apartY = to.top >= a.bottom - .5 || to.bottom <= a.top + .5;
			const apartX = to.left >= a.right - .5 || to.right <= a.left + .5;
			const offX = Math.abs(to.left + to.width / 2 - body.cx) / Math.max(to.width, 1);
			const offY = Math.abs(to.top + to.height / 2 - body.cy) / Math.max(to.height, 1);
			const alongY = apartY === apartX ? offY >= offX : apartY;
			const axis = (c0, h0, c1, h1, e, s) => {
				const dh = h1 - h0;
				const w = clamp(Math.abs(c1 - c0) / Math.max(Math.abs(dh), 1));
				const q = lerp(e, s, w);
				return {
					half: Math.max(h0 + dh * q, .5),
					mid: c0 + (c1 - c0) * e + w * Math.sign(c1 - c0) * dh * (e - q)
				};
			};
			const X = axis(body.cx, body.hx, to.left + to.width / 2, to.width / 2, alongY ? edgeX.x : edgeA.x, alongY ? sizeX.x : sizeA.x);
			const Y = axis(body.cy, body.hy, to.top + to.height / 2, to.height / 2, alongY ? edgeA.x : edgeX.x, alongY ? sizeA.x : sizeX.x);
			const hx = X.half;
			const hy = Y.half;
			const cx = X.mid;
			const cy = Y.mid;
			const half = Math.min(hx, hy);
			const far = clamp(p);
			const own = lerp(Math.min(body.hx, body.hy), Math.min(panelRadius, half), far);
			const round = Math.min(half, Math.max(own, 2 * MENU.round * half));
			const r = Math.min(half, lerp(own, round, 1 - smooth(MENU.roundFrom, Math.max(MENU.roundUntil, MENU.roundFrom + .01), far)));
			const list = listOf();
			out = smooth(0, 48, 2 * Math.max(hx - body.hx, hy - body.hy));
			blob = {
				x: cx - body.cx,
				y: cy - body.cy,
				hx,
				hy,
				r,
				k: .05,
				material: surfaceGlass()
			};
			grown = {
				cx,
				cy,
				hx,
				hy,
				r,
				alongY,
				dir: Math.sign(alongY ? to.top + to.height / 2 - body.cy : to.left + to.width / 2 - body.cx) || 1,
				list: list && {
					L: c.left + content.clientLeft + list.offsetLeft,
					T: c.top + content.clientTop + list.offsetTop,
					W: list.offsetWidth,
					H: list.offsetHeight
				}
			};
		}
		const t = clamp(open.x);
		const card = !c ? 0 : grows ? smooth(MENU.frostFrom, Math.max(MENU.frostTo, MENU.frostFrom + .01), t) : morphs ? smooth(MORPH.frostFrom, Math.max(MORPH.frostTo, MORPH.frostFrom + .01), clamp(calm.x)) : (1 - smooth(0, .35, clamp(b))) * smooth(.35, .8, t);
		const sway = {
			y: body.cy - (a.top + a.height / 2),
			sx: 1 + (3.2 * rc - 1.5 * hold) / (a.width / 2),
			sy: 1 + (hold - 2 * rc) / (a.height / 2)
		};
		const ride = c ? .75 * dir * TUNE.panelJolt * rc * smooth(0, .35, clamp(open.x)) : 0;
		const tune = glowTune();
		const wide = glowWide && blob && tune.cover > 0 ? smooth(0, 1, t) : 0;
		const spreading = clamp(glowSpread.x);
		const carried = morphs && glowList && MORPH.closeSoft > .5 && !isOpen();
		const home = carried ? 1 - smooth(0, 1, t) : 0;
		const reach = a.height * sc * (glowList ? tune.selectReach + tune.selectSpread * spreading : tune.reach + tune.spread * spreading);
		const lit = glow.x > .004 ? {
			x: lerp(lerp(glowAt.x, 0, home), blob?.x ?? 0, wide),
			y: lerp(lerp(glowAt.y - sway.y, 0, home), blob?.y ?? 0, wide),
			r: lerp(lerp(reach, Math.min(reach, a.height * sc * MORPH.closeGlowReach), home), Math.max(reach, 2 * tune.cover * Math.hypot(blob?.hx ?? 0, blob?.hy ?? 0)), wide),
			amount: Math.max(0, glow.x) * tune.amount * (glowList && !carried ? smooth(Math.min(tune.selectLeave, .99), 1, t) : 1),
			blob: glowWide || glowList ? 1 : 0,
			spill: tune.halo
		} : void 0;
		const edge = {
			hostLeft: host.clientLeft,
			hostTop: host.clientTop,
			left: content?.clientLeft ?? 0,
			top: content?.clientTop ?? 0
		};
		const onPanel = !!morph && panelDrawn && (t >= .004 || isOpen());
		const dpr = window.devicePixelRatio || 1;
		const snap = (v) => Math.round(v * dpr) / dpr;
		const seam = {
			left: snap(a.left),
			top: snap(a.top),
			right: snap(a.right),
			bottom: snap(a.bottom)
		};
		const whole = !!grown && card >= .999 && t >= MENU.labelTo;
		const parted = grows ? whole || isBare : morphs ? !!blob && card >= .999 : card > 0 && !joined;
		const alone = !!budded && !!blob && !parted && budded.k < .5 && !!dropView;
		return {
			a,
			c,
			sc,
			stretch,
			seam,
			body,
			budded,
			alone,
			blob,
			t,
			card,
			out,
			sway,
			ride,
			lit,
			edge,
			morph,
			grow: grown,
			onPanel,
			parted
		};
	};
	let measured = null;
	let fresh = false;
	const shape = () => {
		if (!fresh) {
			fresh = true;
			measured = measure();
			queueMicrotask(() => fresh = false);
		}
		return measured;
	};
	/** The content moves with its glass: the control's label and the list take the sag, the throw and the squash. */
	const carry = (s) => {
		const set = (el, name, value, rest) => {
			if (!el) return;
			if (value === rest) el.style.removeProperty(name);
			else if (el.style.getPropertyValue(name) !== value) el.style.setProperty(name, value);
		};
		const list = listOf();
		set(host, "--glass-sway-y", `${s.sway.y.toFixed(2)}px`, "0.00px");
		set(host, "--glass-sway-sx", s.sway.sx.toFixed(4), "1.0000");
		set(host, "--glass-sway-sy", s.sway.sy.toFixed(4), "1.0000");
		if (grows) {
			const away = s.grow && !isBare ? smooth(MENU.labelFrom, Math.max(MENU.labelTo, MENU.labelFrom + .01), s.t) : 0;
			if (host && away > 0 !== "glassMorphing" in host.dataset) {
				if (away > 0) host.dataset.glassMorphing = "";
				else delete host.dataset.glassMorphing;
			}
			set(host, "--glass-label", (1 - away).toFixed(3), "1.000");
			set(host, "--glass-label-blur", `${(MENU.labelBlur * away).toFixed(2)}px`, "0.00px");
			const g = s.grow;
			const l = g?.list;
			const far = clamp((s.t - MENU.contentZoomFrom) / Math.max(1 - MENU.contentZoomFrom, .01));
			const z = g && l && out > 0 ? 1 + MENU.contentZoom * (1 - far) ** 1.5 : 1;
			const zoomed = Math.abs(z - 1) > 5e-4;
			const rx = (g && l && zoomed && !g.alongY ? g.dir * (z - 1) * l.W / 2 : 0) + (trip && s.c ? rtl ? trip.at.L + trip.at.W - s.c.right : trip.at.L - s.c.left : 0);
			const ry = (g && l && zoomed && g.alongY ? g.dir * (z - 1) * l.H / 2 : 0) + (trip && s.c ? trip.at.T - s.c.top : 0);
			set(list, "--glass-zoom", zoomed ? z.toFixed(4) : "", "");
			set(list, "--glass-ride-x", rx ? `${rx.toFixed(2)}px` : "", "");
			set(list, "--glass-ride-y", ry ? `${ry.toFixed(2)}px` : "", "");
			const lx = l ? l.L + l.W / 2 : 0;
			const ly = l ? l.T + l.H / 2 : 0;
			const inset = g && l ? [
				l.H / 2 + (g.cy - g.hy - ry - ly) / z,
				l.W / 2 - (g.cx + g.hx - rx - lx) / z,
				l.H / 2 - (g.cy + g.hy - ry - ly) / z,
				l.W / 2 + (g.cx - g.hx - rx - lx) / z
			] : null;
			set(list, "--glass-clip", !!g && !!inset && out > 0 && inset.some((v) => v > .5) ? `inset(${inset.map((v) => `${v.toFixed(1)}px`).join(" ")} round ${(g.r / z).toFixed(1)}px)` : "", "");
			set(list, "--glass-soft", softBlur(out > 0 && out < 1 ? MENU.contentBlur * (1 - out) : 0, 1), "");
			return;
		}
		if (!morphs) return set(list, "--glass-ride-y", `${s.ride.toFixed(2)}px`, "0.00px");
		const gone = smooth(0, MORPH.labelOut, s.t);
		if (host && gone > 0 !== "glassMorphing" in host.dataset) {
			if (gone > 0) host.dataset.glassMorphing = "";
			else delete host.dataset.glassMorphing;
		}
		set(host, "--glass-label", (1 - gone).toFixed(3), "1.000");
		set(host, "--glass-label-blur", `${(MORPH.labelBlur * gone).toFixed(2)}px`, "0.00px");
		const m = s.morph;
		const l = m?.list;
		const litAt = (x, y) => {
			if (!s.lit) return "";
			const d = Math.hypot(x - s.lit.x, y - s.lit.y) / Math.max(s.lit.r, 1);
			const a = s.lit.amount * Math.exp(-d * d);
			if (a < .02) return "";
			return `brightness(${(1 + a * CONTENT_GLOW.lift).toFixed(3)}) drop-shadow(0 0 ${(CONTENT_GLOW.bloom * Math.min(a, 1)).toFixed(1)}px rgb(255 255 255 / ${(CONTENT_GLOW.alpha * Math.min(a / 2, 1)).toFixed(3)}))`;
		};
		set(host, "--glass-lit", litAt(0, 0), "");
		set(list, "--glass-list-lit", m && s.lit?.blob ? litAt(m.cx - s.body.cx, m.cy - s.body.cy) : "", "");
		if (!m || !l || !s.c || Math.abs(open.x - 1) < .001 && Math.abs(cross.x - 1) < .001 && calm.x > .999 && drop.x > .9995) {
			for (const name of RIDE) set(list, name, "", "");
			return;
		}
		const fit = fitIn(m, (l.L + l.W / 2 - (s.c.left + s.c.width / 2)) * m.zoomX, (l.T + l.H / 2 - (s.c.top + s.c.height / 2)) * m.zoomY, l.W / 2 * m.zoomX, l.H / 2 * m.zoomY);
		const kx = m.zoomX * fit;
		const ky = m.zoomY * fit;
		const lx = l.L + l.W / 2;
		const ly = l.T + l.H / 2;
		const x = m.cx + (lx - (s.c.left + s.c.width / 2)) * kx;
		const y = m.cy + (ly - (s.c.top + s.c.height / 2)) * ky;
		const inset = [
			l.H / 2 + (m.cy - m.hy - y) / ky,
			l.W / 2 - (m.cx + m.hx - x) / kx,
			l.H / 2 - (m.cy + m.hy - y) / ky,
			l.W / 2 + (m.cx - m.hx - x) / kx
		];
		const soft = MORPH.contentBlur * (1 - smooth(0, 1, clamp(calm.x)));
		set(list, "--glass-ride-x", `${(x - lx).toFixed(2)}px`, "");
		set(list, "--glass-ride-y", `${(y - ly).toFixed(2)}px`, "");
		set(list, "--glass-zoom", `${kx.toFixed(4)} ${ky.toFixed(4)}`, "");
		set(list, "--glass-clip", `inset(${inset.map((v) => `${v.toFixed(1)}px`).join(" ")} round ${(m.r / kx).toFixed(1)}px / ${(m.r / ky).toFixed(1)}px)`, "");
		set(list, "--glass-soft", softBlur(soft, 2), "");
	};
	/** Room the control's shadow takes past its box where it is softer than a button's: beside, over and under it, as GlassLayer keeps it. */
	const shadowRoom = (height) => {
		const o = glassNow()?.optics;
		if (!o) return null;
		const softly = 20.4 * (o.shadowSoftness ?? 1) * 1.5;
		const beside = Math.ceil(height * softly / DESIGN_HEIGHT) + 8;
		return {
			beside,
			over: Math.ceil(beside / 3),
			under: Math.round(height * (11 * (o.shadowOffset ?? 1) * 1.6 + softly) / DESIGN_HEIGHT + .08 * height) + 12
		};
	};
	/** `card`: 0 draws the control's glass (the surface melted into it wears its own), 1 the surface alone. */
	const lensFor = (box, s, page, repaint, card = 0) => {
		const unit = s.a.height * s.sc / DESIGN_HEIGHT;
		const of = kindNow();
		const cover = coverNow();
		const own = glassNow();
		const o = own?.optics;
		const mine = (value) => lerp(value ?? 1, 1, card);
		const both = o ? smooth(0, .2, s.t) : 1;
		const lift = o ? 0 : s.t;
		const outline = o?.outlineAlpha && card < 1 ? engine?.resolveColor(o.outlineColor || "#000000") : void 0;
		const face = of !== "liquid" && !painted && card < 1 ? faceOf(of, s.a.width, s.a.height, !lightTone) : void 0;
		if (face) {
			face.share = Math.min(1 - card, .9999);
			face.frost = FROSTED.frost;
			face.spread = lerp(FACE_SPREAD, 3, smooth(.55, .95, s.t));
			if (face.kitLight !== void 0) face.kitLight = cover;
			if (face.rim && wordy) face.rim.clear *= .1;
		}
		return {
			face,
			frame: s.blob || card > 0 ? frameOf(!lightTone, card) : void 0,
			width: box.W,
			height: box.H,
			unit,
			cx: s.body.cx - box.L,
			cy: s.body.cy - box.T,
			hx: s.body.hx,
			hy: s.body.hy,
			radius: corner ?? 999,
			bodyX: 0,
			droplet: s.alone ? void 0 : s.budded,
			blob: s.blob,
			bevel: corner === null ? DESIGN_HEIGHT * .42 : Math.min(DESIGN_HEIGHT * .42, corner / unit * 1.2),
			band: corner === null ? void 0 : DESIGN_HEIGHT * .42 * .35,
			shadow: .12 * lerp(.55, 1, lift) * (o?.shadow ?? 1),
			shadowSoftness: 34 * lerp(.6, 1, lift) * (o?.shadowSoftness ?? 1),
			shadowOffset: 22 * lerp(.5, 1, lift) * (o?.shadowOffset ?? 1),
			shadowFlush: o?.shadowFlush,
			outline: outline && {
				color: [
					outline[0],
					outline[1],
					outline[2]
				],
				alpha: clamp((o?.outlineAlpha ?? 0) * outline[3]) * (1 - card),
				width: o?.outlineWidth ?? 1
			},
			strength: 1 - card,
			tune: {
				bendCurve: lerp(1.6, OPENED.bendCurve, card),
				bendDepth: lerp(1, OPENED.bendDepth, card),
				saturation: lerp(o?.saturation ?? 1, OPENED.saturation, card),
				frostEdge: lerp(1, OPENED.frostEdge, both),
				fresnel: 1 - card,
				...o && {
					rim: mine(o.rim),
					inner: mine(o.inner),
					reflection: mine(o.reflection),
					caustic: mine(o.caustic),
					mirror: mine(o.mirror)
				}
			},
			color: card > 0 ? mixRgb(tint, cardTint, card) : tint,
			surface,
			edgeClear: .2,
			cursorLight: card < .5,
			glow: s.lit && (s.blob && !s.parted && s.lit.blob ? {
				...s.lit,
				halo: {
					around: "blob",
					amount: s.out * s.lit.spill
				}
			} : s.lit),
			refraction: {
				paint: (back) => {
					const fill = rgbCss(surface);
					const recoloured = fill !== page.fill;
					page.fill = fill;
					back.fillStyle = fill;
					back.fillRect(0, 0, box.W, box.H);
					const target = back.canvas;
					const key = `${target.width}:${target.height}:${box.L}:${box.T}:${Math.round(scrollX)}:${Math.round(scrollY)}`;
					const now = performance.now();
					if (!page.ctx) page.ctx = page.canvas.getContext("2d");
					const region = {
						left: box.L,
						top: box.T,
						right: box.L + box.W,
						bottom: box.T + box.H
					};
					const rides = page.rigid && page.size === `${target.width}:${target.height}` && Math.abs(box.L - page.left + scrollX - page.sx) < .05 && Math.abs(box.T - page.top + scrollY - page.sy) < .05 && !page.pinned.some((el) => {
						const b = el.getBoundingClientRect();
						return b.width > 0 && b.height > 0 && b.right > region.left && b.left < region.right && b.bottom > region.top && b.top < region.bottom;
					});
					const aged = now - page.at > 120;
					const carried = rides && page.scrolled;
					page.scrolled = false;
					const again = !!page.ctx && (page.stale || recoloured || key !== page.key && !rides || !moving && !trip && aged && !carried);
					clearTimeout(page.timer);
					page.timer = 0;
					if (carried && aged && !again && !moving) whenSettled((timer) => page.timer = timer, () => {
						page.stale = true;
						if (triggerView) triggerView.repaint = true;
						if (panelView) panelView.repaint = true;
						engine?.wake();
					});
					if (page.ctx && again) {
						page.stale = false;
						page.key = key;
						page.at = now;
						page.size = `${target.width}:${target.height}`;
						page.left = box.L;
						page.top = box.T;
						page.sx = scrollX;
						page.sy = scrollY;
						if (page.canvas.width !== target.width || page.canvas.height !== target.height) {
							page.canvas.width = target.width;
							page.canvas.height = target.height;
						}
						page.ctx.setTransform(1, 0, 0, 1, 0, 0);
						page.ctx.clearRect(0, 0, target.width, target.height);
						page.ctx.setTransform(back.getTransform());
						const at = s.a;
						const found = {
							pinned: [],
							touched: false,
							loose: false,
							text: false,
							within: {
								left: at.left,
								top: at.top,
								right: at.left + at.width,
								bottom: at.top + at.height
							}
						};
						drawDom(page.ctx, document.body, {
							origin: {
								left: box.L,
								top: box.T
							},
							region,
							skip: (el) => el === host || el === content || el.hasAttribute("data-glass-skip"),
							onStale: () => {
								page.stale = true;
								repaint();
							},
							found
						});
						wordy = found.text;
						page.pinned = found.pinned;
						page.rigid = !found.loose && !found.touched;
					}
					back.save();
					back.setTransform(1, 0, 0, 1, 0, 0);
					back.drawImage(page.canvas, 0, 0);
					back.restore();
					return again || recoloured;
				},
				refract: 44,
				magnify: 0,
				dispersion: lerp(.12, 0, card),
				blurCenter: .35,
				blurEdge: 2.2,
				frost: lerp(cover, cardCover, card),
				blur: lerp(own?.blur ?? 0, OPENED.blur, card),
				blurMix: lerp(1, OPENED.frostMix, both)
			},
			screenX: s.body.cx,
			screenY: s.body.cy
		};
	};
	/** What a rim mirrors of the page around its canvas (`height`: the control's own). */
	const mirrorOf = (box, height) => ({
		height,
		paint: (around, reach) => {
			drawAround(around, document.body, {
				left: box.L,
				top: box.T,
				width: box.W,
				height: box.H
			}, reach, {
				skip: (el) => el === host || el === content || el.hasAttribute("data-glass-skip"),
				onStale: dirty
			});
		}
	});
	/** A growing shape is the whole lens, on either canvas: no control beside it, and the light seen from its own centre. */
	const single = (s, box) => s.grow && s.blob ? {
		cx: s.grow.cx - box.L,
		cy: s.grow.cy - box.T,
		hx: s.grow.hx,
		hy: s.grow.hy,
		radius: s.grow.r,
		blob: void 0,
		glow: s.lit && {
			...s.lit,
			x: s.lit.x - s.blob.x,
			y: s.lit.y - s.blob.y,
			halo: void 0
		},
		screenX: s.grow.cx,
		screenY: s.grow.cy
	} : null;
	const readColours = () => {
		if (!host || !engine) return;
		const around = isBare && host.closest("[data-glass-host]") || host;
		const s = engine.resolveColor(surfaceColorOf(around.parentElement, isBare ? void 0 : host));
		surface = [
			s[0],
			s[1],
			s[2]
		];
		let light = .2126 * s[0] + .7152 * s[1] + .0722 * s[2] > .5;
		tint = light ? [
			1,
			1,
			1
		] : [
			0,
			0,
			0
		];
		painted = false;
		cardCover = light ? OPENED.tint : OPENED.darkTint;
		cardTint = light ? [
			1,
			1,
			1
		] : OPENED.dark;
		if ("glassFill" in host.dataset) {
			const had = "glassReady" in host.dataset;
			if (had) delete host.dataset.glassReady;
			const fill = engine.resolveColor(getComputedStyle(host).backgroundColor);
			if (had) host.dataset.glassReady = "";
			if (fill[3] > .02) {
				tint = [
					fill[0],
					fill[1],
					fill[2]
				];
				painted = true;
				cardCover = FILLED;
				cardTint = tint;
				light = .2126 * tint[0] + .7152 * tint[1] + .0722 * tint[2] > .5;
			}
		}
		if (isBare) rtl = getComputedStyle(host).direction === "rtl";
		if (isField) {
			const style = getComputedStyle(host);
			const own = parseFloat(style.borderTopLeftRadius) || 0;
			rtl = style.direction === "rtl";
			corner = own >= Math.min(host.offsetWidth, host.offsetHeight) / 2 - .5 ? null : own;
		}
		lightTone = light;
		const tone = light ? "light" : "dark";
		if (host.dataset.glassTone !== tone) host.dataset.glassTone = tone;
		if (content) {
			if (content.dataset.glassTone !== tone) content.dataset.glassTone = tone;
			panelRadius = parseFloat(getComputedStyle(content).borderTopLeftRadius) || 24;
			const width = `${host.offsetWidth}px`;
			if (matchWidth && content.style.width !== width) content.style.width = width;
		}
	};
	const setTrigger = (canvas, field = false, dropCanvas = null, bare = false) => {
		const el = glassHostOf(canvas);
		const ctx = canvas?.getContext("2d");
		engine = getGlassEngine();
		if (!canvas || !el || !ctx || !engine) return () => {};
		const e = engine;
		host = el;
		isField = field;
		isBare = bare;
		el.dataset.glassAnchor = "";
		if (tempo) el.dataset.glassTempo = tempo;
		const page = newPage();
		const pages = [page];
		const advance = (dt, still) => {
			const goal = isOpen() ? 1 : 0;
			const live = !!panelRect();
			if (still) {
				open.x = cross.x = calm.x = drop.x = goal;
				open.v = cross.v = calm.v = drop.v = bridge.x = bridge.v = recoil.x = recoil.v = 0;
				for (const sp of shapeSprings) sp.x = goal, sp.v = 0;
				rebounding = false;
				stepItems(goal, dt, true);
				rec = [];
				rewind = null;
				if (!goal) release();
				return moving = false;
			}
			if (goal && open.x === 0 && !pushed) {
				if (!pressed && !glowHold && glow.x < .08) light(void 0, void 0, 1, false, true);
				for (const p of [...pages, panelPage]) if (p) p.stale = true;
				rec = [];
				recT = 0;
			}
			if (grows) {
				pushed = !!goal;
				if (goal && !live) return moving = true;
				const spring = goal ? {
					omega: 2 * Math.PI / Math.max(quick() ? QUICK.menu.open : MENU.open, .05),
					zeta: 1 - clamp(MENU.openBounce, 0, .95)
				} : {
					omega: 2 * Math.PI / Math.max(quick() ? QUICK.menu.close : MENU.close, .05),
					zeta: 1 - clamp(MENU.closeBounce, 0, .95)
				};
				moving = stepSpring(open, goal, spring, dt);
				const pace = quick() ? QUICK.menu.open / Math.max(MENU.open, .05) : 1;
				const own = (period, bounce) => goal ? {
					omega: 2 * Math.PI / Math.max(period * pace, .05),
					zeta: 1 - clamp(bounce, 0, .95)
				} : spring;
				const m1 = stepSpring(edgeA, goal, own(MENU.reach, MENU.reachBounce), dt);
				const m2 = stepSpring(sizeA, goal, own(MENU.size, MENU.sizeBounce), dt);
				const m3 = stepSpring(edgeX, goal, own(MENU.reachAcross, MENU.reachAcrossBounce), dt);
				const m4 = stepSpring(sizeX, goal, own(MENU.sizeAcross, MENU.sizeAcrossBounce), dt);
				moving = moving || m1 || m2 || m3 || m4;
				stepItems(goal, dt, false);
				if (!goal && open.x <= .012 && Math.abs(open.v) <= .15) {
					open.x = open.v = 0;
					for (const sp of shapeSprings) sp.x = sp.v = 0;
					if (!landed) {
						landed = true;
						stepItems(0, dt, true);
						release();
						dirty();
					}
					moving = false;
				} else landed = false;
				return moving;
			}
			if (quick()) {
				const pace = morphs ? QUICK.morph : QUICK.stretch;
				dt *= goal ? pace.open : pace.close;
			}
			if (goal) lingered = 0, rebounding = false;
			else if (morphs && rewind === null && open.x > .004 && lingered < MORPH.closeDelay) {
				lingered += dt;
				return moving = true;
			}
			const soft = morphs && MORPH.closeSoft > .5;
			if (!goal && rewind === null && rec.length > 1 && open.x > .004 && !soft) {
				const shown = itemRevealEnd(Math.max(lastPlace, content?.querySelectorAll(ITEMS).length ?? 0));
				let i = rec.length - 1;
				const rested = (f) => morphs ? Math.abs(f.open - 1) < .012 && Math.abs(f.cross - 1) < .012 && f.calm > .95 && Math.abs(f.rc) < .01 && f.drop > .995 : f.open >= .995 && f.bridge <= .02 && f.reveal >= shown;
				while (i > 0 && rested(rec[i])) i--;
				rewind = rec[Math.min(i + 1, rec.length - 1)].t;
			}
			if (goal && rewind !== null) {
				const at = rewind;
				rec = rec.filter((f) => f.t <= at);
				recT = at;
				rewind = null;
				open.v = cross.v = calm.v = bridge.v = recoil.v = 0;
				pushed = open.x > .02;
			}
			if (rewind !== null) {
				rewind -= dt * (morphs ? MORPH.closePace : TUNE.closeSpeed / Math.max(TUNE.openSpeed, .1));
				if (rewind <= 0) {
					rewind = null;
					rec = [];
					open.x = open.v = cross.x = cross.v = calm.x = calm.v = drop.x = drop.v = bridge.x = bridge.v = recoil.x = recoil.v = 0;
					pushed = snapped = wasJoined = false;
					stepItems(0, dt, true);
					rebound();
					release();
					dirty();
					return moving = rebounding;
				}
				let j = rec.length - 2;
				while (j > 0 && rec[j].t > rewind) j--;
				const f0 = rec[j];
				const f1 = rec[j + 1];
				const u = clamp((rewind - f0.t) / Math.max(f1.t - f0.t, 1e-4));
				open.x = lerp(f0.open, f1.open, u);
				bridge.x = lerp(f0.bridge, f1.bridge, u);
				recoil.x = lerp(f0.rc, f1.rc, u);
				cross.x = lerp(f0.cross, f1.cross, u);
				calm.x = lerp(f0.calm, f1.calm, u);
				drop.x = lerp(f0.drop, f1.drop, u);
				drop.v = 0;
				open.v = cross.v = calm.v = bridge.v = recoil.v = 0;
				snapped = f0.snapped;
				wasJoined = joined;
				stepItems(0, dt, false, lerp(f0.reveal, f1.reveal, u));
				return moving = true;
			}
			if (morphs) {
				const back = {
					omega: soft ? MORPH.closeSpeed : MORPH.openSpeed * 1.5,
					zeta: 1
				};
				const heavy = Math.max(MORPH.weight, .1);
				if (goal && !pushed) {
					pushed = true;
					if (open.x > .02) waited = Math.max(MORPH.openDelay, MORPH.dropDelay);
					else {
						waited = 0;
						recoil.v += MORPH.kick / heavy;
					}
				}
				if (!goal) pushed = false;
				const held = goal === 1 && waited < MORPH.openDelay;
				if (goal) waited += dt;
				const m1 = held || stepSpring(open, goal, goal ? {
					omega: MORPH.openSpeed,
					zeta: MORPH.openDamping
				} : back, dt);
				const m2 = held || stepSpring(cross, goal, goal ? {
					omega: MORPH.crossSpeed,
					zeta: MORPH.crossDamping
				} : back, dt);
				const m3 = held || stepSpring(calm, goal, goal ? {
					omega: MORPH.calmSpeed,
					zeta: 1
				} : back, dt);
				const falls = goal === 1 && waited >= MORPH.dropDelay;
				const m5 = goal === 1 && !falls || stepSpring(drop, falls ? 1 : goal, goal ? {
					omega: MORPH.dropSpeed,
					zeta: Math.min(MORPH.dropDamping, 1)
				} : back, dt);
				let m4 = stepSpring(recoil, 0, goal || rebounding ? {
					omega: MORPH.swingSpeed / Math.sqrt(heavy),
					zeta: Math.min(MORPH.swingDamping, .999)
				} : back, dt);
				if (m4 && Math.abs(recoil.x) < .006 && Math.abs(recoil.v) < .02) {
					recoil.x = recoil.v = 0;
					m4 = false;
				}
				stepItems(goal, dt, false);
				if (!goal && Math.max(open.x, cross.x, calm.x) < .004) {
					if (open.x || cross.x || calm.x) {
						rebound();
						m4 = rebounding;
					}
					open.x = open.v = cross.x = cross.v = calm.x = calm.v = drop.x = drop.v = 0;
					if (!m4) {
						recoil.x = recoil.v = 0;
						rebounding = false;
					}
					if (rebounding || !landed) {
						release();
						dirty();
					}
					landed = !rebounding;
					return moving = rebounding;
				}
				landed = false;
				moving = m1 || m2 || m3 || m4 || m5;
				if (goal && moving && rec.length < 1500) {
					recT += dt;
					rec.push({
						t: recT,
						open: open.x,
						bridge: 0,
						rc: recoil.x,
						reveal,
						snapped: false,
						cross: cross.x,
						calm: calm.x,
						drop: drop.x
					});
				}
				return moving;
			}
			const weight = Math.max(TUNE.weight, .1);
			const kick = TUNE.kick / weight;
			const m1 = stepSpring(open, goal, goal ? {
				omega: TUNE.openSpeed,
				zeta: TUNE.openDamping
			} : {
				omega: TUNE.closeSpeed,
				zeta: .7
			}, dt);
			const attached = live && (goal ? open.x < TUNE.detachAt : true);
			const m2 = stepSpring(bridge, attached ? 1 : 0, attached || !goal ? ATTACH : snapped ? LET_GO : {
				omega: TUNE.snapSpeed,
				zeta: 1
			}, dt);
			if (goal && !pushed && open.x > .02) {
				pushed = true;
				recoil.v += kick * .5;
			}
			if (!goal) pushed = snapped = false;
			if (wasJoined && !joined && goal && !snapped) {
				snapped = true;
				recoil.v += kick;
			}
			if (!wasJoined && joined && !goal) recoil.v += kick * .5;
			wasJoined = joined;
			let m3 = stepSpring(recoil, 0, {
				omega: TUNE.recoilSpeed / Math.sqrt(weight),
				zeta: Math.min(TUNE.recoilDamping, .999)
			}, dt);
			if (m3 && Math.abs(recoil.x) < .006 && Math.abs(recoil.v) < .02) {
				recoil.x = recoil.v = 0;
				m3 = false;
			}
			const m4 = stepItems(goal, dt, false);
			if (!goal && open.x < .004) release();
			moving = m1 || m2 || m3 || m4;
			if (goal && moving && rec.length < 1500) {
				recT += dt;
				rec.push({
					t: recT,
					open: open.x,
					bridge: bridge.x,
					rc: recoil.x,
					reveal,
					snapped,
					cross: 0,
					calm: 0,
					drop: 0
				});
			}
			return moving;
		};
		const view = {
			canvas,
			ctx,
			dirty: true,
			visible: bare,
			choices: grows || field,
			pull: !field && !bare,
			grow: 1,
			step: (dt, still) => {
				const now = isOpen();
				const snap = still || hurry || now !== wasOpen && byKey();
				hurry = false;
				wasOpen = now;
				const morphing = advance(dt, snap);
				const budding = stepBud(dt, still);
				return stepSwell(dt, snap) || morphing || budding;
			},
			lens: (refresh) => {
				if (refresh) readColours();
				const s = shape();
				if (!s) return null;
				carry(s);
				if (bare || s.onPanel || s.grow && s.parted && panelDrawn) return null;
				const { a } = s;
				const thrownUp = morphs ? Math.ceil(Math.abs(MORPH.throw) * MORPH.kick / (Math.sqrt(Math.max(MORPH.weight, .1)) * Math.max(MORPH.swingSpeed, 1))) : 0;
				const longX = Math.ceil(Math.max(0, s.stretch.x - 1) * a.width * .5);
				const longY = Math.ceil(Math.max(0, s.stretch.y - 1) * a.height * .5);
				const cast = shadowRoom(a.height);
				const side = Math.max(TRIGGER_PAD, cast?.beside ?? 0) + longX;
				const above = Math.max(TRIGGER_PAD, cast?.over ?? 0) + thrownUp + longY;
				const box = {
					L: Math.floor(a.left - side),
					T: Math.floor(a.top - above),
					W: Math.ceil(a.width + 2 * side) + 1,
					H: Math.ceil(a.height + above + Math.max(a.height * .8 + TRIGGER_PAD, cast?.under ?? 0) + longY) + 1
				};
				const kx = s.sc * s.stretch.x;
				const ky = s.sc * s.stretch.y;
				write(canvas, "transform-origin", `${a.left + a.width / 2 - box.L}px ${a.top + a.height / 2 - box.T}px`);
				write(canvas, "scale", kx === 1 && ky === 1 ? "" : kx === ky ? (1 / kx).toFixed(6) : `${(1 / kx).toFixed(6)} ${(1 / ky).toFixed(6)}`);
				const o = SEAM_OVERLAP;
				write(canvas, "clip-path", s.c && panelDrawn && !s.parted ? `inset(${s.seam.top - box.T - o}px ${box.L + box.W - s.seam.right - o}px ${box.T + box.H - s.seam.bottom - o}px ${s.seam.left - box.L - o}px)` : "");
				return {
					...lensFor(box, s, page, dirty, s.grow ? s.card : 0),
					reflection: mirrorOf(box, a.height),
					blob: s.parted ? void 0 : s.blob,
					...single(s, box),
					left: box.L - a.left - s.edge.hostLeft,
					top: box.T - a.top - s.edge.hostTop
				};
			},
			drawn: () => {
				if (ready) return;
				ready = true;
				el.dataset.glassReady = "";
			},
			lost: () => {
				ready = false;
				delete el.dataset.glassReady;
				view.grow = 1;
				delete el.dataset.glassMorphing;
				if (content) content.dataset.glassOff = "";
				release();
			}
		};
		triggerView = view;
		const off = () => el.matches(OFF_HOST);
		const onDown = (ev) => {
			if (field || bare || off() || ev.button > 0 || HANDED_ON.has(ev)) return;
			pressed = true;
			light(ev.clientX, ev.clientY);
			dirty();
		};
		const onUp = () => {
			pressed = false;
			dirty();
		};
		let waiting = null;
		const onGate = (ev) => {
			if (HANDED_ON.has(ev) || ev.button !== 0 || ev.pointerType === "touch" || !(ev.target instanceof Element)) return;
			const control = ev.target.closest("[aria-haspopup]");
			if (!control || !el.contains(control) || control.matches(":disabled, [data-disabled], [aria-disabled='true']")) return;
			if (control.getAttribute("aria-expanded") === "true" || isOpen()) return;
			ev.stopPropagation();
			waiting = {
				id: ev.pointerId,
				control
			};
			onDown(ev);
		};
		const onRelease = (ev) => {
			const held = waiting;
			if (!held || ev.pointerId !== held.id) return;
			waiting = null;
			pressed = false;
			dirty();
			if (ev.type !== "pointerup" || !(ev.target instanceof Node) || !held.control.contains(ev.target)) return;
			const press = new PointerEvent("pointerdown", {
				bubbles: true,
				cancelable: true,
				composed: true,
				view: window,
				pointerId: ev.pointerId,
				pointerType: ev.pointerType,
				isPrimary: ev.isPrimary,
				button: 0,
				buttons: 1,
				pressure: .5,
				width: ev.width,
				height: ev.height,
				clientX: ev.clientX,
				clientY: ev.clientY,
				screenX: ev.screenX,
				screenY: ev.screenY,
				ctrlKey: ev.ctrlKey,
				shiftKey: ev.shiftKey,
				altKey: ev.altKey,
				metaKey: ev.metaKey
			});
			HANDED_ON.add(press);
			held.control.dispatchEvent(press);
			dirty();
		};
		const onEnter = (ev) => {
			if (field || bare || ev.pointerType !== "mouse" || off()) return;
			hovered = true;
			dirty();
		};
		const onLeave = () => {
			pressed = hovered = false;
			dirty();
		};
		if (!bare) el.addEventListener("pointerdown", onGate, { capture: true });
		addEventListener("pointerup", onRelease, { capture: true });
		addEventListener("pointercancel", onRelease, { capture: true });
		el.addEventListener("pointerdown", onDown);
		el.addEventListener("pointerup", onUp);
		el.addEventListener("pointercancel", onUp);
		el.addEventListener("pointerenter", onEnter);
		el.addEventListener("pointerleave", onLeave);
		if (field) el.addEventListener("glass-measure", dirty);
		const io = new IntersectionObserver((entries) => {
			const entry = entries[entries.length - 1];
			view.visible = entry.isIntersecting;
			dirty();
		});
		io.observe(el);
		const ro = new ResizeObserver(dirty);
		ro.observe(el);
		const onScroll = (ev) => {
			if (!(ev.target instanceof Element)) {
				for (const p of [...pages, panelPage]) if (p) p.scrolled = true;
			}
			if (triggerView) triggerView.repaint = true;
			if (panelView) panelView.repaint = true;
			e.wake();
		};
		addEventListener("scroll", onScroll, {
			passive: true,
			capture: true
		});
		e.add(view);
		if (panelView) {
			e.remove(panelView);
			panelView.dirty = true;
			e.add(panelView);
		}
		const dropCtx = dropCanvas?.getContext("2d");
		if (dropCanvas && dropCtx) {
			const behind = newPage();
			pages.push(behind);
			dropView = {
				canvas: dropCanvas,
				ctx: dropCtx,
				dirty: true,
				visible: true,
				step: () => moving,
				lens: () => {
					const s = shape();
					const d = s?.alone && s.budded;
					if (!s || !d) return null;
					const cx = s.body.cx + d.x;
					const cast = shadowRoom(s.a.height);
					const reach = Math.ceil(d.r + Math.max(TRIGGER_PAD, cast?.beside ?? 0));
					const box = {
						L: Math.floor(cx) - reach,
						T: Math.floor(s.body.cy) - reach,
						W: 2 * reach + 1,
						H: 2 * reach + 1 + Math.ceil(cast ? Math.max(0, cast.under - cast.beside) : d.r)
					};
					return {
						...lensFor(box, {
							...s,
							blob: void 0
						}, behind, dirty),
						cx: cx - box.L,
						hx: d.r,
						reflection: mirrorOf(box, s.a.height),
						glow: s.lit && {
							...s.lit,
							x: s.lit.x - d.x
						},
						screenX: cx,
						left: box.L - s.a.left - s.edge.hostLeft,
						top: box.T - s.a.top - s.edge.hostTop
					};
				},
				lost: () => {}
			};
			e.add(dropView);
		}
		return () => {
			if (dropView) e.remove(dropView);
			dropView = null;
			el.removeEventListener("pointerdown", onGate, { capture: true });
			removeEventListener("pointerup", onRelease, { capture: true });
			removeEventListener("pointercancel", onRelease, { capture: true });
			el.removeEventListener("pointerdown", onDown);
			el.removeEventListener("pointerup", onUp);
			el.removeEventListener("pointercancel", onUp);
			el.removeEventListener("pointerenter", onEnter);
			el.removeEventListener("pointerleave", onLeave);
			el.removeEventListener("glass-measure", dirty);
			for (const name of [
				"--glass-sway-y",
				"--glass-sway-sx",
				"--glass-sway-sy",
				"--glass-label",
				"--glass-label-blur",
				"--glass-lit"
			]) el.style.removeProperty(name);
			delete el.dataset.glassAnchor;
			delete el.dataset.glassMorphing;
			setLabel("");
			pressed = hovered = false;
			e.remove(view);
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			io.disconnect();
			ro.disconnect();
			removeEventListener("scroll", onScroll, { capture: true });
			for (const p of pages) clearTimeout(p.timer);
			ready = false;
			delete el.dataset.glassReady;
			delete el.dataset.glassTone;
			triggerView = null;
			host = null;
		};
	};
	let panelPage = null;
	const setPanel = (canvas, hold, cardShadow) => {
		const el = glassHostOf(canvas);
		const ctx = canvas?.getContext("2d");
		if (!canvas || !el || !ctx) return () => {};
		const now = getGlassEngine();
		const e = triggerView && engine !== now ? null : now;
		if (!e) {
			el.dataset.glassOff = "";
			return () => {};
		}
		engine = e;
		content = el;
		holdEl = hold;
		const page = panelPage = newPage();
		const view = {
			canvas,
			ctx,
			dirty: true,
			visible: el.hasAttribute("data-open"),
			choices: grows,
			step: () => moving,
			lens: (refresh) => {
				if (refresh) readColours();
				const s = shape();
				if (!s?.c || s.t < .004 && !isOpen()) {
					panelDrawn = false;
					if (cardShadow && isBare) write(cardShadow, "opacity", "0");
					return null;
				}
				const { a, c } = s;
				const { L: fromL, T: fromT, W: fromW, H: fromH } = trip?.from ?? {
					L: c.left,
					T: c.top,
					W: 0,
					H: 0
				};
				const cast = shadowRoom(a.height);
				const side = cast?.beside ?? 0;
				const L = Math.floor(Math.min(a.left - Math.max(PAD, side), c.left - PAD, fromL - PAD));
				const carried = morphs ? way * MORPH.drop : 0;
				const T = Math.floor(Math.min(a.top, c.top, fromT) - PAD - Math.max(carried, 0));
				const box = {
					L,
					T,
					W: Math.ceil(Math.max(a.right + Math.max(PAD, side), c.right + PAD, fromL + fromW + PAD) - L),
					H: Math.ceil(Math.max(a.bottom + Math.max(PAD_BOTTOM, cast?.under ?? 0), c.bottom + PAD_BOTTOM, fromT + fromH + PAD_BOTTOM) + Math.max(-carried, 0) - T)
				};
				const x0 = s.seam.left - L;
				const y0 = s.seam.top - T;
				write(canvas, "clip-path", s.parted || s.morph ? "" : `path(evenodd,"M0 0H${box.W}V${box.H}H0Z M${x0} ${y0}H${s.seam.right - L}V${s.seam.bottom - T}H${x0}Z")`);
				if (cardShadow && s.blob) {
					const bx = s.body.cx + s.blob.x;
					const by = s.body.cy + s.blob.y;
					write(cardShadow, "inset", `${(by - s.blob.hy - c.top - s.edge.top).toFixed(1)}px ${(c.right - bx - s.blob.hx - s.edge.left).toFixed(1)}px ${(c.bottom - by - s.blob.hy - s.edge.top).toFixed(1)}px ${(bx - s.blob.hx - c.left - s.edge.left).toFixed(1)}px`);
					write(cardShadow, "border-radius", `${s.blob.r.toFixed(1)}px`);
					write(cardShadow, "opacity", s.out.toFixed(3));
				}
				const alone = s.parted && s.blob && !s.grow ? {
					cx: s.body.cx + s.blob.x - box.L,
					cy: s.body.cy + s.blob.y - box.T,
					hx: s.blob.hx,
					hy: s.blob.hy,
					radius: s.blob.r,
					droplet: void 0,
					blob: void 0,
					glow: s.lit && s.lit.blob ? {
						...s.lit,
						x: s.lit.x - s.blob.x,
						y: s.lit.y - s.blob.y,
						halo: {
							around: "body",
							amount: s.out * s.lit.spill
						}
					} : void 0,
					screenX: s.body.cx + s.blob.x,
					screenY: s.body.cy + s.blob.y
				} : {};
				const lightOf = !s.parted && !s.morph && triggerView ? triggerView : void 0;
				if (s.grow) return {
					...lensFor(box, s, page, dirty, s.card),
					...single(s, box),
					reflection: s.parted ? void 0 : mirrorOf(box, a.height),
					lightOf,
					left: L - c.left - s.edge.left,
					top: T - c.top - s.edge.top
				};
				return {
					...lensFor(box, s, page, dirty, s.parted ? 1 : s.morph ? s.card : 0),
					...alone,
					lightOf,
					left: L - c.left - s.edge.left,
					top: T - c.top - s.edge.top
				};
			},
			drawn: () => {
				if (panelDrawn) return;
				panelDrawn = true;
				if (triggerView) triggerView.dirty = true;
				const wait = waits;
				waits = null;
				wait?.();
			},
			lost: () => {
				el.dataset.glassOff = "";
				const wait = waits;
				waits = null;
				wait?.();
			}
		};
		panelView = view;
		const chosen = (item) => !!item && !item.matches("[data-disabled], [aria-disabled='true']");
		const onPick = (ev) => {
			if (ev.button > 0 || !(ev.target instanceof Element) || !chosen(ev.target.closest(PICKS))) return;
			light(ev.clientX, ev.clientY, 1, true);
			dirty();
		};
		const onKey = (ev) => {
			if (ev.key !== "Enter" && ev.key !== " ") return;
			if (ev.key === " " && ev.target instanceof HTMLInputElement) return;
			const item = document.activeElement?.closest(PICKS) ?? el.querySelector(`${ITEMS}[data-highlighted]`);
			if (!chosen(item) || !el.contains(item)) return;
			const r = item.getBoundingClientRect();
			light(r.left + r.width / 2, r.top + r.height / 2, 1, true);
			dirty();
		};
		el.addEventListener("pointerdown", onPick);
		el.addEventListener("keydown", onKey);
		const own = /--glass-(?:items|out|gap|fade|ride-x|ride-y|zoom|clip|soft)\s*:[^;]*;?\s*/g;
		const mo = new MutationObserver((records) => {
			const now = (el.getAttribute("style") ?? "").replace(own, "");
			if (records.every((r) => r.attributeName === "style")) {
				if (records.some((r) => (r.oldValue ?? "").replace(own, "") !== now)) {
					if (triggerView) triggerView.repaint = true;
					view.repaint = true;
					e.wake();
				}
				return;
			}
			if (isOpen()) view.visible = true;
			dirty();
		});
		mo.observe(el, {
			attributes: true,
			attributeOldValue: true,
			attributeFilter: [
				"data-open",
				"data-closed",
				"data-ending-style",
				"data-side",
				"style"
			]
		});
		const ro = new ResizeObserver(dirty);
		ro.observe(el);
		const io = new IntersectionObserver((entries) => {
			const entry = entries[entries.length - 1];
			view.visible = entry.isIntersecting;
			dirty();
		});
		io.observe(el);
		e.add(view);
		dirty();
		return () => {
			e.remove(view);
			el.removeEventListener("pointerdown", onPick);
			el.removeEventListener("keydown", onKey);
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			mo.disconnect();
			ro.disconnect();
			io.disconnect();
			delete el.dataset.glassTone;
			panelView = null;
			clearTimeout(page.timer);
			panelPage = null;
			panelDrawn = false;
			waits = null;
			kept = false;
			content = null;
			holdEl = null;
			dirty();
		};
	};
	/** What the control is made of: a change is drawn at once. */
	const setSurface = (next, tinted) => {
		if (kind === next && kindTinted === tinted) return;
		kind = next;
		kindTinted = tinted;
		dirty();
	};
	/** The control's own tint, and its own glass where it is `liquid`. */
	const setLook = (tint, glass) => {
		if (ownTint === tint && ownGlass === glass) return;
		ownTint = tint;
		ownGlass = glass;
		dirty();
	};
	/** Its own tempo, or `undefined` for the page's. Marked on the control too, for its label's CSS. */
	const setTempo = (next) => {
		tempo = next;
		if (!host) return;
		if (next) host.dataset.glassTempo = next;
		else delete host.dataset.glassTempo;
	};
	/** A field's droplet goes out or comes back in, with nothing made again. */
	const setDroplet = (next) => {
		if (droplet === next) return;
		droplet = next;
		dirty();
	};
	/** The surface comes again from the start, though it is out: it has been asked for somewhere else (GlassContextMenu). */
	const again = () => {
		trip = null;
		open.x = open.v = out = 0;
		for (const sp of shapeSprings) sp.x = sp.v = 0;
		wasOpen = false;
		dirty();
	};
	/** What it is doing is done now, and its next turn, out or in, has no motion, as a key's has none: another surface takes its place, or it takes another's. */
	const atOnce = () => {
		kept = false;
		once = lastPress.count;
		hurry = true;
		dirty();
	};
	/** Shut, it stands still with its glass as it is, until `atOnce`, or until this says no more and it goes as it always does: another surface takes its place, and is not there yet. */
	const keep = (next) => {
		if (kept === next) return;
		kept = next;
		dirty();
	};
	/** Calls once the surface has its glass: now, or on the frame it is first drawn. (A first opening has to picture the page, which may take several frames.) */
	const whenDrawn = (call) => {
		if (panelDrawn) call();
		else waits = call;
	};
	/** Where its glass is while it comes from another surface's box, frame by frame; null: on its own. */
	const setTrip = (next) => {
		trip = next;
		if (triggerView) triggerView.repaint = true;
		if (panelView) panelView.repaint = true;
		engine?.wake();
	};
	return {
		anchored: () => !!triggerView,
		setTrigger,
		setPanel,
		setTempo,
		setSurface,
		setLook,
		setDroplet,
		again,
		atOnce,
		keep,
		whenDrawn,
		setTrip
	};
}
/**
* Classes that centre a popup over its control, whatever the control's height: UI SDK keeps that
* height on the content (`--anchor-height`), so it is pulled back by half of it and then by half
* of its own height. Always with a transform: UI SDK places the box as if it had none, while a
* margin it would take for its own error and undo the moment the control moves (a hover's swell).
* Where that would take it past the window's top or foot it lies as near to the middle as it can, 8 px
* inside (UI SDK's `--available-height` says how far the control is from there), and never off its control.
*/
var OVER_CENTER = "[position-try-fallbacks:none]! data-[side=bottom]:-translate-y-1/2 data-[side=top]:translate-y-1/2 data-[side=bottom]:[transform:translateY(calc(50%_+_max(min(-1*var(--anchor-height),1rem_-_100dvh_+_var(--available-height)),min(-50%_-_var(--anchor-height)/2,var(--available-height)_-_100%))))] data-[side=top]:[transform:translateY(calc(-50%_+_min(max(var(--anchor-height),100dvh_-_1rem_-_var(--available-height)),max(50%_+_var(--anchor-height)/2,100%_-_var(--available-height)))))]";
/**
* The popup a control inside may anchor: GlassDropdownMenu provides it, and a GlassButtonGroup
* under it becomes the anchor, so the menu swells out of the whole group.
*/
/**
* And classes that lay a popup edge on edge with its control, growing away from it: pulled back
* by the control's whole height, from whichever side it landed on.
*/
var OVER_EDGE = "data-[side=bottom]:[transform:translateY(calc(var(--anchor-height)*-1))] data-[side=top]:[transform:translateY(var(--anchor-height))]";
/** How tall such a surface may be: over its control it has the room beside it and the control's own; round its control, the window. */
var OVER_ROOM = {
	center: "max-h-[calc(100dvh-1rem)]",
	edge: "max-h-[max(var(--available-height)+var(--anchor-height),min(11rem,50dvh-1rem))]"
};
var GlassPopupContext = (0, import_react.createContext)(null);
/** The surface's share of the glass: the first child of the popup's content. */
function GlassPopupSurface({ popup: morph }) {
	const canvasRef = (0, import_react.useRef)(null);
	const holdRef = (0, import_react.useRef)(null);
	const shadowRef = (0, import_react.useRef)(null);
	(0, import_react.useEffect)(() => morph.setPanel(canvasRef.current, holdRef.current, shadowRef.current), [morph]);
	(0, import_react.useEffect)(() => {
		const surface = holdRef.current?.parentElement;
		surface?.addEventListener("click", heedlessClick, true);
		return () => surface?.removeEventListener("click", heedlessClick, true);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCanvas, { ref: canvasRef }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1981,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			ref: holdRef,
			"aria-hidden": true,
			"data-glass-hold": ""
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1982,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			ref: shadowRef,
			"aria-hidden": true,
			"data-glass-card-shadow": ""
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1983,
			columnNumber: 7
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1980,
		columnNumber: 5
	}, this);
}
/** The anchor's share of the glass: the first child of the control that opens the popup. `field`: that control is a field (GlassInputGroup), which holds still under the pointer as every field does: no swell, no pull. Default `false`, a button. `droplet`: the field's clear button, out of its end (`apart`) or melted into it (`merged`), as GlassLayer's. Default `none`. `bare` (with `opening: 'grow'`): the control is a place and no glass of its own (the point of the page a context menu is asked for at): nothing is drawn on it and its label stays, and the surface grows out of its middle, from nothing. Its height still says how deep the glass's edge is. Default `false`. `tint`: how much tint covers the control (0–1), as GlassButton's: it is `liquid` then, unless you say which glass. Default 0.6. `glass`: what it has in place of a button's tint, frost and light where it is `liquid` (a field's INPUT_GLASS). */
function GlassPopupAnchor({ popup, field = false, droplet = "none", bare = false, tint, glass }) {
	const canvasRef = (0, import_react.useRef)(null);
	const dropRef = (0, import_react.useRef)(null);
	const drops = droplet !== "none";
	(0, import_react.useEffect)(() => popup.setDroplet(droplet), [popup, droplet]);
	(0, import_react.useEffect)(() => popup.setLook(tint, glass), [
		popup,
		tint,
		glass
	]);
	(0, import_react.useEffect)(() => popup.setTrigger(canvasRef.current, field, dropRef.current, bare), [
		popup,
		field,
		drops,
		bare
	]);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassStyles, {}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1998,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("style", {
			href: "liquid-glass-popup",
			precedence: "default",
			children: CSS
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 1999,
			columnNumber: 7
		}, this),
		/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCanvas, { ref: canvasRef }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 2002,
			columnNumber: 7
		}, this),
		drops && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCanvas, { ref: dropRef }, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 2003,
			columnNumber: 17
		}, this)
	] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 1997,
		columnNumber: 5
	}, this);
}
/** In a popup whose trigger is an element of your own (`asChild`), with no glass that could become the surface: the point UI SDK places it by, for the surface to grow out of. */
function GlassPopupPoint({ popup, beside = false }) {
	const [alone, setAlone] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => setAlone(!popup.anchored()), [popup]);
	return alone && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		className: `pointer-events-none absolute size-12 [translate:var(--transform-origin)] ${beside ? "-top-12 -left-6 group-data-[side=top]/glass:top-0 group-data-[side=left]/glass:-top-6 group-data-[side=left]/glass:left-2 group-data-[side=right]/glass:-top-6 group-data-[side=right]/glass:-left-14" : "-top-6 -left-6"}`,
		children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupAnchor, {
			popup,
			bare: true
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 2015,
			columnNumber: 9
		}, this)
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 2014,
		columnNumber: 7
	}, this);
}
/**
* The label of a morphing control, coming back letter by letter the moment the surface is back in,
* with the control's swell. `delay` (seconds) starts it that much later. Read aloud as one string.
*/
function GlassPopupText({ children, delay = 0, className }) {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		className,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			className: "sr-only",
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 2028,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
			"aria-hidden": true,
			style: { "--glass-at": `${delay}s` },
			children: Array.from(children, (char, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"data-glass-char": "",
				style: { "--glass-c": i },
				children: char
			}, i, false, {
				fileName: _jsxFileName,
				lineNumber: 2031,
				columnNumber: 11
			}, this))
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 2029,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 2027,
		columnNumber: 5
	}, this);
}
/** A control's children, each plain text among them in GlassPopupText: its label comes back letter by letter. */
var spellLabel = (children) => import_react.Children.map(joined(children), (child) => typeof child === "string" && child.trim() ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassPopupText, { children: child }, void 0, false, {
	fileName: _jsxFileName,
	lineNumber: 2041,
	columnNumber: 139
}, void 0) : child);
/** One gooey popup: hand the result to its GlassPopupAnchor and GlassPopupSurface. `matchWidth` keeps the surface as wide as the anchor; `opening` picks the motion (see GlassPopupOpening) and `from` the way a morphing surface comes in (see GlassPopupFrom). */
function useGlassPopup({ matchWidth = false, opening = "stretch", from = "top", tempo, surface } = {}) {
	const popup = (0, import_react.useMemo)(() => createMorph(matchWidth, opening, from), [
		matchWidth,
		opening,
		from
	]);
	popup.setTempo(tempo);
	popup.setSurface(useGlassSurface(surface, DEFAULT_SURFACE), useGlassSurface(surface));
	(0, import_react.useEffect)(hearPresses, []);
	useClicks();
	return popup;
}
//#endregion
export { OVER_CENTER as a, spellLabel as c, GlassPopupSurface as i, useGlassPopup as l, GlassPopupContext as n, OVER_EDGE as o, GlassPopupPoint as r, OVER_ROOM as s, GlassPopupAnchor as t };
