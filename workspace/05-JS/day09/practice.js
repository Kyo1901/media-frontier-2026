// ============================================================
//  실습 ⑧ — 서버에서 받아오기 (fetch · JSON)
//
//  🔴 오늘은 «반드시 서버로» 열어야 합니다.
//     index.html 을 더블클릭하면 (file://) fetch 가 통째로 막힙니다.
//
//        ① VS Code 에서 «폴더 열기» — 이 day08 폴더를 통째로
//        ② index.html 오른쪽 클릭 → Open with Live Server
//        ③ 주소창이 http://127.0.0.1:5500/… 이면 맞습니다
//
//     🔴 「TypeError: Failed to fetch」가 보이면 십중팔구 이것입니다.
//     🔴 Live Server 가 없으면 이 폴더 터미널에서  python -m http.server 8000
//        (안 되면 py -m http.server 8000) →  http://localhost:8000
//
//  🔴 받을 파일은 두 개, 이 폴더에 있습니다.
//        popular.json    인기 기사 10건   ← 3과목 4일차에 Network 탭에서 찾았던 그 파일
//        sections.json   섹션별 기사 수·조회수 합 6줄
//
//  🔴 답은 «전부» 아래 async 함수 «안»에 쓰십시오.
//     밖에 쓰면 await 를 못 씁니다 —
//       Uncaught SyntaxError: await is only valid in async functions
//     이 한 줄이 뜨면 파일이 «통째로» 안 돕니다. 출력이 하나도 안 나옵니다.
// ============================================================

const msg  = document.getElementById("msg");
const list = document.getElementById("list");
const stat = document.getElementById("stat");

// 카드 한 장 (5일차 ★[9] 에서 만든 그 createCard() 입니다 — 그대로 두고 쓰세요)
//   구조 분해 대신 a.section 처럼 꺼내 쓰고, 섹션 표시(data-section) 한 줄을 더했습니다
function createCard(a) {
  const li = document.createElement("li");
  li.className = "card";
  li.dataset.section = a.section;

  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = a.section;

  const link = document.createElement("a");
  link.href = "#";
  link.textContent = a.title;

  const views = document.createElement("dd");
  views.className = "views";
  views.textContent = a.views === null ? "-" : a.views.toLocaleString();

  li.append(badge, link, views);
  return li;
}


