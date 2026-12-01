// ============================================================
//  실습 ⑨ — 종합 · 🔴 2과목 화면을 실제로 동작시킵니다
//
//  🔴 서버로 여십시오 (8일차 그대로).
//        VS Code 로 이 day09 폴더를 열고 index.html → Open with Live Server
//        (Live Server 가 없으면  python -m http.server 8000  →  http://localhost:8000)
//
//  🔴 index.html 은 «2과목 6일차에 여러분이 만든 화면»입니다.
//     손으로 적어 둔 것만 걷어냈습니다 — 카드 6장 · 섹션별 표 · 많이 본 기사 3건.
//     오늘 그 자리를 데이터로 채웁니다. HTML 도 CSS 도 «한 줄도 안 고칩니다».
//
//  🔴 articles.json 에 기사 500건이 있습니다.
//        { id, title, section, reporter, published_at, views }
//     views 가 null 인 기사가 25건 섞여 있습니다. 일부러 그렇습니다.
//
//  🔴 오늘 새로 배우는 문법은 «하나도 없습니다.» 9일치를 잇는 날입니다.
//     3일차 구조 분해 · 4일차 map/filter/sort/reduce · 5일차 DOM ·
//     6일차 이벤트 위임 · 7일차 async · 8일차 fetch.
//
//  🔴 답은 «전부» 맨 아래 async 함수 «안»에 쓰십시오 (8일차 그대로).
// ============================================================

const $ = (s) => document.querySelector(s);
const msg   = $("#msg");
const list  = $("#list");
const stats = $("#stats");
const top3  = $("#top");
const title = $("#title");

// ── 🔴 화면이 기억할 것은 이 셋뿐입니다 ─────────────────────
//  「무엇을 보여줄지」를 한 곳에 모아 두면, 그리는 함수는 «하나»면 됩니다.
//  메뉴를 눌러도 검색을 해도 하는 일은 똑같습니다 —
//    ① 상태를 바꾼다  ② render() 를 부른다
//  🔴 이 구조가 다음 과목(React)의 전부입니다. 이름만 배우면 됩니다.
const state = { section: "", search: "", sort: "최신" };
let allArticles = [];


// ── 카드 한 장 (5일차 것에 「발행」 줄만 늘렸습니다) ─────────
//  🔴 views 가 null 이면 "-" 로 씁니다. 이 한 줄이 왜 필요한지는 [5] 에서 봅니다.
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


// ── 🔴 여기 셋을 먼저 채우십시오 ────────────────────────────
//  [3] 부터 계속 쓰입니다. 이 셋이 오늘의 뼈대입니다.

//  filterRows() — state.section 과 state.search 으로 전체 를 거른 배열을 «반환»합니다
//    · 섹션이 "" 면 전부 통과
//    · 검색이 "" 면 전부 통과, 아니면 title.includes(state.search)
//    🔴 filter 두 번으로 나눠 쓰면 읽기 쉽습니다 (4일차)
function filterRows() {
  // ← 여기
}

//  sortRows(rows) — state.sort 이 "조회" 면 조회수 많은 순, 아니면 최신순
//    🔴 sort 는 «원본을 바꿉니다»(4일차). [...rows] 로 복사해서 세우십시오
//    🔴 comparator 를 «반드시» 주십시오. 안 주면 문자열로 비교합니다 — ★[7] 에서 봅니다
//    · 최신순은 published_at 이 문자열이라 y.published_at.localeCompare(x.published_at)
function sortRows(rows) {
  // ← 여기
}

//  render() — 거르고 → 정렬하고 → 화면에 붙입니다. 걸린 배열을 «반환»하십시오
//    ① list 를 비웁니다 (textContent = "")
//    ② 🔴 앞의 20건만 그립니다 — 500장을 다 그리면 화면도 사람도 못 받습니다
//    ③ h1(title) 을 섹션 이름으로 (섹션이 "" 면 "전체")
//    ④ msg 에서 error 를 떼고(classList.remove) `88건 중 20건` 모양으로.
//       🔴 0건이면 "찾은 기사가 없습니다"
function render() {
  // ← 여기
}


