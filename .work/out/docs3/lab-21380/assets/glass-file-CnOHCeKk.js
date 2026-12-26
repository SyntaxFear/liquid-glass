import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { G as TONE } from "./glass-parts-DyUxHPok.js";
//#region src/components/liquid-glass/glass-file.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/components/liquid-glass/glass-file.tsx";
var KIND_OF = new Map(Object.entries({
	image: "jpg jpeg png gif webp avif heic heif svg bmp tif tiff ico",
	video: "mp4 mov webm m4v mkv avi",
	audio: "mp3 wav m4a aac flac ogg oga opus aiff",
	pdf: "pdf",
	text: "txt md rtf doc docx odt pages epub",
	sheet: "csv tsv xls xlsx ods numbers",
	slides: "ppt pptx odp key",
	code: "js jsx ts tsx json html css xml yml yaml py rb go rs java kt swift c h cpp sh sql php",
	archive: "zip rar 7z tar gz tgz bz2 xz dmg iso"
}).flatMap(([kind, endings]) => endings.split(" ").map((ending) => [ending, kind])));
/** For a name with no ending, or one that says nothing. (The first that matches.) */
var TYPES = [
	[/^image\//, "image"],
	[/^video\//, "video"],
	[/^audio\//, "audio"],
	[/pdf$/, "pdf"],
	[/sheet|excel|csv/, "sheet"],
	[/presentation|powerpoint/, "slides"],
	[/zip|compressed|tar$/, "archive"],
	[/json|javascript|html|css|xml$/, "code"],
	[/^text\/|word|document/, "text"]
];
/** The ending of a name, without its dot and in small letters: `pdf`. Empty where there is none. */
var fileEnding = (name) => /[^.]\.([^.\s]{1,8})$/.exec(name)?.[1].toLowerCase() ?? "";
/** What kind of file it is. The ending decides before the type: a browser takes `.ts` for a film, and Windows a `.csv` for Excel's. */
function fileKind({ name, type = "" }) {
	return KIND_OF.get(fileEnding(name)) ?? TYPES.find(([test]) => test.test(type))?.[1] ?? "other";
}
/** The letters as they are seen: an accent stays on its letter. */
var lettersOf = (name) => name.match(/\P{M}\p{M}*(?:\u200d\P{M}\p{M}*)*/gu) ?? [];
/** How many of the last letters always show: the ending and four before it, where numbers and versions stand. */
var tailOf = (name) => {
	const ending = fileEnding(name);
	return ending ? ending.length + 5 : 4;
};
/** The name in `most` letters at most, cut in the middle, for a sentence or a label: `IMG_2041, the old…rbour.jpeg`. */
function cutFileName(name, most = 32) {
	const letters = lettersOf(name);
	if (letters.length <= most) return name;
	const tail = Math.min(tailOf(name), most - 2);
	return `${letters.slice(0, most - 1 - tail).join("")}…${letters.slice(-tail).join("")}`;
}
/** A name on one line that is cut in its middle where there is no room for it, so its ending is always there. */
function GlassFileName({ name, className = "", ...rest }) {
	const letters = lettersOf(name);
	const at = Math.max(0, letters.length - tailOf(name));
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		dir: "auto",
		title: name,
		className: `relative flex w-fit max-w-full min-w-0 ${className}`,
		...rest,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				className: "sr-only",
				children: name
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 81,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: "overflow-hidden text-ellipsis whitespace-pre",
				children: letters.slice(0, at).join("")
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 82,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
				"aria-hidden": true,
				className: "shrink-0 whitespace-pre",
				children: letters.slice(at).join("")
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 85,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 80,
		columnNumber: 5
	}, this);
}
var PAGE = "M13.5 3.5H7.5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-10zv3a2 2 0 0 0 2 2h3";
var MARKS = {
	image: {
		path: "M6 4.5h12A2.5 2.5 0 0 1 20.5 7v10a2.5 2.5 0 0 1-2.5 2.5H6A2.5 2.5 0 0 1 3.5 17V7A2.5 2.5 0 0 1 6 4.5M3.5 16.5l4.2-4.2a1.5 1.5 0 0 1 2.1 0l4.7 4.7m-1.5-1.5 1.7-1.7a1.5 1.5 0 0 1 2.1 0l3.7 3.7M15.5 9h.01",
		tone: "blue"
	},
	video: {
		path: "M6 5h12a2.5 2.5 0 0 1 2.5 2.5v9A2.5 2.5 0 0 1 18 19H6a2.5 2.5 0 0 1-2.5-2.5v-9A2.5 2.5 0 0 1 6 5m4.2 4.2v5.6l4.6-2.8z",
		tone: "neutral"
	},
	audio: {
		path: "M9 17V6.8a1 1 0 0 1 .8-1l8-1.6a1 1 0 0 1 1.2 1V15M9 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0m10-2a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0",
		tone: "neutral"
	},
	pdf: {
		path: `${PAGE}M9 13h6M9 16.5h3.5`,
		tone: "red"
	},
	text: {
		path: `${PAGE}M9 13h6M9 16.5h3.5`,
		tone: "blue"
	},
	sheet: {
		path: `${PAGE}M9 12.5h6v4.5H9zM12 12.5V17`,
		tone: "green"
	},
	slides: {
		path: `${PAGE}M9 17v-2.5m3 2.5v-4.5m3 4.5v-3.5`,
		tone: "orange"
	},
	code: {
		path: `${PAGE}M10.6 12.2l-1.9 2.2 1.9 2.2m2.8-4.4 1.9 2.2-1.9 2.2`,
		tone: "neutral"
	},
	archive: {
		path: "M4 9h16v8.5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zl1.7-3.4a2 2 0 0 1 1.8-1.1h9a2 2 0 0 1 1.8 1.1L20 9m-10 3.5h4",
		tone: "neutral"
	},
	other: {
		path: PAGE,
		tone: "neutral"
	}
};
/** An address for what a File holds, for as long as it is shown. Nothing on the server, and nothing for what is not a File. */
function useFileUrl(file) {
	const [url, setUrl] = (0, import_react.useState)();
	(0, import_react.useEffect)(() => {
		if (!(file instanceof Blob)) return;
		const next = URL.createObjectURL(file);
		setUrl(next);
		return () => {
			URL.revokeObjectURL(next);
			setUrl(void 0);
		};
	}, [file]);
	return url;
}
/** A small square for a file: the picture that it is, or the mark of its kind in the kind's colour. The name beside it says what it is, so a screen reader is not told. */
function GlassFileThumb({ file, src, className = "", ...rest }) {
	const kind = fileKind(file);
	const own = useFileUrl(src === void 0 && kind === "image" ? file : void 0);
	const url = src ?? own;
	const [shown, setShown] = (0, import_react.useState)();
	const { path, tone } = MARKS[kind];
	const has = (what) => new RegExp(`(^|\\s)!?(${what})-`).test(className);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", {
		"aria-hidden": true,
		className: `relative grid shrink-0 place-items-center overflow-hidden ${has("size|w") ? "" : "size-10"} ${has("rounded") ? "" : "rounded-[10px]"} ${TONE[tone].wash} ${TONE[tone].text} ${className}`,
		...rest,
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("svg", {
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.6",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				className: `size-1/2 transition-opacity duration-150 ${url && shown === url ? "opacity-0" : ""}`,
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("path", { d: path }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 148,
					columnNumber: 9
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 147,
				columnNumber: 7
			}, this),
			url && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("img", {
				ref: (img) => void (img?.complete && img.naturalWidth && setShown(url)),
				src: url,
				alt: "",
				decoding: "async",
				draggable: false,
				onLoad: () => setShown(url),
				className: `absolute inset-0 size-full object-cover transition-opacity duration-150 ${shown === url ? "" : "opacity-0"}`
			}, url, false, {
				fileName: _jsxFileName,
				lineNumber: 151,
				columnNumber: 9
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("span", { className: "absolute inset-0 rounded-[inherit] inset-ring inset-ring-black/8 dark:inset-ring-white/12" }, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 163,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 142,
		columnNumber: 5
	}, this);
}
//#endregion
export { fileKind as a, fileEnding as i, GlassFileThumb as n, useFileUrl as o, cutFileName as r, GlassFileName as t };
