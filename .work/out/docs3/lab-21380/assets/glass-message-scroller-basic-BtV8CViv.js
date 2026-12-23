import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { r as createInputController } from "./text-control-BBSaZtON.js";
import { n as GlassMarker } from "./glass-marker-DSKW7aV5.js";
import { i as GlassAvatar } from "./glass-avatar-14wlvkel.js";
import { t as GlassMessage } from "./glass-message-BI6AT6g6.js";
import { t as GlassTextarea } from "./glass-textarea-CYFx3dBa.js";
import { t as GlassMessageScroller } from "./glass-message-scroller-KuVloD4V.js";
//#region src/docs/demos/glass-message-scroller-basic.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-message-scroller-basic.tsx";
var nino = "Nino Beridze";
var kwame = "Kwame Mensah";
var all = [
	{
		day: "Monday",
		said: [
			[
				"8:02",
				"Who is in for Svaneti, from Friday to Sunday?",
				nino
			],
			[
				"8:10",
				"Me, if I can leave work at noon.",
				kwame
			],
			["8:31", "In. I have a tent for three."],
			[
				"8:33",
				"No tent. My aunt has a house in Mestia",
				nino
			],
			[
				"8:33",
				"With a stove",
				nino
			],
			["8:40", "Then I bring wood, not a tent."]
		]
	},
	{
		day: "Tuesday",
		said: [
			[
				"12:15",
				"The pass is open. I called the ranger.",
				kwame
			],
			[
				"12:16",
				"Snow above 2,700 m, so boots.",
				kwame
			],
			["12:40", "Boots it is."],
			[
				"19:05",
				"There are four seats in the minibus on Friday. Shall I take them?",
				nino
			],
			["19:06", "Yes, please."],
			[
				"19:20",
				"Take them",
				kwame
			]
		]
	},
	{
		day: "Today",
		said: [
			[
				"9:41",
				"We have the seats. It leaves at seven, from platform 3.",
				nino
			],
			[
				"9:41",
				"By the bakery",
				nino
			],
			["9:43", "I will be there at half past six."],
			[
				"9:44",
				"Then I bring the bread.",
				kwame
			]
		]
	}
].flatMap(({ day, said }) => said.map(([time, text, name]) => ({
	day,
	time,
	text,
	name
}))).map((one, id) => ({
	...one,
	id
}));
var answers = [
	"Did anybody ask about the dog?",
	"She can come. My aunt likes dogs.",
	"Has everybody got a torch?",
	"I have two."
];
function Demo() {
	const [field] = (0, import_react.useState)(createInputController);
	const [from, setFrom] = (0, import_react.useState)(9);
	const [more, setMore] = (0, import_react.useState)([]);
	const [typing, setTyping] = (0, import_react.useState)(false);
	const messages = [...all.slice(from), ...more];
	const timers = (0, import_react.useRef)([]);
	(0, import_react.useEffect)(() => () => timers.current.forEach(clearTimeout), []);
	const say = (text, name) => setMore((before) => [...before, {
		id: all.length + before.length,
		day: "Today",
		time: "9:45",
		text,
		name
	}]);
	const send = (text) => {
		if (!text.trim()) return;
		say(text.trim());
		field.clear();
		const answer = answers[timers.current.length % 8 >> 1];
		timers.current.push(window.setTimeout(setTyping, 700, true), window.setTimeout(() => {
			setTyping(false);
			say(answer, nino);
		}, 2400));
	};
	const load = () => new Promise((done) => setTimeout(() => (setFrom((before) => Math.max(0, before - 5)), done()), 700));
	const avatar = (name) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassAvatar, {
		name,
		"aria-hidden": true
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 47,
		columnNumber: 36
	}, this);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)("div", {
		className: "flex w-full max-w-md flex-col gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessageScroller, {
			"aria-label": "Trip to Svaneti",
			onReachStart: from ? load : void 0,
			className: "h-96 sm:h-91 rounded-[20px] border border-black/10 bg-neutral-100 dark:border-white/12 dark:bg-[#1c1d20]",
			children: [messages.map(({ id, day, ...message }, i) => /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(import_react.Fragment, { children: [day !== messages[i - 1]?.day && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMarker, {
				sticky: true,
				children: day
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 54,
				columnNumber: 46
			}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessage, {
				from: message.name ? "them" : "me",
				name: message.name,
				time: message.time,
				avatar: message.name && avatar(message.name),
				children: message.text
			}, void 0, false, {
				fileName: _jsxFileName,
				lineNumber: 55,
				columnNumber: 13
			}, this)] }, id, true, {
				fileName: _jsxFileName,
				lineNumber: 53,
				columnNumber: 11
			}, this)), typing && /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassMessage, {
				streaming: true,
				name: nino,
				avatar: avatar(nino)
			}, "typing", false, {
				fileName: _jsxFileName,
				lineNumber: 60,
				columnNumber: 20
			}, this)]
		}, void 0, true, {
			fileName: _jsxFileName,
			lineNumber: 51,
			columnNumber: 7
		}, this), /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassTextarea, {
			controller: field,
			rows: 1,
			maxRows: 4,
			submitShortcut: "enter",
			onSubmit: send,
			"aria-label": "Message",
			placeholder: "Message",
			className: "w-full"
		}, void 0, false, {
			fileName: _jsxFileName,
			lineNumber: 62,
			columnNumber: 7
		}, this)]
	}, void 0, true, {
		fileName: _jsxFileName,
		lineNumber: 49,
		columnNumber: 5
	}, this);
}
//#endregion
export { Demo as default };
