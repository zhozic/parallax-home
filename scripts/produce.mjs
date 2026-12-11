// produce.mjs — 사암한의원 에셋 생산 드라이버 (순차 생성, 재개 지원)
// 사용: node produce.mjs   (키: C:/Users/zhozi/.gemini/api.env)
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync, statSync } from "node:fs";

const SK = "C:/Users/zhozi/AppData/Local/hermes/skills/nano-banana-parallax/scripts";
const ENVF = "C:/Users/zhozi/.gemini/api.env";
const WORK = "F:/work/homepage/work";
const LAYERS = "F:/work/homepage/assets/layers";
const MODAL = "F:/work/homepage/assets/modal";
mkdirSync(WORK, { recursive: true });
mkdirSync(LAYERS, { recursive: true });
mkdirSync(MODAL, { recursive: true });

const A = (id, prompt, { size = "4K", bg = "opaque", ref = null, kind = "scene" } = {}) =>
  ({ id, prompt, size, bg, ref, kind });

const assets = [
  A("s1-scene", `Full-frame 16:9 dusk photograph-like gray city alley in a Korean downtown, narrow office buildings with cool pale windows closing in from both sides, blurred office workers far down the alley, keep the upper-center sky between rooftops tall calm and free of detail so a giant display title reads cleanly down to its last line, keep the lower-left wall base and the right-center margin softly understated for separate parallax layers, a single warm traditional wooden gate glow hidden small in the right-center distance, muted steel palette with one warm amber accent.`),
  A("s1-mid", `Matching the exact lighting, color temperature, and atmospheric haze of the reference image: two or three blurred commuter figures with shoulder bags grounded believably off the bottom edge in the lower-left third of the 16:9 frame, slight natural motion blur, keeping their top silhouettes strictly below the lower 35% height so the upper 65% stays completely empty and transparent, realistic contact shadows, no white rim light, isolated on a completely transparent background, RGBA PNG.`, { bg: "transparent", ref: "s1-scene" }),
  A("s1-near", `Matching the exact dusk lighting of the reference image: close-up foreground utility pole with sagging power cables and one streetlamp head anchored strictly along the right outer margin bleeding completely off that edge, cable lines trailing subtly along the very top edge, leaving the remaining 72-78% of the frame completely empty and transparent, crisp natural silhouette, dark ambient shadows, no white rim light, RGBA PNG.`, { bg: "transparent", ref: "s1-scene" }),
  A("s1-gate", `Matching the exact dusk lighting of the reference image: a bold foreground traditional Korean wooden clinic gate with a dark timber signboard and warm hanji-paper light leaking through lattice cracks, anchored off the bottom-right corner of the 16:9 canvas rising cleanly into the lower-right so a giant display title sandwiched behind its upper silhouette remains clearly readable, dark ambient shadows, no white rim light, RGBA PNG.`, { bg: "transparent", ref: "s1-scene" }),
  A("s2-scene", `Full-frame 16:9 close approach view of an old Korean medicine clinic wooden gate with a dark carved signboard, warm golden hanji light glowing through the lattice door cracks, weathered gray alley walls flanking both outer edges, keep the upper-center area calm and softly hazy for clean text overlay, ink-wash watercolor texture blending with photographic dusk mood.`),
  A("s2-door", `Matching the directional light of the reference image: symmetrical foreground traditional Korean wooden lattice doors with hanji-paper panels anchored strictly along the left 25% and right 25% of the 16:9 frame, bleeding cleanly off the outer edges and leaving the center 50% completely empty and transparent, crisp wood and paper edges, warm interior glow faintly visible through lattice, no white rim light, RGBA PNG.`, { bg: "transparent", ref: "s2-scene" }),
  A("s3-scene", `Full-frame 16:9 serene Korean ink-wash landscape of lush summer green mountains, layered ridges covered in dense foliage fading into drifting morning mist bands, no buildings anywhere, keep the upper 55% sky calm and luminous for tall clean typography, subtle rice-paper grain, deep jade and celadon palette.`),
  A("s3-mid", `Matching the exact atmospheric haze and palette of the reference image: a grounded Korean pine cluster with layered flat needle canopies resting believably off the bottom edge in the lower-right quarter of the 16:9 frame, its top silhouette strictly below the lower 40% height so the upper sightline stays completely empty and transparent, realistic scale against the misty ridges, soft contact shadow, no white rim light, RGBA PNG.`, { bg: "transparent", ref: "s3-scene" }),
  A("s3-near", `Matching the exact light direction of the reference image: close-up foreground overhanging Korean pine branch with a few hanging dried gourd leaves anchored strictly along the top-left corner bleeding completely off those edges, leaving the remaining 75% completely empty and transparent, crisp natural silhouette, dark ambient shadows, no white rim light, RGBA PNG.`, { bg: "transparent", ref: "s3-scene" }),
  A("s4-scene", `Full-frame 16:9 background world of layered blue-green misty mountains and drifting cloud bands behind an empty central stage, keep the sky upper area calm and pale for clean headline text, ink-wash watercolor with rice-paper grain, celadon morning atmosphere, no buildings in the center.`),
  A("s4-hanok", `Matching the exact palette, light direction and atmospheric haze of the reference image: a single traditional Korean hanok medicine courtyard seen straight-on with its tiled roof cut open revealing five warmly lit interior spaces: right main-hall consultation room with two seated figures, left ondol treatment room with reclining patient, lower-left yard with clay brazier and herbal decoction pots, lower-right yard with stone well and herb baskets, and a west wing study with wooden bookshelves of old medical texts, grounded off the bottom edge, warm tungsten interior glow against cool daylight, believable human scale, contact shadows, no white rim light, RGBA PNG.`, { bg: "transparent", ref: "s4-scene" }),
  A("s4-near", `Matching the exact lighting of the reference image: close-up foreground pine branch along the upper-right corner and a blurred low courtyard pine stem along the left outer margin, both bleeding completely off those edges, leaving the central 72% completely empty and transparent, shallow depth-of-field softness, dark ambient shadows, no white rim light, RGBA PNG.`, { bg: "transparent", ref: "s4-scene" }),
  A("s5-scene", `Full-frame 16:9 evening view of a quiet mountain hanok courtyard at blue hour, warm paper lanterns strung near a wooden gate at left, deep indigo ink-wash sky kept tall calm and free of detail in the upper half for clean closing text, warm amber window pools, gentle mist, Korean ink-wash watercolor with paper grain.`),
  A("s5-mid", `Matching the exact blue-hour lighting and palette of the reference image: a grounded low wooden courtyard bench with a steaming ceramic tea bowl and an open cloth-wrapped bundle of herbs resting believably off the bottom-center edge of the 16:9 frame, top silhouette strictly below the lower 35% height, realistic scale, soft contact shadow, no white rim light, RGBA PNG.`, { bg: "transparent", ref: "s5-scene" }),
  A("s5-near", `Matching the exact warm lantern lighting of the reference image: close-up foreground one glowing paper lantern and soft bamboo foliage anchored strictly along the right outer margin bleeding completely off that edge, leaving the remaining 75% completely empty and transparent, gentle bokeh softness, dark ambient shadows, no white rim light, RGBA PNG.`, { bg: "transparent", ref: "s5-scene" }),
  A("m-jinmaek", `Warm ink-wash watercolor interior of a hanok consultation room, Korean medicine physician's hands taking a patient's pulse at a small wooden table, soft golden window light, calm jade and amber palette, rice-paper grain.`, { size: "2K", kind: "modal" }),
  A("m-chimgu", `Warm ink-wash watercolor ondol treatment room with a patient reclining on a clean mat, thin acupuncture needles and a soft glowing moxa stick nearby, low warm lighting, quiet jade palette.`, { size: "2K", kind: "modal" }),
  A("m-tangyak", `Ink-wash watercolor herbal decoction scene, clay pots simmering over a charcoal brazier in a hanok yard corner, white steam curling up, dried roots and herbs on a wooden tray, ochre warmth.`, { size: "2K", kind: "modal" }),
  A("m-yangsaeng", `Ink-wash watercolor garden scene, stone well, baskets of fresh seasonal herbs being trimmed, morning light through pines, fresh green palette.`, { size: "2K", kind: "modal" }),
  A("m-uiseo", `Ink-wash watercolor study corner, wooden bookshelves stacked with classical Korean medical texts and cloth-wrapped scrolls, one open book on a desk, warm lantern glow, scholarly quiet.`, { size: "2K", kind: "modal" }),
];

