import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as HugeiconsIcon } from "./HugeiconsIcon-CTX3EEf-.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
import { n as GlassMessageAction, t as GlassMessage } from "./glass-message-BI6AT6g6.js";
import { t as GlassCopyButton } from "./glass-copy-button-BTKpyTWR.js";
//#region ../../../node_modules/.pnpm/@hugeicons+core-free-icons@4.4.0/node_modules/@hugeicons/core-free-icons/dist/esm/ArrowTurnBackwardIcon.js
var ArrowTurnBackwardIcon = [["path", {
	d: "M11 6H15.5C17.9853 6 20 8.01472 20 10.5C20 12.9853 17.9853 15 15.5 15H4",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	strokeWidth: "1.5",
	key: "0"
}], ["path", {
	d: "M6.99998 12C6.99998 12 4.00001 14.2095 4 15C3.99999 15.7906 7 18 7 18",
	stroke: "currentColor",
	strokeLinecap: "round",
	strokeLinejoin: "round",
	strokeWidth: "1.5",
	key: "1"
}]];
//#endregion
//#region src/docs/demos/glass-message-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-message-basic.tsx";
var trip = [
	{
		id: 1,
		name: "Nino Beridze",
		time: "9:41",
		text: "The minibus leaves at seven, from platform 3."
	},
	{
		id: 2,
		name: "Nino Beridze",
		time: "9:41",
		text: "By the bakery"
	},
	{
		id: 3,
		from: "me",
		time: "9:43",
		text: "I have the tickets."
	},
	{
		id: 4,
		from: "me",
		time: "9:43",
		text: "And coffee for all of us"
	},
	{
		id: 5,
		name: "Kwame Mensah",
		time: "9:44",
		text: "Then I bring the bread."
	}
];
var answers = {
	2: [{
		emoji: "🥐",
		count: 2,
		label: "Kwame and Mei"
	}],
	4: [{
		emoji: "❤️",
		label: "Nino"
	}]
};
function Demo() {
	const [reactions, setReactions] = (0, import_react.useState)(answers);
	const react = (id, emoji) => setReactions((all) => {
		const those = all[id] ?? [];
		const one = those.find((other) => other.emoji === emoji);
		const count = (one?.count ?? (one ? 1 : 0)) + (one?.mine ? -1 : 1);
		const next = {
			...one,
			emoji,
			count,
			mine: !one?.mine
		};
		return {
			...all,
			[id]: (one ? those.map((other) => other === one ? next : other) : [...those, next]).filter((other) => other.count !== 0)
		};
	});
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "w-full max-w-md",
		children: [trip.map(({ id, text, ...message }) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessage, {
			...message,
			avatar: "name" in message && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
				name: message.name,
				"aria-hidden": true
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 38,
				columnNumber: 40
			}, this),
			status: id === 4 ? "read" : void 0,
			reactions: reactions[id],
			onReact: (emoji) => react(id, emoji),
			actions: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_jsx_dev_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessageAction, {
				asChild: true,
				label: "Copy",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassCopyButton, {
					variant: "soft",
					size: "sm",
					iconOnly: true,
					value: text
				}, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 45,
					columnNumber: 17
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 44,
				columnNumber: 15
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessageAction, {
				label: "Reply",
				children: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(HugeiconsIcon, { icon: ArrowTurnBackwardIcon }, void 0, false, {
					fileName: _jsxFileName,
					lineNumber: 48,
					columnNumber: 17
				}, this)
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 47,
				columnNumber: 15
			}, this)] }, void 0, true, {
				fileName: _jsxFileName,
				lineNumber: 43,
				columnNumber: 13
			}, this),
			children: text
		}, id, false, {
			fileName: _jsxFileName,
			lineNumber: 35,
			columnNumber: 9
		}, this)), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessage, {
			streaming: true,
			joined: false,
			name: "Mei Chen",
			avatar: /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
				name: "Mei Chen",
				"aria-hidden": true
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 56,
				columnNumber: 70
			}, this)
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 56,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 33,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
