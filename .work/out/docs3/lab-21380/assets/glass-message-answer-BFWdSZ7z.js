import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { i as GlassButton } from "./glass-button-CZIWlU7M.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { n as GlassMessageAction, t as GlassMessage } from "./glass-message-BI6AT6g6.js";
import { t as GlassCopyButton } from "./glass-copy-button-BTKpyTWR.js";
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/ThumbsDownIcon.js
var ThumbsDownIcon = [["path", {
	d: "M22 11.5V5.5C22 5.03535 22 4.80302 21.9616 4.60982C21.8038 3.81644 21.1836 3.19624 20.3902 3.03843C20.197 3 19.9647 3 19.5 3C19.0353 3 18.803 3 18.6098 3.03843C17.8164 3.19624 17.1962 3.81644 17.0384 4.60982C17 4.80302 17 5.03535 17 5.5V11.5C17 11.9647 17 12.197 17.0384 12.3902C17.1962 13.1836 17.8164 13.8038 18.6098 13.9616C18.803 14 19.0353 14 19.5 14C19.9647 14 20.197 14 20.3902 13.9616C21.1836 13.8038 21.8038 13.1836 21.9616 12.3902C22 12.197 22 11.9647 22 11.5Z",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	strokeWidth: "1.5",
	key: "0"
}], ["path", {
	d: "M10 14H4.48926C3.11448 14 2 12.8855 2 11.5107C2 10.5085 2.13969 9.51109 2.41503 8.54738L3.0675 6.26375C3.61946 4.3319 5.38519 3 7.39436 3H10.5C13.3 3 16.1667 4.16667 17 5V12C17 13 15.7678 14.7322 14 16.5C12.6151 17.8849 12.2691 19.11 12.1319 20.0092C12.0442 20.584 11.5815 21 11 21C10 21 8.5 20 8.5 18C8.5 16 9.5 15 10 14Z",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	strokeWidth: "1.5",
	key: "1"
}]];
//#endregion
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/ThumbsUpIcon.js
var ThumbsUpIcon = [["path", {
	d: "M2 12.5V18.5C2 18.9647 2 19.197 2.03843 19.3902C2.19624 20.1836 2.81644 20.8038 3.60982 20.9616C3.80302 21 4.03534 21 4.5 21C4.96466 21 5.19698 21 5.39018 20.9616C6.18356 20.8038 6.80376 20.1836 6.96157 19.3902C7 19.197 7 18.9647 7 18.5V12.5C7 12.0353 7 11.803 6.96157 11.6098C6.80376 10.8164 6.18356 10.1962 5.39018 10.0384C5.19698 10 4.96466 10 4.5 10C4.03534 10 3.80302 10 3.60982 10.0384C2.81644 10.1962 2.19624 10.8164 2.03843 11.6098C2 11.803 2 12.0353 2 12.5Z",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	strokeWidth: "1.5",
	key: "0"
}], ["path", {
	d: "M14 10H19.5107C20.8855 10 22 11.1145 22 12.4893C22 13.4915 21.8603 14.4889 21.585 15.4526L20.9325 17.7362C20.3805 19.6681 18.6148 21 16.6056 21H13.5C10.7 21 7.83333 19.8333 7 19V12C7 11 8.23223 9.26777 10 7.5C11.3849 6.1151 11.7309 4.89002 11.8681 3.99079C11.9558 3.41598 12.4185 3 13 3C14 3 15.5 4 15.5 6C15.5 8 14.5 9 14 10Z",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	strokeWidth: "1.5",
	key: "1"
}]];
//#endregion
//#region src/docs/demos/glass-message-answer.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-message-answer.tsx";
var answer = `## Two days in Kakheti

Stay in Sighnaghi and leave the car there. The wall is best before nine, when the buses have not come yet.

- Saturday: the wall, then lunch at the market in Bodbe
- Sunday: Gremi, and the cellar at Napareuli

Book the cellar today. It takes twelve people, and it was full on both of the last weekends.`;
/** A few lines of Markdown, set as they come. (Yours is a library: react-markdown, marked…) */
function Markdown({ children }) {
	return children.split("\n\n").map((block, i) => block.startsWith("## ") ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("h2", { children: block.slice(3) }, i, false, {
		fileName: _jsxFileName,
		lineNumber: 22,
		columnNumber: 7
	}, this) : block.startsWith("-") ? /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("ul", { children: block.split("\n").map((line) => line.replace(/^- ?/, "")).map((line, n) => line && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("li", { children: line }, n, false, {
		fileName: _jsxFileName,
		lineNumber: 28,
		columnNumber: 37
	}, this)) }, i, false, {
		fileName: _jsxFileName,
		lineNumber: 24,
		columnNumber: 7
	}, this) : block && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("p", { children: block }, i, false, {
		fileName: _jsxFileName,
		lineNumber: 31,
		columnNumber: 16
	}, this));
}
function Demo() {
	const [length, setLength] = (0, import_react.useState)(0);
	const [turn, setTurn] = (0, import_react.useState)(0);
	(0, import_react.useEffect)(() => {
		let at = 0;
		let timer = setTimeout(function write() {
			at = Math.min(answer.length, at + 3 + Math.round(Math.random() * 9));
			setLength(at);
			if (at < answer.length) timer = setTimeout(write, 30 + Math.random() * 50);
		}, 1200);
		return () => clearTimeout(timer);
	}, [turn]);
	const again = () => {
		setLength(0);
		setTurn((before) => before + 1);
	};
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex min-h-[31rem] w-full max-w-lg flex-col",
		children: [
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessage, {
				from: "me",
				children: "Two days in Kakheti, with a car. What would you do?"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 57,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessage, {
				variant: "plain",
				streaming: length < answer.length,
				actions: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessageAction, {
						asChild: true,
						label: "Copy",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCopyButton, {
							variant: "soft",
							size: "sm",
							iconOnly: true,
							value: answer
						}, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 64,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 63,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessageAction, {
						label: "Good answer",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: ThumbsUpIcon }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 67,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 66,
						columnNumber: 13
					}, this),
					/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessageAction, {
						label: "Bad answer",
						children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: ThumbsDownIcon }, void 0, false, {
							fileName: _jsxFileName,
							lineNumber: 70,
							columnNumber: 15
						}, this)
					}, void 0, false, {
						fileName: _jsxFileName,
						lineNumber: 69,
						columnNumber: 13
					}, this)
				] }, void 0, true, {
					fileName: _jsxFileName,
					lineNumber: 62,
					columnNumber: 11
				}, this),
				children: length > 0 && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(Markdown, { children: answer.slice(0, length) }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 75,
					columnNumber: 24
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 58,
				columnNumber: 7
			}, this),
			/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassButton, {
				size: "sm",
				className: "mt-auto self-center",
				onClick: again,
				children: "Ask again"
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 77,
				columnNumber: 7
			}, this)
		]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 56,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