const pipeline = (args) =>
  execFileSync("node", ["--env-file=" + ENVF, "layer_pipeline.mjs", ...args],
    { cwd: SK, timeout: 420000, maxBuffer: 64 * 1024 * 1024, encoding: "utf8" });

const sleep = ms => new Promise(r => setTimeout(r, ms));
const report = [];
const t0 = Date.now();

for (let i = 0; i < assets.length; i++) {
  const a = assets[i];
  const finalOut = a.kind === "modal" ? `${MODAL}/${a.id}-2k.png` : `${LAYERS}/${a.id}-3840.webp`;
  if (existsSync(finalOut)) { console.log(`PROGRESS ${i + 1}/${assets.length} SKIP ${a.id}`); report.push({ id: a.id, status: "skip" }); continue; }
  const raw = `${WORK}/${a.id}_raw.png`;
  console.log(`PROGRESS ${i + 1}/${assets.length} START ${a.id} (${a.size} ${a.bg})`);
  let ok = false;
  for (let attempt = 1; attempt <= 2 && !ok; attempt++) {
    try {
      const g = ["generate", "--background", a.bg, "--size", a.size, "--ratio", "16:9", "--prompt", a.prompt, "--out", raw];
      if (a.ref) g.push("--ref", `${WORK}/${a.ref}_raw.png`);
      console.log(pipeline(g).trim().split("\n").pop());
      if (a.kind === "modal") {
        // 모달은 raw PNG 그대로 사용 (2K)
        const { copyFileSync } = await import("node:fs");
        copyFileSync(raw, finalOut);
      } else if (a.bg === "opaque") {
        console.log(pipeline(["export-base", "--src", raw, "--out", finalOut]).trim().split("\n").pop());
      } else {
        console.log(pipeline(["clean-rgba", "--src", raw, "--bleed", "12,16,14", "--out", finalOut]).trim().split("\n").pop());
        console.log(pipeline(["inspect-alpha", "--src", finalOut]).trim().split("\n").pop());
      }
      ok = true;
      const kb = Math.round(statSync(finalOut).size / 1024);
      const mins = ((Date.now() - t0) / 60000).toFixed(1);
      console.log(`DONE ${a.id} ${kb}KB elapsed=${mins}min`);
      report.push({ id: a.id, status: "ok", kb });
    } catch (e) {
      const msg = String(e.message).split("\n")[0].slice(0, 200);
      console.log(`FAIL ${a.id} attempt ${attempt}: ${msg}`);
      report.push({ id: a.id, status: "fail", attempt, msg });
      if (attempt === 1) await sleep(30000);
    }
  }
  await sleep(6000);
}
writeFileSync(`${WORK}/produce_report.json`, JSON.stringify(report, null, 1));
const okc = report.filter(r => r.status !== "fail").length;
console.log(`ALL_DONE ok=${okc}/${assets.length} total_min=${((Date.now() - t0) / 60000).toFixed(1)}`);
