// ============================================================
//  실습 ⑨ 정답 — 종합 · 2과목 화면을 실제로 동작시킨다
//
//  👉 강사용. 배포본에는 practice.js 만 나갑니다.
//
//  🔴 서버로 열어야 합니다 (8일차 그대로) —
//        VS Code 로 day09 폴더를 열고 index.html → Open with Live Server
//
//  🔴 오늘은 9일치가 전부 한 파일에서 만납니다.
//     3일차 구조 분해 · 4일차 map/filter/sort/reduce · 5일차 DOM ·
//     6일차 이벤트 위임 · 7일차 async · 8일차 fetch.
// ============================================================

const $ = (s) => document.querySelector(s);
const msg   = $("#msg");
const list  = $("#list");
const stats = $("#stats");
const top3  = $("#top");
const title = $("#title");

/* 🔴 화면이 기억해야 하는 것은 이 셋뿐입니다.
   「무엇을 보여줄지」를 한 곳에 모아 두면 그리는 함수는 한 개면 됩니다.
   React 가 하는 일이 정확히 이것입니다 — 내일부터 그 이름을 배웁니다. */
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
  //  👉 8일차 그대로입니다. await 두 번.
  try {
    const res = await fetch("articles.json");
    if (!res.ok) throw new Error("HTTP " + res.status);
    allArticles = await res.json();
  } catch (e) {
    msg.textContent = "불러오지 못했습니다";
    msg.classList.add("error");
  }
  console.log("[1]", allArticles.length, allArticles[0].title);
  // ✅ [1] 500 여야 예산안 놓고 공방


  // ── [2] 손으로 적어 둔 표를 데이터로 ──────────────────────
  //  👉 2과목 화면의 그 표입니다. reduce 로 «세어서» 만듭니다 (4일차).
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
  // ✅ [2] 6 사회 121 88
  //  👉 2과목 화면에 손으로 적어 둔 숫자와 «전부 같습니다». 나란히 띄워 보일 것


  // ── [3] 거르기 ────────────────────────────────────────────
  //  👉 filter 두 번. 조건을 하나씩 얹습니다 (4일차).
  state.section = "경제";
  const economyRows = filterRows();
  state.search = "환율";
  const exchangeRows = filterRows();
  state.search = "";
  console.log("[3]", economyRows.length, exchangeRows.length);
  // ✅ [3] 88 9


  // ── [4] 그리기 ────────────────────────────────────────────
  //  👉 500건을 다 그리지 않습니다. 20건만 — 화면도 사람도 못 받습니다.
  const rendered = render();
  console.log("[4]", rendered.length, list.children.length,
              list.querySelector(".card a").textContent, title.textContent);
  // ✅ [4] 88 20 환율 정책 발표에 업계 촉각 경제
  //  👉 🔴 이 제목이 2과목 화면의 «첫 카드»와 같습니다. 손으로 옮긴 것이 맞았습니다


  // ── [5] 🔴 없는 조회수를 그리려다 터진다 ──────────────────
  //  👉 3일차 「없는 것의 안을 열면 터진다」가 여기서 화면을 죽입니다.
  //     views 가 null 인 기사가 500 중 25건입니다. 🔴 걸러낸 것에 따라 «자리가 다릅니다» —
  //     전체 최신순이면 13번째(12장에서 끊김) · 경제면 8번째(7장) · 스포츠면 첫 20건에
  //     «없어서 멀쩡합니다». 운이 좋으면 안 터지는 것이 이 버그의 성질입니다.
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
  // ✅ [5] 25 TypeError -
  //  👉 🔴 createCard() 의 `a.views === null ? "-" : ...` 한 줄을 지우고 새로 고쳐 보일 것.
  //     20장을 그리려다 «12장에서 멈춥니다» (전체 최신순 기준). 0장이 아닙니다 —
  //     앞의 12장은 이미 붙었기 때문입니다. 그다음 스포츠를 눌러 보이면 «멀쩡합니다».


  // ── [6] 이벤트 — 화면이 실제로 움직인다 ───────────────────
  //  👉 6일차 위임. nav 는 <a> 가 일곱이지만 «듣는 곳은 한 군데»입니다.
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
  // ✅ [6] 스포츠 20 스포츠 80건 중 20건 그대로


  // ── ★[7] 정렬 · 빈 결과 · 많이 본 기사 ────────────────────
  //  👉 ① 🔴 comparator 를 빼면 «문자열»로 비교합니다 (4일차).
  //     조회수를 문자로 세우면 최댓값이 988 이라고 나옵니다 — 세 자리가 이깁니다.
  const numbers = allArticles.filter((a) => a.views !== null).map((a) => a.views);
  const asText = [...numbers].sort();                  // 🔴 comparator 없음
  const asNumber = [...numbers].sort((x, y) => x - y);

  state.section = "";
  state.search = "";
  state.sort = "조회";
  const byViews = render();

  //  👉 ② 찾은 것이 없을 때 «빈 화면»을 남기지 않습니다 (8일차의 셋째 상태)
  $("#q").value = "없는말";
  /* 🔴 preventDefault 를 «했는지»를 직접 봅니다. 안 하면 폼이 페이지를 새로 고쳐
     방금 그린 것이 통째로 사라집니다 — 6일차에 한 번 겪은 그 사고입니다.
     (합성 이벤트라 여기서는 실제로 안 넘어갑니다. 그래서 defaultPrevented 로 봅니다) */
  const submitEvent = new Event("submit", { cancelable: true });
  $("#searchForm").dispatchEvent(submitEvent);
  const prevented = submitEvent.defaultPrevented ? "막음" : "새로고침";
  const emptyResult = [list.children.length, msg.textContent];

  //  👉 ③ 사이드의 「많이 본 기사」도 데이터에서 만듭니다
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
  // ✅ [7] 988 517185 반도체 정책 발표에 업계 촉각 막음 0 찾은 기사가 없습니다 3 야당 개편안 국회 제출 여야 예산안 놓고 공방
  //  👉 마지막 토큰이 오늘 세 번 강조한 「sort 는 원본을 바꾼다」를 «검사가 보게» 합니다.
  //     allArticles.sort(...) 로 세우면 여기서 걸립니다 (검토에서 이 오답이 통과했습니다)
  //  👉 🔴 2과목 화면에는 셋째가 「대표팀 감독 교체」로 적혀 있습니다. «틀렸습니다» —
  //     실제 3위는 야당 개편안(154,767)이고 대표팀은 4위(131,104)입니다.
  //     손으로 옮긴 것은 «옮긴 순간부터 낡습니다.» 오늘의 마지막 장면입니다.


  /* 🔴 확인이 끝났으니 화면을 «쓸 수 있는 상태»로 돌려 둡니다.
     검사용 마지막 문항이 「찾은 기사가 없습니다」로 끝나서, 이대로 두면
     훈련생이 정답지를 열었을 때 빈 화면을 봅니다. */
  $("#q").value = "";
  state.search = "";
  state.sort = "최신";
  render();

})();