(async function () {

  // ── [1] 받아오기 ────────────────────────────────────────
  //  articles.json 을 받아 전체 에 담으십시오 (8일차 그대로 — res.ok 확인 · try/catch).
  //    · 건수 · 첫 기사 제목
  //  출력 형식:  [1] ? ?

  // ← 여기


  // ── [2] 🔴 손으로 적어 둔 표를 데이터로 ─────────────────
  //  2과목 화면의 「섹션별 기사 수」 표를 reduce 로 «세어서» 만드십시오 (4일차).
  //    ① 섹션 이름 → 건수 인 객체를 reduce 로 만듭니다
  //    ② Object.entries 로 [이름, 수] 배열을 만들어 «건수 많은 순»으로 세웁니다
  //    ③ tbody(#stats)에 <tr><td>이름</td><td>수</td></tr> 를 붙입니다
  //
  //    · 붙은 줄 수 · 1위 섹션 이름 · 그 건수 · 경제 건수
  //
  //  🔴 다 되면 2과목 화면을 «옆에 띄워» 숫자를 대조해 보십시오.
  //  출력 형식:  [2] ? ? ? ?

  // ← 여기


  // ── [3] 거르기 ──────────────────────────────────────────
  //  위에서 만든 filterRows() 를 씁니다.
  //    · state.section 을 "경제" 로 두었을 때의 건수
  //    · 거기에 state.search 을 "환율" 로 더했을 때의 건수
  //    (확인했으면 state.search 은 다시 "" 로 되돌리십시오)
  //  출력 형식:  [3] ? ?

  // ← 여기


  // ── [4] 그리기 ──────────────────────────────────────────
  //  render() 를 부르십시오.
  //    · 걸린 건수 · 실제로 붙은 카드 수 · 첫 카드의 제목 · h1 의 글자
  //
  //  🔴 첫 카드 제목을 2과목 화면의 «첫 카드»와 비교해 보십시오.
  //  출력 형식:  [4] ? ? ? ?

  // ← 여기


  // ── [5] 🔴 없는 조회수를 그리려다 터집니다 ──────────────
  //  views 가 null 인 기사를 find 로 하나 찾으십시오.
  //    ① try 안에서 그 기사의 views.toLocaleString() 을 불러 보고,
  //       catch 에서 e.name 을 담으십시오 (안 터지면 "안터짐")
  //    ② 그 기사로 createCard() 를 만들어, 조회 칸에 «무엇이 쓰였는지» 보십시오
  //       (dl 의 마지막 dd 입니다 — .querySelector("dl").lastChild.textContent)
  //
  //    · null 인 기사 건수 · 오류 이름 · 카드의 조회 칸 글자
  //
  //  🔴 3일차 「없는 것의 안을 열면 터진다」입니다.
  //     🔴 걸러낸 것에 따라 «자리가 다릅니다» — 전체 최신순이면 13번째,
  //     경제면 8번째, 스포츠면 첫 20건에 «없습니다». 그래서 어떤 화면은 멀쩡해 보입니다.
  //  출력 형식:  [5] ? ? ?

  // ← 여기


  // ── [6] 🔴 화면이 실제로 움직입니다 ─────────────────────
  //  ① 메뉴(#nav)에 «위임»으로 클릭을 답니다 (6일차)
  //     · e.target.closest("a") 로 눌린 링크를 찾고, 없으면 그냥 나갑니다
  //     · 🔴 e.preventDefault() — 없으면 주소가 # 로 튀고 화면이 맨 위로 올라갑니다
  //     · a.dataset.section 을 state.section 에 넣고 render()
  //  ② 검색 폼(#searchForm)의 submit 을 답니다
  //     · 🔴 e.preventDefault() — 없으면 «새로 고쳐져» 그린 것이 전부 사라집니다
  //     · #q 의 값을 state.search 에, #sort 의 값을 state.sort 에 넣고 render()
  //  ③ 「전체」 단추(#reset)는 상태를 비우고 #q 도 비운 뒤 render()
  //
  //  그다음 스포츠 메뉴를 코드로 눌러 보십시오 —
  //      $('#nav a[data-section="스포츠"]').click();
  //
  //    · state.section · 카드 수 · h1 글자 · msg 글자
  //    · 주소가 튀었는지 — location.href 에 "#" 이 있으면 "튐", 없으면 "그대로"
  //
  //  출력 형식:  [6] ? ? ? ? ?

  // ← 여기


  // ── ★[7] 정렬 · 빈 결과 · 많이 본 기사 ──────────────────
  //  ① 🔴 comparator 를 빼면 어떻게 되는지 «직접» 보십시오 (4일차).
  //     null 이 아닌 조회수만 모은 배열을 만들어 —
  //       · [...numbers].sort()            ← comparator 없음. 맨 끝 값
  //       · [...numbers].sort((x,y)=>x-y)  ← 맨 끝 값
  //     둘이 다릅니다. 종이에 먼저 적어 보십시오.
  //
  //  ② 상태를 비우고 정렬을 "조회" 로 두고 render() —  1위 기사 제목
  //
  //  ③ #q 에 "없는말" 을 넣고 폼에 submit 을 «보내» 보십시오.
  //       const submitEvent = new Event("submit", { cancelable: true });
  //       $("#searchForm").dispatchEvent(submitEvent);
  //     · submitEvent.defaultPrevented 가 true 면 "막음", 아니면 "새로고침"
  //     · 남은 카드 수 · msg 글자   ← 🔴 빈 화면을 남기지 않는 것이 요점입니다
  //
  //  ④ 사이드의 「많이 본 기사」(#top)를 조회수 상위 3건으로 채우십시오
  //     · 3위 기사의 제목
  //
  //    · 문자 정렬 끝값 · 숫자 정렬 끝값 · 조회 1위 제목 · 막음 여부
  //      · 남은 카드 수 · msg 글자 · 붙은 줄 수 · 3위 제목
  //      · 🔴 allArticles[0].title — 정렬이 «원본을 건드리지 않았는지» 봅니다 (4일차)
  //
  //  🔴 다 되면 2과목 화면의 「많이 본 기사」와 비교해 보십시오.
  //     🔴 셋째가 다릅니다. 어느 쪽이 맞습니까?
  //  출력 형식:  [7] ? ? ? ? ? ? ? ? ?

  // ← 여기

})();
