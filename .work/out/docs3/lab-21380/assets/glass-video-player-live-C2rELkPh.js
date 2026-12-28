import { a as __toESM, n as require_react, t as require_jsx_dev_runtime } from "./jsx-dev-runtime-6YsP-MN5.js";
import { t as GlassVideoPlayer } from "./glass-video-player-6_2Myh8f.js";
//#region src/docs/demos/glass-video-player-live.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_dev_runtime = require_jsx_dev_runtime();
var _jsxFileName = "/home/user/liquid-glass/.work/trees/docs3/src/docs/demos/glass-video-player-live.tsx";
/** Where you would have a camera: a street at night, drawn on a canvas 24 times a second. */
function street(ctx, seconds) {
	const box = (colour, x, y, w, h) => {
		ctx.fillStyle = colour;
		ctx.fillRect(x, y, w, h);
	};
	box("#24304f", 0, 0, 640, 360);
	for (const [x, height, lit] of [
		[
			-10,
			210,
			2
		],
		[
			96,
			268,
			5
		],
		[
			214,
			176,
			1
		],
		[
			330,
			244,
			4
		],
		[
			470,
			296,
			3
		],
		[
			586,
			200,
			6
		]
	]) {
		box("#17203a", x, 300 - height, 104, height);
		for (let i = 0; i < 12; i++) box((i * 7 + lit) % 5 < 2 ? "#f7c873" : "#2b3860", x + 14 + i % 3 * 28, 318 - height + Math.floor(i / 3) * 34, 16, 20);
	}
	box("#39466b", 0, 288, 640, 72);
	for (let i = 0; i < 9; i++) box("#8a96b8", i * 80 + 8, 332, 40, 4);
	const tram = seconds * 90 % 1e3 - 300;
	box("#c8402f", tram, 218, 280, 92);
	box("#fdf6ea", tram, 226, 280, 10);
	for (let i = 0; i < 6; i++) box("#ffe9b0", tram + 14 + i * 44, 244, 32, 30);
	for (const x of [40, 220]) box("#101626", tram + x, 306, 24, 10);
}
function Demo() {
	const video = (0, import_react.useRef)(null);
	const [still, setStill] = (0, import_react.useState)("");
	(0, import_react.useEffect)(() => {
		const canvas = document.createElement("canvas");
		canvas.width = 640;
		canvas.height = 360;
		const ctx = canvas.getContext("2d");
		if (!ctx || !video.current) return;
		const draw = () => street(ctx, performance.now() / 1e3);
		draw();
		setStill(canvas.toDataURL("image/webp"));
		const timer = setInterval(draw, 1e3 / 24);
		const stream = canvas.captureStream(24);
		video.current.srcObject = stream;
		return () => {
			clearInterval(timer);
			for (const track of stream.getTracks()) track.stop();
		};
	}, []);
	return /* @__PURE__ */ (0, import_jsx_dev_runtime.jsxDEV)(GlassVideoPlayer, {
		ref: video,
		poster: still,
		label: "The corner of Rustaveli and Agmashenebeli",
		speeds: [],
		className: "max-w-md rounded-[28px]"
	}, void 0, false, {
		fileName: _jsxFileName,
		lineNumber: 47,
		columnNumber: 10
	}, this);
}
//#endregion
export { Demo as default };
