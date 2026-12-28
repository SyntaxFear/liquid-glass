import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { G as TONE, gt as onlyChild, u as FOCUS } from "./glass-parts-DyUxHPok.js";
//#region src/components/liquid-glass/glass-typography.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-typography.tsx";
/** What is not text, and keeps its own look. */
var kept = (prose) => `${prose} :is(.not-prose,[data-glass-host])`;
/** All prose, and prose in one of those (a comment on a card in an article), which is text again. */
var IN = [".glass-prose", `${kept(".glass-prose")} .glass-prose`];
var on = (...what) => what.flatMap((one) => IN.map((prose) => `:where(${prose} ${one}):not(:where(${kept(prose)},${kept(prose)} *))`)).join();
/** The step, and shares of it. */
var step = (share = 1) => `calc(var(--glass-prose-gap,.6em)*${share})`;
var faint = (share) => `color-mix(in oklab,currentcolor ${share}%,transparent)`;
var HEADS = ":is(h1,h2,h3,h4)";
/** (Read from left to right on every page, as Code Block's: or the dashes before `--port` would go behind it.) */
var CODE = ":is(code,kbd,samp)";
/** Blocks with an edge of their own: they have more room round them. */
var WIDE = ":is(figure,table,pre,.not-prose)";
/** Checkbox's look at rest (CheckboxPlain's), on the browser's own box: what Markdown gives cannot be a component. */
var CHECK = `url("data:image/svg+xml,${encodeURIComponent("<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\" fill=\"none\" stroke=\"#fff\" stroke-width=\"13\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M23 52 42 70 79 30\"/></svg>")}")`;
var PROSE_CSS = `@layer properties,theme,base,components,utilities;@layer utilities.glass-prose{
:where(.glass-prose){overflow-wrap:anywhere;max-width:100%}
:where(.glass-prose>*+*){margin-top:${step()}}
${on("blockquote>*+*", "li>*+*", "figure>*+*", "dd>*+*")}{margin-top:${step()}}
${on("li>:is(ul,ol)", "li>*+*", "li+li")}{margin-top:.25em}
${on("li>p+p")}{margin-top:${step()}}
${on(HEADS)}{font-weight:600;text-wrap:balance}
:where(.glass-prose>*+${WIDE},.glass-prose>${WIDE}+*){margin-top:${step(1.5)}}
:where(.glass-prose>*+${HEADS}){margin-top:${step("5/3")}}
:where(.glass-prose>${HEADS}+*){margin-top:${step("2/3")}}
${on("h1")}{font-size:1.6em;line-height:1.25;letter-spacing:-.025em}
${on("h2")}{font-size:1.3em;line-height:1.3;letter-spacing:-.025em}
${on("h3")}{font-size:1.1em;line-height:1.4}
${on("h4")}{font-size:1em}
${on("strong", "b")}{font-weight:700}
${on(":is(ul,ol)")}{padding-inline-start:1.6em}
${on("ul")}{list-style-type:disc}
${on("ul ul")}{list-style-type:circle}
${on("ol")}{list-style-type:decimal}
${on("ol ol")}{list-style-type:lower-alpha}
${on(".contains-task-list")}{list-style-type:none;padding-inline-start:0}
${on("li>input[type=checkbox]:first-child", "li>p:first-child>input[type=checkbox]:first-child")}{-webkit-appearance:none;appearance:none;box-sizing:border-box;width:1.25em;height:1.25em;margin:0;margin-inline-end:.5em;border:0;border-radius:.35em;vertical-align:-.25em;background:var(--glass-prose-well) center/100% no-repeat;box-shadow:var(--glass-prose-rim);print-color-adjust:exact}
${on("li>input[type=checkbox]:first-child:checked", "li>p:first-child>input[type=checkbox]:first-child:checked")}{background-color:#3291ff;background-image:${CHECK}}
${on("blockquote")},:where(.glass-quote){border-inline-start:3px solid ${faint(15)};padding-inline-start:.9em}
${on(CODE)},:where(.glass-code){direction:ltr;unicode-bidi:isolate;border-radius:.35em;background:${faint(10)};-webkit-box-decoration-break:clone;box-decoration-break:clone;padding:.1em .35em;font-family:var(--font-mono,ui-monospace,SFMono-Regular,Menlo,Consolas,monospace);font-size:.9em}
${on("a")}{color:var(--glass-prose-link);padding-block:2px;text-decoration:underline ${faint(40)};text-underline-offset:2px}
${on("pre")}{direction:ltr;overflow-x:auto;scrollbar-width:thin;scrollbar-color:color-mix(in srgb,currentColor 50%,transparent) transparent;border-radius:14px;background:${faint(5)};padding:.9em 1.1em;font-size:.875em;line-height:1.7;overflow-wrap:normal}
${on(`pre ${CODE}`)}{border-radius:0;background:none;padding:0;font-size:1em}
${on("hr")}{height:1px;border:0;background:${faint(15)};margin-block:${step(2)}}
:where(.glass-prose>hr+*){margin-top:0}
${on(":is(img,video,svg,canvas,iframe)")}{max-width:100%}
${on(":is(img,video)")}{height:auto;border-radius:14px}
:where(.glass-prose>[data-glass-image],.glass-prose>figure>[data-glass-image]){border-radius:14px}
${on("figcaption", "caption")}{font-size:.875em;line-height:1.5;opacity:.7;text-align:start}
${on("table")}{display:block;width:max-content;max-width:100%;overflow-x:auto;scrollbar-width:thin;scrollbar-color:color-mix(in srgb,currentColor 50%,transparent) transparent;border-collapse:collapse;font-size:.875em;line-height:1.5;overflow-wrap:break-word;font-variant-numeric:tabular-nums}
${on(":is(th,td)")}{border-bottom:1px solid ${faint(15)};padding:.6em 1.6em .6em 0;text-align:start;vertical-align:top}
${on("th")}{font-weight:500;color:${faint(70)}}
${on(":is(th,td)[align=right]")}{text-align:end}
${on(":is(th,td)[align=center]")}{text-align:center}
${on(":is(th,td):last-child")}{padding-inline-end:0}
${on(":is(tbody,tfoot):last-child>tr:last-child>*")}{border-bottom:0}
${on(":is(sup,sub)")}{font-size:.75em;line-height:0}
${on("[data-footnotes]")}{border-top:1px solid ${faint(15)};margin-top:${step(2.5)};padding-top:${step()};font-size:.875em;line-height:1.6}
${on("[data-footnotes] :target")}{border-radius:.35em;background:${faint(10)}}
${on("sup>a", "[data-footnote-backref]")}{text-decoration:none;padding:.6em .7em;margin-inline:-.5em}
}`;
/** The sheet. It goes into the head once, however many there are. */
function ProseStyles() {
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("style", {
		href: "glass-prose",
		precedence: "default",
		children: PROSE_CSS
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 165,
		columnNumber: 5
	}, this);
}
/** What wears it: on the element around plain HTML, with `ProseStyles` beside it. (GlassRichText and its editor too.) */
var PROSE = "glass-prose [--glass-prose-link:var(--color-blue-700)] dark:[--glass-prose-link:var(--color-blue-400)] group-data-[glass-tone=dark]/glass:[--glass-prose-link:var(--color-blue-400)] group-data-[glass-tone=light]/glass:[--glass-prose-link:var(--color-blue-700)] [--glass-prose-well:#cdcdd2] dark:[--glass-prose-well:#1f2023] group-data-[glass-tone=dark]/glass:[--glass-prose-well:#1f2023] group-data-[glass-tone=light]/glass:[--glass-prose-well:#cdcdd2] [--glass-prose-rim:inset_0_1px_1px_rgb(0_0_0/0.2),inset_0_4px_4px_rgb(0_20_60/0.07),0_1px_2px_rgb(0_0_0/0.05)] dark:[--glass-prose-rim:inset_0_0_0_0.5px_rgb(255_255_255/0.22),inset_0_-1px_0.75px_rgb(255_255_255/0.3),inset_0_4px_4px_rgb(0_20_60/0.12)] group-data-[glass-tone=dark]/glass:[--glass-prose-rim:inset_0_0_0_0.5px_rgb(255_255_255/0.22),inset_0_-1px_0.75px_rgb(255_255_255/0.3),inset_0_4px_4px_rgb(0_20_60/0.12)] group-data-[glass-tone=light]/glass:[--glass-prose-rim:inset_0_1px_1px_rgb(0_0_0/0.2),inset_0_4px_4px_rgb(0_20_60/0.07),0_1px_2px_rgb(0_0_0/0.05)]";
/** For a page to read the step is wider than in a comment, and a line has the room its length asks for. */
var PROSE_SIZE = {
	sm: "text-sm leading-6 [--glass-prose-gap:0.9em]",
	md: "text-base leading-7 [--glass-prose-gap:1em]",
	lg: "text-lg leading-8 [--glass-prose-gap:1em]"
};
/** Puts the look, and what else was given, on the one element of yours. */
function dress(children, className, rest) {
	const child = onlyChild(children);
	return (0, import_react.cloneElement)(child, {
		...rest,
		style: {
			...rest.style,
			...child.props.style
		},
		className: `${className} ${child.props.className ?? ""}`
	});
}
function GlassProse({ children, size = "md", asChild = false, className = "", ...rest }) {
	const look = `${PROSE} text-pretty ${PROSE_SIZE[size]} ${/(^|\s)!?max-w-/.test(className) ? "" : "max-w-[min(65ch,100%)]"} ${className}`;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ProseStyles, {}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 192,
		columnNumber: 7
	}, this), asChild ? dress(children, look, rest) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: look,
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 196,
		columnNumber: 9
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 191,
		columnNumber: 5
	}, this);
}
var HEADING = {
	sm: "text-[17px] leading-6",
	md: "text-xl leading-7 tracking-tight",
	lg: "text-2xl leading-8 tracking-tight",
	xl: "text-[32px] leading-10 tracking-tight",
	"2xl": "text-4xl leading-10 tracking-tight sm:text-[44px] sm:leading-12"
};
var BY_LEVEL = [
	"xl",
	"lg",
	"md",
	"sm",
	"sm",
	"sm"
];
/** A heading: what it is (`level`) and how large it is (`size`) are two things. */
function GlassHeading({ level = 2, size = BY_LEVEL[level - 1], className = "", ...rest }) {
	const Tag = `h${level}`;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Tag, {
		className: `font-semibold text-balance wrap-anywhere ${HEADING[size]} ${className}`,
		...rest
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 221,
		columnNumber: 10
	}, this);
}
var TEXT = {
	sm: "text-[13px] leading-5",
	md: "text-[15px] leading-6",
	lg: "text-[17px] leading-7"
};
function GlassText({ children, size = "md", tone = "neutral", truncate = false, lines, asChild = false, className = "", style, ...rest }) {
	const ink = tone === "quiet" ? "text-current/70" : tone === "neutral" ? "" : TONE[tone].text;
	const look = `${TEXT[size]} ${ink} ${truncate ? "min-w-0 truncate" : `text-pretty wrap-anywhere ${lines ? "line-clamp-(--lines)" : ""}`} ${className}`;
	const props = {
		...rest,
		style: lines && !truncate ? {
			"--lines": lines,
			...style
		} : style
	};
	if (asChild) return dress(children, look, props);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", {
		className: look,
		...props,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 232,
		columnNumber: 5
	}, this);
}
/** Someone else's words, with the line at their side that a quote has in the prose. */
function GlassBlockquote({ children, by, cite, className = "", ...rest }) {
	const look = `glass-quote text-pretty ${className}`;
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(ProseStyles, {}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 243,
		columnNumber: 7
	}, this), !by ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("blockquote", {
		cite,
		className: look,
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 245,
		columnNumber: 9
	}, this) : /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("figure", {
		className: look,
		...rest,
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("blockquote", {
			cite,
			className: "border-0 p-0",
			children
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 250,
			columnNumber: 11
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("figcaption", {
			className: "mt-1.5 text-[0.875em] leading-normal opacity-70",
			children: by
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 253,
			columnNumber: 11
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 249,
		columnNumber: 9
	}, this)] }, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 242,
		columnNumber: 5
	}, this);
}
/** The pens, light enough for the text to read through them. */
var PEN = {
	yellow: "[--pen:#ffd60a99] dark:[--pen:#ffd60a4d] [[data-glass-tone=light]_&]:[--pen:#ffd60a99] [[data-glass-tone=dark]_&]:[--pen:#ffd60a4d]",
	neutral: "[--pen:color-mix(in_srgb,currentColor_14%,transparent)]",
	blue: "[--pen:#0088ff33] dark:[--pen:#0091ff59] [[data-glass-tone=light]_&]:[--pen:#0088ff33] [[data-glass-tone=dark]_&]:[--pen:#0091ff59]",
	green: "[--pen:#34c75947] dark:[--pen:#30d15852] [[data-glass-tone=light]_&]:[--pen:#34c75947] [[data-glass-tone=dark]_&]:[--pen:#30d15852]",
	orange: "[--pen:#ff8d284d] dark:[--pen:#ff923059] [[data-glass-tone=light]_&]:[--pen:#ff8d284d] [[data-glass-tone=dark]_&]:[--pen:#ff923059]",
	red: "[--pen:#ff383c33] dark:[--pen:#ff424559] [[data-glass-tone=light]_&]:[--pen:#ff383c33] [[data-glass-tone=dark]_&]:[--pen:#ff424559]"
};
/** How long the pen takes (ms): so much, and more for every letter, up to the last. */
var STROKE = {
	least: 350,
	letter: 14,
	most: 1200
};
/** Words gone over with a highlighter: one stroke, from line to line, when they come into view. */
function GlassMark({ children, tone = "yellow", className = "", ...rest }) {
	const mark = (0, import_react.useRef)(null);
	const [seen, setSeen] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const el = mark.current;
		if (!el) return;
		const view = new IntersectionObserver((entries) => {
			if (!entries.some((entry) => entry.isIntersecting && (entry.intersectionRatio >= .6 || entry.intersectionRect.height >= 72))) return;
			el.style.transitionDuration = `${Math.min(STROKE.most, STROKE.least + (el.textContent?.length ?? 0) * STROKE.letter)}ms`;
			setSeen(true);
			view.disconnect();
		}, { threshold: [
			.05,
			.1,
			.2,
			.4,
			.6
		] });
		view.observe(el);
		return () => view.disconnect();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("mark", {
		ref: mark,
		"data-seen": seen ? "" : void 0,
		className: `-mx-[0.1em] rounded-[0.2em] bg-transparent bg-[linear-gradient(var(--pen),var(--pen))] bg-[length:0%_82%] bg-[position:0_70%] bg-no-repeat px-[0.1em] text-inherit transition-[background-size] ease-[cubic-bezier(0.2,0.8,0.2,1)] data-seen:bg-[length:100%_82%] motion-reduce:transition-none rtl:bg-[position:100%_70%] noscript:bg-[length:100%_82%] forced-colors:bg-[Mark]! ${PEN[tone]} ${className}`,
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 294,
		columnNumber: 5
	}, this);
}
/** A link in a text. The line it has at rest says what it is; the one that is drawn over it, that it is this one. */
function GlassLink({ children, tone = "blue", asChild = false, className = "", ...rest }) {
	const look = `rounded-[2px] no-underline active:opacity-70 ${tone === "blue" ? `${TONE.blue.text} group-data-[glass-tone=dark]/glass:text-blue-400 group-data-[glass-tone=light]/glass:text-blue-700` : "text-inherit"} bg-[linear-gradient(currentColor,currentColor),linear-gradient(color-mix(in_srgb,currentColor_35%,transparent),color-mix(in_srgb,currentColor_35%,transparent))] bg-origin-content bg-[length:0%_max(1px,0.07em),100%_max(1px,0.07em)] bg-[position:100%_calc(100%-0.06em),0_calc(100%-0.06em)] bg-no-repeat py-1 transition-[background-size] duration-[250ms] ease-[cubic-bezier(0.2,0.8,0.2,1)] hover:bg-[length:100%_max(1px,0.07em),100%_max(1px,0.07em)] hover:bg-[position:0_calc(100%-0.06em),0_calc(100%-0.06em)] focus-visible:bg-[length:100%_max(1px,0.07em),100%_max(1px,0.07em)] focus-visible:bg-[position:0_calc(100%-0.06em),0_calc(100%-0.06em)] motion-reduce:transition-none rtl:bg-[position:0_calc(100%-0.06em),0_calc(100%-0.06em)] rtl:hover:bg-[position:100%_calc(100%-0.06em),0_calc(100%-0.06em)] rtl:focus-visible:bg-[position:100%_calc(100%-0.06em),0_calc(100%-0.06em)] ${FOCUS} ${className}`;
	if (asChild) return dress(children, look, rest);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("a", {
		className: look,
		...rest,
		children
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 317,
		columnNumber: 5
	}, this);
}
//#endregion
export { GlassProse as a, ProseStyles as c, GlassMark as i, GlassHeading as n, GlassText as o, GlassLink as r, PROSE as s, GlassBlockquote as t };
