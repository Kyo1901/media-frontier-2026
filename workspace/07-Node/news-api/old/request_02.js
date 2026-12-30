// ============================================================
//  request.js — 서버가 아니라 클라이언트입니다. 내 서버에 요청을 보내 확인하는 도구
//
//    (터미널 1)  node --watch server.js
//    (터미널 2)  node request.js
//
//  아직 안 만든 문항은 「[n] 아직」으로 찍힙니다. 고칠 것은 없습니다 — 그대로 두십시오.
// ============================================================

const BASE = process.env.BASE || "http://localhost:3000";

async function get(route) {
  const response = await fetch(BASE + route);
  const text = await response.text();
  let value = null;
  try { value = JSON.parse(text); } catch { value = text; }
  // 아직 안 만든 주소면 Express 가 «Cannot GET …» 페이지를 준다 — 그것은 「아직」으로 찍는다
  if (typeof value === "string" && value.includes("Cannot GET")) throw new Error("아직 없는 주소 " + route);
  return { status: response.status, value };
}

async function check(id, task) {
  try { console.log(id, ...(await task())); }
  catch (e) { console.log(id, "아직", "—", e.message); }
}

await check("[1]", async () => {
  const r = await get("/");
  return [r.status, r.value];
});

await check("[2]", async () => {
  const r = await get("/api/articles");
  return [r.status, r.value.length, r.value[0].title];
});

await check("[3]", async () => {
  const withViews = await get("/api/articles/3");
  const missing = await get("/api/articles/9999");
  return [withViews.status, withViews.value.title, "|", missing.status, missing.value.error];
});

await check("[4]", async () => {
  const politics = await get("/api/articles?section=" + encodeURIComponent("정치"));
  const none = await get("/api/articles?section=" + encodeURIComponent("날씨"));
  return [politics.value.length, "|", none.status, none.value.length];
});

await check("[5]", async () => {
  const r = await get("/api/reporters");
  return [r.value.length, r.value[0].count, r.value[1].count, r.value[2].reporter];
});

await check("[6]", async () => {
  const three = await get("/api/popular?limit=3");
  const basic = await get("/api/popular");
  const all = await get("/api/popular?limit=1000");     // 조회수가 null 인 기사가 빠졌는가
  return [three.value.length, three.value[0].views, "|", basic.value.length, "|", all.value.length];
});

await check("[7]", async () => {
  const next = await get("/api/articles/3/next");
  const last = await get("/api/articles/500/next");
  return [next.status, next.value.id, "|", last.status, last.value.error];
});
// ✅ [7] 200 4 | 404 다음 기사 없음

await check("[8]", async () => {
  const one = await get("/api/reporters/" + encodeURIComponent("이지민"));
  const none = await get("/api/reporters/" + encodeURIComponent("홍길동"));
  return [one.status, one.value.reporter, one.value.count, "|", none.status, none.value.error];
});
// ✅ [8] 200 이지민 39 | 404 없는 기자

await check("[9]", async () => {
  const top = await get("/api/sections/" + encodeURIComponent("정치") + "/top");
  const none = await get("/api/sections/" + encodeURIComponent("날씨") + "/top");
  return [top.status, top.value.id, top.value.views, "|", none.status, none.value.error];
});
// ✅ [9] 200 400 154767 | 404 없는 섹션

await check("[10]", async () => {
  const both = await get("/api/articles?section=" + encodeURIComponent("정치") + "&limit=3");
  const onlyLimit = await get("/api/articles?limit=3");
  const all = await get("/api/articles");
  return [both.value.length, "|", both.value.map((a) => a.id).join(" "), "|", onlyLimit.value.length, "|", all.value.length];
});
// ✅ [10] 3 | 1 10 20 | 3 | 500
// 🔴 건수를 맨 앞에 찍는다. id 만 찍으면 115건도 1 10 20 으로 시작해 통과한다.