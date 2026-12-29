// main.js 

// Node 의 파일 시스템 중 파일 읽기/쓰기를 포함
//  → import, export 문법을 통해 모듈을 읽으려면
//    package.json 내의 type 을 module 로 지정해야한다.
import { readFile, writeFile } from "node:fs/promises";

// default 없이 내보내기(export)가 되었기 때문에
// 기능을 받을 때 중괄호로 받아야한다.
import { countSection, countUnder } from "./count.js";  // 확장자까지 작성!

// articles.json 파일을 읽어오기 → 하나의 문자열로 읽어온다.
const raw = await readFile("articles.json", "utf-8");
console.log(raw.length);    // 72,296자

// 읽어온 문자열을 JSON 형식의 데이터로 변환
const articles = JSON.parse(raw);

console.log(articles.length);                   // 500
console.log(countSection(articles, "정치"));    // 115
console.log(countSection(articles, "사회"));    // 121

// 기사 요약 정보를 summary.json 에 작성
await writeFile(
    "summary.json",                             // 파일 명
    JSON.stringify({articleCount:500}, null, 2) // 저장할 데이터(정보)
);
// 새 항목을 추가해야한다면
//  READ → 추가/수정/삭제 → WRITE(덮어쓰기)

// ---------------------------------------------------
// 첫 번째 기사의 제목
console.log(articles[0].title);

// 기사들의 조회수 총합과 평균
//  - 조회수가 null 인 기사는 제외
const withViews = articles.filter(a => a.views !== null);
const total = withViews.reduce((total, a) => total + a.views, 0);
const average = total / withViews.length;

console.log("total: " + total);
console.log("average: " + average);

// 섹션별 기사 수를 파일에 저장
const bySection = { };

for(const a of articles) 
    // 기존 섹션의 기사 수가 있으면 기존 값에서 + 1
    // 기존 섹션의 기사 수가 없으면 0 에서 + 1
    bySection[a.section] = (bySection[a.section] || 0) + 1;

await writeFile("sections.json", JSON.stringify(bySection, null, 2));


// 조회수가 1000 미만인 기사 수를 출력
console.log("조회수 1000 미만인 기사: " + countUnder(articles, 1000));

// 조회수가 가장 낮은 5건의 조회수
//  → 조회수가 null 인 기사는 제외
//  → 오름차순 정렬
//  → 앞의 5건을 슬라이싱
const lowest = articles                     // 전체 기사 목록
    .filter(a => a.views !== null)          // null 이 아닌 기사
    .sort((a, b) => a.views - b.views )     // 조회수 기준 오름차순 정렬
    .slice(0, 5);                           // 0 <= index < 5 인 기사들을 반환

console.log("최저 조회수 5건: " + lowest.map(a => a.views).join(", "));


// 스포츠 섹션의 기사 제목들을 titles.json 파일에 작성(저장)
//  → 파일을 직접 열어서 확인을 하고
//    main.js 에서 첫 번째 기사 제목을 읽어와 출력

const titles = articles
    .filter(a => a.section === "스포츠")
    .map(a => a.title);

await writeFile("titles.json", JSON.stringify(titles, null, 2));
const savedTitles = JSON.parse(await readFile("titles.json", "utf-8"));
console.log(savedTitles[0]);