// ★★★ 여기서부터 «이 안에» 씁니다 ★★★
(async function () {

  // ── [1] 받아오기 ────────────────────────────────────────
  //  popular.json 을 fetch 로 받아 «개수»와 «첫 기사 제목»을 찍으세요.
  //
  //  🔴 await 가 «두 번» 필요합니다. 한 번만 쓰면 Promise 가 찍힙니다.
  //       const res  = await fetch("popular.json");
  //       const article = await res.json();          ← 이것도 비동기입니다
  //
  //  출력 형식:  [1] ? ?

  // ← 여기


  // ── [2] 🔴 없는 파일을 달라고 하면 어떻게 될까요 ────────
  //  "없는파일.json" 을 try 안에서 fetch 하세요.
  //
  //    · 받아온 것의 .ok
  //    · 받아온 것의 .status
  //    · catch 로 «잡혔는지» — 잡혔으면 "잡힘", 아니면 "안잡힘"
  //
  //  세 값을 한 줄에 찍으세요.
  //
  //  🔴 찍기 «전»에 셋을 종이에 적으세요. 여기서 거의 다 틀립니다.
  //  출력 형식:  [2] ? ? ?

  // ← 여기


  // ── [3] JSON 은 «문자열»입니다 ──────────────────────────
  //  🏠 수업 중에는 건너뛰고 «과제»로 하세요. [4] 부터 [3] 없이 풀립니다.
  //
  //  res.json() 이 대신 해 주던 일을 손으로 해 봅니다.
  //  popular.json 을 받아 .text() 로 «원문»을 얻고 —
  //
  //    · typeof rawText
  //    · typeof JSON.parse(원문)
  //    · JSON.parse(원문).length
  //    · JSON.stringify({ a: 1 })
  //
  //  네 값을 한 줄에 찍으세요.
  //  출력 형식:  [3] ? ? ? ?

  // ← 여기


  // ── [4] 화면에 붙이기 ───────────────────────────────────
  //  [1] 에서 받은 기사로 카드를 만들어 #list 에 붙이세요.
  //  그리고 #msg 를 `10건` 모양으로 바꾸세요.
  //
  //  🔴 바꾸기 «전»의 #msg 글자를 미리 담아 두세요 — 그것도 찍습니다.
  //
  //    · 바꾸기 전 msg 글자 · 붙은 카드 수 · 바꾼 뒤 msg 글자
  //
  //  출력 형식:  [4] ? ? ?

  // ← 여기


  // ── [5] 🔴 실패를 «화면에» 알립니다 ─────────────────────
  //  list 를 비우고("" 를 textContent 에 넣으면 됩니다),
  //  "없는파일.json" 을 받으세요.
  //  [2] 에서 본 그 .ok 를 «직접» 확인해서 —
  //    · msg 를 "불러오지 못했습니다" 로 바꾸고
  //    · msg 에 classList.add("error") 를 붙이세요
  //
  //    · 바뀐 msg 글자 · 남은 카드 수 · msg.className
  //
  //  🔴 콘솔에만 찍으면 안 됩니다. 사용자는 콘솔을 안 봅니다.
  //     화면 글자가 «빨개지는지» 눈으로 확인하세요.
  //  출력 형식:  [5] ? ? ?

  // ← 여기


  // ── [6] 두 개를 «한꺼번에» ──────────────────────────────
  //  popular.json 과 sections.json 을 Promise.all 로 같이 받으세요.
  //  (어제 [6] 에서 쓴 그 Promise.all 입니다)
  //
  //    · 기사 수 · 섹션 수 · 섹션 목록의 «첫» section 이름
  //
  //  🔴 하나씩 await 두 번으로 써도 «숫자는 같습니다.» 그래도
  //     Promise.all 로 쓰십시오 — 강사가 코드를 봅니다.
  //  출력 형식:  [6] ? ? ?

  // ← 여기


  // ── ★[7] 종합 ───────────────────────────────────────────
  //  🔴 오늘은 «함수로 묶어» 두 번 돌립니다 — 되는 주소로 한 번,
  //     없는 주소로 한 번. 실패까지 확인하는 것이 오늘의 값입니다.
  //
  //    async function summarize(url) {
  //      ① msg 의 error 를 떼고 "불러오는 중…" 으로 되돌립니다
  //      ② try 안에서 Promise.all 로 주소 와 sections.json 을 같이 받습니다
  //      ③ 🔴 인기 쪽 응답의 .ok 가 아니면
  //           throw new Error("HTTP " + response.status)   ← 내가 던집니다
  //      ④ 섹션마다 «기사 한 건당 평균 조회수»(views / count)를 내어
  //         가장 높은 섹션과 그 값을 구합니다.
  //         🔴 소수 «한 자리»로 반올림하십시오 — 식은 어제 ★[7] 에 있습니다
  //      ⑤ list 를 비우고 카드를 다시 붙이고, msg 를 `10건` 으로,
  //         stat 을 `기사당 평균이 가장 높은 섹션 ? ?` 으로 채웁니다
  //      ⑥ 성공하면 `10건` 을, catch 에서는 "실패:" + e.message 를 «반환»합니다
  //         (catch 에서도 [5] 처럼 화면에 알리는 것을 잊지 마세요)
  //    }
  //
  //  그다음 —
  //    · summarize("popular.json") 의 반환값
  //    · 그때 그려진 카드 수
  //    · 가장 높은 섹션 이름 · 그 평균
  //    · summarize("없는파일.json") 의 반환값
  //    · msg.className
  //
  //  여섯 값을 한 줄에 찍으세요.
  //  출력 형식:  [7] ? ? ? ? ? ?
  //
  //  🔴 ③ 이 오늘의 값입니다 — fetch 는 404 를 «성공»으로 줍니다.
  //     ③ 을 빼면 마지막 값이 «전혀 다른 문구»가 됩니다. 직접 확인해 보세요.

  // ← 여기

})();
