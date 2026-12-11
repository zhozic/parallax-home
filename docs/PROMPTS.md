# Nano Banana 3 프롬프트 팩 — 사암한의원 (v1, 2026-12-11)

규칙: 생성 프롬프트에는 장면 묘사만. 진료 실적·수치 등 리서치 데이터는 절대 프롬프트에 넣지 않는다(HTML 텍스트 레이어에만 존재).
호출 템플릿(모든 자산 공통, 4K 기본):

```bash
cd "C:/Users/zhozi/AppData/Local/hermes/skills/nano-banana-parallax/scripts"
# 배경(opaque) 레이어
node --env-file=C:/Users/zhozi/.gemini/api.env layer_pipeline.mjs generate \
  --background opaque --size 4K --ratio 16:9 --prompt "<아래 z-scene 프롬프트>" \
  --out F:/work/homepage/work/sN_scene_raw.png
node --env-file=C:/Users/zhozi/.gemini/api.env layer_pipeline.mjs export-base \
  --src F:/work/homepage/work/sN_scene_raw.png \
  --out F:/work/homepage/assets/layers/sN-scene-3840.webp
# 투명 RGBA 레이어 (z-mid/z-near/z-wipe) — 반드시 --ref 로 같은 신의 z-scene 원본 전달
node --env-file=C:/Users/zhozi/.gemini/api.env layer_pipeline.mjs generate \
  --background transparent --size 4K --ratio 16:9 --ref F:/work/homepage/work/sN_scene_raw.png \
  --prompt "<아래 투명 레이어 프롬프트>" --out F:/work/homepage/work/sN_mid_raw.png
node --env-file=C:/Users/zhozi/.gemini/api.env layer_pipeline.mjs clean-rgba \
  --src F:/work/homepage/work/sN_mid_raw.png --bleed 12,16,14 \
  --out F:/work/homepage/assets/layers/sN-mid-3840.webp
node --env-file=C:/Users/zhozi/.gemini/api.env layer_pipeline.mjs inspect-alpha \
  --src F:/work/homepage/assets/layers/sN-mid-3840.webp
```

**Style Anchor(공통 1문장):** serene Korean ink-wash landscape blended with soft watercolor, layered blue-green mineral-pigment mountains drifting with morning mist, warm hanji-paper glow accents, ochre timber hanok details, gentle directional morning light from the east, subtle rice-paper grain

---

## S1 도심 골목 커버 (z-sandwich: 제목이 레이어 사이에 내)

- **s1_scene (opaque):** Full-frame 16:9 dusk photograph-like gray city alley in a Korean downtown, narrow office buildings with cool pale windows closing in from both sides, blurred office workers far down the alley, keep the upper-center sky between rooftops tall calm and free of detail so a giant display title reads cleanly down to its last line, keep the lower-left wall base and the right-center margin softly understated for separate parallax layers, a single warm traditional wooden gate glow hidden small in the right-center distance, muted steel palette with one warm amber accent.
- **s1_mid (transparent, ref s1_scene):** Matching the exact lighting, color temperature, and atmospheric haze of the reference image: two or three blurred commuter figures with shoulder bags grounded believably off the bottom edge in the lower-left third of the 16:9 frame, slight natural motion blur, keeping their top silhouettes strictly below the lower 35% height so the upper 65% stays completely empty and transparent, realistic contact shadows, no white rim light, isolated on a completely transparent background, RGBA PNG.
- **s1_near (transparent, ref s1_scene):** Matching the exact dusk lighting of the reference image: close-up foreground utility pole with sagging power cables and one streetlamp head anchored strictly along the right outer margin bleeding completely off that edge, cable lines trailing subtly along the very top edge, leaving the remaining 72-78% of the frame completely empty and transparent, crisp natural silhouette, dark ambient shadows, no white rim light, RGBA PNG.
- **s1_gate (transparent, ref s1_scene):** Matching the exact dusk lighting of the reference image: a bold foreground traditional Korean wooden clinic gate with a dark timber signboard and warm hanji-paper light leaking through lattice cracks, anchored off the bottom-right corner of the 16:9 canvas rising cleanly into the lower-right so a giant display title sandwiched behind its upper silhouette remains clearly readable, dark ambient shadows, no white rim light, RGBA PNG.

## S2 문앞 접근 + 전이 닦임

- **s2_scene (opaque):** Full-frame 16:9 close approach view of an old Korean medicine clinic wooden gate with a dark carved signboard, warm golden hanji light glowing through the lattice door cracks, weathered gray alley walls flanking both outer edges, keep the upper-center area calm and softly hazy for clean text overlay, ink-wash watercolor texture blending with photographic dusk mood.
- **s2_door (z-wipe, transparent, ref s2_scene):** Matching the directional light of the reference image: symmetrical foreground traditional Korean wooden lattice doors with hanji-paper panels anchored strictly along the left 25% and right 25% of the 16:9 frame, bleeding cleanly off the outer edges and leaving the center 50% completely empty and transparent, crisp wood and paper edges, warm interior glow faintly visible through lattice, no white rim light, RGBA PNG.

## S3 산경 리빌 (도심→치유의 전환 직후)

