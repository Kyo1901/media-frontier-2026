const msg = document.querySelector("#msg");
const list = document.querySelector("#list");
const stat = document.querySelector("#stat");

// 5일차 실습 파일의 9번 항목에 정의된 함수
function makeCard({ section, title, views, reporter }) {
    const li = document.createElement("li");
    li.classList.add("card");

    // 생성 및 삽입 메서드(권장)가 다루기 어렵다면
    // 문자열 템플릿을 통해 HTML 마크업을 작성
    const viewsStr = views === null ? "-" : views.toLocaleString();
    const reporterStr =
        reporter === null || reporter === undefined ? "-" : reporter;
    const inner = `
            <span class="badge">${section}</span>
            <a href="#">${title}</a>
            <dl>
                <dt>기자</dt>
                <dd>${reporterStr}</dd>
                <dt>조회</dt>
                <dd class="views">${viewsStr}</dd>
            </dl>
        `;
    li.innerHTML = inner;
    return li;
}

async function run() {
    try {
        // 서버에 json 파일을 요청하고 응답(responsive)를 받는다.
        //  → await 이 없으면 Promise 을 받게 된다.
        const res = await fetch("popular.json"); // 파일을 응받을 받아 헤더가 도착하면

        // 파일이 없어도 응답을 받았기 때문에 아래 코드를 수행하게 된다.
        //  → ok 가 아니면 강제로 예외를 발생
        if (!res.ok) throw new Error("응답 없음");

        // 본문 내용을 읽어 json 형식으로 반환
        // const articles = await res.text(); → 본문 내용을 문자열로 반환
        // JSON.parse(articles) → 문자열을 json 형식으로 변환

        const articles = await res.json();

        console.log(typeof articles);
        console.log(articles[0]);

        const articleStr = JSON.stringify(articles); // 객체 → 문자열로 변환
        // → 반대로 다른 곳에 객체를 보낼 때 사용되는 방식
        console.log(articleStr);

        msg.innerText = articles.length + "건";

        // for-of 문을 이용하여 카드 추가
        // for (const a of articles) list.appendChild(makeCard(a));

        // 배열 전개와 map 을 이용하여 카드 추가
        list.append(...articles.map(makeCard));
    } catch (e) {
        console.log("Error: " + e.message);

        msg.innerText = "불러오지 못했습니다.";
        msg.classList.add("error");
    }
}

// run();

async function run2() {
    try {
        // const popularRes = await fetch("popular.json");
        // const sectionsRes = await fetch("sections.json");

        // const popular = await popularRes.json();
        // const sections = await sectionsRes.json();
        // 위 과정들을 순차적으로 수행하기 때문에 완료 시간이 길다.

        // 두 json 파일을 동시에 읽어들여서 json 으로 반환
        const [popular, sections] = await Promise.all([
            fetch("popular.json").then((r) => r.json()),
            fetch("sections.json").then((r) => r.json()),
        ]);

        console.log(popular);
        console.log(sections);
    } catch (e) {
        msg.innerText = "파일을 불러오지 못했습니다.";
        msg.classList.add("error");
    }
}

run2();
