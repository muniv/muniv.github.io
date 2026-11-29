// 자동차가 보이는 영역(길 모양)을 만듭니다. 프로젝트 폴더에서 실행: node scripts/make-road-mask.mjs [확인용 그림 경로]
// 원본 그림(design/town-board/day.png)이 있어야 합니다.
//
// 원리: 길 띠 안에서 아스팔트가 보이는 점에서만 차를 그립니다. 지붕이나 나무가 길을 덮은 곳은
// 아스팔트가 아니므로 차가 그려지지 않아, 차가 그 뒤로 지나가는 것처럼 보입니다.
import sharp from 'sharp';
import fs from 'node:fs';
const W = 2400, H = 1029;
const { data } = await sharp('design/town-board/day.png').resize(W, H, { fit: 'cover' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const consts = fs.readFileSync('src/consts.ts', 'utf8');
const routes = [...consts.matchAll(/points: (\[\[.*?\]\])/g)].map((m) => JSON.parse(m[1]).map(([x, y]) => [(x / 100) * W, (y / 100) * H]));
const REFS = [[143, 129, 124], [130, 120, 120], [135, 121, 116], [138, 125, 119], [127, 120, 119], [112, 104, 104]];
const R = 31; // 길 중심선에서 길 가장자리까지의 거리(픽셀)
const UP = 14; // 길 위쪽 가장자리 너머로 차 지붕이 보이는 높이(픽셀). 그쪽은 차보다 뒤에 있는 곳입니다.
const band = new Uint8Array(W * H);
for (const pts of routes) for (let i = 0; i < pts.length - 1; i++) {
	const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
	const dx = bx - ax, dy = by - ay, len2 = dx * dx + dy * dy;
	const x0 = Math.max(0, Math.floor(Math.min(ax, bx) - R)), x1 = Math.min(W - 1, Math.ceil(Math.max(ax, bx) + R));
	const y0 = Math.max(0, Math.floor(Math.min(ay, by) - R)), y1 = Math.min(H - 1, Math.ceil(Math.max(ay, by) + R));
	for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
		const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / len2));
		if (Math.hypot(x - ax - dx * t, y - ay - dy * t) <= R) band[y * W + x] = 1;
	}
}
let road = new Uint8Array(W * H);
for (let i = 0; i < W * H; i++) {
	if (!band[i]) continue;
	const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
	const flat = Math.max(r, g, b) - Math.min(r, g, b) < 32;
	const asphalt = flat && REFS.some(([R0, G0, B0]) => Math.abs(r - R0) + Math.abs(g - G0) + Math.abs(b - B0) < 34);
	// 횡단보도 줄무늬와 차선은 지붕이나 인도보다 훨씬 흰색에 가깝습니다. 차는 그 위로 지나가야 합니다.
	const whitePaint = r > 222 && g > 214 && b > 200 && Math.max(r, g, b) - Math.min(r, g, b) < 34;
	road[i] = asphalt || whitePaint ? 1 : 0;
}
// 횡단보도는 줄무늬 색이 그늘과 시간대에 따라 달라 색만으로는 놓치기 쉬워서, 위치를 직접 지정합니다.
// 그 둘레에서는 채도가 낮은 점(아스팔트, 흰 줄무늬)을 모두 길로 봅니다. 초록 나무나 붉은 지붕은 채도가 높아 제외됩니다.
const CROSSWALKS = [[51, 46.6], [75, 36.5], [90.8, 59.6], [47.6, 84.9]];
const CROSSWALK_RADIUS = 0.034 * W;
for (const [cx, cy] of CROSSWALKS.map(([x, y]) => [(x / 100) * W, (y / 100) * H])) {
	for (let y = Math.max(0, Math.floor(cy - CROSSWALK_RADIUS)); y <= Math.min(H - 1, cy + CROSSWALK_RADIUS); y++)
		for (let x = Math.max(0, Math.floor(cx - CROSSWALK_RADIUS)); x <= Math.min(W - 1, cx + CROSSWALK_RADIUS); x++) {
			const i = y * W + x;
			if (!band[i] || Math.hypot(x - cx, y - cy) > CROSSWALK_RADIUS) continue;
			const r = data[i * 3], g = data[i * 3 + 1], b = data[i * 3 + 2];
			if (Math.max(r, g, b) - Math.min(r, g, b) < 46) road[i] = 1;
		}
}

const morph = (src, radius, dilate) => {
	const tmp = new Uint8Array(W * H), out = new Uint8Array(W * H);
	for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
		let v = dilate ? 0 : 1;
		for (let d = -radius; d <= radius; d++) { const s = src[y * W + Math.min(W - 1, Math.max(0, x + d))]; if (dilate ? s : !s) { v = dilate ? 1 : 0; break; } }
		tmp[y * W + x] = v;
	}
	for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
		let v = dilate ? 0 : 1;
		for (let d = -radius; d <= radius; d++) { const s = tmp[Math.min(H - 1, Math.max(0, y + d)) * W + x]; if (dilate ? s : !s) { v = dilate ? 1 : 0; break; } }
		out[y * W + x] = v;
	}
	return out;
};
road = morph(morph(road, 3, false), 3, true); // 흩어진 작은 점 지우기
road = morph(morph(road, 12, true), 12, false); // 차선과 횡단보도 줄무늬처럼 아스팔트에 둘러싸인 틈 메우기
const out = Buffer.alloc(W * H * 4);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
	const i = y * W + x;
	let v = band[i] ? road[i] : 0;
	if (!band[i]) {
		// 길 띠 바로 위쪽: 그 아래 길 가장자리가 보이는 곳이면 차 지붕도 보입니다.
		for (let d = 1; d <= UP && y + d < H; d++) if (band[i + d * W]) { v = road[i + d * W]; break; }
	}
	out[i * 4] = out[i * 4 + 1] = out[i * 4 + 2] = 255;
	out[i * 4 + 3] = v ? 255 : 0;
}
await sharp(out, { raw: { width: W, height: H, channels: 4 } }).resize(1200).png({ compressionLevel: 9 }).toFile('public/images/road-mask.png');
if (process.argv[2]) {
	const tint = Buffer.from(out);
	for (let i = 0; i < W * H; i++) { tint[i * 4] = 0; tint[i * 4 + 1] = 229; tint[i * 4 + 3] = out[i * 4 + 3] ? 140 : 0; }
	await sharp('design/town-board/day.png').resize(W, H, { fit: 'cover' }).composite([{ input: await sharp(tint, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer() }]).png().toFile(process.argv[2]);
}
