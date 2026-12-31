// ============================================================
//  request.js — 4일차 확인 도구 (다른 터미널에서  node request.js)
//
//  🔴 «서버를 새로 띄운 직후 한 번»만 돌리십시오. 기사를 만들고 · 고치고 · 지우므로
//     두 번 돌리면 번호가 달라집니다. 다시 하려면 server.js 에 빈 줄 하나 넣고 저장(--watch 가 다시 띄움)한 뒤 한 번.
//  🔴 순서가 정해져 있습니다 — 고치지 마십시오.
// ============================================================

const BASE = process.env.BASE || "http://localhost:3000";

async function send(method, route, body) {
  const options = { method: method };
  if (body !== undefined) {
    options.headers = { "Content-Type": "application/json" };
    options.body = JSON.stringify(body);
  }
  const response = await fetch(BASE + route, options);
  const text = await response.text();
  let value = null;
  try { value = JSON.parse(text); } catch { value = text; }
  if (response.status === 404 && value && value.error === "없는 주소") throw new Error(`아직 없는 자리 ${method} ${route}`);
  if (response.status === 500) throw new Error(`서버 오류(500) ${method} ${route} — 서버 터미널의 빨간 줄을 보십시오`);
  return { status: response.status, value, text };
}

async function check(id, task) {
  try { console.log(id, ...(await task())); }
  catch (e) { console.log(id, "아직", "—", e.message); }
}

await check("[1]", async () => {
  const r = await send("POST", "/api/articles", { title: "새 기사", section: "IT", reporter: "강사", views: 0 });
  return [r.status, r.value.id, r.value.title, r.value.section];
});

await check("[2]", async () => {
  const one = await send("GET", "/api/articles/501");
  if (one.status === 404) throw new Error("501번이 아직 없습니다 — [1](POST) 이 되면 생깁니다");
  const all = await send("GET", "/api/articles");
  return [one.status, one.value.title, "|", all.value.length];
});

await check("[3]", async () => {
  const updatedRes = await send("PUT", "/api/articles/501", { title: "고친 기사" });
  const reread = await send("GET", "/api/articles/501");               // 고친 것이 «남았는가» 다시 읽는다
  const none = await send("PUT", "/api/articles/9999", { title: "x" });
  return [updatedRes.status, updatedRes.value.title, updatedRes.value.section, "|", reread.value.title, "|", none.status, none.value.error];
});

await check("[4]", async () => {
  const deleted = await send("DELETE", "/api/articles/501");
  const reread = await send("GET", "/api/articles/501");
  const deletedAgain = await send("DELETE", "/api/articles/501");
  return [deleted.status, JSON.stringify(deleted.text), "|", reread.status, "|", deletedAgain.status];
});

await check("[5]", async () => {
  const noTitle = await send("POST", "/api/articles", { section: "IT" });
  await send("DELETE", "/api/articles/3");                        // 가운데 하나를 지운 뒤
  const created = await send("POST", "/api/articles", { title: "또 새 기사" });
  const all = await send("GET", "/api/articles");
  const sameIdCount = all.value.filter((a) => a.id === created.value.id).length;
  return [noTitle.status, noTitle.value.error, "|", created.status, created.value.id, sameIdCount];
});
