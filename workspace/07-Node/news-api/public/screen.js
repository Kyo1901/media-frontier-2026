// ============================================================
//  screen.js — JS 9일차 «종합» 화면 (그날의 완성본) — Node 3일차 실습 ⑤ [4] 용
//
//  🔴 바뀐 것은 한 줄뿐입니다 — fetch("articles.json") → fetch("/api/articles")
//     이제 이 화면의 데이터는 «우리 서버»가 줍니다.
//
//  자기 JS 9일차 파일(practice.js)이 있으면 그것을 쓰십시오. 이 파일은 못 끝낸 사람용입니다.
//  (아래 console.log 의 [1]~[7] 은 JS 9일차 확인용 출력입니다 — 그대로 두어도 됩니다)
// ============================================================

const $ = (s) => document.querySelector(s);
const msg   = $("#msg");
const list  = $("#list");
const stats = $("#stats");
const top3  = $("#top");
const title = $("#title");

/* 🔴 화면이 기억해야 하는 것은 이 셋뿐입니다.
   「무엇을 보여줄지」를 한 곳에 모아 두면 그리는 함수는 한 개면 됩니다.
   React 가 하는 일이 정확히 이것이었습니다 — useState 가 이 «상태»입니다. */
const state = { section: "", search: "", sort: "최신" };
let allArticles = [];

function createCard(a) {
  const li = document.createElement("li");
  li.className = "card";

  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = a.section;

  const link = document.createElement("a");
  link.href = "#";
  link.textContent = a.title;

  const dl = document.createElement("dl");
  for (const [name, value] of [
    ["기자", a.reporter],
    ["발행", a.published_at.slice(0, 16)],
    ["조회", a.views === null ? "-" : a.views.toLocaleString()],
  ]) {
    const dt = document.createElement("dt");
    dt.textContent = name;
    const dd = document.createElement("dd");
    dd.textContent = value;
    dl.append(dt, dd);
  }

  li.append(badge, link, dl);
  return li;
}

/* 거르고 → 정렬하고 → 그린다. 셋을 나눠 두면 각각을 따로 고칠 수 있습니다 */
function filterRows() {
  return allArticles
    .filter((a) => state.section === "" || a.section === state.section)
    .filter((a) => state.search === "" || a.title.includes(state.search));
}

function sortRows(rows) {
  /* 🔴 sort 는 «원본을 바꿉니다»(4일차). 복사본을 만들어 정렬합니다 */
  if (state.sort === "조회") {
    /* 🔴 comparator 를 «반드시» 줍니다. 안 주면 문자열로 비교합니다 (4일차).
       null 은 빼기에서 0 처럼 굴러 맨 «아래»로 갑니다 — 그건 마침 맞는 자리입니다. */
    return [...rows].sort((x, y) => y.views - x.views);
  }
  return [...rows].sort((x, y) => y.published_at.localeCompare(x.published_at));
}

function render() {
  const matched = sortRows(filterRows());

  list.textContent = "";
  for (const a of matched.slice(0, 20)) list.appendChild(createCard(a));

  title.textContent = state.section === "" ? "전체" : state.section;
  msg.classList.remove("error");
  msg.textContent = matched.length === 0
    ? "찾은 기사가 없습니다"
    : `${matched.length}건 중 ${Math.min(20, matched.length)}건`;
  return matched;
}

