// analyze_hub.mjs — 자산 인벤토리 + 모달 WebP 변환 + s4-hanok 핫스팟 블롭 검출
import { createRequire } from "node:module";
import { readdirSync, statSync, writeFileSync } from "node:fs";
const require = createRequire("C:/Users/zhozi/AppData/Local/hermes/skills/nano-banana-parallax/scripts/x.js");
const sharp = require("sharp");

const L = "F:/work/homepage/assets/layers";
const M = "F:/work/homepage/assets/modal";

// 1) 인벤토리
for (const d of [L, M]) {
  for (const f of readdirSync(d).sort()) {
    if (/\.(webp|json)$/.test(f)) console.log(`${Math.round(statSync(d + "/" + f).size / 1024)}KB ${f}`);
  }
}

// 2) 모달 PNG -> WebP 1600x900 q78
for (const f of readdirSync(M).sort()) {
  if (!f.endsWith("-2k.png")) continue;
  const out = `${M}/${f.replace("-2k.png", ".webp")}`;
  await sharp(`${M}/${f}`).resize(1600, 900, { fit: "cover" }).webp({ quality: 78 }).toFile(out);
  console.log("modal->", out.split("/").pop(), Math.round(statSync(out).size / 1024) + "KB");
}

// 3) 허브 핫스팟: s4-hanok 따뜻한 실내조명 블롭 (1600x900 그리드)
const GW = 96, GH = 54;
const { data, info } = await sharp(`${L}/s4-hanok-3840.webp`)
  .resize(GW, GH, { fit: "fill" }).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
const warm = (x, y) => {
  const i = (y * GW + x) * 4, r = data[i], g = data[i + 1], b = data[i + 2], a = data[i + 3];
  return a > 110 && r > 170 && g > 100 && g < 225 && b < 190 && r - b > 55;
};
const seen = new Uint8Array(GW * GH);
const comps = [];
for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) {
  if (!warm(x, y) || seen[y * GW + x]) continue;
  const stack = [[x, y]], cells = [];
  seen[y * GW + x] = 1;
  while (stack.length) {
    const [cx, cy] = stack.pop();
    cells.push([cx, cy]);
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) {
      const nx = cx + dx, ny = cy + dy;
      if (nx >= 0 && ny >= 0 && nx < GW && ny < GH && !seen[ny * GW + nx] && warm(nx, ny)) {
        seen[ny * GW + nx] = 1; stack.push([nx, ny]);
      }
    }
  }
  if (cells.length >= 6) comps.push(cells);
}
comps.sort((a, b) => b.length - a.length);
console.log("raw warm comps:", comps.map(c => c.length).slice(0, 10).join(","));

const sx = 1600 / GW, sy = 900 / GH;
const boxes = comps.slice(0, 8).map(c => {
  const xs = c.map(p => p[0]), ys = c.map(p => p[1]);
  return {
    x0: Math.round(Math.min(...xs) * sx), y0: Math.round(Math.min(...ys) * sy),
    x1: Math.round((Math.max(...xs) + 1) * sx), y1: Math.round((Math.max(...ys) + 1) * sy),
    w: Math.round((Math.max(...xs) - Math.min(...xs) + 1) * sx),
    h: Math.round((Math.max(...ys) - Math.min(...ys) + 1) * sy),
    area: c.length,
  };
});
console.log(JSON.stringify(boxes, null, 1));
writeFileSync(`${L}/hub_hotspots_raw.json`, JSON.stringify(boxes, null, 1));
console.log("info:", info.width, "x", info.height, "-> grid", GW + "x" + GH);
