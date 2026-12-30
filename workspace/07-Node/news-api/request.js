// ============================================================
//  request.js — 3일차 확인 도구 (다른 터미널에서  node request.js)  · 실습 ④ = [1]~[3] · 실습 ⑤ = [4] ★[5]
//
//  🔴 순서가 정해져 있습니다 — ★[5] 의 «요청 수»가 이 순서로 셉니다. 고치지 마십시오.
//  🔴 ★[5] 의 7 은 «서버를 새로 띄운 직후 한 번» 돌렸을 때입니다. 두 번 돌리면 14,
//     그 사이 브라우저로 열었으면 더 늘어납니다 — server.js 를 한 번 더 저장(--watch 가 다시 띄움)하고 다시 돌리십시오.
//  서버 터미널에는 [로그] 줄이 요청마다 찍혀야 합니다([1]).
//  🔴 [2] 를 하고 나면 안 만든 문항은 「아직」 대신 «404 …» 로 찍힙니다 — 404 가 JSON 이 됐으니 정상입니다.
// ============================================================

const BASE = process.env.BASE || "http://localhost:3000";

async function get(route, options) {
  const response = await fetch(BASE + route, options);
  const text = await response.text();
  let value = null;
  try { value = JSON.parse(text); } catch { value = text; }
  // 아직 안 만든 자리면 Express 가 «Cannot GET/POST …» HTML 을 준다 — 「아직」으로 찍는다
  if (typeof value === "string" && /Cannot (GET|POST)/.test(value)) throw new Error("아직 없는 주소 " + route + " (404 가 아직 HTML)");
  return { status: response.status, type: response.headers.get("content-type"), value };
}

async function check(id, task) {
  try { console.log(id, ...(await task())); }
  catch (e) { console.log(id, "아직", "—", e.message); }
}

// ① 요청 1
await check("[1]", async () => {
  const r = await get("/api/articles/3");
  return [r.status, r.value.title, "— 서버 터미널에 [로그] 줄이 찍혔습니까"];
});

// ② 요청 2
await check("[2]", async () => {
  const r = await get("/api/nothing");
  return [r.status, r.type.split(";")[0], r.value.error];
});

// ③ 요청 3
await check("[3]", async () => {
  const r = await get("/api/echo", {
    method: "POST",
    headers: { "Content-Type": "application/json" },     // 🔴 이 줄이 있어야 express.json 이 읽습니다
    body: JSON.stringify({ title: "테스트 기사", views: 7 }),
  });
  return [r.status, r.value.received?.title, r.value.received?.views];
});

// ④ 요청 4 · 5 · 6
await check("[4]", async () => {
  const home = await get("/");
  const css = await get("/style.css");
  const missing = await get("/images/missing.png");
  const title = String(home.value).match(/<title>(.*?)<\/title>/)?.[1];
  if (!title) throw new Error("/ 가 아직 화면이 아닙니다 — static 을 걸고 GET / 를 지웠습니까");
  return [home.status, title, "|", css.status, css.type.split(";")[0], "|", missing.status, missing.value.error];
});

// ⑤ 요청 7
await check("[5]", async () => {
  const r = await get("/api/stats");
  return [r.status, r.value.requestCount];
});
