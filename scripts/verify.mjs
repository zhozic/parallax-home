// verify.mjs — index.html 정적 검증: 에셋 경로 존재 + 인라인 JS 문법
import { readFileSync, existsSync } from "node:fs";
const root = "F:/work/homepage/";
const html = readFileSync(root + "index.html", "utf8");

// 1) 참조 에셋 (src="..." / url("...")) 전부 디스크 존재 확인
const refs = new Set();
for (const m of html.matchAll(/(?:src=|url\()["']?([^"')\s]+\.(?:webp|png|jpg|svg))/g)) refs.add(m[1]);
let missing = 0;
for (const r of [...refs].sort()) {
  const ok = existsSync(root + r.replace(/^\.\//, ""));
  if (!ok) { missing++; console.log("MISSING:", r); }
}
console.log(`asset refs: ${refs.size}, missing: ${missing}`);

// 2) 인라인 script 문법 체크
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
for (const [i, m] of scripts.entries()) {
  try { new Function(m[1]); console.log(`script[${i}] syntax OK (${m[1].length} chars)`); }
  catch (e) { console.log(`script[${i}] SYNTAX ERROR:`, e.message); missing++; }
}

// 3) 주요 id 연결 무결성 (JS가 참조하는 id 존재)
for (const id of ["s1","s2","s3","s4","s5","doorL","doorR","chrome","coverTitle","coverCta","roomJump","gateCta","hubHint","hubWorld","stage-loader","ctaVisit","ctaTop","wordmark","btnHome","dlg-jinmaek","dlg-chimgu","dlg-tangyak","dlg-yangsaeng","dlg-uiseo","dlg-director","dlg-visit"]) {
  if (!html.includes(`id="${id}"`)) { console.log("MISSING ID:", id); missing++; }
}
console.log(missing === 0 ? "VERIFY_PASS" : "VERIFY_FAIL " + missing);
