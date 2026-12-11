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
  A("s1-scene", `Full-frame 16:9 dusk photograph-like gray city alley in a Korean downtown, narrow office buildings with cool pale windows closing in from both sides, blurred office workers far down the alley, mounted on the right-center building facade in the middle distance one elegant small framed signplate, a dark wood plaque in a slim frame bearing ONLY the exact five Korean hangul characters '사암한의원' in warm softly glowing gold lettering spelled precisely 사-암-한-의-원 with no other characters, keep the upper-center sky between rooftops tall calm and free of detail so a giant display title reads cleanly down to its last line, keep the lower-left wall base and the right-center margin softly understated for separate parallax layers, muted steel palette with one warm amber accent.`),
  A("s1-mid", `Matching the exact lighting, color temperature, and atmospheric haze of the reference image: two or three blurred commuter figures with shoulder bags grounded believably off the bottom edge in the lower-left third of the 16:9 frame, slight natural motion blur, keeping their top silhouettes strictly below the lower 35% height so the upper 65% stays completely empty and transparent, realistic contact shadows, no white rim light, isolated on a completely transparent background, RGBA PNG.`, { bg: "transparent", ref: "s1-scene" }),
  A("s1-near", `Matching the exact dusk lighting of the reference image: close-up foreground utility pole with sagging power cables and one streetlamp head anchored strictly along the right outer margin bleeding completely off that edge, cable lines trailing subtly along the very top edge, leaving the remaining 72-78% of the frame completely empty and transparent, crisp natural silhouette, dark ambient shadows, no white rim light, RGBA PNG.`, { bg: "transparent", ref: "s1-scene" }),
  A("s1-gate", `Matching the exact dusk lighting of the reference image: a sleek foreground traditional-meets-modern Korean clinic entrance gate, clean straight timber framing, minimalist dark wood signboard bearing ONLY the exact five Korean hangul characters '사암한의원' in warm gold calligraphy spelled precisely 사-암-한-의-원 with no other characters, flush hanji-paper light panels glowing softly warm, elegant understated luxury, anchored off the bottom-right corner rising cleanly into the lower-right so a giant display title sandwiched behind its upper silhouette remains clearly readable, dark ambient shadows, no white rim light, RGBA PNG.`, { bg: "transparent", ref: "s1-scene" }),
  A("s2-scene", `Full-frame 16:9 close approach photograph of a refined modern hanok Korean medicine clinic entrance at dusk, clean pale-oak timber facade with crisp minimalist lines, above the door a horizontal dark wood signboard bearing ONLY the exact three Korean hangul characters '한의원' written in elegant brushed warm-gold calligraphy, spelled precisely 한-의-원 with no other, invented or mangled characters, warm hanji light glowing along the door frames while the door panels themselves stay completely opaque, the interior behind the doors fully hidden with nothing visible through them, no glass, no translucent panels, smoothly rendered gray walls flanking both outer edges, keep the upper-center area calm and softly hazy for clean text overlay, serene high-end wellness architecture photography, no clutter, no weathered decay.`),
  A("s2-door", `Matching the exact light of the reference image: elegant symmetrical foreground lattice doors with crisp slim wood grid and luminous warm hanji-paper panels, anchored strictly along the left 25% and right 25% of the 16:9 frame, bleeding cleanly off the outer edges and leaving the center 50% completely empty and transparent, clean modern-minimal woodwork, soft warm interior glow faintly visible through paper, no white rim light, RGBA PNG.`, { bg: "transparent", ref: "s2-scene" }),
  A("s3-scene", `Full-frame 16:9 photorealistic Korean summer mountain forest on a crisp clean morning, layered ridges of vivid fresh green foliage, cool pure mist bands drifting lightly between the trees, sparkling sunlight filtering through the canopy, airy negative space and a luminous pale sky across the upper 55% so tall typography reads cleanly, no buildings anywhere, natural color-graded landscape photography, fresh jade palette, invigorating clean atmosphere, not painterly.`),
  A("s3-mid", `Matching the exact fresh morning light, haze and photographic color grade of the reference image: a small group of tall healthy Korean pine trees with clean layered canopies grounded believably off the bottom edge in the lower-right quarter of the 16:9 frame, top silhouette strictly below the lower 40% height so the upper sightline stays completely empty and transparent, crisp foliage detail, soft contact shadow, no white rim light, RGBA PNG.`, { bg: "transparent", ref: "s3-scene" }),
  A("s3-near", `Matching the exact morning light of the reference image: close-up overhanging fresh pine branch with bright clean green needles and a faint dew sparkle, anchored strictly along the top-left corner bleeding completely off those edges, leaving the remaining 75% completely empty and transparent, shallow depth of field, dark ambient shadows, no white rim light, RGBA PNG.`, { bg: "transparent", ref: "s3-scene" }),
  A("s4-scene", `Full-frame 16:9 photographic backdrop of clean layered green mountain ridges with soft fresh drifting mist behind an empty central stage whose foreground ground is a fresh clean green mountain-grass clearing with soft short turf, absolutely no wooden deck or planks, crisp airy morning light, keep the sky upper area calm and pale for clean headline text, natural landscape photography, not painterly, no buildings in the center.`),
  A("s4-hanok", `Matching the exact daylight, haze and photographic grade of the reference image: a serene Zen-modern Korean medicine clinic, refined contemporary architecture reinterpreting hanok with clean light-oak columns, white plaster walls and minimalist timber detailing, seen straight-on like a precise museum architectural section model: the roof above the five interior rooms is removed in ONE clean straight cut along the eaves line with crisp flat cut edges and visible roof slab thickness, while every other roof section stays fully intact and continuous exactly like a normal proper house — no random holes, no torn or pockmarked roof, interiors revealed: right main consultation room with a doctor in a modern white clinician coat over a smart casual shirt and a patient in contemporary everyday clothes such as a light knit sweater seated calmly at a minimalist wooden table taking a pulse, left ondol treatment room with a patient in modern casual clothes reclining on a pristine mat, lower-left decoction garden where an attendant in a modern clean apron over casual clothes sits on a low stool attentively tending two simmering herbal pots and gently fanning the low flame, posture expressing sincere devotion, lower-right courtyard with a minimalist stone well and fresh herbs in simple baskets, and a study wing with refined wooden shelves of classical medical books, grounded off the bottom edge, warm soft interior glow against cool fresh daylight, airy uncluttered composition, believable scale, high-end architectural photography realism, contact shadows, no white rim light, RGBA PNG.`, { bg: "transparent", ref: "s4-scene" }),
  A("s4-near", `Matching the exact fresh daylight of the reference image: close-up foreground clean-lined pine branch along the upper-right corner and one sculptural low courtyard pine stem along the left outer margin, both bleeding completely off those edges, leaving the central 72% completely empty and transparent, shallow depth-of-field softness, dark ambient shadows, no white rim light, RGBA PNG.`, { bg: "transparent", ref: "s4-scene" }),
  A("s5-scene", `Full-frame 16:9 blue-hour photograph of a serene Zen-modern hanok clinic entrance glowing softly behind two young Korean staff standing slightly left of center, one man and one woman in elegant clean-lined hanbok in muted jade and ivory silk, both looking straight at the camera with warm genuine welcoming smiles, the woman gently offering forward a single glossy pure white porcelain baekja cup filled with dark Korean herbal medicine on a slim white tray, immaculate minimal composition with no scattered herbs or clutter, soft warm light caressing their faces against the cool blue evening, deep calm indigo sky kept tall and completely free of detail across the upper half for clean closing text, cinematic color-graded photography, refined upscale yet approachable.`),
  A("s5-mid", `Matching the exact blue-hour lighting and palette of the reference image: one elegant wide clear glass bowl of chilled sujeonggwa Korean cinnamon-ginger punch resting on a sleek low wooden offering stand, luminous translucent amber-gold liquid with several pale pine nuts floating on the surface and a faint silhouette of dried ginger and cinnamon within, fine cool condensation droplets on the glass catching the warm lantern light, grounded believably off the bottom edge in the lower-right quarter of the 16:9 frame, top silhouette strictly below the lower 35% height, immaculate minimal composition, soft contact shadow, no white rim light, RGBA PNG.`, { bg: "transparent", ref: "s5-scene" }),
  A("s5-near", `Matching the exact warm lantern lighting of the reference image: close-up foreground one elegant glowing paper lantern with clean bamboo foliage, anchored strictly along the right outer margin bleeding completely off that edge, leaving the remaining 75% completely empty and transparent, gentle bokeh softness, dark ambient shadows, no white rim light, RGBA PNG.`, { bg: "transparent", ref: "s5-scene" }),
  A("m-jinmaek", `Photorealistic serene modern hanok consultation room, a physician's hands gently taking a patient's pulse over a minimalist wooden table, soft diffused golden window light, light oak and warm white palette, shallow depth of field, high-end wellness photography, immaculate and calm.`, { size: "2K", kind: "modal" }),
  A("m-chimgu", `Photorealistic minimalist ondol treatment room, a patient reclining peacefully on a pristine mat during an acupuncture session, warm low indirect lighting, clean light wood and linen textures, serene high-end wellness photography.`, { size: "2K", kind: "modal" }),
  A("m-tangyak", `Photorealistic clean modern herbal pharmacy corner, elegant clay and steel decoction pots simmering with gentle rising steam, dried herbs neatly arranged on light wood shelves, warm soft light, minimalist Zen composition.`, { size: "2K", kind: "modal" }),
  A("m-yangsaeng", `Photorealistic fresh morning courtyard garden, minimalist stone well, simple baskets of freshly trimmed seasonal herbs, crisp morning light through pines, airy clean green atmosphere, serene composition.`, { size: "2K", kind: "modal" }),
  A("m-uiseo", `Photorealistic refined study corner, light wooden shelves holding classical Korean medical texts and cloth-wrapped scrolls neatly arranged, one open book on a clean modern desk, warm soft lamp glow, quiet scholarly minimalism.`, { size: "2K", kind: "modal" }),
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