- **s3_scene (opaque):** Full-frame 16:9 serene Korean ink-wash landscape, multiple layered blue-green mineral-pigment mountain ridges fading into drifting morning mist bands, a tiny cluster of ochre hanok roof tiles just emerging from mist in the lower third, keep the upper 55% sky calm and luminous for tall clean typography, subtle rice-paper grain, teal celadon and soft jade palette.
- **s3_mid (transparent, ref s3_scene):** Matching the exact atmospheric haze and palette of the reference image: a grounded Korean pine cluster with layered flat needle canopies resting believably off the bottom edge in the lower-right quarter of the 16:9 frame, its top silhouette strictly below the lower 40% height so the upper sightline stays completely empty and transparent, realistic scale against the misty ridges, soft contact shadow, no white rim light, RGBA PNG.
- **s3_near (transparent, ref s3_scene):** Matching the exact light direction of the reference image: close-up foreground overhanging Korean pine branch with a few hanging dried gourd leaves anchored strictly along the top-left corner bleeding completely off those edges, leaving the remaining 75% completely empty and transparent, crisp natural silhouette, dark ambient shadows, no white rim light, RGBA PNG.

## S4 컷어웨이 허브 (핵심 인터랙션 신)

- **s4_scene (opaque):** Full-frame 16:9 background world of layered blue-green misty mountains and drifting cloud bands behind an empty central stage, keep the sky upper area calm and pale for clean headline text, ink-wash watercolor with rice-paper grain, celadon morning atmosphere, no buildings in the center.
- **s4_hanok (transparent, serves as z-mid, ref s4_scene):** Matching the exact palette, light direction and atmospheric haze of the reference image: a single traditional Korean hanok medicine courtyard seen straight-on with its tiled roof cut open revealing five warmly lit interior spaces: right main-hall consultation room with two seated figures, left ondol treatment room with reclining patient, lower-left yard with clay brazier and herbal decoction pots, lower-right yard with stone well and herb baskets, and a west wing study with wooden bookshelves of old medical texts, grounded off the bottom edge, warm tungsten interior glow against cool daylight, believable human scale, contact shadows, no white rim light, RGBA PNG.
- **s4_near (transparent, ref s4_scene):** Matching the exact lighting of the reference image: close-up foreground pine branch along the upper-right corner and a blurred low courtyard pine stem along the left outer margin, both bleeding completely off those edges, leaving the central 72% completely empty and transparent, shallow depth-of-field softness, dark ambient shadows, no white rim light, RGBA PNG.

## S5 마당 피날레 (방문·연락)

- **s5_scene (opaque):** Full-frame 16:9 evening view of a quiet mountain hanok courtyard at blue hour, warm paper lanterns strung near a wooden gate at left, deep indigo ink-wash sky kept tall calm and free of detail in the upper half for clean closing text, warm amber window pools, gentle mist, Korean ink-wash watercolor with paper grain.
- **s5_mid (transparent, ref s5_scene):** Matching the exact blue-hour lighting and palette of the reference image: a grounded low wooden courtyard bench with a steaming ceramic tea bowl and an open cloth-wrapped bundle of herbs resting believably off the bottom-center edge of the 16:9 frame, top silhouette strictly below the lower 35% height, realistic scale, soft contact shadow, no white rim light, RGBA PNG.
- **s5_near (transparent, ref s5_scene):** Matching the exact warm lantern lighting of the reference image: close-up foreground one glowing paper lantern and soft bamboo foliage anchored strictly along the right outer margin bleeding completely off that edge, leaving the remaining 75% completely empty and transparent, gentle bokeh softness, dark ambient shadows, no white rim light, RGBA PNG.

## 모달 헤더용 2K 소품 5종 (--size 2K, opaque, ref s4_hanok_raw)

1. **m-jinmaek (진맥):** Warm ink-wash watercolor interior of a hanok consultation room, Korean medicine physician's hands taking a patient's pulse at a small wooden table, soft golden window light, calm jade and amber palette, rice-paper grain.
2. **m-chimgu (침구):** Warm ink-wash watercolor ondol treatment room with a patient reclining on a clean mat, thin acupuncture needles and a soft glowing moxa stick nearby, low warm lighting, quiet jade palette.
3. **m-tangyak (탕약):** Ink-wash watercolor herbal decoction scene, clay pots simmering over a charcoal brazier in a hanok yard corner, white steam curling up, dried roots and herbs on a wooden tray, ochre warmth.
4. **m-yangsaeng (양생):** Ink-wash watercolor garden scene, stone well, baskets of fresh seasonal herbs being trimmed, morning light through pines, fresh green palette.
5. **m-uiseo (의서):** Ink-wash watercolor study corner, wooden bookshelves stacked with classical Korean medical texts and cloth-wrapped scrolls, one open book on a desk, warm lantern glow, scholarly quiet.

---

## 자산·비용 요약

| 신 | 4K | 2K |
|---|---|---|
| S1 커버 | scene, mid, near, gate = 4 | |
| S2 문앞 | scene, door-wipe = 2 | |
| S3 리빌 | scene, mid, near = 3 | |
| S4 허브 | scene, hanok, near = 3 | |
| S5 피날레 | scene, mid, near = 3 | |
| 모달 | | 5 |
| **합계** | **15장 ≈ $1.70** | **5장 ≈ $0.25** |

리롤 2회분 여유 잡아도 **총 $4 미만** — AI Pro 월 크레딧 내. 초안 확인은 `--size 2K`로 먼저, 확정 컷만 4K.