(async function () {

  // ── [1] 받아오기 ──────────────────────────────────────────
  try {
    const res = await fetch("/api/articles");
    if (!res.ok) throw new Error("HTTP " + res.status);
    allArticles = await res.json();
  } catch (e) {
    msg.textContent = "불러오지 못했습니다";
    msg.classList.add("error");
  }
  console.log("[1]", allArticles.length, allArticles[0].title);


  // ── [2] 손으로 적어 둔 표를 데이터로 ──────────────────────
  const counts = allArticles.reduce((m, a) => {
    m[a.section] = (m[a.section] || 0) + 1;
    return m;
  }, {});
  const ranking = Object.entries(counts).sort((x, y) => y[1] - x[1]);

  stats.textContent = "";
  for (const [name, num] of ranking) {
    const tr = document.createElement("tr");
    const td1 = document.createElement("td");
    td1.textContent = name;
    const td2 = document.createElement("td");
    td2.textContent = num;
    tr.append(td1, td2);
    stats.appendChild(tr);
  }
  console.log("[2]", stats.children.length, ranking[0][0], ranking[0][1], counts.경제);


  // ── [3] 거르기 ────────────────────────────────────────────
  state.section = "경제";
  const economyRows = filterRows();
  state.search = "환율";
  const exchangeRows = filterRows();
  state.search = "";
  console.log("[3]", economyRows.length, exchangeRows.length);


  // ── [4] 그리기 ────────────────────────────────────────────
  const rendered = render();
  console.log("[4]", rendered.length, list.children.length,
              list.querySelector(".card a").textContent, title.textContent);


  // ── [5] 🔴 없는 조회수를 그리려다 터진다 ──────────────────
  let errorName = "안터짐";
  try {
    const missing = allArticles.find((a) => a.views === null);
    missing.views.toLocaleString();      // 🔴 createCard() 에서 이 줄을 그냥 쓰면
  } catch (e) {
    errorName = e.name;
  }

  //  createCard() 는 null 을 "-" 로 바꿔 그립니다. 실제 카드에서 확인합니다
  const nullArticle = allArticles.find((a) => a.views === null);
  const nullCard = createCard(nullArticle);
  console.log("[5]", allArticles.filter((a) => a.views === null).length, errorName,
              nullCard.querySelector("dl").lastChild.textContent);


  // ── [6] 이벤트 — 화면이 실제로 움직인다 ───────────────────
  state.section = "";
  $("#nav").addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    e.preventDefault();              // 🔴 없으면 주소가 # 로 튀고 맨 위로 올라간다
    state.section = a.dataset.section;
    render();
  });

  $("#searchForm").addEventListener("submit", (e) => {
    e.preventDefault();              // 🔴 없으면 새로 고쳐져 «전부 사라진다»
    state.search = $("#q").value.trim();
    state.sort = $("#sort").value;
    render();
  });

  $("#reset").addEventListener("click", () => {
    state.section = "";
    state.search = "";
    $("#q").value = "";
    render();
  });

  //  실제로 눌러 봅니다 — 스포츠 메뉴를 클릭한 것과 같습니다
  $('#nav a[data-section="스포츠"]').click();

  /* 🔴 preventDefault 를 빼면 주소 끝에 # 이 붙습니다. 브라우저가 링크를 «따라가»
     화면이 맨 위로 튀고, 뒤로 가기 기록도 한 칸씩 쌓입니다.
     눈으로는 놓치기 쉬워 여기서 주소를 직접 봅니다. */
  const url = location.href.includes("#") ? "튐" : "그대로";
  console.log("[6]", state.section, list.children.length, title.textContent, msg.textContent, url);


  // ── ★[7] 정렬 · 빈 결과 · 많이 본 기사 ────────────────────
  const numbers = allArticles.filter((a) => a.views !== null).map((a) => a.views);
  const asText = [...numbers].sort();                  // 🔴 comparator 없음
  const asNumber = [...numbers].sort((x, y) => x - y);

  state.section = "";
  state.search = "";
  state.sort = "조회";
  const byViews = render();

  $("#q").value = "없는말";
  /* 🔴 preventDefault 를 «했는지»를 직접 봅니다. 안 하면 폼이 페이지를 새로 고쳐
     방금 그린 것이 통째로 사라집니다 — 6일차에 한 번 겪은 그 사고입니다.
     (합성 이벤트라 여기서는 실제로 안 넘어갑니다. 그래서 defaultPrevented 로 봅니다) */
  const submitEvent = new Event("submit", { cancelable: true });
  $("#searchForm").dispatchEvent(submitEvent);
  const prevented = submitEvent.defaultPrevented ? "막음" : "새로고침";
  const emptyResult = [list.children.length, msg.textContent];

  /* 🔴 여기서는 null 을 «안 걷어내도» 됩니다 — 빼기에서 0 처럼 굴러 맨 아래로
     가라앉습니다. null 이 무서운 자리는 [5] 의 «그리는 쪽»입니다.
     「null 은 늘 걷어내야 한다」고 외우면 그 차이를 못 봅니다. */
  const top3Rows = [...allArticles].sort((x, y) => y.views - x.views).slice(0, 3);
  top3.textContent = "";
  for (const a of top3Rows) {
    const li = document.createElement("li");
    const link = document.createElement("a");
    link.href = "#";
    link.textContent = a.title;
    li.appendChild(link);
    top3.appendChild(li);
  }

  console.log("[7]", asText.at(-1), asNumber.at(-1), byViews[0].title,
              prevented, emptyResult[0], emptyResult[1], top3.children.length, top3Rows[2].title,
              allArticles[0].title);      // 🔴 전체 를 «건드리지 않았는가»


  /* 🔴 마지막 문항이 「찾은 기사가 없습니다」로 끝나므로, 화면을 «처음 상태»로 돌려 둡니다.
     (자기 practice.js 에는 이 줄이 없어서 ★[7] 까지 한 사람은 빈 화면으로 뜹니다 — 「전체」 버튼) */
  $("#q").value = "";
  state.search = "";
  state.sort = "최신";
  render();

})();
