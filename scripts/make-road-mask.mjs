// 자동차가 보이는 영역(길 모양)을 만듭니다. 프로젝트 폴더에서 실행: node make-mask.mjs <확인용 그림 경로>
import sharp from 'sharp';
import fs from 'node:fs';
const W = 1200, H = 514;
const { data } = await sharp('design/town-board/day.png').resize(W, H, { fit: 'cover' }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const consts = fs.readFileSync('src/consts.ts', 'utf8');
const routes = [...consts.matchAll(/points: (\[\[.*?\]\])/g)].map((m) => JSON.parse(m[1]).map(([x, y]) => [(x / 100) * W, (y / 100) * H]));
const R = 15; // 길 중심선에서 길 가장자리까지의 거리(픽셀)
const distToRoutes = (x, y) => {
	let best = Infinity;
	for (const pts of routes) for (let i = 0; i < pts.length - 1; i++) {
		const [ax, ay] = pts[i], [bx, by] = pts[i + 1];
		const dx = bx - ax, dy = by - ay;
		const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
		best = Math.min(best, Math.hypot(x - ax - dx * t, y - ay - dy * t));
	}
	return best;
};
let m = new Uint8Array(W * H);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
	const dist = distToRoutes(x, y);
	if (dist > R) continue;
	const i = (y * W + x) * 3;
	const r = data[i], g = data[i + 1], b = data[i + 2];
	const max = Math.max(r, g, b), min = Math.min(r, g, b);
	const asphalt = max - min < 30 && r > 70 && r < 170; // 그늘진 길 포함
	// 차선은 중심선 근처의 밝은 점, 횡단보도는 아주 밝은 흰색만 길로 봅니다(지붕과 인도는 제외).
	const marking = (dist < 7 && r > 190 && g > 175) || (r > 228 && g > 218 && b > 200);
	m[y * W + x] = asphalt || marking ? 1 : 0;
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
m = morph(morph(m, 2, true), 2, false); // 작은 구멍 메우기
m = morph(morph(m, 2, false), 2, true); // 작은 점 지우기
const up = Math.round(H * 0.036); // 차 지붕이 잘리지 않게 위쪽으로 넓힘
const out = Buffer.alloc(W * H * 4);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
	let v = 0;
	for (let d = 0; d <= up; d++) if (y + d < H && m[(y + d) * W + x]) { v = 1; break; }
	const i = (y * W + x) * 4;
	out[i] = out[i + 1] = out[i + 2] = 255; out[i + 3] = v ? 255 : 0;
}
await sharp(out, { raw: { width: W, height: H, channels: 4 } }).png({ compressionLevel: 9 }).toFile('public/images/road-mask.png');
const tint = Buffer.from(out); for (let i = 0; i < W * H; i++) { tint[i * 4] = 0; tint[i * 4 + 1] = 229; tint[i * 4 + 3] = out[i * 4 + 3] ? 150 : 0; }
await sharp('design/town-board/day.png').resize(W, H, { fit: 'cover' }).composite([{ input: await sharp(tint, { raw: { width: W, height: H, channels: 4 } }).png().toBuffer() }]).png().toFile(process.argv[2]);
